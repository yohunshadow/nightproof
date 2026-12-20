import fs from "node:fs";
import path from "node:path";
import {
  AgentWorkflowRunner,
  ChatCompletionsCompatibleProvider,
  EchoModelProvider,
  OmegaRuntime,
  ProviderRegistry,
  ToolRegistry,
  defineWorkflow,
  inputStep,
  outputStep,
  toolStep,
} from "@future-agi/omega-core";
import type { ToolDefinition, AgentWorkflowCheckpoint } from "@future-agi/omega-core";
import { HashLedger } from "../ledger/hash-ledger.js";
import type {
  PackageWorkRecord,
  ShiftRunOptions,
  ShiftState,
  StepStatus,
} from "../types.js";
import { runScoutAgent } from "../agents/scout-agent.js";
import { runMutationProverAgent } from "../agents/mutation-agent.js";
import { runTirionFixerAgent } from "../agents/fixer-agent.js";
import { runGatekeeperAgent } from "../agents/gatekeeper-agent.js";

export type { ShiftRunOptions };

export interface ShiftExecutionResult {
  shiftId: string;
  success: boolean;
  state: ShiftState;
  stats: {
    totalCandidates: number;
    upgraded: number;
    refused: number;
    failed: number;
    crashesRecovered: number;
    completedSteps: number;
  };
}

function saveOmegaCheckpointAtomic(runDir: string, checkpoint: AgentWorkflowCheckpoint): void {
  const cpPath = path.join(runDir, "omega-checkpoint.json");
  const tmpPath = `${cpPath}.tmp.${process.pid}`;
  fs.writeFileSync(tmpPath, JSON.stringify(checkpoint, null, 2) + "\n", "utf8");
  fs.renameSync(tmpPath, cpPath);
  fs.appendFileSync(
    path.join(runDir, "checkpoints.jsonl"),
    JSON.stringify({ savedAt: new Date().toISOString(), checkpointId: checkpoint.id, superstep: checkpoint.superstep, phase: checkpoint.phase, completedNodeIds: checkpoint.completedNodeIds }) + "\n",
    "utf8",
  );
}

function loadOmegaCheckpoint(runDir: string): AgentWorkflowCheckpoint | null {
  const cpPath = path.join(runDir, "omega-checkpoint.json");
  if (!fs.existsSync(cpPath)) {
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(cpPath, "utf8")) as AgentWorkflowCheckpoint;
  } catch {
    return null;
  }
}

function buildProviderRegistry(): ProviderRegistry {
  const providers = new ProviderRegistry();
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    providers.register(
      new ChatCompletionsCompatibleProvider({
        id: "google:gemini-3.5-flash-lite",
        baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
        apiKey: geminiKey,
        model: "gemini-3.5-flash-lite",
      }),
    );
  }
  providers.register(new EchoModelProvider());
  return providers;
}

function initializeShiftState(
  ledger: HashLedger,
  shiftId: string,
  targetPath: string,
  resume: boolean,
): ShiftState {
  const existing = ledger.loadState();
  const nowIso = new Date().toISOString();
  const currentPid = process.pid;

  if (existing && resume) {
    if (existing.status === "running" && existing.lastPid !== currentPid) {
      existing.crashCount += 1;
      const lastStep =
        existing.completedStepKeys[existing.completedStepKeys.length - 1] || "shift.started";
      existing.crashEvents.push({
        detectedAt: nowIso,
        previousPid: existing.lastPid,
        resumedAt: nowIso,
        lastCompletedStep: lastStep,
      });
      ledger.append({
        agent: "Orchestrator",
        kind: "shift.crash_detected",
        message: `Detected unclean exit of previous worker PID ${existing.lastPid} after step "${lastStep}". Recovering from durable checkpoint.`,
        data: {
          previousPid: existing.lastPid,
          crashCount: existing.crashCount,
          lastCompletedStep: lastStep,
        },
      });
    }
    existing.status = "running";
    existing.lastPid = currentPid;
    existing.resumeCount += 1;
    existing.updatedAt = nowIso;
    ledger.append({
      agent: "Orchestrator",
      kind: "shift.resumed",
      message: `Resumed shift ${shiftId} (resume #${existing.resumeCount}, ${existing.completedStepKeys.length} steps already journaled)`,
      data: {
        resumeCount: existing.resumeCount,
        completedSteps: existing.completedStepKeys.length,
      },
    });
    ledger.saveStateAtomic(existing);
    return existing;
  }

  const fresh: ShiftState = {
    shiftId,
    targetPath,
    startedAt: nowIso,
    updatedAt: nowIso,
    status: "running",
    lastPid: currentPid,
    crashCount: 0,
    resumeCount: 0,
    crashEvents: [],
    candidates: [],
    work: {},
    completedStepKeys: [],
  };
  ledger.append({
    agent: "Orchestrator",
    kind: "shift.started",
    message: `Started NightProof shift ${shiftId} on ${targetPath}`,
    data: { pid: currentPid, targetPath },
  });
  ledger.saveStateAtomic(fresh);
  return fresh;
}

