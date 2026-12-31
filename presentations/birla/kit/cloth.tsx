import { memo } from "react";
import type { ReactNode } from "react";
import { along, blob, clamp, cut, disc, go, inset, line } from "./draw";
import type { P } from "./draw";

/** The cloth: cotton, the red check of the early years, blue shirts, mud, thread. */
export const K = {
  cotton: "#fbf2e1", cotton2: "#f3e4c8", ink: "#3a1d17", red: "#c22f2b", maroon: "#8e1c20", sky: "#bcd9e6", sky2: "#94bfd3", blue: "#7fa9c9", shirt: "#a9c8e4", navy: "#22385c", night: "#1c2f4e",
  sun: "#f7a823", orange: "#ee6a2c", mud: "#8b5230", mud2: "#6d3c20", mud3: "#a86a42", leaf: "#6b9a50", leaf2: "#47753a", pink: "#e98d86", white: "#fffdf8", thread: "#fffaf0", grey: "#5b6674", wood: "#d9a868", wood2: "#b98544",
  skin1: "#b9764a", skin2: "#8f5534", skin3: "#d39a6a", hair: "#241a1b", teal: "#114f4a", sage: "#8db9a0",
};
export const HEAD = "Bricolage Grotesque, Plus Jakarta Sans, system-ui, sans-serif", HAND = "Kalam, cursive", TAG = "Barlow Condensed, Arial Narrow, sans-serif";

/** The rolls of cloth. Every scene needs this once. */
export const Rolls = memo(function Rolls() {
  const check = (id: string, a: string, bg: string, s: number) => (
    <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse"><rect width={s} height={s} fill={bg} /><rect width={s / 2} height={s} fill={a} opacity={0.5} /><rect width={s} height={s / 2} fill={a} opacity={0.5} /><rect width={s / 2} height={s / 2} fill={a} opacity={0.55} /></pattern>
  );
  const weave = (id: string, bg: string, c: string, o = 0.09) => (
    <pattern id={id} width={12} height={12} patternUnits="userSpaceOnUse"><rect width={12} height={12} fill={bg} /><path d="M0 1.5H6M6 7.5H12M1.5 6V12M7.5 0V6" stroke={c} strokeWidth={1.3} opacity={o} /></pattern>
  );
  return (
    <defs>
      {check("bb-check", K.red, K.white, 26)}{check("bb-check-s", K.red, K.white, 15)}{check("bb-check-l", K.red, K.white, 46)}{check("bb-check-b", K.navy, K.white, 15)}
      {weave("bb-sky", K.sky, "#3d6f8c")}{weave("bb-cotton", K.cotton, "#9a6b3a", 0.12)}{weave("bb-night", K.night, "#ffffff", 0.06)}{weave("bb-shirt", K.shirt, "#2c5680", 0.14)}{weave("bb-mud", K.mud, "#3b1c0c", 0.16)}{weave("bb-sun", K.sun, "#8a4a00", 0.13)}{weave("bb-orange", K.orange, "#6d2300", 0.13)}{weave("bb-red", K.red, "#4a0909", 0.14)}{weave("bb-maroon", K.maroon, "#000000", 0.13)}{weave("bb-leaf", K.leaf, "#1f3d15", 0.15)}{weave("bb-denim", K.navy, "#ffffff", 0.12)}{weave("bb-white", K.white, "#9a8a70", 0.12)}{weave("bb-pink", K.pink, "#7a2a24", 0.12)}{weave("bb-blue", K.blue, "#173a5a", 0.13)}
      <pattern id="bb-tick" width={22} height={22} patternUnits="userSpaceOnUse"><rect width={22} height={22} fill={K.white} /><rect width={5} height={22} fill={K.blue} opacity={0.75} /><rect x={10} width={1.6} height={22} fill={K.blue} opacity={0.6} /></pattern>
      <pattern id="bb-dot" width={34} height={34} patternUnits="userSpaceOnUse"><rect width={34} height={34} fill={K.sun} /><circle cx={9} cy={9} r={4} fill={K.white} opacity={0.9} /><circle cx={26} cy={26} r={4} fill={K.white} opacity={0.9} /></pattern>
      <pattern id="bb-phool" width={44} height={44} patternUnits="userSpaceOnUse"><rect width={44} height={44} fill={K.maroon} /><g fill={K.sun}><circle cx={11} cy={6} r={3} /><circle cx={11} cy={16} r={3} /><circle cx={6} cy={11} r={3} /><circle cx={16} cy={11} r={3} /><circle cx={33} cy={28} r={3} /><circle cx={33} cy={38} r={3} /><circle cx={28} cy={33} r={3} /><circle cx={38} cy={33} r={3} /></g></pattern>
    </defs>
  );
});
export const roll = (name: string) => `url(#bb-${name})`;

