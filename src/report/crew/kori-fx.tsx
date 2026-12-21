/**
 * KORI visual & interactive grammar for NightProof:
 * - Diamond corner-bracket cursor + difference center dot + frosted mono label
 * - Click shockwave burst + radial sparks
 * - Magnetic Halo buttons
 * - Floating minimal top/bottom HUD with live pointer coords & scroll section index
 * - Interactive halftone dot-matrix fade canvas
 * - Voice briefing player (studio neural MP3 via <audio>, Web Speech API fallback) + copy-command buttons + timeline filters
 */

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const GLYPHS = "NIGHTPROOF0123456789ABCDEF#/";

function scramble(el: HTMLElement) {
  if ((el as unknown as { _sc?: boolean })._sc) return;
  (el as unknown as { _sc?: boolean })._sc = true;
  const nodes: [Text, string][] = [];
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodes.push([w.currentNode as Text, w.currentNode.nodeValue || ""]);
  const t0 = performance.now();
  const D = 420;
  const tick = (now: number) => {
    const k = Math.min(1, (now - t0) / D);
    for (const [n, s] of nodes) {
      const rv = Math.floor(s.length * k);
      n.nodeValue = s.slice(0, rv) + s.slice(rv).replace(/[^\s]/g, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]);
    }
    if (k < 1) requestAnimationFrame(tick);
    else {
      for (const [n, s] of nodes) n.nodeValue = s;
      (el as unknown as { _sc?: boolean })._sc = false;
    }
  };
  requestAnimationFrame(tick);
}

function initHalftoneField(cv: HTMLCanvasElement, reduced: boolean) {
  const stops: [number, [number, number, number]][] = [
    [0, [243, 244, 247]],
    [0.35, [220, 238, 255]],
    [0.6, [147, 197, 253]],
    [0.82, [79, 127, 184]],
    [1, [9, 10, 13]],
  ];
  const colorAt = (t: number) => {
    for (let i = 1; i < stops.length; i++) {
      if (t <= stops[i][0]) {
        const [a, A] = stops[i - 1];
        const [b, B] = stops[i];
        const k = (t - a) / (b - a);
        return "rgb(" + A.map((v, j) => Math.round(v + (B[j] - v) * k)).join(",") + ")";
      }
    }
    return "rgb(9,10,13)";
  };

  let W = 0;
  let H = 0;
  let g = 11;
  let cols = 0;
  let rows = 0;
  let ox = new Float32Array(0);
  let oy = new Float32Array(0);
  let vx = new Float32Array(0);
  let vy = new Float32Array(0);
  let colors: string[] = [];
  let mx = -1e4;
  let my = -1e4;
  let svx = 0;
  let svy = 0;
  let lt = 0;
  let vis = true;

  const size = () => {
    const d = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(1, cv.clientWidth);
    H = Math.max(1, cv.clientHeight);
    cv.width = W * d;
    cv.height = H * d;
    const ctx = cv.getContext("2d");
    if (ctx) ctx.setTransform(d, 0, 0, d, 0, 0);
    g = W < 640 ? 9 : 11;
    cols = Math.ceil(W / g);
    rows = Math.ceil(H / g);
    const n = cols * rows;
    ox = new Float32Array(n);
    oy = new Float32Array(n);
    vx = new Float32Array(n);
    vy = new Float32Array(n);
    colors = Array.from({ length: rows }, (_, r) => colorAt((r * g + g / 2) / H));
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      const b = cv.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      const now = performance.now();
      const dt = Math.max(8, now - lt);
      if (lt && mx > -1e3) {
        svx = 0.5 * svx + ((x - mx) / dt) * 8;
        svy = 0.5 * svy + ((y - my) / dt) * 8;
      }
      mx = x;
      my = y;
      lt = now;
    },
    { passive: true },
  );

  const t0 = performance.now();
  const draw = (now: number) => {
    if (vis) {
      const ctx = cv.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, W, H);
        const tt = (now - t0) / 1000;
        svx *= 0.9;
        svy *= 0.9;
        for (let r = 0; r < rows; r++) {
          const y0 = r * g + g / 2;
          const e = y0 / H;
          ctx.fillStyle = colors[r];
          ctx.beginPath();
          for (let q = 0; q < cols; q++) {
            const i = r * cols + q;
            const x0 = q * g + g / 2;
            if (!reduced) {
              const dx = x0 + ox[i] - mx;
              const dy = y0 + oy[i] - my;
              const d2 = dx * dx + dy * dy;
              if (d2 < 12100) {
                const d = Math.sqrt(d2) || 1;
                const f = Math.pow(1 - d / 110, 2);
                vx[i] += (dx / d) * f * 2.5 + svx * f * 0.3;
                vy[i] += (dy / d) * f * 1.1 + svy * f * 0.14;
              }
              vx[i] += -0.07 * ox[i];
              vy[i] += -0.07 * oy[i];
              vx[i] *= 0.86;
              vy[i] *= 0.86;
              ox[i] += vx[i];
              oy[i] += vy[i];
            }
            const k = clamp(1.15 * e + 0.055 * Math.sin(0.012 * x0 + 0.6 * tt) + 0.045 * Math.sin(0.004 * x0 - 0.3 * tt) - 0.08, 0, 1);
            const rad = (g / 2) * Math.pow(k, 1.4) * 0.98;
            if (rad < 0.35) continue;
            const X = x0 + ox[i];
            const Y = y0 + oy[i];
            ctx.moveTo(X + rad, Y);
            ctx.arc(X, Y, rad, 0, 6.2832);
          }
          ctx.fill();
        }
      }
    }
    if (!reduced) requestAnimationFrame(draw);
  };

  new IntersectionObserver(([entry]) => {
    vis = entry.isIntersecting;
  }).observe(cv);
  size();
  window.addEventListener("resize", () => {
    size();
    if (reduced) draw(performance.now());
  });
  requestAnimationFrame(draw);
}

