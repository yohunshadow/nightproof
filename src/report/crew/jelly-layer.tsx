/**
 * Holographic die-cut jelly sticker rendering for the flat BloubBot engine.
 * Uses BloubBot's public `layer` prop (MIT entry @meowsora/bloub) to repaint the
 * engine's own body outline, eyes, particles and badge as a translucent 3D
 * gummy sticker. No plush code or assets are used.
 */
import type { BotLayerContext } from "@meowsora/bloub";

const VB = 158; // HALF_VIEWBOX
const R = 100; // BODY_RADIUS

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex([r, g, b]: [number, number, number]): string {
  return "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
}
function mix(a: string, b: string, t: number): string {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
}

/** Per-agent jelly palette derived from the agent's base colour. */
export function jellyPalette(base: string) {
  return {
    core: mix(base, "#ffffff", 0.34),
    mid: base,
    deep: mix(base, "#05070b", 0.42),
    edge: mix(base, "#05070b", 0.62),
  };
}

export function renderJellyLayer(ctx: BotLayerContext, base: string) {
  const f = ctx.frame();
  const id = "jl-" + ctx.uid.replace(/[^a-zA-Z0-9_-]/g, "");
  const pal = jellyPalette(base);
  const body = f.bodyPath;

  const dots = f.dots.map((dot, i) => {
    const fill = dot.color ?? (dot.depth === undefined ? pal.mid : mix("#0b0d10", pal.mid, dot.depth));
    return dot.d ? (
      <path key={i} d={dot.d} fill={fill} opacity={dot.opacity} transform={"translate(" + dot.x + " " + dot.y + ") rotate(" + (dot.rot ?? 0) + ") scale(" + R + ")"} />
    ) : (
      <g key={i} opacity={dot.opacity}>
        <circle cx={dot.x} cy={dot.y} r={dot.r} fill={"url(#" + id + "-bead)"} />
        <circle cx={dot.x - dot.r * 0.3} cy={dot.y - dot.r * 0.35} r={dot.r * 0.28} fill="#ffffff" opacity={0.75} />
      </g>
    );
  });

  return (
    <>
      <defs>
        <radialGradient id={id + "-body"} gradientUnits="userSpaceOnUse" cx={-34} cy={-44} r={175}>
          <stop offset="0" stopColor={pal.core} stopOpacity={0.97} />
          <stop offset="0.42" stopColor={pal.mid} stopOpacity={0.9} />
          <stop offset="0.82" stopColor={pal.deep} stopOpacity={0.95} />
          <stop offset="1" stopColor={pal.edge} stopOpacity={0.97} />
        </radialGradient>
        <radialGradient id={id + "-bead"} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={pal.core} />
          <stop offset="0.6" stopColor={pal.mid} />
          <stop offset="1" stopColor={pal.deep} />
        </radialGradient>
        <linearGradient id={id + "-rim"} gradientUnits="userSpaceOnUse" x1={-R} y1={-R} x2={R} y2={R}>
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.95} />
          <stop offset="0.35" stopColor={pal.core} stopOpacity={0.7} />
          <stop offset="0.7" stopColor={pal.deep} stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0.8} />
        </linearGradient>
        <linearGradient id={id + "-bounce"} gradientUnits="userSpaceOnUse" x1={0} y1={20} x2={0} y2={R + 6}>
          <stop offset="0" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0.55} />
        </linearGradient>
        <radialGradient id={id + "-inner"} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={R + 4}>
          <stop offset="0.62" stopColor={pal.core} stopOpacity={0} />
          <stop offset="0.9" stopColor={pal.core} stopOpacity={0.28} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0.18} />
        </radialGradient>
        <linearGradient id={id + "-holo"} gradientUnits="userSpaceOnUse" x1={-R} y1={-R} x2={R} y2={R} className="np-holo-grad">
          <stop offset="0" stopColor="#ff7ad9" />
          <stop offset="0.2" stopColor="#7af0ff" />
          <stop offset="0.4" stopColor="#b8ff8a" />
          <stop offset="0.6" stopColor="#ffe27a" />
          <stop offset="0.8" stopColor="#a98bff" />
          <stop offset="1" stopColor="#ff7ad9" />
        </linearGradient>
        <linearGradient id={id + "-foilrim"} gradientUnits="userSpaceOnUse" x1={-R - 12} y1={-R - 12} x2={R + 12} y2={R + 12} className="np-holo-grad">
          <stop offset="0" stopColor="#9ff3ff" />
          <stop offset="0.25" stopColor="#f3c6ff" />
          <stop offset="0.5" stopColor="#fff4c2" />
          <stop offset="0.75" stopColor="#bfffd6" />
          <stop offset="1" stopColor="#9fd0ff" />
        </linearGradient>
        <clipPath id={id + "-clip"} clipPathUnits="userSpaceOnUse">
          <path d={body} />
        </clipPath>
        <mask id={id + "-eyes"} maskUnits="userSpaceOnUse" x={-VB} y={-VB} width={VB * 2} height={VB * 2}>
          <path d={body} fill="#fff" />
          {f.eyes.map((eye) => (
            <path key={eye.side} d={eye.d} transform={eye.matrix} opacity={eye.alpha} fill="#000" />
          ))}
          {f.notch && <circle cx={f.notch.x} cy={f.notch.y} r={f.notch.r} fill="#000" />}
        </mask>
        <filter id={id + "-shadow"} x="-40%" y="-40%" width="180%" height="190%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#000000" floodOpacity="0.55" />
        </filter>
        <filter id={id + "-soft"} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {f.dotsBehind && <g>{dots}</g>}

      <g opacity={f.bodyAlpha}>
        {/* layered 3D drop shadow */}
        <ellipse cx={4} cy={R + 16} rx={R * 0.78} ry={11} fill="#000" opacity={0.45} filter={"url(#" + id + "-soft"} />

        {/* die-cut sticker border: white vinyl + holographic foil rim */}
        <g filter={"url(#" + id + "-shadow"} className="np-sticker-cut">
          <path d={body} fill="none" stroke="#f4f2ec" strokeWidth={20} strokeLinejoin="round" />
        </g>
        <path d={body} fill="none" stroke={"url(#" + id + "-foilrim)"} strokeWidth={22} strokeLinejoin="round" opacity={0.55} className="np-sticker-foil" />
        <path d={body} fill="none" stroke="#ffffff" strokeWidth={2.2} strokeLinejoin="round" opacity={0.9} transform="scale(1.105)" className="np-sticker-edge" />

        {/* translucent jelly body with eyes punched out */}
        <g mask={"url(#" + id + "-eyes)"}>
          <path d={body} fill={"url(#" + id + "-body)"} />
          {/* subsurface inner glow */}
          <path d={body} fill={"url(#" + id + "-inner)"} />
          <g clipPath={"url(#" + id + "-clip"}>
            {/* holographic foil sheen, slides with the pointer */}
            <g className="np-holo-sheen">
              <rect x={-VB} y={-VB} width={VB * 2} height={VB * 2} fill={"url(#" + id + "-holo)"} opacity={0.34} style={{ mixBlendMode: "screen" }} />
            </g>
            {/* bottom rim bounce light */}
            <path d={body} fill="none" stroke={"url(#" + id + "-bounce)"} strokeWidth={9} transform="translate(0 -3) scale(0.95)" />
            {/* inner rim lighting along the top-left edge */}
            <path d={body} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.35} transform="translate(2.5 3) scale(0.965)" />
            {/* glossy specular highlight, top-left */}
            <ellipse cx={-40} cy={-56} rx={34} ry={17} fill="#ffffff" opacity={0.62} transform="rotate(-32 -40 -56)" filter={"url(#" + id + "-soft"} />
            <ellipse cx={-50} cy={-64} rx={15} ry={7} fill="#ffffff" opacity={0.9} transform="rotate(-32 -50 -64)" />
            {/* small secondary glint bottom-right */}
            <ellipse cx={52} cy={50} rx={12} ry={5} fill="#ffffff" opacity={0.28} transform="rotate(-35 52 50)" filter={"url(#" + id + "-soft"} />
          </g>
          {/* crisp jelly edge */}
          <path d={body} fill="none" stroke={"url(#" + id + "-rim)"} strokeWidth={3.2} />
        </g>

      </g>

      {!f.dotsBehind && <g>{dots}</g>}

      {f.notif && (
        <g>
          <circle cx={f.notif.x} cy={f.notif.y + 2} r={f.notif.r + 5} fill="#000" opacity={0.35} filter={"url(#" + id + "-soft"} />
          <circle cx={f.notif.x} cy={f.notif.y} r={f.notif.r + 5.5} fill="#f6f4ef" />
          <circle cx={f.notif.x} cy={f.notif.y} r={f.notif.r + 5.5} fill="none" stroke={"url(#" + id + "-foilrim)"} strokeWidth={2} opacity={0.8} />
          <circle cx={f.notif.x} cy={f.notif.y} r={f.notif.r} fill="#2f9dff" />
          <circle cx={f.notif.x} cy={f.notif.y} r={f.notif.r} fill="none" stroke="#9fdcff" strokeWidth={1.5} opacity={0.7} />
          <ellipse cx={f.notif.x - f.notif.r * 0.32} cy={f.notif.y - f.notif.r * 0.38} rx={f.notif.r * 0.34} ry={f.notif.r * 0.2} fill="#ffffff" opacity={0.85} transform={"rotate(-30 " + (f.notif.x - f.notif.r * 0.32) + " " + (f.notif.y - f.notif.r * 0.38) + ")"} />
        </g>
      )}
    </>
  );
}
