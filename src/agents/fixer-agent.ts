import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import type { HashLedger } from "../ledger/hash-ledger.js";
import type { PackageCandidate, SonarIssue } from "../types.js";
import { invokeTirionViaOmega } from "../tirion/tirion-bridge.js";

export interface FixerAgentOptions {
  targetPath: string;
  candidate: PackageCandidate;
  sonarIssues: SonarIssue[];
  ledger: HashLedger;
  tirionDryRun?: boolean;
}

export async function runTirionFixerAgent(options: FixerAgentOptions): Promise<{
  upgraded: boolean;
  fixedByTirion: boolean;
  tirionSessions: string[];
  error?: string;
}> {
  const { targetPath, candidate, sonarIssues, ledger, tirionDryRun } = options;

  ledger.append({
    agent: "TirionFixerAgent",
    kind: "agent.started",
    packageName: candidate.name,
    message: `Running fixer agent for upgrade of ${candidate.name} from ${candidate.currentVersion} to ${candidate.wantedVersion || candidate.latestVersion}`,
  });

  const targetVersion = candidate.wantedVersion && candidate.wantedVersion !== candidate.currentVersion
    ? candidate.wantedVersion
    : candidate.latestVersion || candidate.currentVersion;

  // 1. Update package.json version
  const pkgJsonPath = path.join(targetPath, "package.json");
  let originalPkgJsonContent = "";
  try {
    if (fs.existsSync(pkgJsonPath)) {
      originalPkgJsonContent = fs.readFileSync(pkgJsonPath, "utf-8");
      const pkg = JSON.parse(originalPkgJsonContent);
      let updated = false;
      if (pkg.dependencies && pkg.dependencies[candidate.name]) {
        pkg.dependencies[candidate.name] = targetVersion;
        updated = true;
      }
      if (pkg.devDependencies && pkg.devDependencies[candidate.name]) {
        pkg.devDependencies[candidate.name] = targetVersion;
        updated = true;
      }
      if (updated) {
        fs.writeFileSync(pkgJsonPath, JSON.stringify(pkg, null, 2) + "\n", "utf-8");
      }
    }
  } catch (err: any) {
    ledger.append({
      agent: "TirionFixerAgent",
      kind: "agent.failed",
      packageName: candidate.name,
      message: `Failed to update package.json for ${candidate.name}: ${err?.message}`,
    });
    return { upgraded: false, fixedByTirion: false, tirionSessions: [], error: err?.message };
  }

  // 2. Run npm install (skip network install if local/file: or offline if necessary, but run standard npm install)
  const installRes = spawnSync("npm", ["install", "--no-audit", "--fund=false"], {
    cwd: targetPath,
    encoding: "utf-8",
    shell: true,
  });

  // 3. Run test command
  const [testCmd, ...testArgs] = candidate.testCommand.split(" ");
  const testRes = spawnSync(testCmd, testArgs, {
    cwd: targetPath,
    encoding: "utf-8",
    shell: true,
  });

  const testPassed = testRes.status === 0;
  const tirionSessions: string[] = [];

  if (testPassed) {
    ledger.append({
      agent: "TirionFixerAgent",
      kind: "upgrade.applied",
      packageName: candidate.name,
      message: `Successfully upgraded ${candidate.name} to ${targetVersion} and tests passed immediately.`,
      data: { version: targetVersion },
    });
    ledger.append({
      agent: "TirionFixerAgent",
      kind: "agent.completed",
      packageName: candidate.name,
      message: `Fixer agent completed successfully for ${candidate.name}.`,
    });
    return { upgraded: true, fixedByTirion: false, tirionSessions: [] };
  }

  // 4. Tests failed -> breaking API change, invoke Tirion via Omega
  const testOutput = (testRes.stdout || "") + "\n" + (testRes.stderr || "");
  const relevantSonar = sonarIssues.filter((i) => candidate.sourceFiles.some((f) => i.component.includes(f)));
  const sonarSummary = relevantSonar.map((i) => `- [${i.severity}] ${i.rule}: ${i.message} (${i.component}:${i.line ?? 0})`).join("\n");

  const prompt = `We upgraded dependency '${candidate.name}' from version ${candidate.currentVersion} to ${targetVersion} in project at ${targetPath}.
This upgrade introduced breaking changes causing the test suite to fail with exit code ${testRes.status}.

Failing Test Output:
${testOutput}

Affected Source Files:
${candidate.sourceFiles.join(", ")}

Relevant Open SonarQube Issues on Affected Files:
${sonarSummary || "None"}

Please fix the codebase to resolve these breaking changes so that the test suite passes successfully. Return JSON report when finished.`;

  ledger.append({
    agent: "TirionFixerAgent",
    kind: "tirion.invoked",
    packageName: candidate.name,
    message: `Invoking Tirion to fix breaking API changes in ${candidate.name} upgrade.`,
    data: { exitCode: testRes.status },
  });

  const tirionResult = await invokeTirionViaOmega({
    workdir: targetPath,
    prompt,
    dryRun: tirionDryRun,
  });

  if (tirionResult.sessionId) {
    tirionSessions.push(tirionResult.sessionId);
  }

  // 5. Re-run test command after Tirion fixes
  const reTestRes = spawnSync(testCmd, testArgs, {
    cwd: targetPath,
    encoding: "utf-8",
    shell: true,
  });

  if (reTestRes.status === 0) {
    ledger.append({
      agent: "TirionFixerAgent",
      kind: "tirion.succeeded",
      packageName: candidate.name,
      message: `Tirion successfully fixed breaking changes for ${candidate.name} upgrade.`,
    });
    ledger.append({
      agent: "TirionFixerAgent",
      kind: "upgrade.fixed",
      packageName: candidate.name,
      message: `Upgrade fixed by Tirion for ${candidate.name} to ${targetVersion}.`,
    });
    ledger.append({
      agent: "TirionFixerAgent",
      kind: "agent.completed",
      packageName: candidate.name,
      message: `Fixer agent completed successfully for ${candidate.name}.`,
    });
    return { upgraded: true, fixedByTirion: true, tirionSessions };
  }

  // 6. Tests still fail -> Tirion failed
  const finalError = (reTestRes.stdout || "") + "\n" + (reTestRes.stderr || "");
  ledger.append({
    agent: "TirionFixerAgent",
    kind: "tirion.failed",
    packageName: candidate.name,
    message: `Tirion failed to fix breaking changes for ${candidate.name} upgrade. Tests still failing.`,
  });

  // Rollback package.json changes
  if (originalPkgJsonContent) {
    try {
      fs.writeFileSync(pkgJsonPath, originalPkgJsonContent, "utf-8");
      spawnSync("npm", ["install", "--no-audit", "--fund=false"], { cwd: targetPath, shell: true });
    } catch {
      // ignore rollback errors
    }
  }

  ledger.append({
    agent: "TirionFixerAgent",
    kind: "agent.completed",
    packageName: candidate.name,
    message: `Fixer agent finished with failure for ${candidate.name}.`,
  });

  return {
    upgraded: false,
    fixedByTirion: false,
    tirionSessions,
    error: finalError,
  };
}