function summarizeWork(state: ShiftState): ShiftExecutionResult["stats"] {
  const records = Object.values(state.work);
  const upgraded = records.filter((r) => r.status === "completed").length;
  const refused = records.filter((r) => r.status === "refused").length;
  const failed = records.filter(
    (r) => r.status === "failed" || r.status === "rolled_back",
  ).length;
  return {
    totalCandidates: state.candidates.length,
    upgraded,
    refused,
    failed,
    crashesRecovered: state.crashCount,
    completedSteps: state.completedStepKeys.length,
  };
}

export async function runNightShiftWorkflow(
  options: ShiftRunOptions,
): Promise<ShiftExecutionResult> {
  const targetPath = path.resolve(options.targetPath);
  const runsRoot = path.resolve(options.runsRoot);
  const shiftId = options.shiftId || `shift-${Date.now()}`;
  const runDir = path.join(runsRoot, shiftId);
  const ledger = new HashLedger(runDir, shiftId);
  const minMutationScore = options.minMutationScore ?? 0.7;

  const state = initializeShiftState(ledger, shiftId, targetPath, Boolean(options.resume));
  const stepKeySet = new Set(state.completedStepKeys);

  const runStepIdempotent = async (stepKey: string, fn: () => Promise<void>): Promise<void> => {
    if (stepKeySet.has(stepKey)) {
      return;
    }
    await fn();
    stepKeySet.add(stepKey);
    state.completedStepKeys = Array.from(stepKeySet);
    state.updatedAt = new Date().toISOString();
    ledger.saveStateAtomic(state);
    if (options.stepDelayMs && options.stepDelayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, options.stepDelayMs));
    }
  };

  const tools = new ToolRegistry();

  const scoutTool: ToolDefinition = {
    name: "nightproof_scout",
    description: "Run ScoutAgent to discover outdated/vulnerable packages and SonarQube baseline.",
    inputSchema: { type: "object", properties: {} },
    execute: async () => {
      await runStepIdempotent("scout", async () => {
        const res = await runScoutAgent({
          targetPath,
          ledger,
          sonarProjectKey: options.sonarProjectKey,
          sonarToken: options.sonarToken,
        });
        state.candidates = res.candidates;
        state.sonarBaseline = res.sonarBaseline;
      });
      return {
        candidateCount: state.candidates.length,
        candidates: state.candidates.map((c) => c.name),
      };
    },
  };

  const processPackagesTool: ToolDefinition = {
    name: "nightproof_process_packages",
    description: "Run MutationProverAgent -> TirionFixerAgent -> GatekeeperAgent per candidate.",
    inputSchema: { type: "object", properties: {} },
    execute: async () => {
      for (const candidate of state.candidates) {
        const pkgName = candidate.name;
        if (!state.work[pkgName]) {
          state.work[pkgName] = {
            candidate,
            status: "pending",
            completedSteps: [],
            tirionSessions: [],
            updatedAt: new Date().toISOString(),
          };
          ledger.saveStateAtomic(state);
        }
        const workRecord: PackageWorkRecord = state.work[pkgName];

        // Step A: Mutation proof BEFORE trusting any upgrade
        await runStepIdempotent(`pkg:${pkgName}:mutation_before`, async () => {
          workRecord.status = "in_progress";
          const mutRes = await runMutationProverAgent({
            targetPath,
            candidate,
            threshold: minMutationScore,
            ledger,
            tirionDryRun: options.tirionDryRun,
          });
          workRecord.mutationBefore = mutRes.proof;
          workRecord.mutationAfter = mutRes.proof;
          workRecord.tirionSessions.push(...mutRes.tirionSessions);
          if (mutRes.refused) {
            workRecord.status = "refused";
            workRecord.failureReason = mutRes.refusalReason;
          } else {
            workRecord.completedSteps.push("mutation_before");
          }
        });

        const statusAfterMut: StepStatus = workRecord.status;
        if (statusAfterMut === "refused" || statusAfterMut === "failed") {
          continue;
        }

        // Step B: Tirion-assisted upgrade & breaking-change remediation
        await runStepIdempotent(`pkg:${pkgName}:upgrade`, async () => {
          const fixerRes = await runTirionFixerAgent({
            targetPath,
            candidate,
            sonarIssues: state.sonarBaseline?.issues ?? [],
            ledger,
            tirionDryRun: options.tirionDryRun,
          });
          workRecord.tirionSessions.push(...fixerRes.tirionSessions);
          if (!fixerRes.upgraded) {
            workRecord.status = "rolled_back";
            workRecord.failureReason = fixerRes.error;
          } else {
            workRecord.completedSteps.push("upgrade");
          }
        });

        const statusAfterFix: StepStatus = workRecord.status;
        if (statusAfterFix === "failed" || statusAfterFix === "rolled_back") {
          continue;
        }

        // Step C: Gatekeeper (tests + mutation proof + SonarQube Quality Gate + Draft PR)
        await runStepIdempotent(`pkg:${pkgName}:gatekeeper`, async () => {
          const gateRes = await runGatekeeperAgent({
            targetPath,
            runDir,
            candidate,
            mutationAfter: workRecord.mutationAfter!,
            sonarProjectKey: options.sonarProjectKey,
            sonarToken: options.sonarToken,
            ledger,
          });
          workRecord.sonarGate = gateRes.sonarGate;
          workRecord.branchName = gateRes.branchName;
          workRecord.prPayloadPath = gateRes.prPayloadPath;
          if (!gateRes.passed) {
            workRecord.status = "rolled_back";
            workRecord.failureReason = gateRes.failureReason;
          } else {
            workRecord.status = "completed";
            workRecord.completedSteps.push("gatekeeper");
          }
        });

        workRecord.updatedAt = new Date().toISOString();
        ledger.saveStateAtomic(state);
      }
      return summarizeWork(state);
    },
  };

  tools.register(scoutTool);
  tools.register(processPackagesTool);

  const runtime = new OmegaRuntime({
    providers: buildProviderRegistry(),
    tools,
  });

  const workflow = defineWorkflow({
    id: `nightproof-${shiftId}`,
    name: "NightProof Autonomous Dependency Shift",
    steps: [
      inputStep("start"),
      toolStep("scout_phase", "nightproof_scout", { arguments: {} }),
      toolStep("upgrade_phase", "nightproof_process_packages", { arguments: {} }),
      outputStep("finish", { inputFrom: "upgrade_phase" }),
    ],
  }).workflow;

  const runner = new AgentWorkflowRunner({
    runtime,
    agents: [],
    onEvent: (event) => {
      if (event.kind === "workflow.checkpointed" && event.checkpoint) {
        saveOmegaCheckpointAtomic(runDir, event.checkpoint);
      }
    },
  });

  const existingCheckpoint = options.resume ? loadOmegaCheckpoint(runDir) : null;
  const runOutcome =
    existingCheckpoint && existingCheckpoint.phase !== "finished"
      ? await runner.resume(workflow, { input: { shiftId, targetPath } }, { checkpoint: existingCheckpoint })
      : await runner.run(workflow, { input: { shiftId, targetPath } });

  // Optional overnight patrol loop for 6+ hour unattended runs
  if (options.durationHours && options.durationHours > 0) {
    const endAtMs = new Date(state.startedAt).getTime() + options.durationHours * 3_600_000;
    const patrolIntervalMs = options.patrolIntervalMs ?? 18 * 60_000;
    let patrolCycle = 1;
    while (Date.now() < endAtMs) {
      const remainingMs = endAtMs - Date.now();
      await new Promise((resolve) => setTimeout(resolve, Math.min(patrolIntervalMs, remainingMs)));
      if (Date.now() >= endAtMs) {
        break;
      }
      const patrol = await runScoutAgent({
        targetPath,
        ledger,
        sonarProjectKey: options.sonarProjectKey,
        sonarToken: options.sonarToken,
      });
      state.sonarBaseline = patrol.sonarBaseline;
      state.updatedAt = new Date().toISOString();

      const events = ledger.readEvents();
      const integrity = HashLedger.verifyChain(events);
      const openIssues = patrol.sonarBaseline.openIssues ?? 0;
      const isoTimestamp = new Date().toISOString();
      const integrityMsg = integrity.valid
        ? `ledger integrity: OK (${integrity.checkedCount} events verified)`
        : `ledger integrity: BROKEN at seq ${integrity.brokenAtSeq} (${integrity.reason})`;

      ledger.append({
        agent: "Orchestrator",
        kind: "agent.completed",
        stepId: `patrol:${patrolCycle}`,
        message: `Overnight patrol cycle #${patrolCycle} at ${isoTimestamp} — ${patrol.candidates.length} candidates monitored, SonarQube gate: ${patrol.sonarBaseline.status} (open issues: ${openIssues}), ${integrityMsg}`,
        data: {
          patrolCycle,
          timestamp: isoTimestamp,
          sonarStatus: patrol.sonarBaseline.status,
          sonarOpenIssues: openIssues,
          ledgerIntegrity: integrity,
        },
      });
      ledger.saveStateAtomic(state);
      patrolCycle += 1;
    }
  }

  state.status = "completed";
  state.updatedAt = new Date().toISOString();
  const stats = summarizeWork(state);
  ledger.append({
    agent: "Orchestrator",
    kind: "shift.completed",
    message: `Shift ${shiftId} completed: ${stats.upgraded} upgraded, ${stats.refused} honestly refused, ${stats.failed} rolled back/failed, ${stats.crashesRecovered} crashes recovered.`,
    data: { ...stats, omegaWorkflowStatus: runOutcome.status },
  });
  ledger.saveStateAtomic(state);

  return {
    shiftId,
    success: runOutcome.status === "succeeded",
    state,
    stats,
  };
}

export const runNightShift = runNightShiftWorkflow;
