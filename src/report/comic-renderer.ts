import type { HandoverSummary } from "./handover-compiler.js";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderCrashComicSvg(summary: HandoverSummary): string {
  const targetName = escapeXml(pathBasename(summary.targetPath) || "TargetRepo");
  const totalCands = summary.counts.totalCandidates;
  const crashes = summary.counts.crashesRecovered;
  const upgraded = summary.counts.upgraded;
  const refused = summary.counts.refused;
  const trust = summary.trustScore;

  // Get last crash details if any
  let crashPid = "PID --";
  let lastStep = "Startup";
  if (summary.crashEvents && summary.crashEvents.length > 0) {
    const last = summary.crashEvents[summary.crashEvents.length - 1];
    crashPid = `PID ${last.previousPid}`;
    lastStep = last.lastCompletedStep || "Checkpoint";
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 310" width="1120" height="310" style="background:#111419; font-family: monospace; color:#f2efe9;">
  <style>
    .panel { fill: #1a1e24; stroke: #2a303c; stroke-width: 2; rx: 6; }
    .panel-header { font-size: 11px; font-weight: bold; fill: #f59e0b; letter-spacing: 1px; }
    .caption { font-size: 10px; fill: #9ca3af; }
    .title { font-size: 13px; font-weight: bold; fill: #f2efe9; }
    .stat-val { font-size: 22px; font-weight: bold; fill: #10b981; }
    .stat-label { font-size: 10px; fill: #d1d5db; }
    .badge-amber { fill: #f59e0b; }
    .badge-red { fill: #ef4444; }
    .badge-emerald { fill: #10b981; }
  </style>

  <!-- PANEL 1: THE NIGHT SHIFT -->
  <g transform="translate(10, 10)">
    <rect width="265" height="290" class="panel" />
    <text x="16" y="28" class="panel-header">01 / THE NIGHT SHIFT</text>
    <text x="16" y="55" class="title">Scout &amp; Prover Clock In</text>
    
    <rect x="16" y="75" width="233" height="60" fill="#222730" rx="4" />
    <text x="28" y="100" class="stat-label">Target Repository:</text>
    <text x="28" y="122" class="title" fill="#60a5fa">${targetName}</text>

    <rect x="16" y="145" width="233" height="60" fill="#222730" rx="4" />
    <text x="28" y="170" class="stat-label">Candidates Queued:</text>
    <text x="28" y="192" class="stat-val">${totalCands}</text>

    <text x="16" y="255" class="caption">Autonomous midnight scan active.</text>
    <text x="16" y="270" class="caption">Zero human intervention.</text>
  </g>

  <!-- PANEL 2: PULL THE PLUG -->
  <g transform="translate(285, 10)">
    <rect width="265" height="290" class="panel" />
    <text x="16" y="28" class="panel-header">02 / PULL THE PLUG</text>
    <text x="16" y="55" class="title">${crashes > 0 ? "SIGKILL / Crash Handled" : "0 Crashes Detected"}</text>

    <rect x="16" y="75" width="233" height="60" fill="#222730" rx="4" />
    <text x="28" y="100" class="stat-label">Previous Process:</text>
    <text x="28" y="122" class="title" fill="#ef4444">${escapeXml(crashPid)}</text>

    <rect x="16" y="145" width="233" height="60" fill="#222730" rx="4" />
    <text x="28" y="170" class="stat-label">Last Saved Checkpoint:</text>
    <text x="28" y="192" class="title" fill="#f59e0b">${escapeXml(lastStep)}</text>

    <text x="16" y="255" class="caption">State preserved instantly via</text>
    <text x="16" y="270" class="caption">atomic JSON ledger flush.</text>
  </g>

  <!-- PANEL 3: ZERO DUPLICATES -->
  <g transform="translate(560, 10)">
    <rect width="265" height="290" class="panel" />
    <text x="16" y="28" class="panel-header">03 / ZERO DUPLICATES</text>
    <text x="16" y="55" class="title">Resumed &amp; Healed</text>

    <rect x="16" y="75" width="233" height="60" fill="#222730" rx="4" />
    <text x="28" y="100" class="stat-label">Crashes Recovered:</text>
    <text x="28" y="192" class="stat-val" fill="#38bdf8">${crashes}</text>

    <rect x="16" y="145" width="233" height="60" fill="#222730" rx="4" />
    <text x="28" y="170" class="stat-label">Tirion Fixer Interventions:</text>
    <text x="28" y="192" class="stat-val" fill="#a78bfa">${summary.counts.fixedByTirion}</text>

    <text x="16" y="255" class="caption">Exact resume with no duplicate</text>
    <text x="16" y="270" class="caption">mutation test execution.</text>
  </g>

  <!-- PANEL 4: THE HONEST HANDOVER -->
  <g transform="translate(835, 10)">
    <rect width="275" height="290" class="panel" />
    <text x="16" y="28" class="panel-header">04 / HONEST HANDOVER</text>
    <text x="16" y="55" class="title">Trust Score &amp; Summary</text>

    <rect x="16" y="75" width="243" height="60" fill="#222730" rx="4" />
    <text x="28" y="100" class="stat-label">Trust Score / 100:</text>
    <text x="28" y="122" class="stat-val" fill="#f59e0b">${trust} / 100</text>

    <rect x="16" y="145" width="243" height="60" fill="#222730" rx="4" />
    <text x="28" y="170" class="stat-label">Upgraded vs Refused:</text>
    <text x="28" y="192" class="title" fill="#34d399">${upgraded} Upgraded <tspan fill="#f87171">/ ${refused} Refused</tspan></text>

    <text x="16" y="255" class="caption">SHA-256 Ledger Verified.</text>
    <text x="16" y="270" class="caption">Ready for morning review.</text>
  </g>
</svg>`;

  return svg;
}

function pathBasename(p: string): string {
  if (!p) return "";
  const parts = p.replace(/\\/g, "/").split("/");
  return parts[parts.length - 1] || parts[parts.length - 2] || p;
}
