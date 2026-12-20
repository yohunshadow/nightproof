import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { afterEach, describe, expect, it } from "vitest";
import { fetchSonarGateReport } from "../src/sonar/sonar-client.js";
import { HashLedger } from "../src/ledger/hash-ledger.js";
import { runGatekeeperAgent } from "../src/agents/gatekeeper-agent.js";

const tempDirs: string[] = [];

afterEach(() => {
  for (const d of tempDirs.splice(0)) {
    fs.rmSync(d, { recursive: true, force: true });
  }
});

describe("sonar-client live & fallback paths", () => {
  it("returns OK gate and parsed issues when mocked SonarQube API responds 200", async () => {
    const mockFetch: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes("qualitygates/project_status")) {
        return new Response(
          JSON.stringify({ projectStatus: { status: "OK" } }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      return new Response(
        JSON.stringify({
          total: 1,
          issues: [
            {
              key: "AX1",
              rule: "typescript:S3776",
              severity: "MAJOR",
              type: "CODE_SMELL",
              component: "proj:src/app.ts",
              line: 12,
              message: "Reduce cognitive complexity",
            },
          ],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    };

    const report = await fetchSonarGateReport({
      projectKey: "yohunshadow_nightproof",
      token: "dummy-test-token",
      fetchImpl: mockFetch,
    });

    expect(report.live).toBe(true);
    expect(report.status).toBe("OK");
    expect(report.openIssues).toBe(1);
    expect(report.issues[0]?.rule).toBe("typescript:S3776");
  });

  it("degrades gracefully to WARN on HTTP 500 or network exception", async () => {
    const httpErrFetch: typeof fetch = async () => new Response("fail", { status: 500 });
    const r1 = await fetchSonarGateReport({ projectKey: "proj", fetchImpl: httpErrFetch });
    expect(r1.status).toBe("WARN");

    const netErrFetch: typeof fetch = async () => {
      throw new Error("ECONNREFUSED");
    };
    const r2 = await fetchSonarGateReport({ projectKey: "proj", fetchImpl: netErrFetch });
    expect(r2.status).toBe("WARN");
  });
});

describe("gatekeeper-agent rollback path", () => {
  it("rolls back working tree cleanly when mutation proof failed", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "nightproof-gk-"));
    tempDirs.push(root);
    const target = path.join(root, "target");
    const runDir = path.join(root, "run");
    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target, "package.json"), JSON.stringify({ name: "gk", version: "1.0.0" }));
    execFileSync("git", ["init", "-b", "main"], { cwd: target, stdio: "ignore" });
    execFileSync("git", ["config", "user.name", "Test"], { cwd: target, stdio: "ignore" });
    execFileSync("git", ["config", "user.email", "t@t.local"], { cwd: target, stdio: "ignore" });
    execFileSync("git", ["add", "-A"], { cwd: target, stdio: "ignore" });
    execFileSync("git", ["commit", "-m", "init"], { cwd: target, stdio: "ignore" });
    // dirty file to verify rollback
    fs.writeFileSync(path.join(target, "package.json"), JSON.stringify({ name: "gk", version: "2.0.0" }));

    const ledger = new HashLedger(runDir, "shift-gk");
    const res = await runGatekeeperAgent({
      targetPath: target,
      runDir,
      candidate: {
        name: "bad-pkg",
        currentVersion: "1.0.0",
        wantedVersion: "2.0.0",
        latestVersion: "2.0.0",
        severity: "high",
        sourceFiles: ["src/a.js"],
        testCommand: "node -e 'process.exit(0)'",
      },
      mutationAfter: {
        packageName: "bad-pkg",
        totalMutants: 4,
        killed: 1,
        survived: 3,
        score: 0.25,
        threshold: 0.7,
        passed: false,
        outcomes: [],
      },
      ledger,
    });

    expect(res.passed).toBe(false);
    expect(JSON.parse(fs.readFileSync(path.join(target, "package.json"), "utf8")).version).toBe("1.0.0");
    expect(ledger.readEvents().some((e) => e.kind === "upgrade.rolled_back")).toBe(true);
  });
});
