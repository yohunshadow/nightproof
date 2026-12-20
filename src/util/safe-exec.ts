import { spawnSync, SpawnSyncReturns } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const binaryCache = new Map<string, string>();

export function resolveBinary(name: string): string {
  if (path.isAbsolute(name)) {
    return name;
  }
  if (binaryCache.has(name)) {
    return binaryCache.get(name)!;
  }

  // Only fixed, well-known system directories (plus the directory of the running Node.js
  // binary) are searched. The inherited PATH environment variable is deliberately never
  // consulted, so a writable or attacker-controlled PATH entry cannot hijack a command
  // (SonarQube rule typescript:S4036).
  const candidateDirs = ["/usr/local/bin", "/usr/bin", "/bin", "/opt/homebrew/bin", path.dirname(process.execPath)];

  const isWindows = process.platform === "win32";
  const extensions = isWindows ? [".cmd", ".exe", ".bat", ""] : [""];

  for (const dir of candidateDirs) {
    for (const ext of extensions) {
      const fullPath = path.join(dir, name + ext);
      if (fs.existsSync(fullPath)) {
        binaryCache.set(name, fullPath);
        return fullPath;
      }
    }
  }

  binaryCache.set(name, name);
  return name;
}

export function runCommand(
  cmd: string,
  args: string[],
  options: {
    cwd?: string;
    timeout?: number;
    encoding?: BufferEncoding;
    env?: NodeJS.ProcessEnv;
  } = {}
): SpawnSyncReturns<string> {
  const resolved = resolveBinary(cmd);
  return spawnSync(resolved, args, {
    ...options,
    shell: false,
    encoding: options.encoding ?? "utf-8",
  });
}
