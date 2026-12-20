#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { compileHandover } from "../report/handover-compiler.js";
import { renderMorningDigestMarkdown, renderVoiceBriefingScript } from "../report/digest-renderer.js";
import { renderCrashComicSvg } from "../report/comic-renderer.js";
import { renderHandoverDashboardHtml } from "../report/dashboard-renderer.js";

function parseArgs(args: string[]) {
  const options: {
    shiftId?: string;
    runsRoot?: string;
    out?: string;
    audio?: string;
  } = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const next = args[i + 1];

    if (arg === "--shift-id" && next) {
      options.shiftId = next;
      i++;
    } else if (arg === "--runs-root" && next) {
      options.runsRoot = next;
      i++;
    } else if (arg === "--out" && next) {
      options.out = next;
      i++;
    } else if (arg === "--audio" && next) {
      options.audio = next;
      i++;
    }
  }

  return options;
}

function findLatestShiftId(runsRoot: string): string | null {
  if (!fs.existsSync(runsRoot)) return null;
  const entries = fs.readdirSync(runsRoot, { withFileTypes: true });
  let latestDir: string | null = null;
  let latestMtime = 0;

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const dirPath = path.join(runsRoot, entry.name);
      const statePath = path.join(dirPath, "state.json");
      if (fs.existsSync(statePath)) {
        const stats = fs.statSync(statePath);
        if (stats.mtimeMs > latestMtime) {
          latestMtime = stats.mtimeMs;
          latestDir = entry.name;
        }
      }
    }
  }

  return latestDir;
}

async function main() {
  const argv = process.argv.slice(2);
  const parsed = parseArgs(argv);

  const runsRoot = path.resolve(parsed.runsRoot || "./runs");
  const outDir = path.resolve(parsed.out || "./report");

  let shiftId = parsed.shiftId;
  if (!shiftId) {
    shiftId = findLatestShiftId(runsRoot) || undefined;
    if (!shiftId) {
      console.error(`[NightProof Report] Error: No valid shift found in runsRoot '${runsRoot}'. Provide --shift-id.`);
      process.exit(1);
    }
    console.log(`[NightProof Report] Auto-detected latest shift ID: ${shiftId}`);
  }

  const runDir = path.join(runsRoot, shiftId);
  if (!fs.existsSync(runDir)) {
    console.error(`[NightProof Report] Error: Run directory '${runDir}' does not exist.`);
    process.exit(1);
  }

  console.log(`[NightProof Report] Compiling handover for shift ${shiftId}...`);
  const summary = compileHandover(runDir, shiftId);

  const voiceScript = renderVoiceBriefingScript(summary);
  const comicSvg = renderCrashComicSvg(summary);
  const markdownDigest = renderMorningDigestMarkdown(summary);
  const dashboardHtml = renderHandoverDashboardHtml(summary, voiceScript, comicSvg, parsed.audio);

  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const htmlPath = path.join(outDir, "index.html");
  const mdPath = path.join(outDir, "morning-digest.md");
  const jsonPath = path.join(outDir, "morning-digest.json");
  const voicePath = path.join(outDir, "voice-briefing.txt");
  const comicPath = path.join(outDir, "crash-comic.svg");

  fs.writeFileSync(htmlPath, dashboardHtml, "utf8");
  fs.writeFileSync(mdPath, markdownDigest, "utf8");
  fs.writeFileSync(jsonPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
  fs.writeFileSync(voicePath, voiceScript, "utf8");
  fs.writeFileSync(comicPath, comicSvg, "utf8");

  console.log(`[NightProof Report] Success! Generated artifacts in ${outDir}:`);
  console.log(`  - ${htmlPath}`);
  console.log(`  - ${mdPath}`);
  console.log(`  - ${jsonPath}`);
  console.log(`  - ${voicePath}`);
  console.log(`  - ${comicPath}`);
  console.log(`[NightProof Report] Trust Score: ${summary.trustScore} / 100`);
}

void main();
