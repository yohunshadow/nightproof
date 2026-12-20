import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { HashLedger } from "../src/ledger/hash-ledger.js";
import { fetchSonarGateReport } from "../src/sonar/sonar-client.js";
import type { ShiftState } from "../src/types.js";

describe("HashLedger", () => {
  let tmpDir: string;
  let ledger: HashLedger;
  const shiftId = "shift-test-123";

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "nightproof-test-"));
    ledger = new HashLedger(tmpDir, shiftId);
  });

  afterEach(() => {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  });

  it("appends events with correct sequential seq, prevHash, and hash", () => {
    const ev1 = ledger.append({
      agent: "Orchestrator",
      kind: "shift.started",
      message: "Shift started",
    });

    expect(ev1.seq).toBe(1);
    expect(ev1.prevHash).toBe("GENESIS");
    expect(ev1.shiftId).toBe(shiftId);
    expect(ev1.hash).toBeDefined();

    const ev2 = ledger.append({
      agent: "ScoutAgent",
      kind: "scout.completed",
      packageName: "lodash",
      message: "Scout completed",
    });

    expect(ev2.seq).toBe(2);
    expect(ev2.prevHash).toBe(ev1.hash);
    expect(ev2.packageName).toBe("lodash");

    const events = ledger.readEvents();
    expect(events).toHaveLength(2);
    expect(events[0].hash).toBe(ev1.hash);
    expect(events[1].hash).toBe(ev2.hash);

    const verification = HashLedger.verifyChain(events);
    expect(verification.valid).toBe(true);
    expect(verification.checkedCount).toBe(2);
  });

  it("detects tampered event chain", () => {
    ledger.append({
      agent: "Orchestrator",
      kind: "shift.started",
      message: "Shift started",
    });
    ledger.append({
      agent: "ScoutAgent",
      kind: "scout.completed",
      message: "Scout completed",
    });

    const events = ledger.readEvents();
    // Tamper with message of first event
    events[0].message = "Tampered message";

    const verification = HashLedger.verifyChain(events);
    expect(verification.valid).toBe(false);
    expect(verification.brokenAtSeq).toBe(1);
  });

  it("saves and loads state atomically", () => {
    const initialState: ShiftState = {
      shiftId,
      targetPath: "/workspace/project",
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "running",
      lastPid: process.pid,
      crashCount: 0,
      resumeCount: 0,
      crashEvents: [],
      candidates: [],
      work: {},
      completedStepKeys: [],
    };

    ledger.saveStateAtomic(initialState);
    const loaded = ledger.loadState();
    expect(loaded).not.toBeNull();
    expect(loaded?.shiftId).toBe(shiftId);
    expect(loaded?.status).toBe("running");
  });
});

describe("SonarClient", () => {
  it("returns unconfigured report when projectKey is missing", async () => {
    const report = await fetchSonarGateReport({ projectKey: "" });
    expect(report.status).toBe("UNCONFIGURED");
    expect(report.live).toBe(false);
    expect(report.projectKey).toBe("unconfigured");
  });

  it("fetches mock SonarGateReport successfully using custom fetchImpl", async () => {
    const mockFetch = async (url: string) => {
      if (url.includes("qualitygates/project_status")) {
        return new Response(JSON.stringify({ projectStatus: { status: "OK" } }), { status: 200 });
      }
      if (url.includes("issues/search")) {
        return new Response(
          JSON.stringify({
            total: 0,
            issues: [],
          }),
          { status: 200 }
        );
      }
      return new Response("Not Found", { status: 404 });
    };

    const report = await fetchSonarGateReport({
      projectKey: "my-proj",
      token: "secret-token",
      baseUrl: "https://sonarcloud.io",
      fetchImpl: mockFetch as any,
    });

    expect(report.live).toBe(true);
    expect(report.status).toBe("OK");
    expect(report.projectKey).toBe("my-proj");
    expect(report.openIssues).toBe(0);
    expect(report.issues).toHaveLength(0);
  });
});
