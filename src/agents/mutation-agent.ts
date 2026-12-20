import type { HashLedger } from "../ledger/hash-ledger.js";
import type { PackageCandidate, MutationProof } from "../types.js";
import { runMutationProof } from "../mutation/mutation-prover.js";
import { invokeTirionViaOmega } from "../tirion/tirion-bridge.js";

export interface MutationAgentOptions {
  targetPath: string;
  candidate: PackageCandidate;
  threshold: number;
  ledger: HashLedger;
  tirionDryRun?: boolean;
  onBeforeTestWrite?: () => Promise<void>;
}

export async function runMutationProverAgent(options: MutationAgentOptions): Promise<{
  proof: MutationProof;
  tirionSessions: string[];
  refused: boolean;
  refusalReason?: string;
}> {
  const { targetPath, candidate, threshold, ledger, tirionDryRun, onBeforeTestWrite } = options;

  ledger.append({
    agent: "MutationProverAgent",
    kind: "agent.started",
    packageName: candidate.name,
    message: `Running mutation prover for ${candidate.name} (threshold: ${threshold})`,
  });

  // 1. First mutation proof run
  let proof = await runMutationProof({
    targetPath,
    packageName: candidate.name,
    sourceFiles: candidate.sourceFiles,
    testCommand: candidate.testCommand,
    threshold,
  });

  const tirionSessions: string[] = [];

  if (proof.passed) {
    ledger.append({
      agent: "MutationProverAgent",
      kind: "mutation.proved",
      packageName: candidate.name,
      message: `Mutation proof passed for ${candidate.name}: score ${proof.score} (threshold ${threshold})`,
      data: { score: proof.score, threshold, totalMutants: proof.totalMutants, killed: proof.killed },
    });
    ledger.append({
      agent: "MutationProverAgent",
      kind: "agent.completed",
      packageName: candidate.name,
      message: `Mutation prover completed successfully for ${candidate.name}.`,
    });
    return { proof, tirionSessions: [], refused: false };
  }

  // 2. Weak tests detected (mutation score below threshold)
  const survivedMutants = proof.outcomes.filter((o) => o.status === "survived");
  ledger.append({
    agent: "MutationProverAgent",
    kind: "mutation.weak",
    packageName: candidate.name,
    message: `Mutation score ${proof.score} below threshold ${threshold} for ${candidate.name}. Survived mutants: ${survivedMutants.length}`,
    data: { score: proof.score, threshold, survivedCount: survivedMutants.length, survivedMutants: survivedMutants.slice(0, 5) },
  });

  if (onBeforeTestWrite) {
    await onBeforeTestWrite();
  }

  // 3. Delegate to Tirion via Omega to write stronger unit tests
  const survivedSummary = survivedMutants
    .map((m) => `- File: ${m.file}, Line: ${m.line}, Operator: ${m.operator}, Original: "${m.original}", Mutated: "${m.mutated}"`)
    .join("\n");

  const prompt = `The package ${candidate.name} upgrade produced weak unit tests resulting in a mutation score of ${proof.score} (threshold required: ${threshold}). 
The following mutants survived testing:
${survivedSummary}

Please write stronger unit tests in the test suite of this project to kill these survived mutants, ensuring that changing these logic expressions causes tests to fail. Return JSON report when done.`;

  ledger.append({
    agent: "MutationProverAgent",
    kind: "tirion.invoked",
    packageName: candidate.name,
    message: `Invoking Tirion to write stronger unit tests for ${candidate.name} (survived mutants: ${survivedMutants.length})`,
  });

  const tirionResult = await invokeTirionViaOmega({
    workdir: targetPath,
    prompt,
    dryRun: tirionDryRun,
  });

  if (tirionResult.sessionId) {
    tirionSessions.push(tirionResult.sessionId);
  }

  // 4. Re-run mutation proof after Tirion wrote tests
  const secondProof = await runMutationProof({
    targetPath,
    packageName: candidate.name,
    sourceFiles: candidate.sourceFiles,
    testCommand: candidate.testCommand,
    threshold,
  });

  if (secondProof.passed) {
    ledger.append({
      agent: "MutationProverAgent",
      kind: "mutation.proved",
      packageName: candidate.name,
      message: `Mutation proof passed after Tirion test enhancement for ${candidate.name}: score ${secondProof.score}`,
      data: { score: secondProof.score, threshold },
    });
    ledger.append({
      agent: "MutationProverAgent",
      kind: "agent.completed",
      packageName: candidate.name,
      message: `Mutation prover completed successfully for ${candidate.name}.`,
    });
    return { proof: secondProof, tirionSessions, refused: false };
  }

  // 5. Still below threshold -> honestly refuse upgrade
  const refusalReason = `Mutation score ${secondProof.score} is below threshold ${threshold} for ${candidate.name} even after Tirion test enhancement (${secondProof.survived} survived mutants).`;
  ledger.append({
    agent: "MutationProverAgent",
    kind: "upgrade.refused",
    packageName: candidate.name,
    message: refusalReason,
    data: { score: secondProof.score, threshold, survivedCount: secondProof.survived },
  });

  ledger.append({
    agent: "MutationProverAgent",
    kind: "agent.completed",
    packageName: candidate.name,
    message: `Mutation prover finished with refusal for ${candidate.name}.`,
  });

  return {
    proof: secondProof,
    tirionSessions,
    refused: true,
    refusalReason,
  };
}
