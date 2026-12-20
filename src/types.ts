export type AgentRole =
  | "ScoutAgent"
  | "MutationProverAgent"
  | "TirionFixerAgent"
  | "GatekeeperAgent"
  | "HandoverReporter"
  | "Orchestrator";

export type EventKind =
  | "shift.started"
  | "shift.resumed"
  | "shift.crash_detected"
  | "shift.completed"
  | "agent.started"
  | "agent.completed"
  | "agent.failed"
  | "scout.completed"
  | "mutation.proved"
  | "mutation.weak"
  | "tirion.invoked"
  | "tirion.succeeded"
  | "tirion.failed"
  | "upgrade.applied"
  | "upgrade.fixed"
  | "upgrade.refused"
  | "upgrade.rolled_back"
  | "gate.passed"
  | "gate.failed"
  | "pr.prepared";

export interface LedgerEvent {
  seq: number;
  timestamp: string;
  shiftId: string;
  agent: AgentRole;
  kind: EventKind;
  packageName?: string;
  stepId?: string;
  message: string;
  data?: Record<string, unknown>;
  prevHash: string;
  hash: string;
}

export interface PackageCandidate {
  name: string;
  currentVersion: string;
  wantedVersion: string;
  latestVersion: string;
  severity: "critical" | "high" | "moderate" | "low" | "none";
  sourceFiles: string[];
  testCommand: string;
}

export interface MutantOutcome {
  id: string;
  file: string;
  line: number;
  operator: string;
  original: string;
  mutated: string;
  status: "killed" | "survived" | "error";
}

export interface MutationProof {
  packageName: string;
  totalMutants: number;
  killed: number;
  survived: number;
  score: number;
  threshold: number;
  passed: boolean;
  outcomes: MutantOutcome[];
}

export interface SonarIssue {
  key: string;
  rule: string;
  severity: string;
  type: string;
  component: string;
  line?: number;
  message: string;
}

export interface SonarGateReport {
  projectKey: string;
  live: boolean;
  status: "OK" | "ERROR" | "WARN" | "UNCONFIGURED";
  openIssues: number;
  issues: SonarIssue[];
  checkedAt: string;
  note?: string;
}

export type StepStatus =
  | "pending"
  | "in_progress"
  | "completed"
  | "failed"
  | "refused"
  | "rolled_back";

export interface PackageWorkRecord {
  candidate: PackageCandidate;
  status: StepStatus;
  completedSteps: string[];
  mutationBefore?: MutationProof;
  mutationAfter?: MutationProof;
  tirionSessions: string[];
  sonarGate?: SonarGateReport;
  branchName?: string;
  prPayloadPath?: string;
  failureReason?: string;
  updatedAt: string;
}

export interface ShiftState {
  shiftId: string;
  targetPath: string;
  startedAt: string;
  updatedAt: string;
  status: "running" | "completed" | "interrupted";
  lastPid: number;
  crashCount: number;
  resumeCount: number;
  crashEvents: Array<{
    detectedAt: string;
    previousPid: number;
    resumedAt: string;
    lastCompletedStep: string;
  }>;
  candidates: PackageCandidate[];
  work: Record<string, PackageWorkRecord>;
  completedStepKeys: string[];
  sonarBaseline?: SonarGateReport;
}

export interface ShiftRunOptions {
  targetPath: string;
  runsRoot: string;
  shiftId?: string;
  resume?: boolean;
  sonarProjectKey?: string;
  sonarToken?: string;
  minMutationScore?: number;
  durationHours?: number;
  tirionDryRun?: boolean;
  stepDelayMs?: number;
  patrolIntervalMs?: number;
}
