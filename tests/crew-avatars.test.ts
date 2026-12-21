import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { compileHandover, type HandoverSummary, type HandoverTimelineItem } from "../src/report/handover-compiler.js";
import { buildCrew } from "../src/report/crew/crew-model.js";
import { renderHandoverDashboardHtml } from "../src/report/dashboard-renderer.js";

function ev(seq: number, agent: HandoverTimelineItem["agent"], kind: HandoverTimelineItem["kind"], message: string): HandoverTimelineItem {
  return {
    seq,
    timestamp: "2026-12-20T17:00:00.000Z",
    agent,
    kind,
    message,
    isCrash: kind === "shift.crash_detected",
    isResume: kind === "shift.resumed",
    isFailure: ["agent.failed", "tirion.failed", "upgrade.refused", "upgrade.rolled_back", "gate.failed"].includes(kind),
  };
}

function summaryWith(timeline: HandoverTimelineItem[], status = "completed"): HandoverSummary {
  return {
    shiftId: "shift-test",
    targetPath: "/tmp/target",
    startedAt: "2026-12-20T17:00:00.000Z",
    updatedAt: "2026-12-20T23:00:00.000Z",
    durationSec: 21600,
    status,
    chainIntegrity: { valid: true, checkedCount: timeline.length },
    trustScore: 100,
    trustBreakdown: { mutationProofPts: 45, sonarGatePts: 35, ledgerIntegrityPts: 20 },
    counts: {
      totalCandidates: 2,
      upgraded: 1,
      fixedByTirion: 0,
      refused: 1,
      rolledBack: 0,
      crashesRecovered: 0,
      tirionSessions: 0,
      totalEvents: timeline.length,
    },
    sonarStatus: "OK",
    openSonarIssues: 0,
    crashEvents: [],
    timeline,
    needsYou: [],
    whatWentWrong: [],
  };
}

describe("night crew Bloub avatars", () => {
  it("derives one crew member per agent in the overnight ledger with final states from real outcomes", () => {
    const runDir = path.resolve("runs/shift-overnight-001");
    if (!fs.existsSync(runDir)) return;
    const crew = buildCrew(compileHandover(runDir, "shift-overnight-001"));
    expect(crew.map((m) => m.agent)).toEqual([
      "Orchestrator",
      "ScoutAgent",
      "MutationProverAgent",
      "TirionFixerAgent",
      "GatekeeperAgent",
    ]);
    for (const m of crew) {
      expect(m.outcome).toBe("succeeded");
      expect(m.finalState).toBe("notify");
      expect(m.story[0].state).toBe("idle");
      expect(m.story[m.story.length - 1].state).toBe("sleep");
    }
    const orchestrator = crew.find((m) => m.agent === "Orchestrator")!;
    expect(orchestrator.stats).toContainEqual({ label: "Patrol cycle", value: "1" });
  });

  it("shows alert for an agent whose last decisive event is a refusal, rollback or failure", () => {
    const crew = buildCrew(
      summaryWith([
        ev(1, "Orchestrator", "shift.started", "Started"),
        ev(2, "GatekeeperAgent", "agent.started", "Running gatekeeper agent validation for left-pad"),
        ev(3, "GatekeeperAgent", "gate.failed", "SonarQube gate failed for left-pad"),
        ev(4, "TirionFixerAgent", "agent.started", "Running fixer agent for upgrade of chalk"),
        ev(5, "TirionFixerAgent", "upgrade.refused", "Upgrade refused for chalk"),
        ev(6, "Orchestrator", "shift.completed", "Shift completed"),
      ]),
    );
    const gate = crew.find((m) => m.agent === "GatekeeperAgent")!;
    const fixer = crew.find((m) => m.agent === "TirionFixerAgent")!;
    expect(gate.finalState).toBe("alert");
    expect(gate.outcome).toBe("failed");
    expect(fixer.finalState).toBe("alert");
    expect(fixer.story.some((s) => s.state === "alert" && /Refused/.test(s.label))).toBe(true);
  });

  it("shows thinking for an agent still working while the shift is running", () => {
    const crew = buildCrew(
      summaryWith(
        [ev(1, "Orchestrator", "shift.started", "Started"), ev(2, "ScoutAgent", "agent.started", "Starting scout agent")],
        "running",
      ),
    );
    expect(crew.find((m) => m.agent === "ScoutAgent")!.finalState).toBe("thinking");
  });

  it("inlines a self-contained MIT-only Bloub bundle and renders deterministically", () => {
    const summary = summaryWith([
      ev(1, "Orchestrator", "shift.started", "Started"),
      ev(2, "ScoutAgent", "agent.started", "Starting scout agent"),
      ev(3, "ScoutAgent", "scout.completed", "Scout completed: found 3 candidate packages. Sonar status: OK"),
      ev(4, "Orchestrator", "shift.completed", "Shift completed"),
    ]);
    const a = renderHandoverDashboardHtml(summary, "voice", "<svg></svg>");
    const b = renderHandoverDashboardHtml(summary, "voice", "<svg></svg>");
    expect(a).toBe(b);
    expect(a).toContain('id="night-crew"');
    expect(a).toContain('id="np-crew-data"');
    expect(a).toContain("@meowsora/bloub");
    expect(a).not.toMatch(/<script[^>]+src=/i);
    expect(a).not.toMatch(/plush\//i);
    expect(a).not.toMatch(/character=/);
    expect(a).not.toMatch(/data:image\/webp/);
    const bundle = fs.readFileSync("src/report/crew/crew-bundle.js", "utf8");
    expect(bundle).not.toMatch(/<\/script/i);
    const meta = JSON.parse(fs.readFileSync("src/report/crew/crew-bundle.meta.json", "utf8")) as { inputs: string[] };
    expect(meta.inputs.some((f) => /plush/i.test(f))).toBe(false);
  });
});
