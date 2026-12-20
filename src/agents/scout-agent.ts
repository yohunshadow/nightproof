import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import type { HashLedger } from "../ledger/hash-ledger.js";
import type { PackageCandidate, SonarGateReport } from "../types.js";
import { fetchSonarGateReport } from "../sonar/sonar-client.js";

export interface ScoutAgentOptions {
  targetPath: string;
  ledger: HashLedger;
  sonarProjectKey?: string;
  sonarToken?: string;
}

export async function runScoutAgent(options: ScoutAgentOptions): Promise<{ candidates: PackageCandidate[]; sonarBaseline: SonarGateReport }> {
  const targetPath = path.resolve(options.targetPath);
  const ledger = options.ledger;

  ledger.append({
    agent: "ScoutAgent",
    kind: "agent.started",
    message: `Starting scout agent in ${targetPath}`,
  });

  // 1. Run npm outdated --json
  let outdatedMap: Record<string, any> = {};
  try {
    const res = spawnSync("npm", ["outdated", "--json"], {
      cwd: targetPath,
      encoding: "utf-8",
      shell: true,
    });
    if (res.stdout) {
      const parsed = JSON.parse(res.stdout);
      if (typeof parsed === "object" && parsed !== null) {
        outdatedMap = parsed;
      }
    }
  } catch {
    // If npm outdated fails or output is not json
  }

  // 2. Run npm audit --json
  let auditVulnerabilities: Record<string, any> = {};
  try {
    const res = spawnSync("npm", ["audit", "--json"], {
      cwd: targetPath,
      encoding: "utf-8",
      shell: true,
    });
    if (res.stdout) {
      const parsed = JSON.parse(res.stdout);
      if (parsed?.vulnerabilities && typeof parsed.vulnerabilities === "object") {
        auditVulnerabilities = parsed.vulnerabilities;
      }
    }
  } catch {
    // Audit error handling
  }

  // Also read package.json for baseline dependencies if outdatedMap is empty
  const pkgJsonPath = path.join(targetPath, "package.json");
  let packageJsonDeps: Record<string, string> = {};
  try {
    if (fs.existsSync(pkgJsonPath)) {
      const pkgContent = JSON.parse(fs.readFileSync(pkgJsonPath, "utf-8"));
      packageJsonDeps = {
        ...(pkgContent.dependencies || {}),
        ...(pkgContent.devDependencies || {}),
      };
    }
  } catch {
    // ignore
  }

  // Combine outdated packages and audit findings into candidates
  const candidateMap = new Map<string, PackageCandidate>();

  for (const [name, info] of Object.entries(outdatedMap)) {
    const current = (info as any).current || packageJsonDeps[name] || "1.0.0";
    const wanted = (info as any).wanted || current;
    const latest = (info as any).latest || wanted;

    let severity: PackageCandidate["severity"] = "none";
    const vuln = auditVulnerabilities[name];
    if (vuln) {
      const sev = String(vuln.severity || "").toLowerCase();
      if (sev === "critical") severity = "critical";
      else if (sev === "high") severity = "high";
      else if (sev === "moderate") severity = "moderate";
      else if (sev === "low") severity = "low";
    }

    candidateMap.set(name, {
      name,
      currentVersion: current,
      wantedVersion: wanted,
      latestVersion: latest,
      severity,
      sourceFiles: [],
      testCommand: "npm test",
    });
  }

  // If npm outdated didn't catch packages or package.json has packages, ensure we have at least local dependencies scanned or audit items
  for (const [name, vuln] of Object.entries(auditVulnerabilities)) {
    if (!candidateMap.has(name)) {
      const sev = String((vuln as any).severity || "").toLowerCase();
      let severity: PackageCandidate["severity"] = "none";
      if (sev === "critical") severity = "critical";
      else if (sev === "high") severity = "high";
      else if (sev === "moderate") severity = "moderate";
      else if (sev === "low") severity = "low";

      const ver = packageJsonDeps[name] || "1.0.0";
      candidateMap.set(name, {
        name,
        currentVersion: ver,
        wantedVersion: ver,
        latestVersion: (vuln as any)?.fixAvailable?.version || ver,
        severity,
        sourceFiles: [],
        testCommand: "npm test",
      });
    }
  }

  
  // Load optional local nightproof.candidates.json manifest
  const manifestPath = path.join(targetPath, "nightproof.candidates.json");
  if (fs.existsSync(manifestPath)) {
    try {
      const rawManifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
      const manifestItems: PackageCandidate[] = Array.isArray(rawManifest)
        ? rawManifest
        : Array.isArray(rawManifest?.candidates)
          ? rawManifest.candidates
          : [];
      for (const item of manifestItems) {
        if (item?.name) {
          candidateMap.set(item.name, {
            name: item.name,
            currentVersion: item.currentVersion || packageJsonDeps[item.name] || "1.0.0",
            wantedVersion: item.wantedVersion || item.latestVersion || item.currentVersion || "1.0.0",
            latestVersion: item.latestVersion || item.wantedVersion || item.currentVersion || "1.0.0",
            severity: item.severity || "none",
            sourceFiles: Array.isArray(item.sourceFiles) ? item.sourceFiles : [],
            testCommand: item.testCommand || "npm test",
          });
        }
      }
    } catch {
      // ignore malformed manifest
    }
  }

  // 3. Scan targetPath/src/ files to map source files importing each candidate
  const srcDir = path.join(targetPath, "src");
  let allSrcFiles: string[] = [];
  const collectFiles = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const relPath = path.relative(targetPath, fullPath);
      if (entry.isDirectory()) {
        collectFiles(fullPath);
      } else if (entry.isFile() && /\.(js|ts|mjs|cjs)$/.test(entry.name)) {
        allSrcFiles.push(relPath);
      }
    }
  };
  collectFiles(srcDir);

  for (const candidate of candidateMap.values()) {
    if (candidate.sourceFiles.length > 0) continue;
    const importingFiles: string[] = [];
    for (const relFile of allSrcFiles) {
      try {
        const content = fs.readFileSync(path.join(targetPath, relFile), "utf-8");
        if (
          content.includes(`"${candidate.name}"`) ||
          content.includes(`'${candidate.name}'`) ||
          content.includes(`from "${candidate.name}`) ||
          content.includes(`from '${candidate.name}`) ||
          content.includes(`require("${candidate.name}`) ||
          content.includes(`require('${candidate.name}`)
        ) {
          importingFiles.push(relFile);
        }
      } catch {
        // skip read errors
      }
    }

    // Fallback to all src files if none matched explicitly
    candidate.sourceFiles = importingFiles.length > 0 ? importingFiles : allSrcFiles;
  }

  const candidates = Array.from(candidateMap.values());

  // Sort candidates: critical > high > moderate > low > none, then alphabetical by name
  const severityRank: Record<PackageCandidate["severity"], number> = {
    critical: 5,
    high: 4,
    moderate: 3,
    low: 2,
    none: 1,
  };

  candidates.sort((a, b) => {
    const rankDiff = severityRank[b.severity] - severityRank[a.severity];
    if (rankDiff !== 0) return rankDiff;
    return a.name.localeCompare(b.name);
  });

  // 4. Fetch SonarQube baseline
  const sonarBaseline = await fetchSonarGateReport({
    projectKey: options.sonarProjectKey,
    token: options.sonarToken,
    baseUrl: process.env.SONAR_BASE_URL,
  });

  ledger.append({
    agent: "ScoutAgent",
    kind: "scout.completed",
    message: `Scout completed: found ${candidates.length} candidate packages. Sonar status: ${sonarBaseline.status}`,
    data: { candidateCount: candidates.length, sonarStatus: sonarBaseline.status },
  });

  ledger.append({
    agent: "ScoutAgent",
    kind: "agent.completed",
    message: "Scout agent completed successfully.",
  });

  return { candidates, sonarBaseline };
}
