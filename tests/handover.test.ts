import { describe, it, expect } from "vitest";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { compileHandover } from "../src/report/handover-compiler.js";
import { renderMorningDigestMarkdown, renderVoiceBriefingScript } from "../src/report/digest-renderer.js";
import { renderCrashComicSvg } from "../src/report/comic-renderer.js";
import { HashLedger } from "../src/ledger/hash-ledger.js";

describe("Handover Morning Report", () => {
  it("compiles handover, renders markdown, voice briefing and comic SVG without error", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "handover-test-"));
    const ledger = new HashLedger(tmpDir, "shift-test-123");

    ledger.saveStateAtomic({
      shiftId: "shift-test-123",
      targetPath: "/workspace/nightproof",
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "completed",
      lastPid: 1234,
      crashCount: 1,
      resumeCount: 1,
      crashEvents: [
        {
          detectedAt: new Date().toISOString(),
          previousPid: 1000,
          resumedAt: new Date().toISOString(),
          lastCompletedStep: "scout_done",
        },
      ],
      candidates: [
        {
          name: "lodash",
          currentVersion: "4.17.20",
          wantedVersion: "4.17.21",
          latestVersion: "4.17.21",
          severity: "low",
          sourceFiles: ["package.json"],
          testCommand: "npm test",
        },
      ],
      work: {
        lodash: {
          candidate: {
            name: "lodash",
            currentVersion: "4.17.20",
            wantedVersion: "4.17.21",
            latestVersion: "4.17.21",
            severity: "low",
            sourceFiles: ["package.json"],
            testCommand: "npm test",
          },
          status: "completed",
          completedSteps: ["audit", "mutate", "upgrade"],
          mutationAfter: {
            packageName: "lodash",
            totalMutants: 10,
            killed: 9,
            survived: 1,
            score: 90,
            threshold: 80,
            passed: true,
            outcomes: [],
          },
          tirionSessions: [],
          sonarGate: {
            projectKey: "nightproof",
            live: false,
            status: "OK",
            openIssues: 0,
            issues: [],
            checkedAt: new Date().toISOString(),
          },
          branchName: "nightproof/lodash-4.17.21",
          updatedAt: new Date().toISOString(),
        },
      },
      completedStepKeys: [],
    });

    ledger.append({
      agent: "ScoutAgent",
      kind: "shift.started",
      message: "Shift started",
    });

    ledger.append({
      agent: "Orchestrator",
      kind: "shift.crash_detected",
      message: "Crash detected on PID 1000",
    });

    ledger.append({
      agent: "Orchestrator",
      kind: "shift.resumed",
      message: "Resumed successfully",
    });

    const summary = compileHandover(tmpDir, "shift-test-123");
    expect(summary.shiftId).toBe("shift-test-123");
    expect(summary.counts.totalCandidates).toBe(1);
    expect(summary.trustScore).toBeGreaterThan(0);
    expect(summary.chainIntegrity.valid).toBe(true);

    const md = renderMorningDigestMarkdown(summary);
    expect(md).toContain("Handover Morning Report");

    const voice = renderVoiceBriefingScript(summary);
    expect(voice).toContain("NightProof handover");
    expect(voice).not.toContain("/workspace");

    const svg = renderCrashComicSvg(summary);
    expect(svg).toContain("<svg");
    expect(svg).toContain("01 / THE NIGHT SHIFT");
  });
});
