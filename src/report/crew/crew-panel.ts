import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { HandoverSummary } from "../handover-compiler.js";
import { buildCrew, type CrewMember } from "./crew-model.js";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

let cachedBundle: string | null = null;

/** Load the prebuilt, checked-in bundle. Deterministic: same file every run. */
export function loadCrewBundle(): string {
  if (cachedBundle !== null) return cachedBundle;
  const here = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.join(here, "crew-bundle.js"),
    path.resolve(process.cwd(), "src/report/crew/crew-bundle.js"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) {
      cachedBundle = fs.readFileSync(c, "utf8");
      return cachedBundle;
    }
  }
  cachedBundle = "";
  return cachedBundle;
}

const STATE_TEXT: Record<string, string> = {
  idle: "idle",
  thinking: "working",
  notify: "done",
  alert: "problem",
  sleep: "asleep",
};

function fallbackCards(crew: CrewMember[]): string {
  return crew
    .map(
      (m) =>
        '<li class="np-crew-card np-crew-static" data-agent="' +
        escapeHtml(m.agent) +
        '" data-tone="' +
        (m.outcome === "failed" ? "bad" : "ok") +
        '" style="--crew-color:' +
        escapeHtml(m.color) +
        '">' +
        '<div class="np-crew-hit">' +
        '<span class="np-crew-stage np-crew-stage-static" aria-hidden="true"><span class="np-crew-silhouette"></span></span>' +
        '<span class="np-crew-name">' +
        escapeHtml(m.name) +
        "</span>" +
        '<span class="np-crew-duty">' +
        escapeHtml(m.duty) +
        "</span>" +
        '<span class="np-crew-status"><span class="np-crew-dot" data-state="' +
        m.finalState +
        '"></span><span class="np-crew-status-text">' +
        escapeHtml(m.outcomeLabel) +
        ", " +
        STATE_TEXT[m.finalState] +
        "</span></span>" +
        "</div></li>",
    )
    .join("\n");
}

export const CREW_CSS = [
  "    /* 02 Obsidian Chamber — Night Crew (3D jelly holographic BloubBot avatars) */",
  "    .np-crew { --np-hx: 0.5; --np-hy: 0.3; position: relative; }",
  "    .np-crew-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px 36px; flex-wrap: wrap; margin-bottom: 36px; }",
  "    .np-crew-kicker { font: 500 11px/1 var(--f-mono); letter-spacing: .16em; text-transform: uppercase; color: var(--ice-2); margin-bottom: 14px; }",
  "    .np-crew-title { font: italic 300 clamp(38px, 4.6vw, 68px)/1.02 var(--f-serif); letter-spacing: -0.015em; color: var(--alabaster); margin: 0 0 14px; }",
  "    .np-crew-lede { color: #a9b1bf; font-size: 14px; line-height: 1.7; max-width: 60ch; margin: 0; }",
  "    .np-crew-legend { display: flex; flex-wrap: wrap; gap: 8px 18px; font: 400 11px/1 var(--f-mono); letter-spacing: .12em; text-transform: uppercase; color: var(--mute-d); }",
  "    .np-crew-legend span { display: inline-flex; align-items: center; gap: 7px; }",
  "    .np-crew-grid { list-style: none; display: grid; gap: 16px; grid-template-columns: repeat(5, minmax(0, 1fr)); padding: 0; margin: 0; }",
  "    .np-crew-card { position: relative; border-radius: 14px; background: #101217; border: 1px solid var(--line-d); transition: border-color 200ms ease, transform 240ms var(--ease-out); }",
  "    .np-crew-card::after { content: ''; position: absolute; left: 16px; right: 16px; bottom: 0; height: 2px; background: var(--crew-color, #93C5FD); opacity: 0.55; border-radius: 2px 2px 0 0; transform: scaleX(0.32); transform-origin: left center; transition: transform 280ms var(--ease-out), opacity 200ms ease; }",
  "    .np-crew-hit { all: unset; box-sizing: border-box; cursor: pointer; display: flex; flex-direction: column; width: 100%; height: 100%; padding: 18px 16px 20px; border-radius: 14px; transition: transform 150ms var(--ease-out); -webkit-tap-highlight-color: transparent; }",
  "    .np-crew-static .np-crew-hit { cursor: default; }",
  "    .np-crew-hit:focus-visible { outline: 2px solid var(--ice-2); outline-offset: 3px; }",
  "    .np-crew-hit:active { transform: scale(0.975); }",
  "    .np-crew-stage { position: relative; display: grid; place-items: center; height: 148px; margin: 0 0 14px; border-radius: 10px; background: radial-gradient(circle at 50% 42%, #151923 0%, #090A0D 82%); border: 1px solid rgba(220,238,255,.06); overflow: hidden; }",
  "    .np-crew-stage svg { display: block; overflow: visible; }",
  "    .np-crew .np-holo-grad { transition: transform 220ms cubic-bezier(0.23, 1, 0.32, 1); transform: translate(calc((var(--np-hx) - 0.5) * 150px), calc((var(--np-hy) - 0.5) * 110px)) rotate(calc((var(--np-hx) - 0.5) * 50deg)); transform-box: view-box; transform-origin: center; }",
  "    .np-crew .np-holo-sheen { transition: opacity 200ms ease; }",
  "    .np-crew-silhouette { width: 64px; height: 64px; border-radius: 50%; background: var(--crew-color, #9aa3b2); opacity: 0.8; }",
  "    .np-crew-name { font: 600 14px/1.25 var(--f-display); color: var(--alabaster); letter-spacing: -0.01em; }",
  "    .np-crew-duty { font-size: 12.5px; color: #959fae; line-height: 1.45; margin-top: 4px; min-height: 2.9em; }",
  "    .np-crew-status { display: flex; align-items: flex-start; gap: 8px; margin-top: 12px; font-size: 12.5px; color: var(--alabaster); min-height: 2.6em; line-height: 1.4; }",
  "    .np-crew-status .np-crew-dot { margin-top: 5px; }",
  "    .np-crew-dot { flex: none; display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--mute-d); }",
  "    .np-crew-dot[data-state='notify'] { background: var(--emerald); }",
  "    .np-crew-dot[data-state='thinking'] { background: var(--ice-2); }",
  "    .np-crew-dot[data-state='alert'] { background: var(--crimson); }",
  "    .np-crew-dot[data-state='sleep'] { background: #6b7382; }",
  "    .np-crew-dot[data-state='idle'] { background: var(--alabaster); }",
  "    .np-crew-step-count { color: var(--mute-d); font-variant-numeric: tabular-nums; font-family: var(--f-mono); font-size: 11px; }",
  "    .np-crew-stats { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--line-d); font-size: 11px; color: var(--mute-d); font-family: var(--f-mono); font-variant-numeric: tabular-nums; }",
  "    .np-crew-stat b { color: var(--alabaster); font-weight: 600; }",
  "    .np-crew-card[data-tone='bad'] { border-color: rgba(239, 68, 68, 0.5); }",
  "    .np-crew-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }",
  "    .np-crew-credit { margin-top: 18px; font: 400 11px/1.6 var(--f-mono); color: #7a8394; letter-spacing: .04em; }",
  "    @media (hover: hover) and (pointer: fine) {",
  "      .np-crew-card:hover { border-color: rgba(147,197,253,.42); transform: translateY(-2px); }",
  "      .np-crew-card:hover::after { transform: scaleX(1); opacity: 0.95; }",
  "    }",
  "    .np-crew-card[data-replaying='true']::after { transform: scaleX(1); opacity: 1; }",
  "    @media (max-width: 1140px) { .np-crew-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }",
  "    @media (max-width: 700px) {",
  "      .np-crew-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }",
  "      .np-crew-hit { padding: 14px 12px 16px; }",
  "      .np-crew-stage { height: 124px; }",
  "      .np-crew-duty { min-height: 0; }",
  "    }",
  "    @media (max-width: 380px) { .np-crew-grid { grid-template-columns: minmax(0, 1fr); } }",
  "    @media (prefers-reduced-motion: reduce) {",
  "      .np-crew-card, .np-crew-card::after, .np-crew-hit, .np-crew .np-holo-grad { transition: none; transform: none; }",
  "      .np-crew-hit:active { transform: none; }",
  "    }",
].join("\n");