export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, k, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; k?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${k ? ` skewX(${q(k)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}

const DASH = (w: number) => `${w * 2.5} ${w * 1.9}`;
/** A finished row of stitches. */
export const Stitch = memo(function Stitch({ d, c = K.thread, w = 3.4, o = 0.95 }: { d: string; c?: string; w?: number; o?: number }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={DASH(w)} opacity={o} />;
});
/** A plain drawn line. */
export const Pen = memo(function Pen({ d, w = 4, c = K.ink, o }: { d: string; w?: number; c?: string; o?: number }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
});
/** A piece of cloth, sewn on: shadow, cloth, stitches just inside the edge. */
export const Patch = memo(function Patch({ p, fill, r = 14, st = K.thread, sh = 6, d = 9, w = 3.2, round = false }: { p: P[]; fill: string; r?: number; st?: string | null; sh?: number; d?: number; w?: number; round?: boolean }) {
  const make = (q: P[]) => (round ? blob(q, 0) : cut(q, r, 0)), edge = make(p);
  return (
    <>
      {sh > 0 && <path d={edge} fill="#2a120a" opacity={0.2} transform={`translate(${sh * 0.6} ${sh})`} />}
      <path d={edge} fill={fill} />
      {st && <Stitch d={make(inset(p, d))} c={st} w={w} />}
    </>
  );
});
export const Dot = memo(function Dot({ x = 0, y = 0, rx, ry = rx, fill, sh = 5, st = null, d = 8, w = 3 }: { x?: number; y?: number; rx: number; ry?: number; fill: string; sh?: number; st?: string | null; d?: number; w?: number }) {
  return <>{sh > 0 && <ellipse cx={x + sh * 0.6} cy={y + sh} rx={rx} ry={ry} fill="#2a120a" opacity={0.18} />}<ellipse cx={x} cy={y} rx={rx} ry={ry} fill={fill} />{st && <Stitch d={disc(x, y, rx - d, ry - d)} c={st} w={w} />}</>;
});
export const rect = (x: number, y: number, w: number, h: number): P[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

export const Needle = memo(function Needle({ s = 1 }: { s?: number }) {
  return <g transform={`scale(${s})`}><path d="M-92 0L0 -3.4Q7 0 0 3.4Z" transform="translate(92 0)" fill="#d8dee6" stroke="#77828f" strokeWidth={1.4} /><ellipse cx={14} cy={0} rx={8} ry={1.7} fill="#5b6674" /></g>;
});
/** A row of stitches being sewn. k goes 0 to 1; the needle leads. */
export function Sew({ pts, k, c = K.red, w = 5.5, needle = true, sharp = false }: { pts: P[]; k: number; c?: string; w?: number; needle?: boolean; sharp?: boolean }) {
  if (k <= 0) return null;
  const all = along(pts, 4, sharp), n = Math.max(2, Math.round(clamp(k) * (all.length - 1)));
  const on = Math.max(3, Math.round((w * 2.5) / 4)), off = Math.max(2, Math.round((w * 1.9) / 4)) ;
  let d = "";
  for (let i = 0; i < n; i += on + off) { const e = Math.min(n, i + on); if (e > i) d += `M${all[i][0].toFixed(1)} ${all[i][1].toFixed(1)}L${all[e][0].toFixed(1)} ${all[e][1].toFixed(1)}`; }
  const a = all[Math.max(0, n - 4)], b = all[n], ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return <g><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />{needle && k < 1 && <G x={b[0]} y={b[1]} r={ang + Math.sin(n * 0.5) * 12 - 10}><path d="M0 0Q-26 -22 -52 -6" fill="none" stroke={c} strokeWidth={2.4} /><Needle /></G>}</g>;
}

/** Words. Each entry is one line. */
export function Words({ x, y, size = 64, c = K.ink, a = "start", w = 800, lh = 1.08, o, children, font = HEAD }: { x: number; y: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={font === HEAD && size > 34 ? -size * 0.028 : 0}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  );
}

/** The rope, hanging between two points. */
export const ropeY = (x: number, x0: number, x1: number, y: number, sag: number) => { const u = (x - x0) / (x1 - x0); return y + sag * 4 * u * (1 - u); };
export const Rope = memo(function Rope({ x0, x1, y, sag }: { x0: number; x1: number; y: number; sag: number }) {
  const d = `M${x0} ${y}Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`;
  return <><path d={d} fill="none" stroke="#2a120a" strokeWidth={6} opacity={0.14} transform="translate(3 6)" /><path d={d} fill="none" stroke="#e9dcc0" strokeWidth={7} /><path d={d} fill="none" stroke="#a98d62" strokeWidth={7} strokeDasharray="3 9" /></>;
});
export const Peg = memo(function Peg({ x = 0, y = 0, r = 0, c = K.wood }: { x?: number; y?: number; r?: number; c?: string }) {
  return <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={cut([[-9, -26], [9, -26], [8, 34], [-8, 34]], 5, 0)} fill="#2a120a" opacity={0.2} transform="translate(3 4)" /><path d={cut([[-9, -26], [-1, -26], [-1, 34], [-8, 34]], 4, 0)} fill={c} /><path d={cut([[1, -26], [9, -26], [8, 34], [1, 34]], 4, 0)} fill={K.wood2} /><path d="M-10 0H10" stroke="#8c8f94" strokeWidth={4} strokeLinecap="round" /></g>;
});
export const Cloud = memo(function Cloud({ s = 1, fill = roll("white") }: { s?: number; fill?: string }) {
  return <g transform={`scale(${s})`}><Patch round p={[[-150, 30], [-120, -24], [-62, -34], [-20, -78], [52, -66], [84, -26], [142, -18], [156, 30], [90, 48], [-90, 48]]} fill={fill} st="#c9b894" sh={7} d={11} /></g>;
});
export const Sun = memo(function Sun({ s = 1 }: { s?: number }) {
  return <g transform={`scale(${s})`}>{Array.from({ length: 12 }, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d={cut([[-13, -92], [13, -92], [0, -140]], 5, 0)} fill={i % 2 ? K.sun : K.orange} /></g>)}<Dot rx={78} fill={roll("sun")} st={K.thread} sh={0} d={12} w={4} /></g>;
});
/** Rolling cloth hills at the foot of a scene. */
export const Hill = memo(function Hill({ y, fill, st = K.thread, h = 40, seed = 0 }: { y: number; fill: string; st?: string; h?: number; seed?: number }) {
  const pts: P[] = Array.from({ length: 13 }, (_, i): P => [-1000 + i * 300, y + Math.sin(i * 1.3 + seed) * h]);
  const top = line(pts);
  return <><path d={`${top}L2600 4000L-1000 4000Z`} fill="#2a120a" opacity={0.16} transform="translate(0 -7)" /><path d={`${top}L2600 4000L-1000 4000Z`} fill={fill} /><Stitch d={line(pts.map(([x, q]): P => [x, q + 16]))} c={st} w={4} /></>;
});
export { go };
