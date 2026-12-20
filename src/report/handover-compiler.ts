import fs from "node:fs";
import path from "node:path";
import { HashLedger } from "../ledger/hash-ledger.js";
import type { AgentRole, EventKind, ShiftState } from "../types.js";

export interface HandoverTimelineItem {
  seq: number;
  timestamp: string;
  agent: AgentRole;
  kind: EventKind;
  packageName?: string;
  message: string;
  isCrash: boolean;
  isResume: boolean;
  isFailure: boolean;
}

export interface NeedsYouItem {
  packageName: string;
  fromVersion: string;
  toVersion: string;
  decision: "draft_pr_ready" | "honestly_refused" | "rolled_back";
  mutationScore: number;
  killed: number;
  totalMutants: number;
  sonarStatus: string;
  branchName?: string;
  reason: string;
  reviewCommand: string;
}

export interface WhatWentWrongItem {
  seq: number;
  timestamp: string;
  category: "crash" | "refusal" | "rollback" | "tirion_failure" | "gate_failure";
  packageName?: string;
  title: string;
  detail: string;
}

export interface HandoverSummary {
  shiftId: string;
  targetPath: string;
  startedAt: string;
  updatedAt: string;
  durationSec: number;
  status: string;
  chainIntegrity: {
    valid: boolean;
    checkedCount: number;
    brokenAtSeq?: number;
    reason?: string;
  };
  trustScore: number;
  trustBreakdown: {
    mutationProofPts: number;
    sonarGatePts: number;
    ledgerIntegrityPts: number;
  };
  counts: {
    totalCandidates: number;
    upgraded: number;
    fixedByTirion: number;
    refused: number;
    rolledBack: number;
    crashesRecovered: number;
    tirionSessions: number;
    totalEvents: number;
  };
  sonarStatus: string;
  openSonarIssues: number;
  timeline: HandoverTimelineItem[];
  needsYou: NeedsYouItem[];
  whatWentWrong: WhatWentWrongItem[];
  crashEvents: ShiftState["crashEvents"];
}

