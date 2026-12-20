import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { LedgerEvent, ShiftState } from "../types.js";

export class HashLedger {
  public readonly runDir: string;
  public readonly shiftId: string;
  public readonly eventsPath: string;
  public readonly statePath: string;
  public readonly logPath: string;

  constructor(runDir: string, shiftId: string) {
    this.runDir = runDir;
    this.shiftId = shiftId;
    fs.mkdirSync(this.runDir, { recursive: true });
    this.eventsPath = path.join(this.runDir, "events.jsonl");
    this.statePath = path.join(this.runDir, "state.json");
    this.logPath = path.join(this.runDir, "night-shift.log");
  }

  public static computeEventHash(payloadWithoutHash: Omit<LedgerEvent, "hash">): string {
    const canonicalString = JSON.stringify(payloadWithoutHash, Object.keys(payloadWithoutHash).sort((a, b) => a.localeCompare(b)));
    return crypto.createHash("sha256").update(canonicalString).digest("hex");
  }

  public computeEventHash(payloadWithoutHash: Omit<LedgerEvent, "hash">): string {
    return HashLedger.computeEventHash(payloadWithoutHash);
  }

  public readEvents(): LedgerEvent[] {
    if (!fs.existsSync(this.eventsPath)) {
      return [];
    }
    const content = fs.readFileSync(this.eventsPath, "utf-8");
    const lines = content.split("\n").map((l) => l.trim()).filter(Boolean);
    const events: LedgerEvent[] = [];
    for (const line of lines) {
      try {
        events.push(JSON.parse(line) as LedgerEvent);
      } catch {
        // Skip malformed lines gracefully
      }
    }
    return events;
  }

  public append(
    input: Omit<LedgerEvent, "seq" | "timestamp" | "shiftId" | "prevHash" | "hash">
  ): LedgerEvent {
    const existingEvents = this.readEvents();
    const lastEvent = existingEvents[existingEvents.length - 1];
    const seq = lastEvent ? lastEvent.seq + 1 : 1;
    const prevHash = lastEvent ? lastEvent.hash : "GENESIS";
    const timestamp = new Date().toISOString();

    const payloadWithoutHash = {
      seq,
      timestamp,
      shiftId: this.shiftId,
      agent: input.agent,
      kind: input.kind,
      packageName: input.packageName,
      stepId: input.stepId,
      message: input.message,
      data: input.data,
      prevHash,
    };

    const hash = this.computeEventHash(payloadWithoutHash);
    const event: LedgerEvent = {
      ...payloadWithoutHash,
      hash,
    };

    fs.appendFileSync(this.eventsPath, JSON.stringify(event) + "\n", "utf-8");

    const logLine = `[${timestamp}] [${event.agent}] [${event.kind}] ${event.message}${
      event.packageName ? ` (pkg: ${event.packageName})` : ""
    }\n`;
    fs.appendFileSync(this.logPath, logLine, "utf-8");

    return event;
  }

  public saveStateAtomic(state: ShiftState): void {
    const tmpPath = path.join(this.runDir, `state.json.tmp.${process.pid}.${Date.now()}`);
    fs.writeFileSync(tmpPath, JSON.stringify(state, null, 2), "utf-8");
    fs.renameSync(tmpPath, this.statePath);
  }

  public loadState(): ShiftState | null {
    if (!fs.existsSync(this.statePath)) {
      return null;
    }
    try {
      const content = fs.readFileSync(this.statePath, "utf-8");
      return JSON.parse(content) as ShiftState;
    } catch {
      return null;
    }
  }

  public static verifyChain(events: LedgerEvent[]): {
    valid: boolean;
    checkedCount: number;
    brokenAtSeq?: number;
    reason?: string;
  } {
    if (events.length === 0) {
      return { valid: true, checkedCount: 0 };
    }

    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      const expectedSeq = i + 1;
      if (ev.seq !== expectedSeq) {
        return {
          valid: false,
          checkedCount: i,
          brokenAtSeq: ev.seq,
          reason: `Expected seq ${expectedSeq}, got ${ev.seq}`,
        };
      }

      const expectedPrevHash = i === 0 ? "GENESIS" : events[i - 1].hash;
      if (ev.prevHash !== expectedPrevHash) {
        return {
          valid: false,
          checkedCount: i,
          brokenAtSeq: ev.seq,
          reason: `Expected prevHash ${expectedPrevHash}, got ${ev.prevHash}`,
        };
      }

      const { hash: storedHash, ...payloadWithoutHash } = ev;
      const computedHash = HashLedger.computeEventHash(payloadWithoutHash);
      if (computedHash !== storedHash) {
        return {
          valid: false,
          checkedCount: i,
          brokenAtSeq: ev.seq,
          reason: `Hash mismatch at seq ${ev.seq}: expected ${computedHash}, got ${storedHash}`,
        };
      }
    }

    return { valid: true, checkedCount: events.length };
  }
}