function spawnClickBurst(x: number, y: number, reduced: boolean) {
  if (reduced) return;
  for (const cls of ["np-burst", "np-burst b2"]) {
    const b = document.createElement("span");
    b.className = cls;
    b.style.left = x + "px";
    b.style.top = y + "px";
    document.body.appendChild(b);
    window.setTimeout(() => b.remove(), 820);
  }
  const sparks = 8;
  for (let i = 0; i < sparks; i++) {
    const sp = document.createElement("span");
    sp.className = "np-spark";
    sp.style.left = x + "px";
    sp.style.top = y + "px";
    sp.style.setProperty("--r", Math.round((360 / sparks) * i + (Math.random() * 16 - 8)) + "deg");
    document.body.appendChild(sp);
    window.setTimeout(() => sp.remove(), 620);
  }
}

export function initKoriInteractions(): void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const ptr = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.38 };

  // 1) Custom KORI diamond cursor + click shockwave (desktop fine pointer only)
  if (finePointer && !reduced) {
    document.documentElement.classList.add("np-cursor-on");
    const dot = document.createElement("div");
    dot.className = "np-dot";
    const ring = document.createElement("div");
    ring.className = "np-ring";
    ring.innerHTML = '<b></b><span class="fr"><i></i><i></i><i></i><i></i></span>';
    const label = document.createElement("div");
    label.className = "np-clabel";
    document.body.append(dot, ring, label);

    let rx = ptr.x;
    let ry = ptr.y;
    const stepCursor = () => {
      rx += (ptr.x - rx) * 0.22;
      ry += (ptr.y - ry) * 0.22;
      dot.style.transform = "translate3d(" + ptr.x + "px," + ptr.y + "px,0)";
      ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
      label.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
      requestAnimationFrame(stepCursor);
    };
    requestAnimationFrame(stepCursor);

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        ptr.x = e.clientX;
        ptr.y = e.clientY;
        const target = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
        const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
        const stage = target?.closest<HTMLElement>(".np-stage");
        const hot = target?.closest<HTMLElement>("a,button,summary,[data-hot]");

        ring.dataset.hot = hot ? "true" : "false";
        ring.dataset.stage = stage && !hot ? "true" : "false";
        ring.dataset.drag = stage?.dataset.dragging === "true" ? "true" : "false";

        const txt = labelled?.dataset.cursorLabel || (stage && !hot ? "DRAG TO ORBIT · 360°" : "");
        if (txt) {
          label.textContent = txt;
          label.dataset.on = "true";
        } else {
          label.dataset.on = "false";
        }
      },
      { passive: true },
    );

    window.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      ring.dataset.down = "true";
      spawnClickBurst(e.clientX, e.clientY, reduced);
    });
    window.addEventListener("pointerup", () => {
      ring.dataset.down = "false";
    });
    document.addEventListener("pointerleave", () => {
      ring.dataset.hide = "true";
      label.dataset.on = "false";
    });
    document.addEventListener("pointerenter", () => {
      ring.dataset.hide = "false";
    });
    window.addEventListener("scroll", () => {
      label.dataset.on = "false";
      ring.dataset.hot = "false";
      ring.dataset.stage = "false";
    }, { passive: true });
  } else {
    window.addEventListener(
      "pointermove",
      (e) => {
        ptr.x = e.clientX;
        ptr.y = e.clientY;
      },
      { passive: true },
    );
  }

  // 2) Magnetic Halo buttons
  if (finePointer && !reduced) {
    document.querySelectorAll<HTMLElement>(".np-halo").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const b = btn.getBoundingClientRect();
        const mx = ((e.clientX - (b.left + b.width / 2)) / Math.max(1, b.width)) * 12;
        const my = ((e.clientY - (b.top + b.height / 2)) / Math.max(1, b.height)) * 8;
        btn.style.setProperty("--mx", mx.toFixed(1) + "px");
        btn.style.setProperty("--my", my.toFixed(1) + "px");
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });
  }

  // 3) Scramble hover on HUD links
  if (!reduced) {
    document.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
      el.addEventListener("pointerenter", () => scramble(el));
    });
  }

  // 4) Live HUD pointer coordinates + scroll section tracker
  const xyEl = document.querySelector<HTMLElement>("[data-xy]");
  const ixNum = document.querySelector<HTMLElement>("[data-ix]");
  const ixName = document.querySelector<HTMLElement>("[data-in]");
  const ixBar = document.querySelector<HTMLElement>("[data-ix-bar]");
  const sections: [string, string][] = [
    ["sec-hero", "MORNING POSTER"],
    ["sec-crew", "THE NIGHT CREW"],
    ["sec-queue", "PR & REFUSAL QUEUE"],
    ["sec-chronicle", "BRIEFING & CHRONICLE"],
    ["sec-ledger", "CRYPTOGRAPHIC LEDGER"],
  ];

  const updateHud = () => {
    if (xyEl) {
      xyEl.textContent =
        "X " + String(Math.round(ptr.x)).padStart(4, "0") + " · Y " + String(Math.round(ptr.y + window.scrollY)).padStart(5, "0");
    }
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (ixBar) ixBar.style.setProperty("--p", clamp(window.scrollY / maxScroll, 0, 1).toFixed(4));

    let cur = 0;
    sections.forEach(([id], i) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.48) cur = i;
    });
    const code = "0" + (cur + 1) + " / 05";
    if (ixNum && ixName && ixNum.textContent !== code) {
      ixNum.textContent = code;
      ixName.textContent = sections[cur][1];
      if (!reduced) scramble(ixName);
    }
    requestAnimationFrame(updateHud);
  };
  requestAnimationFrame(updateHud);

  // 5) Halftone dot-matrix fade canvas
  document.querySelectorAll<HTMLCanvasElement>("canvas[data-field]").forEach((cv) => initHalftoneField(cv, reduced));

  // 6) Copy command buttons (clean data-copy-cmd, zero inline onclick escaping issues)
  document.querySelectorAll<HTMLButtonElement>("[data-copy-cmd]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const cmd = btn.dataset.copyCmd || "";
      const labelSpan = btn.querySelector<HTMLElement>("[data-copy-label]") || btn;
      const prev = labelSpan.textContent || "COPY CMD";
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(cmd);
        } else {
          const ta = document.createElement("textarea");
          ta.value = cmd;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        labelSpan.textContent = "COPIED ✓";
        btn.dataset.copied = "true";
      } catch {
        labelSpan.textContent = "SELECT CMD";
      }
      window.setTimeout(() => {
        labelSpan.textContent = prev;
        btn.dataset.copied = "false";
      }, 1800);
    });
  });

  // 7) Voice briefing player — studio neural MP3 (<audio>) with Web Speech API fallback
  const voiceEl = document.getElementById("np-voice-script");
  const playBtn = document.getElementById("playBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const stopBtn = document.getElementById("stopBtn");
  const wave = document.getElementById("np-waveform");
  const voiceStatus = document.getElementById("np-voice-status");
  const audio = document.getElementById("np-voice-audio") as HTMLAudioElement | null;
  const seek = document.getElementById("np-voice-seek") as HTMLInputElement | null;
  const elapsedEl = document.getElementById("np-voice-elapsed");
  const durationEl = document.getElementById("np-voice-duration");
  const waveBars = wave ? Array.from(wave.querySelectorAll<HTMLElement>("i")) : [];

  if (voiceEl && playBtn && pauseBtn && stopBtn) {
    const scriptText = JSON.parse(voiceEl.textContent || '""') as string;
    const playLabel = playBtn.querySelector("span:not(.glow)") as HTMLElement | null;
    const pauseLabel = pauseBtn.querySelector("span:not(.glow)") as HTMLElement | null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    type Mode = "audio" | "speech";
    let mode: Mode = audio ? "audio" : "speech";
    let audioBroken = false;
    let state: "idle" | "playing" | "paused" | "ended" = "idle";
    let raf = 0;
    let speechTimer = 0;
    let speechStartedAt = 0;
    let speechElapsed = 0;
    let seeking = false;

    // Estimated speech duration for the fallback progress (≈ 155 wpm).
    const wordCount = scriptText.trim().split(/\s+/).filter(Boolean).length;
    const speechEstimate = Math.max(1, (wordCount / 155) * 60);

    const fmt = (t: number) => {
      if (!Number.isFinite(t) || t < 0) return "-:--";
      const m = Math.floor(t / 60);
      const sec = Math.floor(t % 60);
      return m + ":" + String(sec).padStart(2, "0");
    };

    const audioDuration = () => (audio && Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : NaN);

    const renderProgress = (cur: number, total: number) => {
      if (elapsedEl) elapsedEl.textContent = fmt(cur);
      if (durationEl) durationEl.textContent = Number.isFinite(total) ? fmt(total) : "-:--";
      if (seek) {
        const pct = Number.isFinite(total) && total > 0 ? Math.min(1, Math.max(0, cur / total)) : 0;
        if (!seeking) seek.value = String(Math.round(pct * 1000));
        seek.style.setProperty("--p", (pct * 100).toFixed(2) + "%");
        seek.setAttribute("aria-valuetext", fmt(cur) + " of " + (Number.isFinite(total) ? fmt(total) : "unknown"));
      }
    };

    const statusText = () => {
      const src = mode === "audio" ? "STUDIO NEURAL VOICE" : "BROWSER VOICE (FALLBACK)";
      if (state === "playing") return (mode === "audio" ? "PLAYING" : "SPEAKING") + " · " + src;
      if (state === "paused") return "PAUSED · " + src;
      if (state === "ended") return "FINISHED · " + src;
      return "READY · " + src;
    };

    const setState = (next: typeof state) => {
      state = next;
      if (wave) wave.dataset.state = next === "ended" ? "idle" : next;
      if (voiceStatus) voiceStatus.textContent = statusText();
      if (playLabel) playLabel.textContent = next === "paused" ? "[ RESUME ]" : next === "ended" ? "[ REPLAY ]" : "[ PLAY BRIEFING ]";
      if (pauseLabel) pauseLabel.textContent = next === "paused" ? "RESUME" : "PAUSE";
    };

    // Waveform: react to real audio energy when Web Audio is available (http/https),
    // otherwise fall back to the CSS animation already driven by data-state.
    let analyser: AnalyserNode | null = null;
    let audioCtx: AudioContext | null = null;
    let freq: Uint8Array | null = null;
    const setupAnalyser = () => {
      if (!audio || analyser || reduceMotion) return;
      if (location.protocol === "file:") return; // media from file:// taints the graph and would mute playback
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      try {
        audioCtx = new Ctx();
        const srcNode = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.78;
        srcNode.connect(analyser);
        analyser.connect(audioCtx.destination);
        freq = new Uint8Array(analyser.frequencyBinCount);
      } catch {
        analyser = null;
      }
    };

    const resetBars = () => {
      waveBars.forEach((b) => {
        b.style.transform = "";
      });
    };

    const tick = () => {
      if (mode === "audio" && audio) {
        renderProgress(audio.currentTime, audioDuration());
        if (analyser && freq && state === "playing") {
          analyser.getByteFrequencyData(freq);
          const n = waveBars.length;
          waveBars.forEach((b, i) => {
            const idx = Math.min(freq!.length - 1, Math.floor(((i + 1) / (n + 1)) * freq!.length * 0.85));
            const v = freq![idx] / 255;
            b.style.transform = "scaleY(" + (0.18 + v * 0.82).toFixed(3) + ")";
          });
        }
      } else if (mode === "speech") {
        const cur = state === "playing" ? speechElapsed + (performance.now() - speechStartedAt) / 1000 : speechElapsed;
        renderProgress(Math.min(cur, speechEstimate), speechEstimate);
      }
      if (state === "playing") raf = requestAnimationFrame(tick);
    };

    const startTick = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    const speakFallback = (reason?: string) => {
      mode = "speech";
      if (seek) seek.disabled = true;
      if (!("speechSynthesis" in window)) {
        if (voiceStatus) voiceStatus.textContent = "AUDIO UNAVAILABLE";
        setState("idle");
        if (voiceStatus) voiceStatus.textContent = "AUDIO UNAVAILABLE";
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(scriptText);
      u.rate = 0.98;
      u.pitch = 1;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en[-_]US/i.test(v.lang) && /(natural|neural|google|samantha|ava|andrew)/i.test(v.name)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) u.voice = preferred;
      speechElapsed = 0;
      u.onstart = () => {
        speechStartedAt = performance.now();
        setState("playing");
        if (reason && voiceStatus) voiceStatus.textContent = "SPEAKING · BROWSER VOICE (FALLBACK)";
        startTick();
      };
      u.onend = () => {
        speechElapsed = speechEstimate;
        setState("ended");
        renderProgress(speechEstimate, speechEstimate);
      };
      u.onerror = () => setState("idle");
      window.speechSynthesis.speak(u);
      window.clearTimeout(speechTimer);
    };

    const useFallback = (reason: string) => {
      audioBroken = true;
      if (audio) audio.pause();
      resetBars();
      speakFallback(reason);
    };

    if (audio) {
      audio.addEventListener("loadedmetadata", () => {
        if (mode === "audio") {
          renderProgress(audio.currentTime, audioDuration());
          if (seek) seek.disabled = false;
        }
      });
      audio.addEventListener("durationchange", () => {
        if (mode === "audio") renderProgress(audio.currentTime, audioDuration());
      });
      audio.addEventListener("play", () => {
        if (mode !== "audio") return;
        setupAnalyser();
        if (audioCtx && audioCtx.state === "suspended") void audioCtx.resume();
        if (!analyser) resetBars();
        else waveBars.forEach((b) => (b.style.animation = "none"));
        setState("playing");
        startTick();
      });
      audio.addEventListener("pause", () => {
        if (mode !== "audio" || audio.ended) return;
        setState("paused");
        renderProgress(audio.currentTime, audioDuration());
      });
      audio.addEventListener("ended", () => {
        if (mode !== "audio") return;
        setState("ended");
        resetBars();
        renderProgress(audioDuration(), audioDuration());
      });
      audio.addEventListener("error", () => {
        audioBroken = true;
        mode = "speech";
        if (seek) seek.disabled = true;
        setState("idle");
        renderProgress(0, speechEstimate);
      });
      if (audio.error) {
        audioBroken = true;
        mode = "speech";
      }
      // Metadata may already be loaded before listeners attach (cached / file://).
      if (audio.readyState >= 1 && Number.isFinite(audioDuration()) && seek && mode === "audio") seek.disabled = false;
      renderProgress(0, audioDuration());
    } else {
      renderProgress(0, speechEstimate);
    }
    setState("idle");

    const play = () => {
      if (mode === "speech" || !audio || audioBroken) {
        if (state === "paused" && "speechSynthesis" in window && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          speechStartedAt = performance.now();
          setState("playing");
          startTick();
          return;
        }
        speakFallback();
        return;
      }
      if (state === "ended" || audio.ended) audio.currentTime = 0;
      const attempt = audio.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch((err: unknown) => {
          const name = (err as { name?: string })?.name || "";
          // NotAllowedError = autoplay policy; keep the studio audio available for the next click.
          if (name === "NotAllowedError") {
            setState("idle");
            if (voiceStatus) voiceStatus.textContent = "TAP PLAY TO START · STUDIO NEURAL VOICE";
            return;
          }
          useFallback(name);
        });
      }
    };

    playBtn.addEventListener("click", () => {
      if (state === "playing") return;
      play();
    });

    pauseBtn.addEventListener("click", () => {
      if (mode === "audio" && audio && !audioBroken) {
        if (state === "playing") audio.pause();
        else if (state === "paused") void audio.play().catch(() => undefined);
        return;
      }
      if (!("speechSynthesis" in window)) return;
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        speechStartedAt = performance.now();
        setState("playing");
        startTick();
      } else if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        speechElapsed += (performance.now() - speechStartedAt) / 1000;
        setState("paused");
      }
    });

    stopBtn.addEventListener("click", () => {
      if (mode === "audio" && audio && !audioBroken) {
        audio.pause();
        audio.currentTime = 0;
      }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      speechElapsed = 0;
      cancelAnimationFrame(raf);
      resetBars();
      setState("idle");
      renderProgress(0, mode === "audio" && audio ? audioDuration() : speechEstimate);
    });

    if (seek) {
      seek.addEventListener("input", () => {
        if (mode !== "audio" || !audio) return;
        seeking = true;
        const total = audioDuration();
        const pct = Number(seek.value) / 1000;
        seek.style.setProperty("--p", (pct * 100).toFixed(2) + "%");
        if (Number.isFinite(total) && elapsedEl) elapsedEl.textContent = fmt(pct * total);
      });
      const commitSeek = () => {
        if (!seeking) return;
        seeking = false;
        if (mode !== "audio" || !audio) return;
        const total = audioDuration();
        if (!Number.isFinite(total)) return;
        audio.currentTime = (Number(seek.value) / 1000) * total;
        if (state === "ended" && audio.currentTime < total) setState("paused");
        renderProgress(audio.currentTime, total);
      };
      seek.addEventListener("change", commitSeek);
      seek.addEventListener("pointerup", commitSeek);
      seek.addEventListener("keyup", commitSeek);
    }
  }

  // 8) Per-agent timeline filter pills + clickable row inspection
  const filterBtns = document.querySelectorAll<HTMLButtonElement>("[data-filter-agent]");
  const timelineRows = document.querySelectorAll<HTMLTableRowElement>("#timelineBody tr");
  const countBadge = document.getElementById("np-ledger-count");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetAgent = btn.dataset.filterAgent || "All";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      let shown = 0;
      timelineRows.forEach((row) => {
        const match = targetAgent === "All" || row.dataset.agent === targetAgent;
        row.style.display = match ? "" : "none";
        if (match) shown++;
      });
      if (countBadge) countBadge.textContent = String(shown) + " / " + String(timelineRows.length) + " SHOWN";
    });
  });

  timelineRows.forEach((row) => {
    row.addEventListener("click", () => {
      row.classList.toggle("is-selected");
    });
  });
}
