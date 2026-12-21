/**
 * NightProof Handover client runtime:
 * - Mounts the 5 MIT flat BloubBot avatars (@meowsora/bloub, no plush) drawn as
 *   3D holographic jelly stickers
 * - Mounts the live 3D Three.js glassy-chrome Proof Core centerpiece
 * - Boots KORI cursor, click bursts, magnetic halo buttons, HUD, halftone field,
 *   voice briefing player, copy buttons, and ledger filter pills.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { BloubBot } from "@meowsora/bloub";
import { renderJellyLayer } from "./jelly-layer";
import { mountHeroProofCore } from "./hero-proof-core";
import { initKoriInteractions } from "./kori-fx";

type AvatarState = "idle" | "thinking" | "notify" | "alert" | "sleep";

interface Step {
  state: AvatarState;
  label: string;
  seq?: number;
}

interface Member {
  agent: string;
  name: string;
  duty: string;
  shape: string;
  color: string;
  events: number;
  outcome: "succeeded" | "failed" | "working" | "idle";
  outcomeLabel: string;
  finalState: AvatarState;
  stats: { label: string; value: string }[];
  story: Step[];
}

interface CrewData {
  shiftDone: boolean;
  trustScore?: number;
  members: Member[];
}

const STATE_WORDS: Record<AvatarState, string> = {
  idle: "idle, watching the cursor",
  thinking: "working",
  notify: "done",
  alert: "problem",
  sleep: "asleep",
};

const REPLAY_STEP_MS = 1100;
const HOVER_REPLAY_DELAY_MS = 420;

function useMedia(query: string): boolean {
  const [matches, setMatches] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

function CrewCard({ member, reduced, canHover }: { member: Member; reduced: boolean; canHover: boolean }) {
  const story = member.story.length ? member.story : [{ state: member.finalState, label: member.outcomeLabel }];
  const [cursor, setCursor] = useState(-1);
  const [replaying, setReplaying] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const replay = useCallback(() => {
    clearTimers();
    setReplaying(true);
    story.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setCursor(i), i * REPLAY_STEP_MS));
    });
    timers.current.push(
      window.setTimeout(() => {
        setCursor(-1);
        setReplaying(false);
      }, story.length * REPLAY_STEP_MS + 600),
    );
  }, [story]);

  const hoverTimer = useRef<number | null>(null);
  const onEnter = () => {
    if (!canHover || replaying) return;
    hoverTimer.current = window.setTimeout(replay, HOVER_REPLAY_DELAY_MS);
  };
  const onLeave = () => {
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };

  const onClick = () => {
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current);
    clearTimers();
    setReplaying(false);
    setCursor((c) => {
      const next = c + 1;
      return next >= story.length ? -1 : next;
    });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    } else if (e.key === "r" || e.key === "R") {
      e.preventDefault();
      replay();
    }
  };

  const step: Step = cursor === -1 ? { state: member.finalState, label: member.outcomeLabel } : story[cursor];
  const tone = member.outcome === "failed" ? "bad" : member.outcome === "working" ? "busy" : "ok";

  return (
    <li
      className="np-crew-card"
      data-agent={member.agent}
      data-state={step.state}
      data-tone={tone}
      data-replaying={replaying ? "true" : "false"}
      style={{ ["--crew-color" as string]: member.color }}
    >
      <button
        type="button"
        className="np-crew-hit"
        data-cursor-label={step.state === "idle" ? "MOVE CURSOR · EYES FOLLOW" : "REPLAY AGENT"}
        onClick={onClick}
        onKeyDown={onKey}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        aria-label={member.name + ": " + member.outcomeLabel + ". Activate to step through its night, press R to replay."}
      >
        <span className="np-crew-stage" aria-hidden="true">
          <BloubBot
            size={116}
            shape={member.shape as never}
            color={member.color}
            paper="#090A0D"
            layer={(ctx) => renderJellyLayer(ctx, member.color)}
            state={step.state}
            follow={step.state === "idle"}
            expression={member.outcome === "failed" ? "wary" : "attentive"}
            frozenAt={reduced ? 1.2 : undefined}
          />
        </span>
        <span className="np-crew-name">{member.name}</span>
        <span className="np-crew-duty">{member.duty}</span>
        <span className="np-crew-status" aria-live="polite">
          <span className="np-crew-dot" data-state={step.state} />
          <span className="np-crew-status-text">
            {step.label}
            {cursor !== -1 && <span className="np-crew-step-count"> ({cursor + 1}/{story.length})</span>}
          </span>
        </span>
        <span className="np-crew-stats">
          {member.stats.map((s) => (
            <span key={s.label} className="np-crew-stat">
              <b>{s.value}</b> {s.label.toLowerCase()}
            </span>
          ))}
          <span className="np-crew-stat">
            <b>{member.events}</b> events
          </span>
        </span>
        <span className="np-crew-sr">Current avatar state: {STATE_WORDS[step.state]}</span>
      </button>
    </li>
  );
}

function Crew({ data }: { data: CrewData }) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const canHover = useMedia("(hover: hover) and (pointer: fine)");
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el ? el.closest<HTMLElement>(".np-crew") ?? el : null;
    if (!el || !host || reduced || !canHover) return;
    let raf = 0;
    let px = 0.5;
    let py = 0.3;
    const apply = () => {
      raf = 0;
      host.style.setProperty("--np-hx", px.toFixed(3));
      host.style.setProperty("--np-hy", py.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      px = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
      py = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      px = 0.5;
      py = 0.3;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced, canHover]);

  return (
    <ul className="np-crew-grid" ref={ref}>
      {data.members.map((m) => (
        <CrewCard key={m.agent} member={m} reduced={reduced} canHover={canHover} />
      ))}
    </ul>
  );
}

function boot() {
  initKoriInteractions();

  const heroStage = document.querySelector<HTMLElement>('.np-stage[data-stage="hero"]');
  if (heroStage) {
    const score = Number(heroStage.dataset.trustScore || "100");
    try {
      mountHeroProofCore(heroStage, score);
    } catch (err) {
      console.error("[NightProof 3D] failed to mount hero Proof Core", err);
      heroStage.classList.add("np-webgl-fallback");
    }
  }

  const mount = document.getElementById("np-crew-root");
  const dataEl = document.getElementById("np-crew-data");
  if (!mount || !dataEl) return;
  try {
    const data = JSON.parse(dataEl.textContent || "{}") as CrewData;
    if (!data.members || data.members.length === 0) return;
    createRoot(mount).render(<Crew data={data} />);
    mount.setAttribute("data-mounted", "true");
    const fallback = document.getElementById("np-crew-fallback");
    if (fallback) fallback.remove();
  } catch (err) {
    console.error("[NightProof crew] failed to mount", err);
  }
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
