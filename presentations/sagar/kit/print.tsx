import { memo } from "react";
import type { ReactNode } from "react";
import { STILL, blob, cut, sway } from "./draw";
import type { P } from "./draw";
import shapes from "./words.json";

// A block-print world: flat colour, a dark carved outline, and ink that lands a little off the line.
export const C = {
  ink: "#14224f", sea: "#1f93d1", blue: "#1767ad", deep: "#0f4387", abyss: "#0b2760", night: "#0a1a45", foam: "#eef8fc", aqua: "#8fd3ec", pale: "#cfeaf5",
  maroon: "#9a2340", wine: "#651530", sun: "#ffd23a", amber: "#f3a32a", coral: "#f2775b", cream: "#fdf3e0", sand: "#f4dba8", leaf: "#2f8f77", teal: "#19746c", white: "#ffffff",
  skin1: "#b9764a", skin2: "#8f5534", skin3: "#d9a273", hair: "#1c1a2b", grey: "#b9bfc9",
};
const q = (n: number) => Math.round(n * 1000) / 1000;
export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
/** One printed shape: colour, slightly out of place, then the outline. */
export const Ink = memo(function Ink({ d, fill, w = 5, off = 5, line = C.ink, pat }: { d: string; fill: string; w?: number; off?: number; line?: string; pat?: string }) {
  return <>{off > 0 && <path d={d} fill={fill} transform={`translate(${off} ${q(off * 0.7)})`} />}<path d={d} fill={fill} />{pat && <path d={d} fill={`url(#${pat})`} />}{w > 0 && <path d={d} fill="none" stroke={line} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />}</>;
});
/** A carved line. */
export const Pen = memo(function Pen({ d, w = 4, c = C.ink, o }: { d: string; w?: number; c?: string; o?: number }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
});
export const YATRA = "Yatra One, Georgia, serif", SANS = "Plus Jakarta Sans, system-ui, sans-serif";
/** Words. Each entry is one line. */
export function Words({ x, y, size = 64, c = C.white, a = "start", w = 400, lh = 1.08, o, children, font = YATRA }: { x: number; y: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={font} fill={c} textAnchor={a} opacity={o}>{lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}</text>;
}
export const Small = (p: Parameters<typeof Words>[0]) => <Words font={SANS} w={700} lh={1.25} {...p} />;
/** A Hindi word drawn as shapes. size is its height. */
export function Hindi({ word, x = 0, y = 0, size, c, a = "start", o }: { word: "sagar" | "sangam" | "motto"; x?: number; y?: number; size: number; c: string; a?: "start" | "middle"; o?: number }) {
  const w = shapes[word], k = size / 1000;
  return <g transform={`translate(${q(x - (a === "middle" ? (w.w * k) / 2 : 0))} ${q(y)}) scale(${k})`} fill={c} opacity={o}>{w.parts.map((p) => <path key={p.x} d={p.d} transform={`translate(${p.x} 0)`} />)}</g>;
}
/** Printing blocks used as fills. Each scene draws this once. */
export const Blocks = memo(function Blocks() {
  return (
    <defs>
      <pattern id="scale" width="96" height="48" patternUnits="userSpaceOnUse">
        <g fill="none" stroke={C.foam} strokeWidth="3" strokeLinecap="round">{[0, 48, 96].flatMap((x, i) => [18, 30, 42].map((r) => <path key={`${x}-${r}`} d={`M${x - r} ${i === 1 ? 24 : 48}A${r} ${r * 0.62} 0 0 1 ${x + r} ${i === 1 ? 24 : 48}`} />))}</g>
      </pattern>
      <pattern id="dash" width="220" height="90" patternUnits="userSpaceOnUse">
        <g fill="none" stroke={C.foam} strokeWidth="3.4" strokeLinecap="round"><path d="M12 20q18 -8 36 0t36 0M130 62q16 -7 32 0t32 0" /><path d="M150 14h22M40 70h14" /></g>
      </pattern>
      <pattern id="buti" width="30" height="30" patternUnits="userSpaceOnUse"><g fill={C.sun}><circle cx="8" cy="4" r="2.5" /><circle cx="8" cy="12" r="2.5" /><circle cx="4" cy="8" r="2.5" /><circle cx="12" cy="8" r="2.5" /><circle cx="23" cy="23" r="2.2" /></g></pattern>
      <pattern id="bud" width="26" height="26" patternUnits="userSpaceOnUse"><g fill={C.white}><path d="M8 3q5 5 0 10q-5 -5 0 -10" /><path d="M21 16q5 5 0 10q-5 -5 0 -10" /></g></pattern>
      <pattern id="grain" width="140" height="140" patternUnits="userSpaceOnUse"><g fill={C.ink} opacity="0.1">{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 53) % 140} cy={(i * 89) % 140} r={0.8 + (i % 3) * 0.5} />)}</g></pattern>
    </defs>
  );
});
export const Fill = ({ c }: { c: string }) => <rect x={-2600} y={-2600} width={7000} height={7000} fill={c} />;