export function compileHandover(runDir: string, shiftId: string): HandoverSummary {
  const ledger = new HashLedger(runDir, shiftId);
  const events = ledger.readEvents();
  const state = ledger.loadState() || {
    shiftId,
    targetPath: "",
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: "completed",
    lastPid: process.pid,
    crashCount: 0,
    resumeCount: 0,
    crashEvents: [],
    candidates: [],
    work: {},
    completedStepKeys: [],
  };

  const chainIntegrity = HashLedger.verifyChain(events);

  // Compute durationSec
  const startedMs = new Date(state.startedAt || Date.now()).getTime();
  const updatedMs = new Date(state.updatedAt || Date.now()).getTime();
  const durationSec = Math.max(0, Math.round((updatedMs - startedMs) / 1000));

  // Timeline
  const timeline: HandoverTimelineItem[] = events.map((ev) => {
    const isCrash = ev.kind === "shift.crash_detected";
    const isResume = ev.kind === "shift.resumed";
    const isFailure =
      ev.kind === "agent.failed" ||
      ev.kind === "tirion.failed" ||
      ev.kind === "upgrade.refused" ||
      ev.kind === "upgrade.rolled_back" ||
      ev.kind === "gate.failed";

    return {
      seq: ev.seq,
      timestamp: ev.timestamp,
      agent: ev.agent,
      kind: ev.kind,
      packageName: ev.packageName,
      message: ev.message,
      isCrash,
      isResume,
      isFailure,
    };
  });

  // What went wrong
  const whatWentWrong: WhatWentWrongItem[] = [];
  for (const ev of events) {
    if (ev.kind === "shift.crash_detected") {
      whatWentWrong.push({
        seq: ev.seq,
        timestamp: ev.timestamp,
        category: "crash",
        packageName: ev.packageName,
        title: `Process Crash Detected`,
        detail: ev.message,
      });
    } else if (ev.kind === "upgrade.refused") {
      whatWentWrong.push({
        seq: ev.seq,
        timestamp: ev.timestamp,
        category: "refusal",
        packageName: ev.packageName,
        title: `Upgrade Refused`,
        detail: ev.message,
      });
    } else if (ev.kind === "upgrade.rolled_back") {
      whatWentWrong.push({
        seq: ev.seq,
        timestamp: ev.timestamp,
        category: "rollback",
        packageName: ev.packageName,
        title: `Upgrade Rolled Back`,
        detail: ev.message,
      });
    } else if (ev.kind === "tirion.failed") {
      whatWentWrong.push({
        seq: ev.seq,
        timestamp: ev.timestamp,
        category: "tirion_failure",
        packageName: ev.packageName,
        title: `Tirion Fix Failed`,
        detail: ev.message,
      });
    } else if (ev.kind === "gate.failed") {
      whatWentWrong.push({
        seq: ev.seq,
        timestamp: ev.timestamp,
        category: "gate_failure",
        packageName: ev.packageName,
        title: `SonarQube Gate Failed`,
        detail: ev.message,
      });
    }
  }

  // Counts & stats
  let totalCandidates = state.candidates ? state.candidates.length : 0;
  let upgraded = 0;
  let fixedByTirion = 0;
  let refused = 0;
  let rolledBack = 0;
  let tirionSessions = 0;

  const workEntries = Object.values(state.work || {});
  for (const w of workEntries) {
    if (w.tirionSessions && w.tirionSessions.length > 0) {
      tirionSessions += w.tirionSessions.length;
    }
    if (w.status === "completed") {
      upgraded++;
      // If upgraded and had tirion sessions or upgrade.fixed event
      const hadTirion = events.some(
        (e) => e.packageName === w.candidate.name && (e.kind === "upgrade.fixed" || e.kind === "tirion.succeeded")
      );
      if (hadTirion) {
        fixedByTirion++;
      }
    } else if (w.status === "refused") {
      refused++;
    } else if (w.status === "rolled_back") {
      rolledBack++;
    }
  }

  // If candidates array is empty but work exists, count candidates from work
  if (totalCandidates === 0 && workEntries.length > 0) {
    totalCandidates = workEntries.length;
  }

  const crashesRecovered = state.crashEvents ? state.crashEvents.length : 0;

  // Sonar status & open issues
  let sonarStatus = "UNCONFIGURED";
  let openSonarIssues = 0;
  // Look at latest gate report or baseline
  for (const w of workEntries) {
    if (w.sonarGate) {
      sonarStatus = w.sonarGate.status;
      openSonarIssues = w.sonarGate.openIssues;
    }
  }
  if (sonarStatus === "UNCONFIGURED" && state.sonarBaseline) {
    sonarStatus = state.sonarBaseline.status;
    openSonarIssues = state.sonarBaseline.openIssues;
  }

  // Needs you items
  const needsYou: NeedsYouItem[] = [];
  for (const w of workEntries) {
    if (w.status === "completed" || w.status === "refused" || w.status === "rolled_back") {
      let decision: "draft_pr_ready" | "honestly_refused" | "rolled_back" = "draft_pr_ready";
      if (w.status === "refused") decision = "honestly_refused";
      else if (w.status === "rolled_back") decision = "rolled_back";

      const rawMutationScore = w.mutationAfter?.score ?? w.mutationBefore?.score ?? 0;
      const mutationScore = rawMutationScore <= 1 ? Math.round(rawMutationScore * 100) : Math.round(rawMutationScore);
      const killed = w.mutationAfter?.killed ?? w.mutationBefore?.killed ?? 0;
      const totalMutants = w.mutationAfter?.totalMutants ?? w.mutationBefore?.totalMutants ?? 0;
      const sStatus = w.sonarGate?.status ?? sonarStatus;
      const branchName = w.branchName;
      const reason = w.failureReason || (w.status === "completed" ? "Successfully verified with mutation testing & SonarQube." : "Upgrade refused or rolled back safely.");
      
      let reviewCommand = "";
      if (branchName) {
        reviewCommand = `git checkout ${branchName} && npm test`;
      } else {
        reviewCommand = `git status`;
      }

      needsYou.push({
        packageName: w.candidate.name,
        fromVersion: w.candidate.currentVersion,
        toVersion: w.candidate.wantedVersion,
        decision,
        mutationScore,
        killed,
        totalMutants,
        sonarStatus: sStatus,
        branchName,
        reason,
        reviewCommand,
      });
    }
  }

  // Trust score calculation (0..100)
  // - up to 45 pts from average mutation kill rate of proved packages
  let mutationProofPts = 0;
  const provedScores: number[] = [];
  for (const w of workEntries) {
    const score = w.mutationAfter?.score ?? w.mutationBefore?.score;
    if (score !== undefined) {
      provedScores.push(score);
    }
  }
  if (provedScores.length > 0) {
    const avgScore = provedScores.reduce((a, b) => a + b, 0) / provedScores.length;
    // Normalize score whether expressed as 0..1 ratio or 0..100 percentage (45 pts max)
    const normalizedScore = avgScore <= 1 ? avgScore : avgScore / 100;
    mutationProofPts = Math.round(normalizedScore * 45);
  } else if (totalCandidates === 0) {
    // If no candidates, give baseline credit or 0
    mutationProofPts = 0;
  }

  // - up to 35 pts from SonarQube gate (35 if OK, 20 if UNCONFIGURED with 0 open issues, 0 if ERROR)
  let sonarGatePts = 0;
  if (sonarStatus === "OK") {
    sonarGatePts = 35;
  } else if (sonarStatus === "UNCONFIGURED" && openSonarIssues === 0) {
    sonarGatePts = 20;
  } else if (sonarStatus === "WARN") {
    sonarGatePts = 25;
  } else {
    sonarGatePts = 0;
  }

  // - 20 pts if chainIntegrity.valid is true
  let ledgerIntegrityPts = chainIntegrity.valid ? 20 : 0;

  const trustScore = Math.min(100, Math.max(0, mutationProofPts + sonarGatePts + ledgerIntegrityPts));

  return {
    shiftId,
    targetPath: state.targetPath || runDir,
    startedAt: state.startedAt,
    updatedAt: state.updatedAt,
    durationSec,
    status: state.status,
    chainIntegrity,
    trustScore,
    trustBreakdown: {
      mutationProofPts,
      sonarGatePts,
      ledgerIntegrityPts,
    },
    counts: {
      totalCandidates,
      upgraded,
      fixedByTirion,
      refused,
      rolledBack,
      crashesRecovered,
      tirionSessions,
      totalEvents: events.length,
    },
    sonarStatus,
    openSonarIssues,
    timeline,
    needsYou,
    whatWentWrong,
    crashEvents: state.crashEvents || [],
  };
}
