import { memo } from "react";
import type { ReactNode } from "react";
import W from "./words.json";
import { STILL } from "./draw";

/** Colours taken from the clinic's own room: the yellow chair, the pink bib, navy scrubs, pale wood. */
export const C = {
  ink: "#1a2147", navy: "#2f4190", navyL: "#5368bd", sky: "#c3e8f5", sky2: "#8fd0e8", pink: "#f4558d", pinkL: "#ffc5d8", yellow: "#ffd233", yellowL: "#ffefb0",
  wood: "#ecd9b6", woodD: "#d6ba87", paper: "#fffaf0", white: "#ffffff", lilac: "#efe9ff", lilacD: "#cfc2f5", road: "#b9c3dc", dusk: "#ff9d7a", leaf: "#5fb37c", leafD: "#3e8d5e", brick: "#e0785a", red: "#e23e4e",
  skin1: "#c98a5c", skin2: "#a5683f", skin3: "#e0aa7c", hair: "#241a2c", grey: "#a9aec4", saath: "#114f4a", saathL: "#8db9a0",
};
export const LINE = 6;

export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
/** One inked shape. */
export const I = memo(function I({ d, f = "none", w = LINE, c = C.ink, o }: { d: string; f?: string; w?: number; c?: string; o?: number }) {
  return <path d={d} fill={f} stroke={w ? c : "none"} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" opacity={o} />;
});
/** An inked limb, wire or pipe. */
export const Tube = ({ d, c, w, l = LINE }: { d: string; c: string; w: number; l?: number }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={C.ink} strokeWidth={w + l * 2} /><path d={d} stroke={c} strokeWidth={w} /></g>;
export const Dot = ({ x = 0, y = 0, r, ry, f, w = LINE }: { x?: number; y?: number; r: number; ry?: number; f: string; w?: number }) => <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={f} stroke={w ? C.ink : "none"} strokeWidth={w} />;
/** A box with round corners. */
export const rr = (x: number, y: number, w: number, h: number, r = 14) => { const k = Math.min(r, w / 2, h / 2); return `M${x + k} ${y}H${x + w - k}Q${x + w} ${y} ${x + w} ${y + k}V${y + h - k}Q${x + w} ${y + h} ${x + w - k} ${y + h}H${x + k}Q${x} ${y + h} ${x} ${y + h - k}V${y + k}Q${x} ${y} ${x + k} ${y}Z`; };
export const R = ({ x, y, w, h, r = 10, f, l = LINE }: { x: number; y: number; w: number; h: number; r?: number; f: string; l?: number }) => <I d={rr(x, y, w, h, r)} f={f} w={l} />;

export const FONT = "'Baloo 2', system-ui, sans-serif";
type Fat = 800 | 600;
export const wide = (s: string, size: number, w: Fat = 800) => { const t = (w === 800 ? W.w800 : W.w600) as Record<string, number>; let n = 0; for (const c of s) n += t[c] ?? 560; return (n * size) / 1000; };
export function T({ x = 0, y = 0, size = 40, c = C.ink, a = "middle", w = 800, lh = 1.12, o, children }: { x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: Fat | 500 | 700; lh?: number; o?: number; children: string | string[] }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={FONT} fill={c} textAnchor={a} opacity={o}>{lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}</text>;
}
/** The two Hindi lines, kept as shapes. x is the middle. */
export function Hindi({ word, x = 0, y = 0, size, c = C.ink, edge, ew = 0 }: { word: "suna" | "suniye"; x?: number; y?: number; size: number; c?: string; edge?: string; ew?: number }) {
  const v = W[word], k = size / 1000;
  return <g transform={`translate(${x - (v.w * k) / 2} ${y}) scale(${k})`}>{edge && v.parts.map((p, i) => <path key={"e" + i} transform={`translate(${p.x} 0)`} d={p.d} fill={edge} stroke={edge} strokeWidth={ew / k} strokeLinejoin="round" />)}{v.parts.map((p, i) => <path key={i} transform={`translate(${p.x} 0)`} d={p.d} fill={c} />)}</g>;
}
/** Printed dots, as in an old comic. */
export function Dots({ id, c, r = 5, gap = 26, x, y, w, h, o = 0.5 }: { id: string; c: string; r?: number; gap?: number; x: number; y: number; w: number; h: number; o?: number }) {
  return <><defs><pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx={gap / 2} cy={gap / 2} r={r} fill={c} /></pattern></defs><rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} opacity={o} /></>;
}
export const All = ({ c }: { c: string }) => <rect x={-3000} y={-3000} width={8000} height={8000} fill={c} />;
/** A turning number that rests in a good pose once everything is still. */
export const turn = (t: number, period: number, ph = 0) => (t >= STILL ? 0.17 : t / period) * Math.PI * 2 + ph;
