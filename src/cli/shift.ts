#!/usr/bin/env node
import path from "node:path";
import { runNightShiftWorkflow } from "../workflow/night-shift-workflow.js";

function parseArgs(args: string[]) {
  const options: {
    target?: string;
    runsRoot?: string;
    shiftId?: string;
    resume?: boolean;
    sonarProject?: string;
    minMutation?: number;
    durationHours?: number;
    stepDelayMs?: number;
    patrolIntervalMs?: number;
    tirionDryRun?: boolean;
  } = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const next = args[i + 1];

    if (arg === "--target" && next) {
      options.target = next;
      i++;
    } else if (arg === "--runs-root" && next) {
      options.runsRoot = next;
      i++;
    } else if (arg === "--shift-id" && next) {
      options.shiftId = next;
      i++;
    } else if (arg === "--resume") {
      options.resume = true;
    } else if (arg === "--sonar-project" && next) {
      options.sonarProject = next;
      i++;
    } else if (arg === "--min-mutation" && next) {
      options.minMutation = Number.parseFloat(next);
      i++;
    } else if (arg === "--duration-hours" && next) {
      options.durationHours = Number.parseFloat(next);
      i++;
    } else if (arg === "--step-delay-ms" && next) {
      options.stepDelayMs = Number.parseInt(next, 10);
      i++;
    } else if (arg === "--patrol-interval-ms" && next) {
      options.patrolIntervalMs = Number.parseInt(next, 10);
      i++;
    } else if (arg === "--dry-run") {
      options.tirionDryRun = true;
    }
  }

  return options;
}

async function main() {
  const argv = process.argv.slice(2);
  const parsed = parseArgs(argv);

  const targetPath = parsed.target || "../nightproof-target";
  const runsRoot = parsed.runsRoot || "./runs";
  const shiftId = parsed.shiftId || `shift-${Date.now()}`;
  const sonarProjectKey = parsed.sonarProject || process.env.SONAR_PROJECT_KEY;
  const sonarToken = process.env.SONAR_TOKEN;
  const minMutationScore = parsed.minMutation ?? 0.7;

  console.log(`[NightProof CLI] Starting shift ${shiftId} on target ${targetPath}...`);

  try {
    const result = await runNightShiftWorkflow({
      targetPath,
      runsRoot,
      shiftId,
      resume: parsed.resume,
      sonarProjectKey,
      sonarToken,
      minMutationScore,
      durationHours: parsed.durationHours,
      stepDelayMs: parsed.stepDelayMs,
      patrolIntervalMs: parsed.patrolIntervalMs,
      tirionDryRun: parsed.tirionDryRun,
    });

    const runDir = path.resolve(runsRoot, result.shiftId);
    console.log(JSON.stringify({
      shiftId: result.shiftId,
      success: result.success,
      stats: result.stats,
      runDir,
    }, null, 2));
  } catch (err: any) {
    console.error(`[NightProof CLI] Shift failed with error:`, err?.message || err);
    process.exit(1);
  }
}

void main();
