import { memo } from "react";
import type { ReactNode } from "react";
import { box, f, line, run, shade } from "./draw";
import type { P } from "./draw";

/** Chart-paper colours from a stationery shop, and four sketch pens. Red, gold and navy also sit in the school's own emblem. */
export const C = {
  ink: "#1c2457", navy: "#1b2560", deep: "#141b4a", yellow: "#ffd23f", sky: "#a5dcf2", pink: "#ffb3c1", mint: "#b9ebc9", orange: "#ffa94d", red: "#e23b3b", green: "#2c9c5e", white: "#ffffff", paper: "#fdfbf3",
  copper: "#d9793a", glow: "#ffe27a", lamp: "#fff3b8", grey: "#c3c8dc", blue: "#2f6fe0", steel: "#b7bfd3",
};
export const SKIN = ["#e2ac7c", "#c98a5a", "#a66a3f", "#8a5432"];
export const HAND = "Playpen Sans, system-ui, sans-serif";

/** Patterns every scene needs: the streaks a sketch pen leaves, the fibres in chart paper, and lamp light. */
export const Defs = memo(function Defs() {
  return (
    <defs>
      <pattern id="pkS" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(-52)"><rect width="15" height="7.5" fill="#fff" opacity="0.17" /><rect y="13" width="15" height="1.6" fill="#1c2457" opacity="0.1" /></pattern>
      <pattern id="pkF" width="170" height="150" patternUnits="userSpaceOnUse"><g fill="none" strokeWidth="1.6" strokeLinecap="round"><path d="M12 20l9 3M80 12l4 8M140 44l10 -3M36 80l3 9M100 96l9 2M60 134l8 -4M150 120l3 8" stroke="#fff" opacity="0.28" /><path d="M50 40l8 2M120 16l3 7M20 118l8 -3M88 62l2 8M134 88l8 3" stroke="#1c2457" opacity="0.1" /></g></pattern>
      <radialGradient id="pkG"><stop offset="0" stopColor="#fff6c9" stopOpacity="0.95" /><stop offset="0.25" stopColor="#ffe27a" stopOpacity="0.62" /><stop offset="0.6" stopColor="#ffd23f" stopOpacity="0.18" /><stop offset="1" stopColor="#ffd23f" stopOpacity="0" /></radialGradient>
      <linearGradient id="pkB"><stop offset="0" stopColor="#fff0a8" stopOpacity="0.9" /><stop offset="0.45" stopColor="#ffe27a" stopOpacity="0.42" /><stop offset="1" stopColor="#ffe27a" stopOpacity="0" /></linearGradient>
    </defs>
  );
});
/** The whole sheet of chart paper. */
export const Sheet = ({ c, children }: { c: string; children?: ReactNode }) => <><Defs /><rect x={-2600} y={-2600} width={7000} height={7000} fill={c} /><rect x={-2600} y={-2600} width={7000} height={7000} fill="url(#pkF)" />{children}</>;

