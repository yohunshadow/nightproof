import { describe, expect, it } from "vitest";
import { invokeTirionViaOmega, parseTirionResultJson } from "../src/tirion/tirion-bridge.js";

describe("tirion-bridge", () => {
  it("parses valid Tirion result-json output", () => {
    const raw = [
      "tirion: session sess_abc123",
      JSON.stringify({
        schema_version: 1,
        session_id: "sess_abc123",
        outcome: { status: "completed" },
        exit_code: 0,
        effective_model: "gemini-3.5-flash-lite",
        final_text: "Fixed breaking API call.",
      }),
    ].join("\n");

    const parsed = parseTirionResultJson(raw, 0);
    expect(parsed.ok).toBe(true);
    expect(parsed.sessionId).toBe("sess_abc123");
    expect(parsed.model).toBe("gemini-3.5-flash-lite");
    expect(parsed.finalText).toBe("Fixed breaking API call.");
  });

  it("handles malformed or non-zero Tirion output safely", () => {
    const parsed = parseTirionResultJson("not json at all", 1);
    expect(parsed.ok).toBe(false);
    expect(parsed.exitCode).toBe(1);
    expect(parsed.error).toBeTruthy();

    const failedJson = parseTirionResultJson(
      JSON.stringify({
        schema_version: 1,
        session_id: "sess_fail",
        outcome: { status: "failed" },
        error: "rate limited",
      }),
      1,
    );
    expect(failedJson.ok).toBe(false);
    expect(failedJson.sessionId).toBe("sess_fail");
  });

  it("returns deterministic synthetic result in dryRun mode", async () => {
    const res = await invokeTirionViaOmega({
      workdir: process.cwd(),
      prompt: "fix test",
      dryRun: true,
    });
    expect(res.ok).toBe(true);
    expect(res.exitCode).toBe(0);
    expect(res.sessionId).toBeTruthy();
  });
});
