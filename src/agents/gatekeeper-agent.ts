import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import type { HashLedger } from "../ledger/hash-ledger.js";
import type { PackageCandidate, MutationProof, SonarGateReport } from "../types.js";
import { fetchSonarGateReport } from "../sonar/sonar-client.js";

export interface GatekeeperAgentOptions {
  targetPath: string;
  runDir: string;
  candidate: PackageCandidate;
  mutationAfter: MutationProof;
  sonarProjectKey?: string;
  sonarToken?: string;
  ledger: HashLedger;
}

export async function runGatekeeperAgent(options: GatekeeperAgentOptions): Promise<{
  passed: boolean;
  branchName?: string;
  prPayloadPath?: string;
  sonarGate: SonarGateReport;
  failureReason?: string;
}> {
  const { targetPath, runDir, candidate, mutationAfter, sonarProjectKey, sonarToken, ledger } = options;

  ledger.append({
    agent: "GatekeeperAgent",
    kind: "agent.started",
    packageName: candidate.name,
    message: `Running gatekeeper agent validation for ${candidate.name}`,
  });

  // 1. Re-verify test command passes
  const [testCmd, ...testArgs] = candidate.testCommand.split(" ");
  const testRes = spawnSync(testCmd, testArgs, {
    cwd: targetPath,
    encoding: "utf-8",
    shell: true,
  });
  const testsPassed = testRes.status === 0;

  if (!testsPassed) {
    const failureReason = `Gate failed: Test suite failed for ${candidate.name} (exit code ${testRes.status}).`;
    ledger.append({
      agent: "GatekeeperAgent",
      kind: "gate.failed",
      packageName: candidate.name,
      message: failureReason,
    });
    rollbackChanges(targetPath, ledger, candidate.name);
    return { passed: false, sonarGate: await fetchSonarGateReport({ projectKey: sonarProjectKey, token: sonarToken }), failureReason };
  }

  // 2. Check mutation proof passed
  if (!mutationAfter.passed) {
    const failureReason = `Gate failed: Mutation proof failed for ${candidate.name} (score ${mutationAfter.score}, threshold ${mutationAfter.threshold}).`;
    ledger.append({
      agent: "GatekeeperAgent",
      kind: "gate.failed",
      packageName: candidate.name,
      message: failureReason,
    });
    rollbackChanges(targetPath, ledger, candidate.name);
    return { passed: false, sonarGate: await fetchSonarGateReport({ projectKey: sonarProjectKey, token: sonarToken }), failureReason };
  }

  // 3. Fetch SonarQube Gate Report
  const sonarGate = await fetchSonarGateReport({
    projectKey: sonarProjectKey,
    token: sonarToken,
    baseUrl: process.env.SONAR_BASE_URL,
  });

  if (sonarGate.status === "ERROR") {
    const failureReason = `Gate failed: SonarQube Quality Gate status is ERROR for ${candidate.name}.`;
    ledger.append({
      agent: "GatekeeperAgent",
      kind: "gate.failed",
      packageName: candidate.name,
      message: failureReason,
      data: { sonarStatus: sonarGate.status },
    });
    rollbackChanges(targetPath, ledger, candidate.name);
    return { passed: false, sonarGate, failureReason };
  }

  // All gates passed!
  ledger.append({
    agent: "GatekeeperAgent",
    kind: "gate.passed",
    packageName: candidate.name,
    message: `All quality gates passed successfully for ${candidate.name} upgrade.`,
    data: { mutationScore: mutationAfter.score, sonarStatus: sonarGate.status },
  });

  // 4. Git branch & commit (if git repo)
  const sanitizedName = candidate.name.replace(/[/@\s]/g, "-");
  const branchName = `nightproof/upgrade-${sanitizedName}`;
  let originalBranch = "main";

  try {
    const branchRes = spawnSync("git", ["branch", "--show-current"], { cwd: targetPath, encoding: "utf-8", shell: true });
    if (branchRes.stdout?.trim()) {
      originalBranch = branchRes.stdout.trim();
    }

    spawnSync("git", ["checkout", "-b", branchName], { cwd: targetPath, shell: true });
    spawnSync("git", ["add", "package.json", "package-lock.json", ...candidate.sourceFiles], { cwd: targetPath, shell: true });
    spawnSync("git", ["commit", "-m", `chore(deps): upgrade ${candidate.name} to ${candidate.wantedVersion || candidate.latestVersion}\n\nNightProof automated upgrade with mutation score ${mutationAfter.score} and SonarQube status ${sonarGate.status}`], { cwd: targetPath, shell: true });
    
    // Switch back to original branch so subsequent packages start clean
    spawnSync("git", ["checkout", originalBranch], { cwd: targetPath, shell: true });
  } catch {
    // If git commands fail (not a git repo), non-fatal
  }

  // 5. Write structured Draft PR payload JSON
  fs.mkdirSync(runDir, { recursive: true });
  const prPayloadPath = path.join(runDir, `pr-${sanitizedName}.json`);
  const prPayload = {
    title: `chore(deps): upgrade ${candidate.name} to ${candidate.wantedVersion || candidate.latestVersion}`,
    branchName,
    baseBranch: originalBranch,
    packageName: candidate.name,
    currentVersion: candidate.currentVersion,
    targetVersion: candidate.wantedVersion || candidate.latestVersion,
    mutationScore: mutationAfter.score,
    mutationThreshold: mutationAfter.threshold,
    testResult: "passed",
    sonarGateStatus: sonarGate.status,
    openIssues: sonarGate.openIssues,
    reviewCommands: ["npm test", "npm run build"],
    generatedAt: new Date().toISOString(),
  };

  fs.writeFileSync(prPayloadPath, JSON.stringify(prPayload, null, 2), "utf-8");

  ledger.append({
    agent: "GatekeeperAgent",
    kind: "pr.prepared",
    packageName: candidate.name,
    message: `Draft PR payload prepared at ${prPayloadPath}`,
    data: { branchName, prPayloadPath },
  });

  ledger.append({
    agent: "GatekeeperAgent",
    kind: "agent.completed",
    packageName: candidate.name,
    message: `Gatekeeper agent completed successfully for ${candidate.name}.`,
  });

  return {
    passed: true,
    branchName,
    prPayloadPath,
    sonarGate,
  };
}

function rollbackChanges(targetPath: string, ledger: HashLedger, packageName: string) {
  try {
    spawnSync("git", ["checkout", "."], { cwd: targetPath, shell: true });
    spawnSync("git", ["clean", "-fd"], { cwd: targetPath, shell: true });
    ledger.append({
      agent: "GatekeeperAgent",
      kind: "upgrade.rolled_back",
      packageName,
      message: `Rolled back working tree changes for ${packageName} due to gate failure.`,
    });
  } catch {
    // ignore git rollback errors if not git repo
  }
}
