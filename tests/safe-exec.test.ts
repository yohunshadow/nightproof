import { describe, expect, it } from "vitest";
import { resolveBinary, runCommand } from "../src/util/safe-exec.js";
import path from "node:path";

describe("safe-exec", () => {
  it("resolves absolute path or fallback", () => {
    const nodeBin = process.execPath;
    const resolved = resolveBinary(nodeBin);
    expect(resolved).toBe(nodeBin);

    const resolvedName = resolveBinary("node");
    expect(resolvedName).toBeTruthy();
  });

  it("runs command successfully", () => {
    const res = runCommand(process.execPath, ["-v"], { encoding: "utf-8" });
    expect(res.status).toBe(0);
    expect(res.stdout).toContain("v");
  });
});
