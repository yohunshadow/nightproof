import type { HandoverSummary, HandoverTimelineItem } from "../handover-compiler.js";

/**
 * Bloub animation states used by the crew panel. These are a subset of the
 * flat BloubBot StateId values (@meowsora/bloub, MIT entry).
 */
export type CrewAvatarState = "idle" | "thinking" | "notify" | "alert" | "sleep";

export interface CrewStep {
  state: CrewAvatarState;
  /** Short human label shown under the avatar while this step is displayed. */
  label: string;
  /** Ledger seq that caused this step, if any. */
  seq?: number;
}

export interface CrewMember {
  agent: string;
  name: string;
  duty: string;
  shape: string;
  color: string;
  events: number;
  outcome: "succeeded" | "failed" | "working" | "idle";
  outcomeLabel: string;
  finalState: CrewAvatarState;
  stats: { label: string; value: string }[];
  /** Ordered states the agent went through, derived from its ledger events. */
  story: CrewStep[];
}

interface Look {
  name: string;
  duty: string;
  shape: string;
  color: string;
}

const LOOKS: Record<string, Look> = {
  Orchestrator: { name: "Orchestrator", duty: "Runs the shift, checkpoints and patrols", shape: "hexagon", color: "#f1efe9" },
  ScoutAgent: { name: "Scout", duty: "Finds outdated dependencies", shape: "circle", color: "#38bdf8" },
  MutationProverAgent: { name: "Mutation Prover", duty: "Checks the tests actually catch bugs", shape: "diamond", color: "#a78bfa" },
  TirionFixerAgent: { name: "Tirion Fixer", duty: "Applies upgrades, calls Tirion on breakage", shape: "squircle", color: "#f59e0b" },
  GatekeeperAgent: { name: "Sonar Gatekeeper", duty: "Enforces the SonarQube gate, drafts PRs", shape: "ghost", color: "#10b981" },
  HandoverReporter: { name: "Handover Reporter", duty: "Writes the morning report", shape: "pebble", color: "#9aa3b2" },
};

const ORDER = ["Orchestrator", "ScoutAgent", "MutationProverAgent", "TirionFixerAgent", "GatekeeperAgent", "HandoverReporter"];

const FAILURE_KINDS = new Set(["agent.failed", "tirion.failed", "upgrade.refused", "upgrade.rolled_back", "gate.failed"]);
const SUCCESS_KINDS = new Set([
  "agent.completed",
  "scout.completed",
  "mutation.proved",
  "tirion.succeeded",
  "upgrade.applied",
  "upgrade.fixed",
  "gate.passed",
  "pr.prepared",
  "shift.completed",
]);

function plural(n: number, one: string, many = one + "s"): string {
  return n + " " + (n === 1 ? one : many);
}

function pkg(ev: HandoverTimelineItem): string {
  if (ev.packageName) return ev.packageName;
  const m = /\b(?:for|of)\s+([@\w./-]+?)(?:\s+(?:from|to|upgrade)\b|[.,:]|\s*$)/.exec(ev.message);
  return m ? m[1] : "";
}

function withPkg(label: string, ev: HandoverTimelineItem): string {
  const p = pkg(ev);
  return p ? label + " " + p : label;
}

function patrolNumber(ev: HandoverTimelineItem): string | null {
  const m = /patrol cycle #(\d+)/i.exec(ev.message);
  return m ? m[1] : null;
}

/** Map one ledger event to the avatar state it puts the agent in (null = no change). */
function stepFor(ev: HandoverTimelineItem): CrewStep | null {
  const s = (state: CrewAvatarState, label: string): CrewStep => ({ state, label, seq: ev.seq });
  if (FAILURE_KINDS.has(ev.kind)) {
    if (ev.kind === "upgrade.refused") return s("alert", withPkg("Refused", ev));
    if (ev.kind === "upgrade.rolled_back") return s("alert", withPkg("Rolled back", ev));
    if (ev.kind === "gate.failed") return s("alert", withPkg("Gate failed for", ev).replace(/ for$/, ""));
    if (ev.kind === "tirion.failed") return s("alert", withPkg("Tirion failed on", ev).replace(/ on$/, ""));
    return s("alert", "Failed");
  }
  switch (ev.kind) {
    case "shift.started":
      return s("idle", "Shift started");
    case "shift.resumed":
      return s("idle", "Resumed after crash");
    case "shift.crash_detected":
      return s("alert", "Crash detected");
    case "shift.completed":
      return s("notify", "Shift complete");
    case "agent.started":
      return s("thinking", withPkg("Working on", ev).replace(/ on$/, ""));
    case "tirion.invoked":
      return s("thinking", ev.agent === "MutationProverAgent" ? withPkg("Tirion writing tests for", ev) : withPkg("Tirion fixing", ev));
    case "mutation.weak":
      return s("thinking", withPkg("Weak tests found in", ev));
    case "scout.completed": {
      const m = /found (\d+) candidate/.exec(ev.message);
      return s("notify", m ? "Found " + plural(Number(m[1]), "candidate") : "Scan complete");
    }
    case "mutation.proved":
      return s("notify", withPkg("Proved", ev));
    case "tirion.succeeded":
      return s("notify", withPkg("Tirion fixed", ev));
    case "upgrade.fixed":
      return s("notify", withPkg("Fixed", ev));
    case "upgrade.applied":
      return s("notify", withPkg("Upgraded", ev));
    case "gate.passed":
      return s("notify", withPkg("Gate passed for", ev));
    case "pr.prepared":
      return s("notify", withPkg("Draft PR ready for", ev));
    case "agent.completed": {
      const patrol = patrolNumber(ev);
      if (patrol) return s("notify", "Patrol #" + patrol + " done");
      return null;
    }
    default:
      return null;
  }
}

