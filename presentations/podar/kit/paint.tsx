import { memo } from "react";
import type { ReactNode } from "react";
import { clamp, shape, trace } from "./pencil";
import type { P } from "./pencil";

/** Pencil, paper and a small box of watercolours. */
export const C = {
  ink: "#33303f", soft: "#7b7584", paper: "#f7f0e2", page: "#fffaf0", shade: "#eadfc8",
  sun: "#f2ab3c", coral: "#e5694a", rose: "#efb0a0", sky: "#8fbdd3", sea: "#4f8fae", leaf: "#86ab6c", moss: "#5d8551", plum: "#8d6a9f", wood: "#c99a68", night: "#3b4668",
  skin: "#dba77c", skin2: "#c1865a", skin3: "#e6bb93", hair: "#3f3540", teal: "#114f4a", sage: "#8db9a0",
};
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** A colour with water in it. */
export const wash = (c: string, k = 0.6, under = C.paper) => { const a = hex(c), b = hex(under); return "#" + a.map((v, i) => Math.round(b[i] + (v - b[i]) * k).toString(16).padStart(2, "0")).join(""); };

export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
/** One pencil line. k is how much of it is drawn. */
export const Line = memo(function Line({ p, k = 1, w = 2.7, c = C.ink, o = 0.88 }: { p: P[]; k?: number; w?: number; c?: string; o?: number }) {
  if (k <= 0) return null;
  const [a, b] = trace(p, k);
  return <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round"><path d={a} strokeWidth={w} opacity={o} /><path d={b} strokeWidth={w * 0.42} opacity={o * 0.5} /></g>;
});
/** A drawn shape: the line first, then the colour, which never quite meets the line. */
export const Paint = memo(function Paint({ p, c, k = 1, w = 2.7, ink = C.ink, a = 0.62, off = 5, under = C.page, solid = false }: { p: P[]; c?: string; k?: number; w?: number; ink?: string; a?: number; off?: number; under?: string; solid?: boolean }) {
  if (k <= 0) return null;
  const d = shape(p), wet = clamp((k - 0.4) / 0.5);
  return <>
    <path d={d} fill={under} opacity={k >= 0.999 ? 1 : clamp(k * 3)} />
    {c && wet > 0 && <g transform={solid ? undefined : `translate(${off} ${off * 0.7})`} opacity={wet >= 0.999 ? undefined : wet}><path d={d} fill={tones.includes(c) ? `url(#wet${c.slice(1)})` : c} fillOpacity={a + 0.36} stroke={c} strokeWidth={2.2} strokeOpacity={0.4} /></g>}
    {w > 0 && <Line p={p} k={clamp(k / 0.75)} w={w} c={ink} />}
  </>;
});
const tones = Object.values(C).filter((v, i, all) => all.indexOf(v) === i);
/** Each colour, wetter at one corner. One copy sits in every scene. */
export const Colours = memo(function Colours() {
  return <defs>{tones.map((c) => <linearGradient key={c} id={`wet${c.slice(1)}`} x1="0" y1="0" x2="0.75" y2="1"><stop offset="0" stopColor={c} stopOpacity={0.5} /><stop offset="0.45" stopColor={c} stopOpacity={0.66} /><stop offset="0.8" stopColor={c} stopOpacity={0.86} /><stop offset="1" stopColor={c} stopOpacity={0.62} /></linearGradient>)}</defs>;
});
/** Loose colour with no line, like a brush put down once. */
export const Wash = memo(function Wash({ p, c, a = 0.4, o }: { p: P[]; c: string; a?: number; o?: number }) {
  if (o !== undefined && o <= 0) return null;
  const d = shape(p);
  return <g opacity={o}><path d={d} fill={c} fillOpacity={a} stroke={c} strokeWidth={5} strokeOpacity={a * 0.5} /></g>;
});
export const SERIF = "Young Serif, Georgia, serif", HAND = "Kalam, cursive", SANS = "Plus Jakarta Sans, system-ui, sans-serif";
/** Words. Each entry is one line. */
export function Words({ x, y, size = 64, c = C.ink, a = "start", w = 400, lh = 1.16, o, children, font = SERIF }: { x: number; y: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={font === SERIF ? -size * 0.008 : 0}>{lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}</text>;
}