export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s)})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
/** A coloured-in shape: the fill sits a touch away from the outline, with pen streaks across it. */
export const Ink = memo(function Ink({ d, fill, c = C.ink, w = 4.5, off = 4, streak = true, o }: { d: string; fill?: string; c?: string; w?: number; off?: number; streak?: boolean; o?: number }) {
  return (
    <g opacity={o}>
      {fill && <path d={d} fill={fill} transform={`translate(${off} ${off * 0.7})`} />}
      {fill && streak && <path d={d} fill="url(#pkS)" transform={`translate(${off} ${off * 0.7})`} />}
      {w > 0 && <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  );
});
export const Pen = memo(function Pen({ d, w = 4.5, c = C.ink, o, dash }: { d: string; w?: number; c?: string; o?: number; dash?: string }) { return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />; });
/** A pen line that draws itself. k from 0 to 1. */
export const Trace = ({ pts, k, w = 5, c = C.ink }: { pts: P[]; k: number; w?: number; c?: string }) => { const L = run(pts); return k <= 0 ? null : <path d={line(pts)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={k >= 1 ? undefined : `${f(L * k)} ${f(L * 2)}`} />; };

/** Words. Each entry is one line. */
export function W({ x = 0, y = 0, size = 64, c = C.ink, a = "start", w = 800, lh = 1.18, o, children }: { x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: 600 | 800; lh?: number; o?: number; children: string | string[] }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={HAND} fill={c} textAnchor={a} opacity={o} letterSpacing={size > 40 ? -size * 0.02 : 0}>{lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}</text>;
}
/** A strip of clear tape, torn at both ends. */
export const Tape = memo(function Tape({ x, y, w = 90, h = 32, r = 0, c = "#fff4cf" }: { x: number; y: number; w?: number; h?: number; r?: number; c?: string }) {
  let d = `M${-w / 2} ${-h / 2}H${w / 2}`;
  for (let i = 1; i <= 4; i++) d += `L${w / 2 + (i % 2 ? 6 : 0)} ${-h / 2 + (h * i) / 4}`;
  d += `H${-w / 2}`;
  for (let i = 3; i >= 0; i--) d += `L${-w / 2 - (i % 2 ? 6 : 0)} ${-h / 2 + (h * i) / 4}`;
  return <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={d + "Z"} fill={c} opacity={0.72} /><path d={`M${-w / 2 + 8} ${-h / 4}H${w / 2 - 14}`} stroke="#fff" strokeWidth={3} opacity={0.6} /></g>;
});
/** A sheet of white paper taped to the chart. Drawn from its centre. */
export const Page = memo(function Page({ w, h, fill = C.paper, tape = true, ruled }: { w: number; h: number; fill?: string; tape?: boolean; ruled?: boolean }) {
  return (
    <g>
      <path d={box(-w / 2, -h / 2, w, h, 6, 2)} fill={C.ink} opacity={0.16} transform="translate(9 11)" />
      <path d={box(-w / 2, -h / 2, w, h, 6, 2)} fill={fill} />
      {ruled && Array.from({ length: Math.floor(h / 44) - 1 }, (_, i) => <path key={i} d={`M${-w / 2 + 6} ${-h / 2 + 62 + i * 44}H${w / 2 - 6}`} stroke="#9fc3ea" strokeWidth={2} />)}
      {ruled && <path d={`M${-w / 2 + 58} ${-h / 2 + 4}V${h / 2 - 4}`} stroke="#f29a9a" strokeWidth={2.4} />}
      {tape && <><Tape x={-w / 2 + 22} y={-h / 2 + 12} r={-38} w={84} /><Tape x={w / 2 - 22} y={-h / 2 + 12} r={36} w={84} /></>}
    </g>
  );
});

/** A piece of wire. When on is above 0, light runs along it. */
export function Wire({ pts, c = C.red, on = 0, t = 0, k = 1, w = 9, rev }: { pts: P[]; c?: string; on?: number; t?: number; k?: number; w?: number; rev?: boolean }) {
  if (k <= 0) return null;
  const d = line(pts), L = run(pts), dash = k >= 1 ? undefined : `${f(L * k)} ${f(L * 2)}`, s = t >= 900 ? 0 : (t * 130) % 52;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={shade(c, -0.42)} strokeWidth={w + 4} strokeDasharray={dash} />
      <path d={d} stroke={c} strokeWidth={w} strokeDasharray={dash} />
      {on > 0.02 && <path d={d} stroke={C.lamp} strokeWidth={w * 0.62} strokeDasharray="2 50" strokeDashoffset={f(rev ? s : -s)} opacity={on} />}
    </g>
  );
}
/** The bare copper at the end of a wire. */
export const Bare = memo(function Bare({ x, y, r = 0, len = 34 }: { x: number; y: number; r?: number; len?: number }) { return <g transform={`translate(${x} ${y}) rotate(${r})`} fill="none" strokeLinecap="round"><path d={`M0 0H${len}`} stroke={shade(C.copper, -0.4)} strokeWidth={9} /><path d={`M0 0H${len}`} stroke="#f0a163" strokeWidth={5.5} /></g>; });
