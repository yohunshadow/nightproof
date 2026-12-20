import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import type { MutationProof, MutantOutcome } from "../types.js";

export interface MutationRunOptions {
  targetPath: string;
  packageName: string;
  sourceFiles: string[];
  testCommand: string;
  threshold?: number;
  maxMutants?: number;
}

export interface MutantCandidate {
  id: string;
  file: string;
  line: number;
  operator: string;
  original: string;
  mutated: string;
  startIndex: number;
  endIndex: number;
}

export function generateMutantsForContent(file: string, content: string, maxPerFile = 12): MutantCandidate[] {
  const lines = content.split("\n");
  const mutants: MutantCandidate[] = [];
  let charIndex = 0;

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const lineStr = lines[lineIdx];
    const lineNum = lineIdx + 1;
    const trimmed = lineStr.trim();

    // Skip comment lines and import/require lines
    if (
      trimmed.startsWith("//") ||
      trimmed.startsWith("*") ||
      trimmed.startsWith("/*") ||
      trimmed.startsWith("import ") ||
      trimmed.startsWith("require(") ||
      trimmed.startsWith("export *")
    ) {
      charIndex += lineStr.length + 1;
      continue;
    }

    // Apply operators line by line
    // 1. Comparison flips: === <-> !==, >= <-> <, <= <-> >, > <-> <= (avoiding arrow =>)
    // We'll check tokens or regex replacements on lineStr
    const lineMutations = applyLineMutations(lineStr, file, lineNum, charIndex);
    for (const m of lineMutations) {
      if (mutants.length >= maxPerFile) break;
      mutants.push(m);
    }

    charIndex += lineStr.length + 1;
    if (mutants.length >= maxPerFile) break;
  }

  return mutants;
}

function applyLineMutations(lineStr: string, file: string, lineNum: number, lineStartChar: number): MutantCandidate[] {
  const results: MutantCandidate[] = [];

  // Helper to add mutant
  const add = (operator: string, original: string, mutated: string, idx: number) => {
    results.push({
      id: `${file}:${lineNum}:${operator}:${results.length + 1}`,
      file,
      line: lineNum,
      operator,
      original,
      mutated,
      startIndex: lineStartChar + idx,
      endIndex: lineStartChar + idx + original.length,
    });
  };

  // 1. Comparison flips
  // === <-> !==
  let idx = 0;
  while ((idx = lineStr.indexOf("===", idx)) !== -1) {
    // make sure it's not part of !== or others
    add("comparison-eq", "===", "!==", idx);
    idx += 3;
  }
  idx = 0;
  while ((idx = lineStr.indexOf("!==", idx)) !== -1) {
    add("comparison-neq", "!==", "===", idx);
    idx += 3;
  }

  // >= <-> < (be careful with =>)
  idx = 0;
  while ((idx = lineStr.indexOf(">=", idx)) !== -1) {
    add("comparison-gte", ">=", "<", idx);
    idx += 2;
  }

  // <= <-> >
  idx = 0;
  while ((idx = lineStr.indexOf("<=", idx)) !== -1) {
    add("comparison-lte", "<=", ">", idx);
    idx += 2;
  }

  // > <-> <= (ensure not =>)
  idx = 0;
  while ((idx = lineStr.indexOf(">", idx)) !== -1) {
    // check if it's part of => or >=
    if (idx > 0 && lineStr[idx - 1] === "=") {
      idx++;
      continue;
    }
    if (idx + 1 < lineStr.length && lineStr[idx + 1] === "=") {
      idx++;
      continue;
    }
    add("comparison-gt", ">", "<=", idx);
    idx++;
  }

  // < <-> >= (ensure not <= or similar if already handled)
  idx = 0;
  while ((idx = lineStr.indexOf("<", idx)) !== -1) {
    if (idx + 1 < lineStr.length && (lineStr[idx + 1] === "=" || lineStr[idx + 1] === "/")) {
      idx++;
      continue;
    }
    add("comparison-lt", "<", ">=", idx);
    idx++;
  }

  // 2. Boolean flips: true <-> false (word boundary)
  const trueRegex = /\btrue\b/g;
  let match: RegExpExecArray | null;
  while ((match = trueRegex.exec(lineStr)) !== null) {
    add("boolean-true", "true", "false", match.index);
  }
  const falseRegex = /\bfalse\b/g;
  while ((match = falseRegex.exec(lineStr)) !== null) {
    add("boolean-false", "false", "true", match.index);
  }

  // 3. Logical flips: && <-> ||
  idx = 0;
  while ((idx = lineStr.indexOf("&&", idx)) !== -1) {
    add("logical-and", "&&", "||", idx);
    idx += 2;
  }
  idx = 0;
  while ((idx = lineStr.indexOf("||", idx)) !== -1) {
    add("logical-or", "||", "&&", idx);
    idx += 2;
  }

  // 4. Arithmetic flips: " + " <-> " - ", " * " <-> " / "
  idx = 0;
  while ((idx = lineStr.indexOf(" + ", idx)) !== -1) {
    add("arithmetic-add", " + ", " - ", idx);
    idx += 3;
  }
  idx = 0;
  while ((idx = lineStr.indexOf(" - ", idx)) !== -1) {
    add("arithmetic-sub", " - ", " + ", idx);
    idx += 3;
  }
  idx = 0;
  while ((idx = lineStr.indexOf(" * ", idx)) !== -1) {
    add("arithmetic-mul", " * ", " / ", idx);
    idx += 3;
  }
  idx = 0;
  while ((idx = lineStr.indexOf(" / ", idx)) !== -1) {
    add("arithmetic-div", " / ", " * ", idx);
    idx += 3;
  }

  return results;
}

