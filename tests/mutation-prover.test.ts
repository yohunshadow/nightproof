import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { generateMutantsForContent, runMutationProof } from "../src/mutation/mutation-prover.js";

const tempDirs: string[] = [];

function makeTempRepo(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nightproof-mut-"));
  tempDirs.push(dir);
  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  return dir;
}

afterEach(() => {
  for (const d of tempDirs.splice(0)) {
    fs.rmSync(d, { recursive: true, force: true });
  }
});

describe("mutation-prover", () => {
  it("generates comparison, arithmetic, boolean, and logical mutants while skipping comments and imports", () => {
    const src = [
      'import fs from "node:fs";',
      "// a === b should be skipped",
      "/* * block comment */",
      "export function calc(a, b) {",
      "  const ok = a === b && b >= 1;",
      "  if (ok === true) {",
      "    return a + b * 2;",
      "  }",
      "  return a - b;",
      "}",
    ].join("\n");

    const mutants = generateMutantsForContent("src/calc.js", src, 20);
    expect(mutants.length).toBeGreaterThanOrEqual(4);
    expect(mutants.every((m) => m.line >= 5)).toBe(true);
  });

  it("proves strong tests kill mutants and restores source file atomically", async () => {
    const dir = makeTempRepo();
    const srcPath = path.join(dir, "src/math.js");
    const original = [
      "export function addPositive(a, b) {",
      "  if (a >= 0 && b >= 0) {",
      "    return a + b;",
      "  }",
      "  return 0;",
      "}",
    ].join("\n");
    fs.writeFileSync(srcPath, original, "utf8");
    fs.writeFileSync(
      path.join(dir, "test.mjs"),
      [
        'import assert from "node:assert/strict";',
        'import { addPositive } from "./src/math.js";',
        "assert.equal(addPositive(2, 3), 5);",
        "assert.equal(addPositive(0, 0), 0);",
        "assert.equal(addPositive(-1, 3), 0);",
        "assert.equal(addPositive(3, -1), 0);",
      ].join("\n"),
      "utf8",
    );

    const proof = await runMutationProof({
      targetPath: dir,
      packageName: "strong-pkg",
      sourceFiles: ["src/math.js"],
      testCommand: "node test.mjs",
      threshold: 0.7,
      maxMutants: 8,
    });

    expect(proof.totalMutants).toBeGreaterThan(0);
    expect(proof.passed).toBe(true);
    expect(proof.score).toBeGreaterThanOrEqual(0.7);
    expect(fs.readFileSync(srcPath, "utf8")).toBe(original);
  });

  it("detects weak tests where mutants survive and fails proof honestly", async () => {
    const dir = makeTempRepo();
    const srcPath = path.join(dir, "src/weak.js");
    const original = [
      "export function check(x) {",
      "  if (x === 10 || x > 20) {",
      "    return x + 1;",
      "  }",
      "  return false;",
      "}",
    ].join("\n");
    fs.writeFileSync(srcPath, original, "utf8");
    fs.writeFileSync(
      path.join(dir, "test.mjs"),
      [
        'import { check } from "./src/weak.js";',
        "check(10); // no assertions!",
      ].join("\n"),
      "utf8",
    );

    const proof = await runMutationProof({
      targetPath: dir,
      packageName: "weak-pkg",
      sourceFiles: ["src/weak.js"],
      testCommand: "node test.mjs",
      threshold: 0.7,
      maxMutants: 6,
    });

    expect(proof.totalMutants).toBeGreaterThan(0);
    expect(proof.survived).toBe(proof.totalMutants);
    expect(proof.passed).toBe(false);
    expect(fs.readFileSync(srcPath, "utf8")).toBe(original);
  });
});
