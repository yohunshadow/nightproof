import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { afterEach, describe, expect, it } from "vitest";
import { HashLedger } from "../src/ledger/hash-ledger.js";
import { runNightShiftWorkflow } from "../src/workflow/night-shift-workflow.js";
import { compileHandover } from "../src/report/handover-compiler.js";

const tempDirs: string[] = [];

function createSandboxTarget(): { targetDir: string; runsDir: string } {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "nightproof-wf-"));
  tempDirs.push(root);
  const targetDir = path.join(root, "target");
  const runsDir = path.join(root, "runs");
  fs.mkdirSync(path.join(targetDir, "src"), { recursive: true });
  fs.mkdirSync(runsDir, { recursive: true });

  fs.writeFileSync(
    path.join(targetDir, "package.json"),
    JSON.stringify({
      name: "sandbox-target",
      version: "1.0.0",
      type: "module",
      scripts: { test: "node test.mjs" },
      dependencies: {
        "clean-util": "1.0.0",
        "weak-util": "1.0.0",
      },
    }, null, 2),
    "utf8",
  );

  fs.writeFileSync(
    path.join(targetDir, "src/clean.js"),
    [
      "export function doublePositive(n) {",
      "  if (n > 0 && n !== 999) {",
      "    return n * 2;",
      "  }",
      "  return 0;",
      "}",
    ].join("\n"),
    "utf8",
  );

  fs.writeFileSync(
    path.join(targetDir, "src/weak.js"),
    [
      "export function untestMe(n) {",
      "  if (n === 5 || n > 10) {",
      "    return n + 3;",
      "  }",
      "  return false;",
      "}",
    ].join("\n"),
    "utf8",
  );

  fs.writeFileSync(
    path.join(targetDir, "test.mjs"),
    [
      'import assert from "node:assert/strict";',
      'import { doublePositive } from "./src/clean.js";',
      'import { untestMe } from "./src/weak.js";',
      "assert.equal(doublePositive(4), 8);",
      "assert.equal(doublePositive(0), 0);",
      "assert.equal(doublePositive(-2), 0);",
      "assert.equal(doublePositive(999), 0);",
      "untestMe(5); // intentionally weak test with no assertion",
    ].join("\n"),
    "utf8",
  );

  fs.writeFileSync(
    path.join(targetDir, "nightproof.candidates.json"),
    JSON.stringify([
      {
        name: "clean-util",
        currentVersion: "1.0.0",
        wantedVersion: "1.0.0",
        latestVersion: "1.0.0",
        severity: "high",
        sourceFiles: ["src/clean.js"],
        testCommand: "node test.mjs",
      },
      {
        name: "weak-util",
        currentVersion: "1.0.0",
        wantedVersion: "1.0.0",
        latestVersion: "1.0.0",
        severity: "moderate",
        sourceFiles: ["src/weak.js"],
        testCommand: "node test.mjs",
      },
    ], null, 2),
    "utf8",
  );

  execFileSync("git", ["init", "-b", "main"], { cwd: targetDir, stdio: "ignore" });
  execFileSync("git", ["config", "user.name", "NightProof Test"], { cwd: targetDir, stdio: "ignore" });
  execFileSync("git", ["config", "user.email", "test@nightproof.local"], { cwd: targetDir, stdio: "ignore" });
  execFileSync("git", ["add", "-A"], { cwd: targetDir, stdio: "ignore" });
  execFileSync("git", ["commit", "-m", "init"], { cwd: targetDir, stdio: "ignore" });

  return { targetDir, runsDir };
}

afterEach(() => {
  for (const d of tempDirs.splice(0)) {
    fs.rmSync(d, { recursive: true, force: true });
  }
});

describe("night-shift-workflow end-to-end & crash recovery", () => {
  it("runs all 4 agents, upgrades strong-tested package, honestly refuses weak-tested package, and resumes after simulated SIGKILL with 0 duplicate steps", async () => {
    const { targetDir, runsDir } = createSandboxTarget();
    const shiftId = "shift-e2e-test";

    const first = await runNightShiftWorkflow({
      targetPath: targetDir,
      runsRoot: runsDir,
      shiftId,
      minMutationScore: 0.7,
      tirionDryRun: true,
    });

    expect(first.success).toBe(true);
    expect(first.stats.totalCandidates).toBe(2);
    expect(first.stats.upgraded).toBe(1);
    expect(first.stats.refused).toBe(1);

    const runDir = path.join(runsDir, shiftId);
    const ledger = new HashLedger(runDir, shiftId);
    const eventsBefore = ledger.readEvents();
    expect(HashLedger.verifyChain(eventsBefore).valid).toBe(true);

    // Simulate an unclean crash (different PID, status still running, gatekeeper step pending)
    const state = ledger.loadState()!;
    state.status = "running";
    state.lastPid = 999998;
    ledger.saveStateAtomic(state);

    const resumed = await runNightShiftWorkflow({
      targetPath: targetDir,
      runsRoot: runsDir,
      shiftId,
      resume: true,
      minMutationScore: 0.7,
      tirionDryRun: true,
    });

    expect(resumed.state.crashCount).toBe(1);
    expect(resumed.state.resumeCount).toBe(1);

    const eventsAfter = ledger.readEvents();
    expect(HashLedger.verifyChain(eventsAfter).valid).toBe(true);
    expect(eventsAfter.some((e) => e.kind === "shift.crash_detected")).toBe(true);
    expect(eventsAfter.some((e) => e.kind === "shift.resumed")).toBe(true);
    // Zero duplicate scout or upgrade steps!
    expect(eventsAfter.filter((e) => e.kind === "scout.completed").length).toBe(1);
    expect(eventsAfter.filter((e) => e.kind === "pr.prepared").length).toBe(1);

    const handover = compileHandover(runDir, shiftId);
    expect(handover.chainIntegrity.valid).toBe(true);
    expect(handover.counts.crashesRecovered).toBe(1);
    expect(handover.counts.refused).toBe(1);
    expect(handover.counts.upgraded).toBe(1);
    expect(handover.whatWentWrong.length).toBeGreaterThanOrEqual(2);
  }, 30000);
});