export function renderCrewPanelHtml(summary: HandoverSummary): { section: string; scripts: string } {
  const crew = buildCrew(summary);
  const bundle = loadCrewBundle();
  const shiftDone = summary.status === "completed" || summary.timeline.some((e) => e.kind === "shift.completed");
  const data = JSON.stringify({ shiftDone, trustScore: summary.trustScore, members: crew }).replace(/</g, "\\u003c");
  const failed = crew.filter((m) => m.outcome === "failed").length;
  const lede = shiftDone
    ? "Shift complete. Each holographic jelly sticker reflects how that agent signed off in the ledger" +
      (failed ? "" : ": every agent finished, nothing refused") +
      ". Hover to replay its night, click to step through states, or pause on idle so its eyes track your cursor."
    : "Each avatar follows its agent live from the ledger. Hover to replay, click to step through; idle eyes track your cursor.";

  const section =
    crew.length === 0
      ? ""
      : [
          '      <div class="np-crew" id="night-crew" aria-labelledby="night-crew-title">',
          '        <div class="np-crew-head">',
          "          <div>",
          '            <div class="np-crew-kicker">CHAMBER II — AUTONOMOUS MULTI-AGENT CREW</div>',
          '            <h2 class="np-crew-title" id="night-crew-title">Five agents, signing off.</h2>',
          '            <p class="np-crew-lede">' + escapeHtml(lede) + "</p>",
          "          </div>",
          '          <div class="np-crew-legend" aria-hidden="true">',
          '            <span><i class="np-crew-dot" data-state="notify"></i>done</span>',
          '            <span><i class="np-crew-dot" data-state="thinking"></i>working</span>',
          '            <span><i class="np-crew-dot" data-state="alert"></i>refused / failed</span>',
          '            <span><i class="np-crew-dot" data-state="sleep"></i>asleep</span>',
          "          </div>",
          "        </div>",
          '        <div id="np-crew-root"></div>',
          '        <ul class="np-crew-grid" id="np-crew-fallback">',
          fallbackCards(crew),
          "        </ul>",
          '        <p class="np-crew-credit">Avatars: BloubBot engine from @meowsora/bloub (MIT), rendered as 3D holographic jelly stickers and bundled with React + Three.js (MIT) for 100% offline playback. States derived deterministically from runs/' +
            escapeHtml(summary.shiftId) +
            "/events.jsonl.</p>",
          "      </div>",
        ].join("\n");

  const scripts = bundle
    ? '  <script type="application/json" id="np-crew-data">' + data + "<\/script>\n  <script>\n" + bundle + "\n  <\/script>\n"
    : "";
  return { section, scripts };
}
