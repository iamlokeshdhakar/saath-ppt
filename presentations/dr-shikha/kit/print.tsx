import { memo } from "react";
import type { ReactNode } from "react";
import { STILL, clamp, go, rosette, thump } from "./draw";

/** The inks. Everything here is meant to look printed: flat colour, slightly off its outline. */
export const C = {
  ink: "#2c1431", plum: "#43204a", plum2: "#5d3163", cream: "#fff3d9", paper: "#fffbf0", rule: "#c9dfd8", red: "#d8402c", blue: "#2d54b4", sky: "#bcd3f2",
  sun: "#f6b73c", blush: "#f6c3b2", rose: "#ec8f7c", mint: "#8fc7ae", leaf: "#2f7f63", white: "#ffffff", wood: "#b9743f", grey: "#b7abb9",
  skin1: "#b9764a", skin2: "#8f5534", skin3: "#d69c6c", hair: "#231620",
};
export const ROZHA = "Rozha One, Georgia, serif", HIND = "Hind, system-ui, sans-serif", TYPE = "Courier Prime, Courier New, monospace", HAND = "Kalam, cursive";

/** One printed shape: colour, then an outline that didn't land exactly on it. */
export const Ink = memo(function Ink({ d, fill, w = 4, c = C.ink, off = 4, o }: { d: string; fill: string; w?: number; c?: string; off?: number; o?: number }) {
  return <><path d={d} fill={fill} opacity={o} transform={off ? `translate(${off} ${off})` : undefined} />{w > 0 && <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />}</>;
});
/** Colour that fills right to its outline. */
export const Flat = memo(function Flat({ d, fill, w = 4, c = C.ink }: { d: string; fill: string; w?: number; c?: string }) { return <path d={d} fill={fill} stroke={w ? c : "none"} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />; });
export const Pen = memo(function Pen({ d, w = 4, c = C.ink, o, dash }: { d: string; w?: number; c?: string; o?: number; dash?: string }) { return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />; });

export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
export function Words({ x = 0, y = 0, size = 40, c = C.ink, a = "start", w = 400, lh = 1.12, o, font = ROZHA, children, ls }: { x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; font?: string; children: string | string[]; ls?: number }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={ls}>{lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}</text>;
}
export const Fill = ({ c }: { c: string }) => <rect x={-3000} y={-3000} width={8000} height={8000} fill={c} />;

const R1 = rosette(300, 41, 0.16, 6, 1200), R2 = rosette(226, 29, 0.24, 5, 900), R3 = rosette(120, 17, 0.42, 4, 600);
/** The rosette behind things, turning so slowly that you only feel it. */
export function Rosette({ t, c, o = 0.35, s = 1 }: { t: number; c: string; o?: number; s?: number }) {
  const r = t >= STILL ? 8 : t * 0.8;
  return <g opacity={o} fill="none" stroke={c} strokeWidth={1.6}><G s={s}><path d={R1} transform={`rotate(${r})`} /><path d={R2} transform={`rotate(${-r * 1.4})`} /><path d={R3} transform={`rotate(${r * 2})`} /></G></g>;
}
export const smallRosette = rosette(46, 17, 0.34, 4, 400);

/** A rubber stamp. at: when it comes down. */
export function Stamp({ t, at = 0, r = -9, c = C.red, lines, size = 34, round, w, sub }: { t: number; at?: number; r?: number; c?: string; lines: string[]; size?: number; round?: boolean; w?: number; sub?: string }) {
  const k = thump(t, at);
  if (k.o <= 0) return null;
  const h = lines.length * size * 1.08 + size * 0.75 + (sub ? 30 : 0), W = w ?? Math.max(...lines.map((l) => l.length)) * size * 0.64 + size * 1.3, rad = round ? Math.max(W, h) * 0.56 : 0;
  return (
    <G r={r} s={k.s} o={k.o * 0.94}>
      {round ? <><circle r={rad} fill="none" stroke={c} strokeWidth={size * 0.16} strokeDasharray="190 5 90 3 260 4" /><circle r={rad * 0.87} fill="none" stroke={c} strokeWidth={3} strokeDasharray="120 3 200 4" /></>
        : <><path d={`M${-W / 2} ${-h / 2}H${W / 2}V${h / 2}H${-W / 2}Z`} fill="none" stroke={c} strokeWidth={size * 0.15} strokeLinejoin="round" strokeDasharray="170 4 260 3 90 5" /></>}
      <Words y={-h / 2 + size * 1.13 + (round ? 2 : 0)} size={size} a="middle" c={c} font={HIND} w={700} lh={1.08} ls={1}>{lines}</Words>
      {sub && <Words y={h / 2 - 16} size={20} a="middle" c={c} font={TYPE} w={700}>{sub}</Words>}
    </G>
  );
}
/** Printed line by line, the way a passbook printer does it. */
export function Typed({ t, at, x = 0, y = 0, size = 30, c = C.blue, a = "start", w = 700, children, speed = 38 }: { t: number; at: number; x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; children: string; speed?: number }) {
  const n = Math.floor(clamp((t - at) * speed, 0, children.length));
  return n ? <Words x={x} y={y} size={size} c={c} a={a} w={w} font={TYPE}>{children.slice(0, n)}</Words> : null;
}
export const Rupee = ({ s = 1, c = C.ink }: { s?: number; c?: string }) => <g transform={`scale(${s})`}><path d="M-22 -34H22M-22 -16H22M-16 -34C18 -36 18 2 -16 0H-20L14 36" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>;

/** The one sentence of a scene. */
export type Now = { t: number; b: number; bt: number; tall: boolean };
export function Title({ n, lines, tallLines, x = 104, y = 146, size = 80, a = "start", c = C.ink, at = 0.12, ty = 200, ts = 88, ta = "middle", still }: { n: Now; lines: string[]; tallLines?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; at?: number; ty?: number; ts?: number; ta?: "start" | "middle"; still?: boolean }) {
  const k = still ? 1 : go(n.bt, at, 0.7), an = n.tall ? ta : a;
  return <G y={(1 - k) * 22} o={k}><Words x={n.tall ? (an === "middle" ? 450 : 64) : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={an} c={c} lh={1.06}>{n.tall ? tallLines ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, tallLines, c = C.ink, x = 104, y = 838, a = "start", o = 0.8, ty = 1590 }: { n: Now; children: string; tallLines?: string[]; c?: string; x?: number; y?: number; a?: "start" | "middle" | "end"; o?: number; ty?: number }) =>
  <Words x={n.tall ? 450 : x} y={n.tall ? ty : y} size={n.tall ? 30 : 24} w={500} font={HIND} a={n.tall ? "middle" : a} c={c} o={o * go(n.t, 0.9)} lh={1.25}>{n.tall ? tallLines ?? children : children}</Words>;
