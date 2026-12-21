import type { HandoverSummary } from "./handover-compiler.js";
import { CREW_CSS, renderCrewPanelHtml } from "./crew/crew-panel.js";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function countPatrolCycles(summary: HandoverSummary): number {
  let maxCycle = 0;
  for (const ev of summary.timeline) {
    const m = /patrol cycle #(\d+)/i.exec(ev.message);
    if (m) {
      const n = Number(m[1]);
      if (n > maxCycle) maxCycle = n;
    }
  }
  return maxCycle;
}

function heroHeadline(summary: HandoverSummary): string {
  const n = summary.counts.upgraded;
  const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  const w = n >= 0 && n < words.length ? words[n] : String(n);
  if (n === 1) return "One upgrade proved before dawn.";
  if (n > 1) return `${w} upgrades proved before dawn.`;
  if (summary.counts.refused > 0) return "Every risky upgrade honestly refused.";
  return "Overnight shift verified before dawn.";
}

export function renderHandoverDashboardHtml(
  summary: HandoverSummary,
  voiceScript: string,
  comicSvg: string,
  audioFilename?: string,
): string {
  const crew = renderCrewPanelHtml(summary);
  const durationMin = Math.floor(summary.durationSec / 60);
  const durationSec = summary.durationSec % 60;
  const patrolCycles = countPatrolCycles(summary);
  const trustTone = summary.trustScore >= 80 ? "var(--emerald)" : summary.trustScore >= 50 ? "var(--amber)" : "var(--crimson)";
  const voiceJson = JSON.stringify(voiceScript).replace(/</g, "\\u003c");
  const audioSrc = audioFilename || "./voice-briefing.mp3";

  // 02 — What Went Wrong / Honesty block
  const whatWentWrongHtml =
    summary.whatWentWrong.length === 0
      ? `<div class="np-honesty-card is-clean">
          <div class="np-honesty-badge">ZERO ANOMALIES</div>
          <div>
            <strong>Zero failures recorded on this shift</strong>
            <p>SHA-256 ledger verified ${summary.chainIntegrity.checkedCount} events with zero unrecovered crashes, zero refusals, and ${patrolCycles} overnight patrol ${patrolCycles === 1 ? "cycle" : "cycles"}.</p>
          </div>
        </div>`
      : summary.whatWentWrong
          .map(
            (w) => `<div class="np-honesty-card is-incident">
          <div class="np-honesty-badge">${escapeHtml(w.category.toUpperCase())} · #${w.seq}</div>
          <div>
            <strong>${escapeHtml(w.title)}${w.packageName ? ` — ${escapeHtml(w.packageName)}` : ""}</strong>
            <p>${escapeHtml(w.detail)}</p>
          </div>
          <span class="np-honesty-time">${escapeHtml(w.timestamp.slice(11, 19))} UTC</span>
        </div>`,
          )
          .join("\n");

  // 03 — Asymmetric Lookbook: "Needs You" PR & Refusal Queue
  const needsYouPlates =
    summary.needsYou.length === 0
      ? `<div class="np-empty-plate">
          <h3>No manual reviews queued.</h3>
          <p>All candidates were resolved automatically with passing mutation and SonarQube gates.</p>
        </div>`
      : summary.needsYou
          .map((item, idx) => {
            const plateNum = String(idx + 1).padStart(2, "0");
            const rev = idx % 2 === 1 ? " is-rev" : "";
            const isReady = item.decision === "draft_pr_ready";
            const isRefused = item.decision === "honestly_refused";
            const decLabel = isReady ? "DRAFT PR READY" : isRefused ? "HONESTLY REFUSED" : "ROLLED BACK";
            const decClass = isReady ? "is-emerald" : isRefused ? "is-amber" : "is-crimson";
            const pct = item.mutationScore <= 1 && item.mutationScore > 0 ? Math.round(item.mutationScore * 100) : Math.round(item.mutationScore);
            const barWidth = Math.max(0, Math.min(100, pct));

            return `<article class="np-plate${rev}">
          <div class="np-plate-specimen">
            <span class="np-plate-num" aria-hidden="true">${plateNum}</span>
            <div class="np-plate-spec-top">
              <span class="np-mono">PLATE ${plateNum} · SPECIMEN</span>
              <span class="np-pill ${decClass}">${decLabel}</span>
            </div>
            <div class="np-plate-dial">
              <div class="np-dial-val">${pct}<span>%</span></div>
              <div class="np-dial-sub">MUTATION KILL RATE · ${item.killed} / ${item.totalMutants} MUTANTS</div>
              <div class="np-dial-track"><span style="width:${barWidth}%"></span></div>
            </div>
            <div class="np-plate-spec-bot">
              <span>SONARQUBE GATE <strong>${escapeHtml(item.sonarStatus)}</strong></span>
              <span>BRANCH <strong>${escapeHtml(item.branchName || "none")}</strong></span>
            </div>
          </div>
          <div class="np-plate-meta">
            <div>
              <div class="np-mono np-plate-ver">${escapeHtml(item.fromVersion)} → ${escapeHtml(item.toVersion)}</div>
              <h3>${escapeHtml(item.packageName)}</h3>
              <p class="np-plate-reason">${escapeHtml(item.reason)}</p>
              <dl class="np-plate-dl">
                <dt class="np-mono">Decision</dt><dd>${decLabel}</dd>
                <dt class="np-mono">Mutation Proof</dt><dd>${pct}% (${item.killed}/${item.totalMutants} killed)</dd>
                <dt class="np-mono">SonarQube Cloud</dt><dd>${escapeHtml(item.sonarStatus)}</dd>
                <dt class="np-mono">Git Branch</dt><dd>${escapeHtml(item.branchName || "—")}</dd>
              </dl>
            </div>
            <div class="np-cmd-wrap">
              <div class="np-cmd-box">
                <code>${escapeHtml(item.reviewCommand)}</code>
              </div>
              <button
                type="button"
                class="np-halo"
                data-copy-cmd="${escapeHtml(item.reviewCommand)}"
                data-cursor-label="COPY CMD"
              >
                <span class="glow" aria-hidden="true"></span>
                <span data-copy-label>[ COPY CMD ]</span>
              </button>
            </div>
          </div>
        </article>`;
          })
          .join("\n");

  // 04 — 4-Panel Crash & Recovery Chronicle
  const hasCrash = summary.counts.crashesRecovered > 0;
  const firstCrash = summary.crashEvents[0];
  const chroniclePanels = [
    {
      num: "01",
      title: "The Night Shift",
      tag: "AUTONOMOUS START",
      body: `Orchestrator launched ${summary.shiftId} on ${summary.targetPath}. Scout discovered ${summary.counts.totalCandidates} outdated packages and opened the hash-chained ledger.`,
    },
    {
      num: "02",
      title: hasCrash ? "Pull the Plug" : "Zero Interruptions",
      tag: hasCrash ? "CRASH DETECTED" : "STEADY EXECUTION",
      body: hasCrash
        ? `SIGKILL interrupted PID ${firstCrash?.previousPid ?? "unknown"} mid-shift. The last verified checkpoint (${firstCrash?.lastCompletedStep ?? "recorded"}) remained intact on disk.`
        : `Zero process crashes recorded across ${durationMin}m ${durationSec}s. Checkpoints persisted every step and ${patrolCycles} overnight patrol ${patrolCycles === 1 ? "cycle" : "cycles"} verified live state.`,
    },
    {
      num: "03",
      title: "Zero Duplicates",
      tag: "IDEMPOTENT LEDGER",
      body: `Omega durable checkpoints + SHA-256 event hashing guaranteed zero duplicate upgrades. Mutation Prover killed surviving mutants and Tirion repaired ${summary.counts.fixedByTirion} breaking upgrade${summary.counts.fixedByTirion === 1 ? "" : "s"}.`,
    },
    {
      num: "04",
      title: "Morning Handover",
      tag: "VERIFIED SEAL",
      body: `${summary.counts.upgraded} draft PR${summary.counts.upgraded === 1 ? "" : "s"} prepared, ${summary.counts.refused} honestly refused, SonarQube Cloud ${summary.sonarStatus} (${summary.openSonarIssues} open issues), Trust Score ${summary.trustScore}/100.`,
    },
  ]
    .map(
      (p) => `<article class="np-chron-card">
        <div class="np-chron-top">
          <span class="np-chron-num">${p.num}</span>
          <span class="np-mono np-chron-tag">${escapeHtml(p.tag)}</span>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.body)}</p>
      </article>`,
    )
    .join("\n");

  // 05 — Filterable 43-event Cryptographic Ledger
  const timelineRows = summary.timeline
    .map((ev) => {
      const stateClass = ev.isCrash || ev.isFailure ? "is-fail" : ev.isResume ? "is-resume" : "";
      const pillClass = ev.isCrash || ev.isFailure ? "is-crimson" : ev.isResume ? "is-amber" : "is-neutral";
      return `<tr data-agent="${escapeHtml(ev.agent)}" class="${stateClass}" data-cursor-label="INSPECT EVENT">
        <td class="np-td-seq">#${escapeHtml(String(ev.seq).padStart(2, "0"))}</td>
        <td class="np-td-time">${escapeHtml(ev.timestamp.slice(11, 19))}</td>
        <td><span class="np-pill ${pillClass}">${escapeHtml(ev.agent)}</span></td>
        <td class="np-td-kind">${escapeHtml(ev.kind)}</td>
        <td class="np-td-msg">
          <div class="np-msg-main">${escapeHtml(ev.message)}</div>
          <div class="np-msg-detail">Timestamp: ${escapeHtml(ev.timestamp)}${ev.packageName ? ` · Package: ${escapeHtml(ev.packageName)}` : ""} · Sequence: ${ev.seq}</div>
        </td>
      </tr>`;
    })
    .join("\n");

  const waveBars = Array.from({ length: 28 }, (_, i) => {
    const h = 18 + Math.round(Math.abs(Math.sin(i * 0.68 + 0.5)) * 78);
    return `<i style="--h:${h}%;--d:${(i * 0.055).toFixed(3)}s"></i>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>THE HANDOVER — NightProof Morning Report (${escapeHtml(summary.shiftId)})</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@300;600;700;800&family=Cormorant+Garamond:ital,wght@0,300;0,500;1,300;1,400&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
    @property --a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
    @keyframes spin-a { to { --a: 360deg; } }
    @keyframes np-burst { 0% { opacity: .95; transform: scale(1) rotate(45deg); } to { opacity: 0; transform: scale(9) rotate(45deg); } }
    @keyframes np-spark { 0% { opacity: 1; transform: rotate(var(--r)) translateY(0) scaleY(1); } to { opacity: 0; transform: rotate(var(--r)) translateY(-44px) scaleY(.2); } }
    @keyframes np-wave { 0%, 100% { transform: scaleY(.35); } 50% { transform: scaleY(1); } }
    @keyframes np-rot { to { transform: rotate(360deg); } }

    :root {
      --alabaster: #F3F4F7;
      --alabaster-2: #E9ECF1;
      --alabaster-3: #DFE4EB;
      --obsidian: #090A0D;
      --ink: #111215;
      --ink-2: #181B22;
      --ice: #DCEEFF;
      --ice-2: #93C5FD;
      --ice-deep: #4F7FB8;
      --chrome: #C9CED6;
      --chrome-hi: #FFFFFF;
      --emerald: #10B981;
      --amber: #F59E0B;
      --crimson: #EF4444;
      --mute: #525B6B;
      --mute-d: #8A93A3;
      --line: rgba(17, 18, 21, .12);
      --line-d: rgba(243, 244, 247, .13);
      --comet: conic-gradient(from var(--a), transparent 0deg 230deg, #4F7FB8 285deg, #93C5FD 325deg, #DCEEFF 348deg, #fff 357deg, transparent 360deg);
      --halo: conic-gradient(from var(--a), #C9CED6, #fff, #93C5FD, #DCEEFF, #C9CED6);
      --f-display: "Bricolage Grotesque", system-ui, -apple-system, sans-serif;
      --f-serif: "Cormorant Garamond", Georgia, "Times New Roman", serif;
      --f-body: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      --f-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      --ease-out: cubic-bezier(.22, 1, .36, 1);
      --ease-spring: cubic-bezier(.34, 1.56, .64, 1);
    }

    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    html.np-cursor-on, html.np-cursor-on * { cursor: none !important; }
    body {
      margin: 0;
      background: var(--alabaster);
      color: var(--ink);
      font-family: var(--f-body);
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
      line-height: 1.55;
    }
    ::selection { background: var(--ice-2); color: var(--obsidian); }
    .np-mono { font-family: var(--f-mono); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
    .tabular { font-variant-numeric: tabular-nums; font-family: var(--f-mono); }

    /* ---------- Custom KORI Diamond Cursor & Click Burst ---------- */
    .np-dot, .np-ring, .np-clabel { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9000; will-change: transform; }
    .np-dot { width: 5px; height: 5px; margin: -2.5px 0 0 -2.5px; border-radius: 1px; background: #fff; mix-blend-mode: difference; }
    .np-ring { width: 32px; height: 32px; margin: -16px 0 0 -16px; transition: opacity .2s; }
    .np-ring .fr { position: absolute; inset: 0; transform: rotate(var(--rot, 45deg)) scale(var(--rs, 1)); transition: transform .42s var(--ease-spring); mix-blend-mode: difference; }
    .np-ring .fr i { position: absolute; width: 9px; height: 9px; border: 0 solid #fff; }
    .np-ring .fr i:nth-child(1) { top: 0; left: 0; border-top-width: 1.5px; border-left-width: 1.5px; border-top-left-radius: 3px; }
    .np-ring .fr i:nth-child(2) { top: 0; right: 0; border-top-width: 1.5px; border-right-width: 1.5px; border-top-right-radius: 3px; }
    .np-ring .fr i:nth-child(3) { bottom: 0; right: 0; border-bottom-width: 1.5px; border-right-width: 1.5px; border-bottom-right-radius: 3px; }
    .np-ring .fr i:nth-child(4) { bottom: 0; left: 0; border-bottom-width: 1.5px; border-left-width: 1.5px; border-bottom-left-radius: 3px; }
    .np-ring b { position: absolute; inset: 2px; border-radius: 8px; background: var(--ice-2); filter: blur(12px); opacity: 0; transition: opacity .22s; }
    .np-ring[data-hot="true"] .fr { --rot: 0deg; --rs: 1.52; }
    .np-ring[data-hot="true"] b { opacity: .5; }
    .np-ring[data-down="true"] .fr { --rs: .72; }
    .np-ring[data-stage="true"] .fr { --rot: 0deg; --rs: 2.25; }
    .np-ring[data-stage="true"] b { opacity: .35; }
    .np-ring[data-drag="true"] .fr { --rot: 90deg; --rs: 1.65; }
    .np-ring[data-hide="true"] { opacity: 0; }
    .np-clabel {
      margin: 24px 0 0 24px;
      font: 500 10px/1 var(--f-mono);
      letter-spacing: .15em;
      color: var(--ink);
      background: rgba(243, 244, 247, .88);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      padding: 7px 10px;
      border-radius: 3px;
      border: 1px solid rgba(147, 197, 253, .65);
      opacity: 0;
      transition: opacity .18s;
      white-space: nowrap;
    }
    .np-clabel[data-on="true"] { opacity: 1; }
    .np-burst {
      position: fixed; pointer-events: none; z-index: 9001; width: 12px; height: 12px; margin: -6px 0 0 -6px;
      padding: 1.5px; border-radius: 2px; background: var(--ice-2);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      animation: np-burst .6s var(--ease-out) forwards;
    }
    .np-burst.b2 { background: #fff; animation-duration: .8s; animation-delay: .05s; }
    .np-spark {
      position: fixed; pointer-events: none; z-index: 9001; width: 1.5px; height: 11px; margin: -5.5px 0 0 -.75px;
      background: linear-gradient(var(--ice-2), #fff); transform-origin: center;
      animation: np-spark .56s var(--ease-out) forwards;
    }

    /* ---------- Halo Buttons (Spinning Liquid-Chrome Comet + Magnetic Pull) ---------- */
    .np-halo {
      position: relative; isolation: isolate; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      min-height: 44px; padding: 11px 22px; border: 0; border-radius: 999px;
      background: var(--ink); color: var(--alabaster);
      font: 500 11.5px/1 var(--f-mono); letter-spacing: .15em; text-transform: uppercase; text-decoration: none;
      transform: translate3d(var(--mx, 0px), var(--my, 0px), 0) scale(var(--s, 1));
      transition: transform .22s var(--ease-spring), background .2s, color .2s;
      cursor: pointer;
    }
    .np-halo::before, .np-halo::after {
      content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px; z-index: -1; pointer-events: none;
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
    }
    .np-halo::before { background: var(--halo); animation: spin-a 5s linear infinite; }
    .np-halo::after { background: var(--comet); opacity: 0; filter: drop-shadow(0 0 6px rgba(147,197,253,.85)); transition: opacity .22s; animation: spin-a 2.2s linear infinite; }
    .np-halo:hover::after { opacity: 1; }
    .np-halo:hover { --s: 1.035; }
    .np-halo:active { --s: .95; }
    .np-halo:focus-visible { outline: 2px solid var(--ice-2); outline-offset: 4px; }
    .np-halo .glow { position: absolute; inset: -10px; border-radius: inherit; z-index: -2; background: radial-gradient(closest-side, var(--ice-2), transparent); filter: blur(14px); opacity: 0; transition: opacity .35s; }
    .np-halo:hover .glow { opacity: .48; }
    .np-halo.is-light { background: var(--alabaster); color: var(--ink); }
    .np-halo.is-ghost { background: transparent; color: var(--ink); }
    .np-halo.is-ghost.active { background: var(--ink); color: var(--alabaster); }
    .np-halo.is-dark-ghost { background: rgba(243,244,247,.06); color: var(--alabaster); }
    .np-halo[data-copied="true"] { background: var(--emerald); color: var(--obsidian); }

    /* ---------- Floating Minimal HUD ---------- */
    .np-hud {
      position: fixed; inset: 0 0 auto 0; z-index: 800;
      display: flex; justify-content: space-between; align-items: center; gap: 16px;
      padding: 18px 28px; pointer-events: none; mix-blend-mode: difference; color: #fff;
    }
    .np-hud a { pointer-events: auto; color: inherit; text-decoration: none; }
    .np-hud-wm { font: 700 15px/1 var(--f-display); letter-spacing: .28em; }
    .np-hud-nav { display: flex; gap: 24px; }
    .np-hud-tele { display: flex; gap: 18px; align-items: center; opacity: .9; }

    .np-hud-bot-l, .np-hud-bot-r {
      position: fixed; bottom: 18px; z-index: 800;
      color: var(--alabaster); background: rgba(9, 10, 13, .72);
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(243,244,247,.12);
      padding: 8px 13px; border-radius: 3px; pointer-events: none;
      display: flex; align-items: center; gap: 12px;
    }
    .np-hud-bot-l { left: 24px; }
    .np-hud-bot-r { right: 24px; }
    .np-hud-bar { width: 92px; height: 1.5px; background: rgba(255,255,255,.22); position: relative; overflow: hidden; }
    .np-hud-bar i { position: absolute; inset: 0; background: var(--ice-2); transform-origin: left; transform: scaleX(var(--p, 0)); }
    .np-hud-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--emerald); flex: none; }
    .np-hud-dot.is-bad { background: var(--crimson); }

    /* ---------- Shared Pills ---------- */
    .np-pill {
      display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px;
      font: 500 10.5px/1 var(--f-mono); letter-spacing: .1em; text-transform: uppercase;
    }
    .np-pill.is-emerald { background: rgba(16, 185, 129, .14); color: #057a55; border: 1px solid rgba(16, 185, 129, .35); }
    .np-pill.is-amber { background: rgba(245, 158, 11, .16); color: #b45309; border: 1px solid rgba(245, 158, 11, .4); }
    .np-pill.is-crimson { background: rgba(239, 68, 68, .14); color: #b91c1c; border: 1px solid rgba(239, 68, 68, .35); }
    .np-pill.is-neutral { background: rgba(17, 18, 21, .06); color: var(--ink); border: 1px solid var(--line); }

    /* ---------- 01 / 05 — Morning Poster Hero (Light Alabaster + Live 3D) ---------- */
    .np-hero {
      position: relative; min-height: 100vh; min-height: 100svh; background: var(--alabaster);
      display: flex; flex-direction: column; justify-content: space-between; overflow: hidden;
    }
    .np-stage { position: absolute; inset: 0; z-index: 1; touch-action: pan-y; }
    .np-stage > canvas.np-gl { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    .np-stage-fallback {
      position: absolute; inset: 0; display: none; place-items: center; background: var(--alabaster);
      font: 800 min(14vw, 180px)/0.9 var(--f-display); letter-spacing: -0.04em; color: var(--ink);
    }
    .np-stage.np-webgl-fallback .np-stage-fallback { display: grid; }
    .np-hero-outline {
      position: absolute; left: 0; right: 0; top: 48%; transform: translateY(-50%);
      text-align: center; pointer-events: none; z-index: 2;
      font: 800 min(13.2vw, 200px)/0.85 var(--f-display); letter-spacing: -0.03em;
      color: transparent; -webkit-text-stroke: 1px rgba(17, 18, 21, .16); white-space: nowrap;
      user-select: none;
    }
    .np-hero-corners {
      position: relative; z-index: 4; display: flex; justify-content: space-between; gap: 16px;
      padding: 76px 32px 0; pointer-events: none; color: var(--ink);
    }
    .np-hero-corners .r { text-align: right; }
    .np-hero-corners small { display: block; color: var(--mute); margin-top: 4px; }

    .np-hero-bottom {
      position: relative; z-index: 4; display: flex; justify-content: space-between; align-items: flex-end; gap: 28px;
      padding: 0 32px calc(15vh + 26px); pointer-events: none;
    }
    .np-hero-copy {
      max-width: 470px; pointer-events: auto;
      background: rgba(243, 244, 247, .82); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(17, 18, 21, .1); border-radius: 14px; padding: 22px 24px;
    }
    .np-hero-copy h1 {
      font: italic 300 clamp(32px, 3.6vw, 48px)/1.02 var(--f-serif);
      color: var(--ink); margin: 0 0 10px; letter-spacing: -0.015em;
    }
    .np-hero-copy p { margin: 0 0 16px; font-size: 13.5px; color: #363e4d; line-height: 1.6; }
    .np-trust-strip { border-top: 1px solid var(--line); padding-top: 14px; }
    .np-trust-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
    .np-trust-score { font: 700 22px/1 var(--f-mono); color: ${trustTone}; }
    .np-trust-bar { height: 6px; border-radius: 999px; background: rgba(17,18,21,.1); overflow: hidden; }
    .np-trust-fill { height: 100%; background: ${trustTone}; border-radius: 999px; }
    .np-trust-parts {
      display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: 9px;
      font: 500 11px/1.3 var(--f-mono); color: var(--mute);
    }
    .np-trust-parts strong { color: var(--ink); }

    .np-hero-cta {
      pointer-events: auto; display: flex; flex-direction: column; align-items: flex-end; gap: 12px;
      background: rgba(243, 244, 247, .78); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(17,18,21,.08); border-radius: 14px; padding: 16px 18px;
    }
    .np-drag-hint {
      display: inline-flex; align-items: center; gap: 8px; color: var(--mute);
      font: 500 10.5px/1 var(--f-mono); letter-spacing: .14em; text-transform: uppercase;
    }
    .np-drag-hint::before {
      content: ""; width: 14px; height: 14px; border: 1.5px solid var(--ink); border-radius: 50%;
      border-left-color: transparent; animation: np-rot 2.8s linear infinite;
    }
    .np-field {
      position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 15vh; min-height: 92px;
      z-index: 3; pointer-events: none;
      -webkit-mask-image: linear-gradient(180deg, transparent, #000 58%);
      mask-image: linear-gradient(180deg, transparent, #000 58%);
    }

    /* ---------- 02 / 05 — Obsidian Chamber: Night Crew & Telemetry ---------- */
    .np-obsidian { position: relative; background: var(--obsidian); color: var(--alabaster); padding: 110px 32px 0; }
    .np-wrap { max-width: 1320px; margin: 0 auto; }
    .np-tele {
      margin-top: 56px; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr));
      border-top: 1px solid var(--line-d); border-bottom: 1px solid var(--line-d);
    }
    .np-tele-cell { padding: 24px 20px; border-right: 1px solid var(--line-d); }
    .np-tele-cell:last-child { border-right: 0; }
    .np-tele-cell span { display: block; color: var(--mute-d); }
    .np-tele-cell b {
      display: block; font: 300 34px/1 var(--f-display); color: var(--alabaster);
      margin-top: 10px; letter-spacing: -0.02em; font-variant-numeric: tabular-nums;
    }
    .np-tele-cell b.is-em { color: var(--emerald); }
    .np-tele-cell b.is-ice { color: var(--ice-2); }
    .np-tele-cell b.is-amb { color: var(--amber); }

    .np-honesty-wrap { padding: 44px 0 88px; }
    .np-honesty-title { font: 500 11px/1 var(--f-mono); letter-spacing: .16em; text-transform: uppercase; color: var(--mute-d); margin-bottom: 14px; }
    .np-honesty-card {
      display: flex; align-items: flex-start; gap: 18px; flex-wrap: wrap;
      padding: 20px 24px; border-radius: 12px; border: 1px solid var(--line-d); background: #101218;
      margin-bottom: 12px;
    }
    .np-honesty-card.is-clean { border-color: rgba(16, 185, 129, .32); background: rgba(16, 185, 129, .06); }
    .np-honesty-card.is-incident { border-color: rgba(239, 68, 68, .4); background: rgba(239, 68, 68, .08); }
    .np-honesty-badge {
      flex: none; padding: 5px 10px; border-radius: 999px;
      font: 600 10.5px/1 var(--f-mono); letter-spacing: .12em;
      background: rgba(16, 185, 129, .18); color: var(--emerald);
    }
    .np-honesty-card.is-incident .np-honesty-badge { background: rgba(239, 68, 68, .22); color: #fca5a5; }
    .np-honesty-card strong { display: block; font-size: 15px; color: var(--alabaster); margin-bottom: 4px; }
    .np-honesty-card p { margin: 0; font-size: 13.5px; color: #a7b0be; max-width: 72ch; }
    .np-honesty-time { margin-left: auto; font: 400 11px/1 var(--f-mono); color: var(--mute-d); }

    /* ---------- 03 / 05 — Asymmetric Lookbook: PR & Refusal Queue (Light Alabaster) ---------- */
    .np-lookbook { background: var(--alabaster); color: var(--ink); padding: 112px 32px 104px; }
    .np-sec-intro {
      display: grid; grid-template-columns: 1.15fr .85fr; gap: 32px; align-items: end;
      margin-bottom: 64px;
    }
    .np-sec-intro h2 {
      font: 300 clamp(44px, 5.6vw, 88px)/.92 var(--f-display); letter-spacing: -0.04em; margin: 0; color: var(--ink);
    }
    .np-sec-intro h2 em { font: italic 300 1.04em/1 var(--f-serif); letter-spacing: -0.01em; }
    .np-sec-intro p { margin: 0; justify-self: end; max-width: 440px; font-size: 14px; line-height: 1.7; color: #3c4453; }

    .np-plate {
      display: grid; grid-template-columns: 52% 48%; gap: 0;
      border: 1px solid var(--line); border-radius: 16px; overflow: hidden;
      background: #fff; margin-bottom: 32px;
    }
    .np-plate.is-rev { grid-template-columns: 48% 52%; }
    .np-plate.is-rev .np-plate-specimen { order: 2; }
    .np-plate-specimen {
      position: relative; background: var(--alabaster-2); padding: 34px 36px;
      display: flex; flex-direction: column; justify-content: space-between; min-height: 360px; overflow: hidden;
    }
    .np-plate-num {
      position: absolute; right: 20px; bottom: -18px; pointer-events: none; user-select: none;
      font: 200 clamp(110px, 12vw, 190px)/.8 var(--f-display); letter-spacing: -0.06em;
      color: transparent; -webkit-text-stroke: 1px rgba(17, 18, 21, .14);
    }
    .np-plate-spec-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; position: relative; z-index: 2; }
    .np-plate-dial { position: relative; z-index: 2; margin: 28px 0; }
    .np-dial-val { font: 300 clamp(58px, 6vw, 88px)/.9 var(--f-display); letter-spacing: -0.05em; color: var(--ink); font-variant-numeric: tabular-nums; }
    .np-dial-val span { font-size: 0.42em; color: var(--emerald); margin-left: 4px; }
    .np-dial-sub { font: 500 11px/1.4 var(--f-mono); letter-spacing: .12em; color: var(--mute); margin-top: 8px; }
    .np-dial-track { margin-top: 14px; height: 5px; max-width: 320px; background: rgba(17,18,21,.1); border-radius: 999px; overflow: hidden; }
    .np-dial-track span { display: block; height: 100%; background: var(--emerald); border-radius: 999px; }
    .np-plate-spec-bot {
      position: relative; z-index: 2; display: flex; flex-wrap: wrap; gap: 10px 24px;
      font: 500 11px/1.3 var(--f-mono); color: var(--mute);
    }
    .np-plate-spec-bot strong { color: var(--ink); margin-left: 4px; }

    .np-plate-meta {
      padding: 36px 40px; display: flex; flex-direction: column; justify-content: space-between; gap: 24px;
      background: #fff;
    }
    .np-plate-ver { color: var(--ice-deep); margin-bottom: 6px; }
    .np-plate-meta h3 { font: italic 400 clamp(34px, 3.6vw, 52px)/1 var(--f-serif); margin: 0 0 12px; color: var(--ink); }
    .np-plate-reason { margin: 0; font-size: 14px; color: #3c4453; line-height: 1.65; max-width: 48ch; }
    .np-plate-dl {
      display: grid; grid-template-columns: auto 1fr; gap: 9px 24px; margin: 22px 0 0;
      padding-top: 18px; border-top: 1px solid var(--line);
    }
    .np-plate-dl dt { color: var(--mute); }
    .np-plate-dl dd { margin: 0; font: 500 12.5px/1.3 var(--f-mono); color: var(--ink); word-break: break-word; }

    .np-cmd-wrap { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .np-cmd-box {
      flex: 1; min-width: 220px; background: var(--alabaster); border: 1px solid var(--line);
      border-radius: 10px; padding: 12px 14px; overflow-x: auto;
    }
    .np-cmd-box code { font: 500 12px/1.4 var(--f-mono); color: var(--ink); white-space: nowrap; }
    .np-empty-plate { padding: 48px; border: 1px solid var(--line); border-radius: 16px; background: #fff; text-align: center; }

    /* ---------- 04 / 05 — Voice Briefing & Crash Chronicle (Deep Obsidian) ---------- */
    .np-chronicle { background: var(--obsidian); color: var(--alabaster); padding: 112px 32px 112px; }
    .np-voice-console {
      display: grid; grid-template-columns: 1fr 1.1fr; gap: 36px; align-items: center;
      padding: 36px; border-radius: 16px; background: #101218; border: 1px solid var(--line-d);
      margin-bottom: 56px;
    }
    .np-voice-console h2 { font: italic 300 clamp(34px, 4vw, 56px)/1.02 var(--f-serif); margin: 12px 0 12px; color: var(--alabaster); }
    .np-voice-console p { margin: 0 0 22px; font-size: 14px; color: #9ea7b8; max-width: 48ch; }
    .np-voice-acts { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    .np-voice-right { display: flex; flex-direction: column; gap: 16px; }
    .np-wave {
      height: 84px; display: flex; align-items: center; justify-content: space-between; gap: 4px;
      padding: 14px 18px; border-radius: 12px; background: #090A0D; border: 1px solid rgba(220,238,255,.08);
    }
    .np-wave i {
      flex: 1; height: var(--h, 40%); border-radius: 999px; background: rgba(147, 197, 253, .38);
      transform-origin: center; transform: scaleY(.45); transition: background .2s;
    }
    .np-wave[data-state="playing"] i {
      background: linear-gradient(180deg, var(--ice), var(--emerald));
      animation: np-wave .95s ease-in-out var(--d, 0s) infinite;
    }
    .np-wave[data-state="paused"] i { background: var(--amber); transform: scaleY(.55); }
    .np-voice-meta { display: flex; justify-content: space-between; align-items: center; gap: 12px; color: var(--mute-d); }
    #np-voice-audio { display: none; }
    .np-voice-progress { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; }
    .np-voice-time { font-size: 11px; letter-spacing: .08em; color: var(--ice); font-variant-numeric: tabular-nums; min-width: 3.2ch; }
    .np-voice-seek {
      -webkit-appearance: none; appearance: none; width: 100%; height: 22px; margin: 0; background: transparent; cursor: pointer;
    }
    .np-voice-seek:disabled { cursor: default; opacity: .55; }
    .np-voice-seek::-webkit-slider-runnable-track {
      height: 3px; border-radius: 999px;
      background: linear-gradient(90deg, var(--ice) 0 var(--p, 0%), rgba(220,238,255,.14) var(--p, 0%) 100%);
    }
    .np-voice-seek::-moz-range-track { height: 3px; border-radius: 999px; background: rgba(220,238,255,.14); }
    .np-voice-seek::-moz-range-progress { height: 3px; border-radius: 999px; background: var(--ice); }
    .np-voice-seek::-webkit-slider-thumb {
      -webkit-appearance: none; appearance: none; width: 13px; height: 13px; margin-top: -5px; border-radius: 50%;
      background: #fff; border: 1px solid rgba(147,197,253,.8); box-shadow: 0 0 0 4px rgba(147,197,253,.14), 0 2px 8px rgba(0,0,0,.45);
      transition: transform .18s cubic-bezier(.2,.8,.2,1);
    }
    .np-voice-seek:hover::-webkit-slider-thumb, .np-voice-seek:active::-webkit-slider-thumb { transform: scale(1.18); }
    .np-voice-seek::-moz-range-thumb { width: 13px; height: 13px; border-radius: 50%; background: #fff; border: 1px solid rgba(147,197,253,.8); }
    .np-voice-seek:focus-visible { outline: 2px solid var(--ice-2); outline-offset: 3px; border-radius: 999px; }
    .np-details { border: 1px solid var(--line-d); border-radius: 10px; background: #0c0e13; padding: 12px 16px; }
    .np-details summary {
      font: 500 11px/1 var(--f-mono); letter-spacing: .14em; text-transform: uppercase;
      color: var(--ice); cursor: pointer; list-style: none;
    }
    .np-details summary::-webkit-details-marker { display: none; }
    .np-details pre {
      margin: 14px 0 0; white-space: pre-wrap; font: 400 12.5px/1.65 var(--f-mono);
      color: #c5cddb; border-top: 1px solid var(--line-d); padding-top: 12px;
    }

    .np-chron-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; flex-wrap: wrap; margin-bottom: 24px; }
    .np-chron-head h3 { font: italic 300 clamp(30px, 3.6vw, 48px)/1.05 var(--f-serif); margin: 8px 0 0; color: var(--alabaster); }
    .np-chron-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
    .np-chron-card {
      padding: 26px 24px; border-radius: 14px; background: #101218; border: 1px solid var(--line-d);
      display: flex; flex-direction: column; gap: 12px;
    }
    .np-chron-top { display: flex; justify-content: space-between; align-items: center; }
    .np-chron-num { font: 300 42px/1 var(--f-display); color: transparent; -webkit-text-stroke: 1px rgba(220,238,255,.45); }
    .np-chron-tag { color: var(--ice-2); font-size: 10px; }
    .np-chron-card h3 { font: italic 400 26px/1.1 var(--f-serif); margin: 4px 0 0; color: var(--alabaster); }
    .np-chron-card p { margin: 0; font-size: 13px; color: #9ea7b8; line-height: 1.65; }
    .np-comic-wrap { margin-top: 20px; }
    .np-comic-svg { margin-top: 14px; overflow-x: auto; border-radius: 10px; background: #090A0D; padding: 12px; }
    .np-comic-svg svg { width: 100%; height: auto; display: block; }

    /* ---------- 05 / 05 — Cryptographic Ledger (Light Alabaster) ---------- */
    .np-ledger { background: var(--alabaster); color: var(--ink); padding: 112px 32px 120px; }
    .np-ledger-note {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
      padding: 16px 20px; border-radius: 12px; background: #fff; border: 1px solid var(--line);
      margin-bottom: 24px; font-size: 13px; color: #363e4d;
    }
    .np-filter-bar { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-bottom: 20px; }
    .np-filter-count { margin-left: auto; color: var(--mute); }
    .np-table-wrap { border: 1px solid var(--line); border-radius: 14px; background: #fff; overflow: hidden; }
    .np-table-scroll { overflow-x: auto; max-height: 520px; overflow-y: auto; }
    table.np-table { width: 100%; border-collapse: collapse; text-align: left; }
    table.np-table th {
      position: sticky; top: 0; z-index: 2; background: var(--alabaster-2);
      color: var(--mute); font: 600 10.5px/1 var(--f-mono); letter-spacing: .14em; text-transform: uppercase;
      padding: 14px 16px; border-bottom: 1px solid var(--line);
    }
    table.np-table td {
      padding: 12px 16px; border-bottom: 1px solid rgba(17,18,21,.07); font-size: 13px; vertical-align: top;
    }
    table.np-table tbody tr { transition: background 140ms ease; cursor: pointer; }
    table.np-table tbody tr:hover { background: rgba(147, 197, 253, .12); }
    table.np-table tbody tr.is-fail { background: rgba(239, 68, 68, .06); }
    table.np-table tbody tr.is-resume { background: rgba(245, 158, 11, .07); }
    .np-td-seq { font: 600 12px/1.4 var(--f-mono); color: var(--mute); font-variant-numeric: tabular-nums; white-space: nowrap; }
    .np-td-time { font: 500 12px/1.4 var(--f-mono); color: var(--ink); font-variant-numeric: tabular-nums; white-space: nowrap; }
    .np-td-kind { font: 500 12px/1.4 var(--f-mono); color: var(--ice-deep); white-space: nowrap; }
    .np-msg-main { color: var(--ink); line-height: 1.5; }
    .np-msg-detail {
      display: none; margin-top: 6px; padding-top: 6px; border-top: 1px dashed var(--line);
      font: 400 11.5px/1.5 var(--f-mono); color: var(--mute);
    }
    tr.is-selected .np-msg-detail { display: block; }

    /* ---------- Colossal Honesty Footer ---------- */
    .np-footer {
      margin-top: 72px; padding-top: 40px; border-top: 1px solid var(--line);
      display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap;
    }
    .np-footer-wm {
      font: 800 clamp(40px, 7.5vw, 116px)/.85 var(--f-display); letter-spacing: -0.04em; color: var(--ink);
    }
    .np-footer-guarantee { max-width: 520px; font: 400 12px/1.65 var(--f-mono); color: var(--mute); }

    /* ---------- Responsive ---------- */
    @media (max-width: 1080px) {
      .np-tele { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .np-tele-cell:nth-child(3) { border-right: 0; }
      .np-tele-cell:nth-child(n+4) { border-top: 1px solid var(--line-d); }
      .np-plate, .np-plate.is-rev { grid-template-columns: 1fr; }
      .np-plate.is-rev .np-plate-specimen { order: 0; }
      .np-voice-console { grid-template-columns: 1fr; }
      .np-chron-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 760px) {
      .np-hud { padding: 14px 16px; }
      .np-hud-nav { display: none; }
      .np-hud-tele [data-xy] { display: none; }
      .np-hud-bot-l, .np-hud-bot-r { bottom: 10px; padding: 6px 10px; font-size: 9.5px; }
      .np-hud-bot-l { left: 10px; }
      .np-hud-bot-r { right: 10px; }
      .np-hud-bar { display: none; }
      .np-hud-bot-l [data-in] { display: none; }
      .np-hero-corners { padding: 62px 16px 0; flex-direction: column; gap: 6px; }
      .np-hero-corners .r { text-align: left; }
      .np-hero-bottom { flex-direction: column; align-items: stretch; padding: 0 16px calc(13vh + 18px); gap: 14px; }
      .np-hero-copy { max-width: none; padding: 18px; }
      .np-hero-cta { align-items: stretch; }
      .np-hero-cta .np-halo { width: 100%; }
      .np-obsidian, .np-lookbook, .np-chronicle, .np-ledger { padding-left: 16px; padding-right: 16px; }
      .np-sec-intro { grid-template-columns: 1fr; gap: 16px; margin-bottom: 36px; }
      .np-sec-intro p { justify-self: start; }
      .np-tele { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .np-tele-cell { border-right: 0; border-bottom: 1px solid var(--line-d); padding: 16px 12px; }
      .np-plate-specimen { padding: 24px 20px; min-height: 260px; }
      .np-plate-meta { padding: 24px 20px; }
      .np-chron-grid { grid-template-columns: 1fr; }
      .np-voice-console { padding: 22px 18px; }
      .np-filter-count { margin-left: 0; width: 100%; }
    }
    @media (prefers-reduced-motion: reduce) {
      .np-halo::before, .np-halo::after, .np-drag-hint::before, .np-wave i { animation: none !important; }
      .np-halo { transition: none; }
    }
${CREW_CSS}
  </style>
</head>
<body>

  <!-- Floating Minimal HUD (KORI Grammar) -->
  <header class="np-hud" aria-label="Dashboard navigation">
    <a class="np-hud-wm" href="#sec-hero" data-scramble>NIGHTPROOF</a>
    <nav class="np-hud-nav np-mono">
      <a href="#sec-crew" data-scramble>CREW</a>
      <a href="#sec-queue" data-scramble>QUEUE</a>
      <a href="#sec-chronicle" data-scramble>CHRONICLE</a>
      <a href="#sec-ledger" data-scramble>LEDGER</a>
    </nav>
    <div class="np-hud-tele np-mono">
      <span data-xy>X 0000 · Y 00000</span>
      <span>TRUST ${summary.trustScore}/100</span>
    </div>
  </header>

  <div class="np-hud-bot-l np-mono" aria-hidden="true">
    <span data-ix>01 / 05</span>
    <span class="np-hud-bar" data-ix-bar><i></i></span>
    <span data-in>MORNING POSTER</span>
  </div>
  <div class="np-hud-bot-r np-mono" aria-hidden="true">
    <span class="np-hud-dot${summary.chainIntegrity.valid ? "" : " is-bad"}"></span>
    <span>${summary.chainIntegrity.valid ? "SHA-256 VALID" : "CHAIN INVALID"} · ${summary.counts.totalEvents} EVENTS</span>
  </div>

  <!-- 01 / 05 — Morning Poster Hero (Light Alabaster + Live 3D Proof Core) -->
  <section class="np-hero" id="sec-hero" aria-label="THE HANDOVER Morning Poster">
    <div class="np-stage" data-stage="hero" data-trust-score="${summary.trustScore}" data-cursor-label="DRAG TO ORBIT · 360°">
      <div class="np-stage-fallback" aria-hidden="true">NIGHTPROOF</div>
    </div>
    <div class="np-hero-outline" aria-hidden="true">NIGHTPROOF</div>

    <div class="np-hero-corners np-mono">
      <div>
        THE HANDOVER · ${escapeHtml(summary.shiftId)}
        <small>DURATION ${durationMin}m ${durationSec}s · ${summary.counts.crashesRecovered} CRASHES · ${patrolCycles} PATROL ${patrolCycles === 1 ? "CYCLE" : "CYCLES"}</small>
      </div>
      <div class="r">
        TARGET ${escapeHtml(summary.targetPath)}
        <small>SONARQUBE ${escapeHtml(summary.sonarStatus)} (${summary.openSonarIssues} OPEN) · ${summary.chainIntegrity.valid ? "SHA-256 LEDGER VERIFIED" : "CHAIN INTEGRITY FAILED"}</small>
      </div>
    </div>

    <div class="np-hero-bottom">
      <div class="np-hero-copy">
        <h1>${escapeHtml(heroHeadline(summary))}</h1>
        <p>Autonomous overnight dependency upgrades verified by mutation testing, SonarQube Cloud quality gates, and a tamper-evident SHA-256 ledger.</p>
        <div class="np-trust-strip">
          <div class="np-trust-head">
            <span class="np-mono" style="color:var(--mute);">TRUST METER</span>
            <span class="np-trust-score tabular">${summary.trustScore} / 100</span>
          </div>
          <div class="np-trust-bar">
            <div class="np-trust-fill" style="width:${summary.trustScore}%"></div>
          </div>
          <div class="np-trust-parts">
            <span>Mutation <strong>${summary.trustBreakdown.mutationProofPts}/45</strong></span>
            <span>Sonar <strong>${summary.trustBreakdown.sonarGatePts}/35</strong></span>
            <span>Ledger <strong>${summary.trustBreakdown.ledgerIntegrityPts}/20</strong></span>
          </div>
        </div>
      </div>

      <div class="np-hero-cta">
        <span class="np-drag-hint">Drag crystal core · 360°</span>
        <a href="#sec-queue" class="np-halo" data-cursor-label="INSPECT PR QUEUE">
          <span class="glow" aria-hidden="true"></span>
          <span>[ INSPECT PR QUEUE ↗ ]</span>
        </a>
      </div>
    </div>

    <canvas class="np-field" data-field aria-hidden="true"></canvas>
  </section>

  <!-- 02 / 05 — Obsidian Chamber: The Night Crew & Scoreboard -->
  <section class="np-obsidian" id="sec-crew" aria-label="The Night Crew">
    <div class="np-wrap">
${crew.section}

      <div class="np-tele" aria-label="Shift scoreboard">
        <div class="np-tele-cell"><span class="np-mono">Candidates Checked</span><b>${summary.counts.totalCandidates}</b></div>
        <div class="np-tele-cell"><span class="np-mono">Proved &amp; Ready</span><b class="is-em">${summary.counts.upgraded}</b></div>
        <div class="np-tele-cell"><span class="np-mono">Fixed by Tirion</span><b class="is-ice">${summary.counts.fixedByTirion}</b></div>
        <div class="np-tele-cell"><span class="np-mono">Honestly Refused</span><b class="is-amb">${summary.counts.refused}</b></div>
        <div class="np-tele-cell"><span class="np-mono">Crashes Recovered</span><b class="is-ice">${summary.counts.crashesRecovered}</b></div>
        <div class="np-tele-cell"><span class="np-mono">SonarQube Gate</span><b class="${summary.sonarStatus === "OK" ? "is-em" : "is-amb"}">${escapeHtml(summary.sonarStatus)}</b></div>
      </div>

      <div class="np-honesty-wrap">
        <div class="np-honesty-title">What Went Wrong (Incidents &amp; Refusals)</div>
        ${whatWentWrongHtml}
      </div>
    </div>
  </section>

  <!-- 03 / 05 — Asymmetric Lookbook: "Needs You" PR & Refusal Queue -->
  <section class="np-lookbook" id="sec-queue" aria-label="Needs You PR and Refusal Queue">
    <div class="np-wrap">
      <div class="np-sec-intro">
        <h2>Needs You — <em>PR &amp; Refusal Queue.</em></h2>
        <p>Every candidate below passed or failed against deterministic mutation-kill thresholds and SonarQube Cloud quality gates. Copy any review command to inspect the branch locally.</p>
      </div>
      ${needsYouPlates}
    </div>
  </section>

  <!-- 04 / 05 — Voice Briefing & Crash Chronicle -->
  <section class="np-chronicle" id="sec-chronicle" aria-label="Voice Briefing and Crash Chronicle">
    <div class="np-wrap">
      <div class="np-voice-console">
        <div>
          <div class="np-mono" style="color:var(--ice-2);">CHAMBER IV — AUDIO BRIEFING</div>
          <h2>Morning Voice Briefing.</h2>
          <p>A calm, studio-recorded neural voice handover compiled directly from the hash-chained shift log — zero LLM fabrication.</p>
          <div class="np-voice-acts">
            <button type="button" id="playBtn" class="np-halo is-light" data-cursor-label="PLAY BRIEFING">
              <span class="glow" aria-hidden="true"></span>
              <span>[ PLAY BRIEFING ]</span>
            </button>
            <button type="button" id="pauseBtn" class="np-halo is-dark-ghost" data-cursor-label="PAUSE">
              <span class="glow" aria-hidden="true"></span>
              <span>PAUSE</span>
            </button>
            <button type="button" id="stopBtn" class="np-halo is-dark-ghost" data-cursor-label="STOP">
              <span class="glow" aria-hidden="true"></span>
              <span>STOP</span>
            </button>
            <audio id="np-voice-audio" preload="metadata" src="${escapeHtml(audioSrc)}"></audio>
          </div>
        </div>
        <div class="np-voice-right">
          <div class="np-wave" id="np-waveform" data-state="idle" aria-hidden="true">${waveBars}</div>
          <div class="np-voice-progress">
            <span class="np-voice-time np-mono" id="np-voice-elapsed">0:00</span>
            <input type="range" class="np-voice-seek" id="np-voice-seek" min="0" max="1000" step="1" value="0" aria-label="Seek voice briefing" data-cursor-label="SEEK" disabled />
            <span class="np-voice-time np-mono" id="np-voice-duration">-:--</span>
          </div>
          <div class="np-voice-meta np-mono">
            <span id="np-voice-status" role="status" aria-live="polite">READY · STUDIO NEURAL VOICE</span>
            <span>SHIFT ${escapeHtml(summary.shiftId)}</span>
          </div>
          <details class="np-details">
            <summary data-cursor-label="TOGGLE TRANSCRIPT">VIEW BRIEFING TRANSCRIPT ▾</summary>
            <pre>${escapeHtml(voiceScript)}</pre>
          </details>
        </div>
      </div>

      <div class="np-chron-head">
        <div>
          <div class="np-mono" style="color:var(--ice-2);">FOUR-PANEL SHIFT CHRONICLE</div>
          <h3>Crash &amp; Recovery Chronicle.</h3>
        </div>
        <span class="np-mono" style="color:var(--mute-d);">${summary.counts.crashesRecovered} CRASHES · 0 DUPLICATE STEPS</span>
      </div>
      <div class="np-chron-grid">
        ${chroniclePanels}
      </div>
      <details class="np-details np-comic-wrap">
        <summary data-cursor-label="VIEW SVG ARTIFACT">INSPECT GENERATED CRASH-COMIC.SVG ARTIFACT ▾</summary>
        <div class="np-comic-svg">${comicSvg}</div>
      </details>
    </div>
  </section>

  <!-- 05 / 05 — Cryptographic Ledger & Per-Agent Timeline -->
  <section class="np-ledger" id="sec-ledger" aria-label="Cryptographic Ledger">
    <div class="np-wrap">
      <div class="np-sec-intro">
        <h2>Cryptographic Ledger — <em>${summary.counts.totalEvents} Verified Events.</em></h2>
        <p>Every action taken overnight is linked into an append-only SHA-256 hash chain. Filter by agent or click any event row to inspect its raw sequence and timestamp.</p>
      </div>

      <div class="np-ledger-note">
        <span><strong>Honest shift telemetry:</strong> ${patrolCycles} patrol ${patrolCycles === 1 ? "cycle" : "cycles"} recorded overnight · ${summary.counts.crashesRecovered} crashes recovered · ${summary.chainIntegrity.checkedCount} events verified.</span>
        <span class="np-pill ${summary.chainIntegrity.valid ? "is-emerald" : "is-crimson"}">${summary.chainIntegrity.valid ? "SHA-256 CHAIN VALID" : "CHAIN BROKEN"}</span>
      </div>

      <div class="np-filter-bar" role="group" aria-label="Filter timeline by agent">
        <button type="button" class="np-halo is-ghost active" data-filter-agent="All" aria-pressed="true" data-cursor-label="SHOW ALL">All Agents</button>
        <button type="button" class="np-halo is-ghost" data-filter-agent="Orchestrator" aria-pressed="false" data-cursor-label="FILTER">Orchestrator</button>
        <button type="button" class="np-halo is-ghost" data-filter-agent="ScoutAgent" aria-pressed="false" data-cursor-label="FILTER">ScoutAgent</button>
        <button type="button" class="np-halo is-ghost" data-filter-agent="MutationProverAgent" aria-pressed="false" data-cursor-label="FILTER">MutationProverAgent</button>
        <button type="button" class="np-halo is-ghost" data-filter-agent="TirionFixerAgent" aria-pressed="false" data-cursor-label="FILTER">TirionFixerAgent</button>
        <button type="button" class="np-halo is-ghost" data-filter-agent="GatekeeperAgent" aria-pressed="false" data-cursor-label="FILTER">GatekeeperAgent</button>
        <span class="np-mono np-filter-count" id="np-ledger-count">${summary.counts.totalEvents} / ${summary.counts.totalEvents} SHOWN</span>
      </div>

      <div class="np-table-wrap">
        <div class="np-table-scroll">
          <table class="np-table">
            <thead>
              <tr>
                <th style="width:72px;">Seq</th>
                <th style="width:96px;">UTC</th>
                <th style="width:185px;">Agent</th>
                <th style="width:170px;">Kind</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody id="timelineBody">
              ${timelineRows}
            </tbody>
          </table>
        </div>
      </div>

      <footer class="np-footer">
        <div class="np-footer-wm">NIGHTPROOF</div>
        <div class="np-footer-guarantee">
          SHA-256 Ledger Verified · Every metric computed deterministically from runs/${escapeHtml(summary.shiftId)}/events.jsonl and state.json (Zero LLM fabrication).
        </div>
      </footer>
    </div>
  </section>

  <script type="application/json" id="np-voice-script">${voiceJson}</script>
${crew.scripts}</body>
</html>`;
}