function statsFor(agent: string, evs: HandoverTimelineItem[], summary: HandoverSummary): { label: string; value: string }[] {
  const count = (k: string) => evs.filter((e) => e.kind === k).length;
  const out: { label: string; value: string }[] = [];
  switch (agent) {
    case "ScoutAgent": {
      const scans = evs.filter((e) => e.kind === "scout.completed");
      out.push({ label: "Scans", value: String(scans.length) });
      const last = scans[scans.length - 1];
      const m = last ? /found (\d+) candidate/.exec(last.message) : null;
      if (m) out.push({ label: "Candidates", value: m[1] });
      break;
    }
    case "MutationProverAgent":
      out.push({ label: "Proved", value: String(count("mutation.proved")) });
      out.push({ label: "Weak runs", value: String(count("mutation.weak")) });
      break;
    case "TirionFixerAgent":
      out.push({ label: "Upgraded", value: String(count("upgrade.applied") + count("upgrade.fixed")) });
      out.push({ label: "Tirion fixes", value: String(count("tirion.succeeded")) });
      break;
    case "GatekeeperAgent":
      out.push({ label: "Gates passed", value: String(count("gate.passed")) });
      out.push({ label: "Draft PRs", value: String(count("pr.prepared")) });
      break;
    case "Orchestrator": {
      const patrols = evs
        .map((e) => patrolNumber(e))
        .filter((n): n is string => n !== null)
        .map(Number);
      const pc = patrols.length ? Math.max(...patrols) : 0;
      out.push({ label: pc === 1 ? "Patrol cycle" : "Patrol cycles", value: String(pc) });
      out.push({ label: "Crashes", value: String(summary.counts.crashesRecovered) });
      break;
    }
    default:
      out.push({ label: "Events", value: String(evs.length) });
  }
  const failures = evs.filter((e) => FAILURE_KINDS.has(e.kind)).length;
  if (failures > 0) out.push({ label: "Failures", value: String(failures) });
  return out;
}

export function buildCrew(summary: HandoverSummary): CrewMember[] {
  const shiftDone = summary.status === "completed" || summary.timeline.some((e) => e.kind === "shift.completed");
  const agents: string[] = [];
  for (const ev of summary.timeline) if (!agents.includes(ev.agent)) agents.push(ev.agent);
  agents.sort((a, b) => {
    const ia = ORDER.indexOf(a);
    const ib = ORDER.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  return agents.map((agent) => {
    const evs = summary.timeline.filter((e) => e.agent === agent);
    const look = LOOKS[agent] ?? { name: agent, duty: "Crew member", shape: "pebble", color: "#9aa3b2" };

    const story: CrewStep[] = [];
    for (const ev of evs) {
      const step = stepFor(ev);
      if (!step) continue;
      const prev = story[story.length - 1];
      if (prev && prev.state === step.state && prev.label === step.label) continue;
      story.push(step);
    }

    // Outcome: walk backwards to the last decisive event.
    let outcome: CrewMember["outcome"] = "idle";
    let decisive: HandoverTimelineItem | undefined;
    for (let i = evs.length - 1; i >= 0; i--) {
      const ev = evs[i];
      if (FAILURE_KINDS.has(ev.kind)) {
        outcome = "failed";
        decisive = ev;
        break;
      }
      if (SUCCESS_KINDS.has(ev.kind)) {
        outcome = "succeeded";
        decisive = ev;
        break;
      }
    }
    if (outcome === "idle" && evs.length > 0 && !shiftDone) outcome = "working";

    let finalState: CrewAvatarState;
    if (outcome === "failed") finalState = "alert";
    else if (outcome === "working") finalState = "thinking";
    else if (outcome === "succeeded") finalState = "notify";
    else finalState = shiftDone ? "sleep" : "idle";

    if (!story.some((st) => st.state === "idle")) story.unshift({ state: "idle", label: "Idle, eyes follow your cursor" });
  if (shiftDone && outcome !== "failed") story.push({ state: "sleep", label: "Off duty, shift over" });

    let outcomeLabel: string;
    if (outcome === "failed") outcomeLabel = decisive ? (stepFor(decisive)?.label ?? "Failed") : "Failed";
    else if (outcome === "working") outcomeLabel = "Still working";
    else if (outcome === "succeeded") outcomeLabel = shiftDone ? "Done for the night" : "Last task done";
    else outcomeLabel = "Idle";

    return {
      agent,
      name: look.name,
      duty: look.duty,
      shape: look.shape,
      color: look.color,
      events: evs.length,
      outcome,
      outcomeLabel,
      finalState,
      stats: statsFor(agent, evs, summary),
      story,
    };
  });
}
