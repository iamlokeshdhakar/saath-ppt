import { memo } from "react";
import type { ReactNode } from "react";
import { sew } from "./draw";
import type { P } from "./draw";

/** Felt and thread. The blue, gold and white come from the school's own badge; coral, leaf and sky are ours. */
export const C = {
  navy: "#1e2c66", deep: "#141d47", blue: "#3a55ad", soft: "#5f7bd0", gold: "#ffc629", amber: "#f29b1d", cream: "#fff4d9", white: "#ffffff", thread: "#fffaf0",
  sky: "#cbe5f6", coral: "#e8604c", rose: "#f4a79a", leaf: "#3f9b74", mint: "#bfe3cf", brown: "#8a5a3c", ink: "#19214a",
  skin1: "#c98658", skin2: "#a5683f", skin3: "#e0a878", hair: "#2b2330", grey: "#b7b5c0",
};
const SHADE = "#0d1433";

/** One piece of felt: its shadow, the piece, and a row of stitches just inside its edge. */
export const Felt = memo(function Felt({ d, c, st, pad = 7, sh = 6, w = 3, on = 11, off = 8, so = 0.8 }: { d: string; c: string; st?: string | false; pad?: number; sh?: number; w?: number; on?: number; off?: number; so?: number }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {sh > 0 && <path d={d} fill={SHADE} stroke={SHADE} strokeWidth={pad * 2} opacity={0.2} transform={`translate(${sh * 0.5} ${sh})`} />}
      <path d={d} fill={c} stroke={c} strokeWidth={pad * 2} />
      {st !== false && <path d={d} fill="none" stroke={st ?? C.thread} strokeWidth={w} strokeDasharray={`${on} ${off}`} opacity={so} />}
    </g>
  );
});
export const Line = memo(function Line({ d, c = C.ink, w = 4, o, dash }: { d: string; c?: string; w?: number; o?: number; dash?: string }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;
});
/** Stitches that appear one by one, with the needle at the front while it works. */
export function Thread({ pts, k = 1, c = C.thread, w = 5, on = 15, off = 10, needle = true, o }: { pts: P[]; k?: number; c?: string; w?: number; on?: number; off?: number; needle?: boolean; o?: number }) {
  if (k <= 0) return null;
  const s = sew(pts, k, on, off);
  return (
    <g opacity={o}>
      <path d={s.d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      {needle && k < 1 && <Needle x={s.at[0]} y={s.at[1]} r={s.turn} c={c} />}
    </g>
  );
}
export const Needle = ({ x, y, r, c = C.thread, s = 1 }: { x: number; y: number; r: number; c?: string; s?: number }) => (
  <G x={x} y={y} r={r} s={s}><path d="M-62 0Q-60 -6 -44 -6L18 -1.5L18 1.5L-44 6Q-60 6 -62 0Z" fill="#dfe5f2" stroke="#8b95b5" strokeWidth={1.5} /><path d="M-54 0H-42" stroke="#6d779a" strokeWidth={3.4} strokeLinecap="round" /><path d="M-48 0Q-80 -20 -110 6" fill="none" stroke={c} strokeWidth={3} strokeLinecap="round" /></G>
);
const q = (n: number) => Math.round(n * 1000) / 1000;
export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
export const SANS = "Plus Jakarta Sans, system-ui, sans-serif", ROUND = "Baloo Chettan 2, Plus Jakarta Sans, system-ui, sans-serif";
/** Words. Each entry is one line. */
export function Words({ x = 0, y = 0, size = 64, c = C.white, a = "start", w, lh = 1.02, o, children, font = ROUND }: { x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w ?? (font === ROUND ? 800 : 500)} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={size > 40 ? -size * 0.012 : 0}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  );
}
/** The cloth behind everything: a plain weave, only just visible. */
export const Cloth = memo(function Cloth({ c, line = "#ffffff", o = 0.05, top = -2700 }: { c: string; line?: string; o?: number; top?: number }) {
  const id = `weave${line.slice(1)}`;
  return <g><defs><pattern id={id} width={34} height={34} patternUnits="userSpaceOnUse"><path d="M2 9H15M22 9H28M8 26H26M32 26H34" stroke={line} strokeWidth={5} strokeLinecap="round" /></pattern></defs><rect x={-2700} y={top} width={7400} height={7200} fill={c} /><rect x={-2700} y={top} width={7400} height={7200} fill={`url(#${id})`} opacity={o} /></g>;
});
export function Glow({ id, r, c = C.gold }: { id: string; r: number; c?: string }) {
  return <><defs><radialGradient id={`g-${id}`}><stop offset="0" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle r={r} fill={`url(#g-${id})`} /></>;
}
