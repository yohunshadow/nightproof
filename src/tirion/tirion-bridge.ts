import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_WORKER_SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../scripts/tirion-worker.sh");
import { CommandSubagentRunner, createShellSubagentProfile, LocalSandbox } from "@future-agi/omega-core";

export interface TirionInvokeOptions {
  workdir: string;
  prompt: string;
  timeoutSec?: number;
  access?: "manual" | "workspace" | "auto";
  workerScriptPath?: string;
  dryRun?: boolean;
}

export interface TirionInvokeResult {
  ok: boolean;
  sessionId: string;
  model: string;
  finalText: string;
  exitCode: number;
  error?: string;
}

export function parseTirionResultJson(rawOutput: string, exitCode: number): TirionInvokeResult {
  let ok = exitCode === 0;
  let sessionId = "unknown";
  let model = "unknown";
  let finalText = rawOutput;
  let error: string | undefined = exitCode !== 0 ? `Exited with code ${exitCode}` : undefined;

  const lines = rawOutput.split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('{"schema_version"')) {
      try {
        const parsed = JSON.parse(trimmed) as any;
        sessionId = parsed.session_id || parsed.sessionId || sessionId;
        model = parsed.effective_model || parsed.configured_model || parsed.model || model;
        finalText = parsed.final_text || parsed.finalText || parsed.text || finalText;
        if (parsed.ok !== undefined) ok = Boolean(parsed.ok); else if (parsed.outcome?.status) ok = parsed.outcome.status === "completed";
        if (parsed.error) error = String(parsed.error);
      } catch {
        // ignore JSON parse errors
      }
    }
  }

  return {
    ok,
    sessionId,
    model,
    finalText,
    exitCode,
    error,
  };
}

export async function invokeTirionViaOmega(options: TirionInvokeOptions): Promise<TirionInvokeResult> {
  if (options.dryRun) {
    return {
      ok: true,
      sessionId: "dry-run-session",
      model: "gemini-3.5-flash-lite",
      finalText: "Dry run successful.",
      exitCode: 0,
    };
  }

  const workdir = path.resolve(options.workdir);
  const workerScript = options.workerScriptPath || DEFAULT_WORKER_SCRIPT;
  const timeoutMs = (options.timeoutSec ?? 120) * 1000;

  const sandbox = new LocalSandbox({ mode: "local", root: workdir, inheritEnv: false, secretEnv: ["GEMINI_API_KEY"] });
  const runner = new CommandSubagentRunner();

  const profile = createShellSubagentProfile({
    name: "tirion-bridge",
    command: "bash",
    args: [workerScript],
    cwd: workdir,
    env: {
      TIRION_WORKDIR: workdir,
      TIRION_ACCESS: options.access || "workspace",
      TIRION_TIMEOUT: String(options.timeoutSec || 120),
    },
    timeoutMs,
  });

  // Extract env keys safely without logging them
  const env: Record<string, string> = {
    PATH: process.env.PATH || "",
    HOME: process.env.HOME || "",
  };
  if (process.env.GEMINI_API_KEY) {
    env.GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  }

  let attempt = 0;
  let resultExitCode = 1;
  let stdout = "";
  let stderr = "";

  while (attempt < 2) {
    attempt++;
    const runResult = await runner.run({
      task: options.prompt,
      profile,
      sandbox,
      stdin: options.prompt,
      env,
      timeoutMs,
    });

    resultExitCode = runResult.exitCode;
    stdout = runResult.stdout;
    stderr = runResult.stderr;

    // Exit code 75 is Tirion's transient provider-lost code; retry once if encountered
    if (resultExitCode === 75 && attempt === 1) {
      continue;
    }
    break;
  }

  const parsed = parseTirionResultJson(stdout, resultExitCode);
  if (!parsed.ok && stderr && !parsed.error) {
    parsed.error = stderr;
  }
  return parsed;
}
