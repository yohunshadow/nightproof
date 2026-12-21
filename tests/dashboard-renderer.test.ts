import { describe, expect, it } from "vitest";
import { renderHandoverDashboardHtml } from "../src/report/dashboard-renderer.js";
import { renderCrashComicSvg } from "../src/report/comic-renderer.js";
import { renderMorningDigestMarkdown, renderVoiceBriefingScript } from "../src/report/digest-renderer.js";
import type { HandoverSummary } from "../src/report/handover-compiler.js";

function sampleSummary(): HandoverSummary {
  return {
    shiftId: "shift-demo-001",
    targetPath: "/workspace/nightproof-target",
    startedAt: "2026-12-20T16:00:00.000Z",
    updatedAt: "2026-12-20T22:15:00.000Z",
    durationSec: 22500,
    status: "completed",
    chainIntegrity: { valid: true, checkedCount: 14 },
    trustScore: 92,
    trustBreakdown: { mutationProofPts: 37, sonarGatePts: 35, ledgerIntegrityPts: 20 },
    counts: {
      totalCandidates: 3,
      upgraded: 2,
      fixedByTirion: 1,
      refused: 1,
      rolledBack: 0,
      crashesRecovered: 1,
      tirionSessions: 2,
      totalEvents: 14,
    },
    sonarStatus: "OK",
    openSonarIssues: 0,
    crashEvents: [
      {
        detectedAt: "2026-12-20T18:30:00.000Z",
        previousPid: 42100,
        resumedAt: "2026-12-20T18:30:05.000Z",
        lastCompletedStep: "pkg:ms:gatekeeper",
      },
    ],
    timeline: [
      {
        seq: 1,
        timestamp: "2026-12-20T16:00:00.000Z",
        agent: "Orchestrator",
        kind: "shift.started",
        message: "Started shift",
        isCrash: false,
        isResume: false,
        isFailure: false,
      },
      {
        seq: 2,
        timestamp: "2026-12-20T18:30:00.000Z",
        agent: "Orchestrator",
        kind: "shift.crash_detected",
        message: "Detected SIGKILL of PID 42100",
        isCrash: true,
        isResume: false,
        isFailure: true,
      },
      {
        seq: 3,
        timestamp: "2026-12-20T18:30:05.000Z",
        agent: "Orchestrator",
        kind: "shift.resumed",
        message: "Resumed from checkpoint with 0 duplicates",
        isCrash: false,
        isResume: true,
        isFailure: false,
      },
    ],
    needsYou: [
      {
        packageName: "ms",
        fromVersion: "2.1.2",
        toVersion: "2.1.3",
        decision: "draft_pr_ready",
        mutationScore: 0.9,
        killed: 9,
        totalMutants: 10,
        sonarStatus: "OK",
        branchName: "nightproof/upgrade-ms-2.1.3",
        reason: "All tests, mutation proof (90%), and SonarQube gate passed.",
        reviewCommand: "git checkout nightproof/upgrade-ms-2.1.3 && npm test",
      },
      {
        packageName: "tax-calc",
        fromVersion: "1.0.0",
        toVersion: "2.0.0",
        decision: "honestly_refused",
        mutationScore: 0.25,
        killed: 2,
        totalMutants: 8,
        sonarStatus: "OK",
        reason: "Mutation kill rate 25% below 70% threshold after Tirion test retry.",
        reviewCommand: "npm test -- src/tax-engine.js",
      },
    ],
    whatWentWrong: [
      {
        seq: 2,
        timestamp: "2026-12-20T18:30:00.000Z",
        category: "crash",
        title: "Unclean process crash (PID 42100)",
        detail: "Recovered cleanly from checkpoint after pkg:ms:gatekeeper with 0 duplicate steps.",
      },
      {
        seq: 9,
        timestamp: "2026-12-20T19:10:00.000Z",
        category: "refusal",
        packageName: "tax-calc",
        title: "Honestly refused upgrade for tax-calc",
        detail: "Mutation kill rate 25% < 70% threshold.",
      },
    ],
  };
}

describe("handover renderers", () => {
  it("renders self-contained dark editorial dashboard HTML with all required sections", () => {
    const summary = sampleSummary();
    const comic = renderCrashComicSvg(summary);
    const voice = renderVoiceBriefingScript(summary);
    const md = renderMorningDigestMarkdown(summary);
    const html = renderHandoverDashboardHtml(summary, voice, comic, "voice-briefing.wav");

    expect(comic).toContain("<svg");
    expect(comic).toContain("42100");
    expect(voice).toContain("demo zero zero one");
    expect(voice).not.toContain("/workspace");
    expect(md).toContain("What Went Wrong");
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("THE HANDOVER");
    expect(html).toContain("What Went Wrong");
    expect(html).toContain("Needs You");
    expect(html).toContain("speechSynthesis");
    expect(html).toContain("voice-briefing.wav");
    expect(html).toContain('id="np-voice-audio"');
    expect(html).toContain('id="np-voice-seek"');
    expect(renderHandoverDashboardHtml(summary, voice, comic)).toContain('src="./voice-briefing.mp3"');
    expect(html).toContain("nightproof/upgrade-ms-2.1.3");
  });
});

describe("natural spoken voice briefing", () => {
  it("is deterministic, conversational, and free of paths or symbols", () => {
    const summary = sampleSummary();
    const a = renderVoiceBriefingScript(summary);
    const b = renderVoiceBriefingScript(summary);
    expect(a).toBe(b);
    expect(a.startsWith("Good morning.")).toBe(true);
    expect(a).not.toMatch(/[\/<>|]/);
    expect(a).toContain("M S");
    expect(a).toContain("tax calc");
    expect(a).toContain("recovered cleanly");
    expect(a).toContain("held back one upgrade");
  });
});