export async function runMutationProof(options: MutationRunOptions): Promise<MutationProof> {
  const maxMutants = options.maxMutants ?? 12;
  const threshold = options.threshold ?? 0.7;
  const outcomes: MutantOutcome[] = [];

  const allMutants: Array<{ candidate: MutantCandidate; filePath: string }> = [];

  for (const srcFile of options.sourceFiles) {
    const fullPath = path.resolve(options.targetPath, srcFile);
    if (!fs.existsSync(fullPath)) continue;
    const content = fs.readFileSync(fullPath, "utf-8");
    const mutants = generateMutantsForContent(srcFile, content, maxMutants);
    for (const m of mutants) {
      if (allMutants.length >= maxMutants) break;
      allMutants.push({ candidate: m, filePath: fullPath });
    }
    if (allMutants.length >= maxMutants) break;
  }

  let killed = 0;
  let survived = 0;

  for (const item of allMutants) {
    const { candidate, filePath } = item;
    const originalContent = fs.readFileSync(filePath, "utf-8");

    // Apply mutant content
    const mutatedContent =
      originalContent.slice(0, candidate.startIndex) +
      candidate.mutated +
      originalContent.slice(candidate.endIndex);

    try {
      fs.writeFileSync(filePath, mutatedContent, "utf-8");

      // Run test command
      const [cmd, ...args] = options.testCommand.split(" ");
      const res = spawnSync(cmd, args, {
        cwd: options.targetPath,
        timeout: 20000,
        encoding: "utf-8",
        shell: true,
      });

      const exitCode = res.status ?? 1;
      const status: "killed" | "survived" | "error" = exitCode !== 0 ? "killed" : "survived";

      if (status === "killed") killed++;
      else survived++;

      outcomes.push({
        id: candidate.id,
        file: candidate.file,
        line: candidate.line,
        operator: candidate.operator,
        original: candidate.original,
        mutated: candidate.mutated,
        status,
      });
    } catch {
      survived++;
      outcomes.push({
        id: candidate.id,
        file: candidate.file,
        line: candidate.line,
        operator: candidate.operator,
        original: candidate.original,
        mutated: candidate.mutated,
        status: "error",
      });
    } finally {
      // ALWAYS restore original file content!
      fs.writeFileSync(filePath, originalContent, "utf-8");
    }
  }

  const totalMutants = outcomes.length;
  const score = totalMutants === 0 ? 0 : Math.round((killed / totalMutants) * 100) / 100;
  const passed = totalMutants > 0 && score >= threshold;

  return {
    packageName: options.packageName,
    totalMutants,
    killed,
    survived,
    score,
    threshold,
    passed,
    outcomes,
  };
}