// ---------- water
const X0 = -2880, N = (L: number) => Math.ceil(7600 / L);
const shape = (L: number, a: number) => Array.from({ length: N(L) }, () => `q${q(L / 2)} ${a * 2} ${L} 0`).join("");
const cache = new Map<string, { edge: string; body: string }>();
const water = (L: number, a: number) => { const k = `${L}|${a}`; if (!cache.has(k)) { const e = `M${X0} 0${shape(L, a)}`; cache.set(k, { edge: e, body: `${e}V4400H${X0}Z` }); } return cache.get(k)!; };
export type Row = { y: number; L: number; a: number; c: string; v: number; bob?: number };
/** Rows of pointed waves, far to near. */
export const Sea = ({ rows, t, pat = 0.5 }: { rows: Row[]; t: number; pat?: number }) => (
  <g>{rows.map((r, i) => { const w = water(r.L, r.a), x = t >= STILL ? 0 : (t * r.v) % r.L; return (
    <G key={i} x={x} y={r.y + sway(t, 4 + i * 0.7, r.bob ?? 5, i * 1.3)}>
      <path d={w.body} fill={r.c} />{pat > 0 && <path d={w.body} fill="url(#scale)" opacity={pat * (0.35 + i * 0.12)} />}
      <path d={w.edge} fill="none" stroke={C.foam} strokeWidth={9} transform="translate(0 9)" strokeLinejoin="round" /><path d={w.edge} fill="none" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    </G>); })}</g>
);
/** Under the surface: colour gets deeper in printed bands. top is where the water begins. */
export function Under({ t, top = -400, step = 260, colours = [C.sea, C.blue, C.deep, C.abyss], shafts = true, surface }: { t: number; top?: number; step?: number; colours?: string[]; shafts?: boolean; surface?: boolean }) {
  return (
    <g>
      {surface && <Sea t={t} pat={0} rows={[{ y: top, L: 180, a: 24, c: colours[0], v: 14 }]} />}
      {colours.map((c, i) => { if (surface && !i) return null; const w = water(620 - i * 40, 26); return <G key={i} x={sway(t, 9 + i, 26, i)} y={top + i * step}><path d={i ? w.body : `M${X0} -2400H5000V4400H${X0}Z`} fill={c} />{i > 0 && <path d={w.edge} fill="none" stroke={C.foam} strokeWidth={3} strokeDasharray="60 34" opacity={0.35} />}</G>; })}
      {shafts && !surface && <g fill={C.foam} opacity={0.1}><path d={`M${200 + sway(t, 8, 30)} -900L520 -900L-60 1900L-560 1900Z`} /><path d={`M${860 + sway(t, 9, 30, 1)} -900L1040 -900L820 1900L460 1900Z`} /><path d={`M${1400 + sway(t, 7, 30, 2)} -900L1800 -900L1700 1900L1240 1900Z`} /></g>}
      <rect x={-2600} y={surface ? top + 60 : -2600} width={7000} height={7000} fill="url(#dash)" opacity={0.2} />
    </g>
  );
}
/** Bubbles rising from a place. */
export const Bubbles = ({ x = 0, y = 0, t, n = 7, h = 340, w = 60, s = 1 }: { x?: number; y?: number; t: number; n?: number; h?: number; w?: number; s?: number }) => (
  <G x={x} y={y}>{Array.from({ length: n }, (_, i) => { const k = t >= STILL ? (i + 0.5) / n : ((t * 0.16 + i / n) % 1), r = (6 + ((i * 7) % 11)) * s; return <circle key={i} cx={Math.sin(i * 2.3 + k * 7) * w * 0.5} cy={-k * h} r={r * (0.6 + k * 0.5)} fill={C.foam} fillOpacity={0.16} stroke={C.foam} strokeWidth={3} opacity={Math.min(1, k * 6) * (1 - k * k)} />; })}</G>
);
/** A soft round of light. */
export const Glow = ({ id, r, c = C.sun, o = 1 }: { id: string; r: number; c?: string; o?: number }) => <><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.8} /><stop offset="0.45" stopColor={c} stopOpacity={0.3} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle r={r} fill={`url(#${id})`} opacity={o} /></>;
export { blob, cut };
export type { P };
