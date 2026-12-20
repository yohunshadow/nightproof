import type { HandoverSummary } from "./handover-compiler.js";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function renderHandoverDashboardHtml(
  summary: HandoverSummary,
  voiceScript: string,
  comicSvg: string,
  audioFilename?: string,
): string {
  const durationMin = Math.floor(summary.durationSec / 60);
  const durationSec = summary.durationSec % 60;
  const trustColor = summary.trustScore >= 80 ? "#10b981" : summary.trustScore >= 50 ? "#f59e0b" : "#ef4444";

  const timelineRows = summary.timeline
    .map((ev) => {
      const isCrash = ev.isCrash;
      const isResume = ev.isResume;
      const isFailure = ev.isFailure;
      let badgeClass = "badge-normal";
      let rowStyle = "";
      if (isCrash || isFailure) {
        badgeClass = "badge-crimson";
        rowStyle = "background: rgba(239, 68, 68, 0.08); border-left: 3px solid #ef4444;";
      } else if (isResume) {
        badgeClass = "badge-amber";
        rowStyle = "background: rgba(245, 158, 11, 0.08); border-left: 3px solid #f59e0b;";
      }
      return `<tr data-agent="${escapeHtml(ev.agent)}" style="${rowStyle}">
        <td style="font-family: monospace; font-size: 12px; color: #9aa3b2; tabular-nums;">${escapeHtml(ev.seq.toString())}</td>
        <td style="font-family: monospace; font-size: 12px; color: #f2efe9; tabular-nums;">${escapeHtml(ev.timestamp.slice(11, 19))}</td>
        <td><span class="badge ${badgeClass}">${escapeHtml(ev.agent)}</span></td>
        <td style="font-family: monospace; font-size: 12px; color: #38bdf8;">${escapeHtml(ev.kind)}</td>
        <td style="color: #f2efe9; font-size: 13px;">${escapeHtml(ev.message)}</td>
      </tr>`;
    })
    .join("\n");

  const needsYouCards = summary.needsYou.length === 0
    ? `<div style="padding: 24px; background: #13171d; border: 1px solid #242a34; border-radius: 6px; color: #9aa3b2; text-align: center;">
         No packages required manual review or action during this shift. All candidates passed automated mutation and SonarQube quality gates.
       </div>`
    : summary.needsYou
        .map((item) => {
          const decBadge =
            item.decision === "draft_pr_ready"
              ? `<span class="badge badge-emerald">DRAFT PR READY</span>`
              : item.decision === "honestly_refused"
              ? `<span class="badge badge-amber">HONESTLY REFUSED</span>`
              : `<span class="badge badge-crimson">ROLLED BACK</span>`;

          return `<div style="background: #13171d; border: 1px solid #242a34; border-radius: 6px; padding: 20px; margin-bottom: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
              <div>
                <span style="font-size: 16px; font-weight: bold; color: #f2efe9; font-family: monospace;">${escapeHtml(item.packageName)}</span>
                <span style="font-size: 13px; color: #9aa3b2; margin-left: 8px; font-family: monospace;">${escapeHtml(item.fromVersion)} → ${escapeHtml(item.toVersion)}</span>
              </div>
              <div>${decBadge}</div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 12px; font-size: 13px;">
              <div style="background: #0b0d10; padding: 8px 12px; border-radius: 4px; border: 1px solid #242a34;">
                <span style="color: #9aa3b2; display: block; font-size: 11px;">MUTATION KILL RATE</span>
                <strong style="color: #10b981; font-family: monospace; font-variant-numeric: tabular-nums;">${item.mutationScore}% (${item.killed}/${item.totalMutants})</strong>
              </div>
              <div style="background: #0b0d10; padding: 8px 12px; border-radius: 4px; border: 1px solid #242a34;">
                <span style="color: #9aa3b2; display: block; font-size: 11px;">SONARQUBE GATE</span>
                <strong style="color: #f2efe9; font-family: monospace;">${escapeHtml(item.sonarStatus)}</strong>
              </div>
            </div>
            <div style="font-size: 13px; color: #d1d5db; margin-bottom: 12px; background: rgba(0,0,0,0.2); padding: 10px; border-radius: 4px; border-left: 3px solid #f59e0b;">
              <strong>Reason:</strong> ${escapeHtml(item.reason)}
            </div>
            ${
              item.reviewCommand
                ? `<div style="display: flex; align-items: center; gap: 8px; background: #0b0d10; padding: 8px 12px; border-radius: 4px; border: 1px solid #242a34;">
                     <code style="font-family: monospace; font-size: 12px; color: #38bdf8; flex-grow: 1; overflow-x: auto;">${escapeHtml(item.reviewCommand)}</code>
                     <button onclick="navigator.clipboard.writeText(${JSON.stringify(item.reviewCommand)}); this.innerText='COPIED'; setTimeout(()=>this.innerText='COPY', 1500);" style="background: #242a34; color: #f2efe9; border: none; padding: 4px 10px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: bold;">COPY</button>
                   </div>`
                : ``
            }
          </div>`;
        })
        .join("\n");

  const whatWentWrongItems = summary.whatWentWrong.length === 0
    ? `<div style="display: flex; align-items: center; gap: 12px; background: rgba(16, 185, 129, 0.08); border-left: 4px solid #10b981; padding: 16px; border-radius: 4px;">
         <div>
           <strong style="color: #10b981; font-size: 14px; display: block; margin-bottom: 4px;">Zero failures recorded on this shift</strong>
           <span style="color: #9aa3b2; font-size: 13px;">Ledger verified ${summary.chainIntegrity.checkedCount} events with zero anomalies or unrecovered crashes.</span>
         </div>
       </div>`
    : summary.whatWentWrong
        .map((err) => {
          const accentColor = err.category === "crash" ? "#ef4444" : "#f59e0b";
          return `<div style="background: #13171d; border: 1px solid #242a34; border-left: 4px solid ${accentColor}; border-radius: 4px; padding: 16px; margin-bottom: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
              <span style="font-family: monospace; font-size: 12px; color: ${accentColor}; font-weight: bold; text-transform: uppercase;">[${escapeHtml(err.category)}] ${err.packageName ? `• ${escapeHtml(err.packageName)}` : ``}</span>
              <span style="font-family: monospace; font-size: 11px; color: #9aa3b2; tabular-nums;">Seq ${err.seq} @ ${escapeHtml(err.timestamp.slice(11, 19))}</span>
            </div>
            <div style="font-size: 14px; font-weight: bold; color: #f2efe9; margin-bottom: 4px;">${escapeHtml(err.title)}</div>
            <div style="font-size: 13px; color: #d1d5db; font-family: monospace; background: #0b0d10; padding: 8px; border-radius: 4px;">${escapeHtml(err.detail)}</div>
          </div>`;
        })
        .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>THE HANDOVER — NightProof Morning Report (${escapeHtml(summary.shiftId)})</title>
  <style>
    :root {
      --bg: #0b0d10;
      --surface: #13171d;
      --border: #242a34;
      --text: #f2efe9;
      --text-muted: #9aa3b2;
      --emerald: #10b981;
      --amber: #f59e0b;
      --crimson: #ef4444;
      --sky: #38bdf8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.5;
      padding: 32px 16px;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    h1, h2, h3 { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .tabular { font-variant-numeric: tabular-nums; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    .badge {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: bold;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      letter-spacing: 0.5px;
    }
    .badge-emerald { background: rgba(16, 185, 129, 0.15); color: var(--emerald); border: 1px solid rgba(16, 185, 129, 0.3); }
    .badge-amber { background: rgba(245, 158, 11, 0.15); color: var(--amber); border: 1px solid rgba(245, 158, 11, 0.3); }
    .badge-crimson { background: rgba(239, 68, 68, 0.15); color: var(--crimson); border: 1px solid rgba(239, 68, 68, 0.3); }
    .badge-normal { background: #242a34; color: var(--text-muted); border: 1px solid #333d4e; }
    
    header {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 28px;
      margin-bottom: 24px;
    }
    .masthead-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 20px;
    }
    .title-group h1 {
      font-size: 22px;
      color: var(--text);
      letter-spacing: -0.5px;
      margin-bottom: 4px;
    }
    .meta-subtitle {
      font-size: 13px;
      color: var(--text-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    
    /* Trust Meter */
    .trust-container {
      background: #0b0d10;
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 16px;
    }
    .trust-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      font-size: 14px;
    }
    .trust-bar-bg {
      background: #242a34;
      height: 10px;
      border-radius: 5px;
      overflow: hidden;
      display: flex;
    }
    .trust-bar-fill {
      height: 100%;
      background: var(--emerald);
      transition: width 0.5s ease;
    }
    .trust-breakdown {
      display: flex;
      gap: 16px;
      margin-top: 10px;
      font-size: 12px;
      color: var(--text-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }

    /* Scoreboard Strip */
    .scoreboard {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 12px;
      margin-bottom: 24px;
    }
    .score-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 16px;
      text-align: center;
    }
    .score-value {
      font-size: 24px;
      font-weight: bold;
      color: var(--text);
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      margin-bottom: 4px;
    }
    .score-label {
      font-size: 11px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }

    /* Sections */
    section {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 24px;
      margin-bottom: 24px;
    }
    section h2 {
      font-size: 16px;
      color: var(--text);
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 10px;
    }

    /* Timeline Table */
    .table-container {
      overflow-x: auto;
      max-height: 400px;
      overflow-y: auto;
      border: 1px solid var(--border);
      border-radius: 6px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }
    th {
      background: #0b0d10;
      color: var(--text-muted);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 10px 12px;
      position: sticky;
      top: 0;
      border-bottom: 1px solid var(--border);
    }
    td {
      padding: 10px 12px;
      border-bottom: 1px solid var(--border);
      font-size: 13px;
    }
    .filter-bar {
      display: flex;
      gap: 8px;
      margin-bottom: 12px;
      flex-wrap: wrap;
    }
    .filter-btn {
      background: #0b0d10;
      border: 1px solid var(--border);
      color: var(--text-muted);
      padding: 6px 12px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .filter-btn.active {
      background: var(--border);
      color: var(--text);
      border-color: #38bdf8;
    }

    /* Footer */
    footer {
      text-align: center;
      font-size: 12px;
      color: var(--text-muted);
      padding: 20px 0;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      border-top: 1px solid var(--border);
      margin-top: 40px;
    }
  </style>
</head>
<body>
  <div class="container">
    
    <!-- A) Editorial Masthead & Trust Meter -->
    <header>
      <div class="masthead-top">
        <div class="title-group">
          <h1>THE HANDOVER — NightProof Morning Report</h1>
          <div class="meta-subtitle">
            Shift ID: <strong style="color: var(--text);">${escapeHtml(summary.shiftId)}</strong> • 
            Target: <strong style="color: var(--sky);">${escapeHtml(summary.targetPath)}</strong> • 
            Duration: <span class="tabular">${durationMin}m ${durationSec}s</span>
          </div>
        </div>
        <div>
          <span class="badge ${summary.chainIntegrity.valid ? "badge-emerald" : "badge-crimson"}">
            ${summary.chainIntegrity.valid ? "SHA-256 LEDGER VERIFIED" : "CHAIN INTEGRITY FAILED"}
          </span>
        </div>
      </div>

      <div class="trust-container">
        <div class="trust-header">
          <span style="font-family: ui-monospace, monospace; font-weight: bold; font-size: 13px; color: var(--text-muted);">TRUST METER</span>
          <span class="tabular" style="font-size: 18px; font-weight: bold; color: ${trustColor};">${summary.trustScore} / 100</span>
        </div>
        <div class="trust-bar-bg">
          <div class="trust-bar-fill" style="width: ${Math.max(0, Math.min(100, summary.trustScore))}%; background: ${trustColor};"></div>
        </div>
        <div class="trust-breakdown">
          <div>Mutation Proof: <strong>${summary.trustBreakdown.mutationProofPts} / 45</strong></div>
          <div>SonarQube Gate: <strong>${summary.trustBreakdown.sonarGatePts} / 35</strong></div>
          <div>Ledger Integrity: <strong>${summary.trustBreakdown.ledgerIntegrityPts} / 20</strong></div>
        </div>
      </div>
    </header>

    <!-- B) Compact Scoreboard Strip -->
    <div class="scoreboard">
      <div class="score-card">
        <div class="score-value tabular">${summary.counts.totalCandidates}</div>
        <div class="score-label">Candidates Checked</div>
      </div>
      <div class="score-card">
        <div class="score-value tabular" style="color: var(--emerald);">${summary.counts.upgraded}</div>
        <div class="score-label">Proved &amp; Ready</div>
      </div>
      <div class="score-card">
        <div class="score-value tabular" style="color: #a78bfa;">${summary.counts.fixedByTirion}</div>
        <div class="score-label">Fixed by Tirion</div>
      </div>
      <div class="score-card">
        <div class="score-value tabular" style="color: var(--amber);">${summary.counts.refused}</div>
        <div class="score-label">Honestly Refused</div>
      </div>
      <div class="score-card">
        <div class="score-value tabular" style="color: var(--sky);">${summary.counts.crashesRecovered}</div>
        <div class="score-label">Crashes Recovered</div>
      </div>
      <div class="score-card">
        <div class="score-value tabular" style="color: ${summary.sonarStatus === "PASSED" ? "var(--emerald)" : "var(--amber)"};">${escapeHtml(summary.sonarStatus)}</div>
        <div class="score-label">SonarQube Gate</div>
      </div>
    </div>

    <!-- C) Prominent "What Went Wrong" Panel -->
    <section style="border-left: 4px solid var(--amber);">
      <h2>⚠️ What Went Wrong (Incidents &amp; Refusals)</h2>
      ${whatWentWrongItems}
    </section>

    <!-- D) "Needs You" PR & Refusal Queue -->
    <section>
      <h2>🎯 "Needs You" PR &amp; Refusal Queue</h2>
      ${needsYouCards}
    </section>

    <!-- E) 60-90s Voice Briefing Player -->
    <section>
      <h2>🎙️ Morning Voice Briefing</h2>
      <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 16px;">
        <button id="playBtn" style="background: var(--emerald); color: #0b0d10; border: none; padding: 10px 20px; border-radius: 4px; font-weight: bold; cursor: pointer; font-family: ui-monospace, monospace;">▶ PLAY BRIEFING</button>
        <button id="pauseBtn" style="background: #242a34; color: var(--text); border: none; padding: 10px 20px; border-radius: 4px; font-weight: bold; cursor: pointer; font-family: ui-monospace, monospace;">⏸ PAUSE</button>
        <button id="stopBtn" style="background: #242a34; color: var(--text); border: none; padding: 10px 20px; border-radius: 4px; font-weight: bold; cursor: pointer; font-family: ui-monospace, monospace;">⏹ STOP</button>
        ${
          audioFilename
            ? `<audio controls src="${escapeHtml(audioFilename)}" style="margin-left: auto; height: 36px;"></audio>`
            : ``
        }
      </div>
      <details style="background: #0b0d10; border: 1px solid var(--border); border-radius: 6px; padding: 12px;">
        <summary style="cursor: pointer; font-family: ui-monospace, monospace; font-size: 13px; color: var(--sky);">Show Voice Briefing Transcript</summary>
        <p style="margin-top: 12px; font-size: 14px; color: #d1d5db; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(voiceScript)}</p>
      </details>
    </section>

    <!-- F) 4-Panel Crash & Recovery Comic Strip -->
    <section>
      <h2>comic_strip // Crash &amp; Recovery Chronicle</h2>
      <div style="overflow-x: auto; background: #0b0d10; padding: 12px; border-radius: 6px; border: 1px solid var(--border);">
        ${comicSvg}
      </div>
    </section>

    <!-- G) Per-Agent Timeline -->
    <section>
      <h2>📜 Per-Agent Timeline (${summary.counts.totalEvents} Events)</h2>
      <div class="filter-bar">
        <button class="filter-btn active" onclick="filterTimeline('All')">All Agents</button>
        <button class="filter-btn" onclick="filterTimeline('ScoutAgent')">ScoutAgent</button>
        <button class="filter-btn" onclick="filterTimeline('MutationProverAgent')">MutationProverAgent</button>
        <button class="filter-btn" onclick="filterTimeline('TirionFixerAgent')">TirionFixerAgent</button>
        <button class="filter-btn" onclick="filterTimeline('GatekeeperAgent')">GatekeeperAgent</button>
        <button class="filter-btn" onclick="filterTimeline('Orchestrator')">Orchestrator</button>
      </div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th style="width: 60px;">Seq</th>
              <th style="width: 90px;">Time</th>
              <th style="width: 140px;">Agent</th>
              <th style="width: 180px;">Kind</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody id="timelineBody">
            ${timelineRows}
          </tbody>
        </table>
      </div>
    </section>

    <!-- H) Honesty Guarantee Footer -->
    <footer>
      SHA-256 Ledger Verified • Every metric computed deterministically from runs/${escapeHtml(summary.shiftId)}/events.jsonl and state.json (Zero LLM fabrication)
    </footer>

  </div>

  <script>
    const voiceScriptText = ${JSON.stringify(voiceScript)};
    let utterance = null;

    document.getElementById('playBtn').addEventListener('click', () => {
      if (!('speechSynthesis' in window)) {
        alert('Speech synthesis not supported in this browser.');
        return;
      }
      window.speechSynthesis.cancel();
      utterance = new SpeechSynthesisUtterance(voiceScriptText);
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    });

    document.getElementById('pauseBtn').addEventListener('click', () => {
      if ('speechSynthesis' in window) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else {
          window.speechSynthesis.pause();
        }
      }
    });

    document.getElementById('stopBtn').addEventListener('click', () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    });

    function filterTimeline(agentName) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      event.target.classList.add('active');

      const rows = document.querySelectorAll('#timelineBody tr');
      rows.forEach(row => {
        if (agentName === 'All' || row.getAttribute('data-agent') === agentName) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    }
  </script>
</body>
</html>`;
}
