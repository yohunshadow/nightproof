#!/usr/bin/env node
// Regenerates report/voice-briefing.mp3 from report/voice-briefing.txt with a
// natural Microsoft neural voice (edge-tts) and masters it to a clean, loud,
// non-clipping level (EBU R128 loudnorm, -16 LUFS integrated, -1.5 dBTP).
//
// Optional step — ` npm run report ` stays deterministic and offline, and the
// unit tests never need network access. Requires: edge-tts (uv tool install
// edge-tts, or pipx install edge-tts) and ffmpeg.
//
// Usage: node scripts/generate-voice-briefing.mjs [--voice en-US-AndrewMultilingualNeural] [--rate -4%]
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const voice = opt("--voice", "en-US-AndrewMultilingualNeural");
const rate = opt("--rate", "-4%");
const reportDir = path.resolve(opt("--report", "report"));
const textPath = path.join(reportDir, "voice-briefing.txt");
const outPath = path.join(reportDir, "voice-briefing.mp3");

if (!fs.existsSync(textPath)) {
  console.error("[voice] Missing " + textPath + ". Run ` npm run report ` first.");
  process.exit(1);
}

const edgeCandidates = [
  process.env.EDGE_TTS_BIN,
  path.join(os.homedir(), ".local/bin/edge-tts"),
  "/usr/local/bin/edge-tts",
  "/usr/bin/edge-tts",
].filter(Boolean);
const edge = edgeCandidates.find((c) => spawnSync(c, ["--version"], { encoding: "utf8" }).status === 0);
if (!edge) {
  console.error("[voice] edge-tts not found. Install with: uv tool install edge-tts");
  process.exit(1);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "nightproof-voice-"));
const raw = path.join(tmp, "raw.mp3");
const tts = spawnSync(edge, ["--voice", voice, "--rate=" + rate, "--file", textPath, "--write-media", raw], { stdio: "inherit" });
if (tts.status !== 0) {
  console.error("[voice] edge-tts failed.");
  process.exit(1);
}

// Two-pass loudness normalisation for accurate targeting.
const target = "I=-16:TP=-1.5:LRA=11";
const measure = spawnSync("ffmpeg", ["-hide_banner", "-i", raw, "-af", "loudnorm=" + target + ":print_format=json", "-f", "null", "-"], { encoding: "utf8" });
const jsonStart = measure.stderr.lastIndexOf("\n{");
const jsonEnd = measure.stderr.lastIndexOf("}");
const jsonMatch = jsonStart >= 0 && jsonEnd > jsonStart ? [measure.stderr.slice(jsonStart + 1, jsonEnd + 1)] : null;
let filter = "loudnorm=" + target;
if (jsonMatch) {
  const m = JSON.parse(jsonMatch[0]);
  filter =
    "loudnorm=" + target +
    ":measured_I=" + m.input_i +
    ":measured_TP=" + m.input_tp +
    ":measured_LRA=" + m.input_lra +
    ":measured_thresh=" + m.input_thresh +
    ":offset=" + m.target_offset +
    ":linear=true";
}
const master = spawnSync(
  "ffmpeg",
  ["-hide_banner", "-loglevel", "error", "-y", "-i", raw, "-af", filter + ",aresample=24000", "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "96k", "-map_metadata", "-1", "-fflags", "+bitexact", "-flags:a", "+bitexact", outPath],
  { stdio: "inherit" },
);
fs.rmSync(tmp, { recursive: true, force: true });
if (master.status !== 0) {
  console.error("[voice] ffmpeg mastering failed.");
  process.exit(1);
}
const probe = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration,bit_rate,size", "-of", "default=nw=1", outPath], { encoding: "utf8" });
console.log("[voice] Wrote " + outPath + " (" + voice + ")");
console.log(probe.stdout.trim());
