// Painted wooden blocks: the material everything here is made of.
import { memo } from "react";
import type { ReactNode } from "react";
import { arch, go, oval, shade } from "./draw";
import words from "./words.json";

export const C = { blue: "#2450b0", navy: "#152c6b", sky: "#8cc8ee", red: "#e5432f", yellow: "#f8bd35", green: "#3aa66c", mint: "#a9dcbf", pink: "#f4a6b4", wood: "#e9bf88", bark: "#b97f45", cream: "#fff2da", paper: "#fffaf0", ink: "#1a2242", white: "#ffffff" };
export const FONT = "Fredoka";
export const SKIN = ["#f0c39a", "#d79c6c", "#b87a4b", "#94592f"];

export function G({ x = 0, y = 0, s = 1, r = 0, o = 1, sx, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; children?: ReactNode }) {
  if (o <= 0.002 || s <= 0.002) return null;
  return <g transform={`translate(${Math.round(x * 100) / 100} ${Math.round(y * 100) / 100})${r ? ` rotate(${Math.round(r * 100) / 100})` : ""}${s !== 1 || sx !== undefined ? ` scale(${Math.round((sx ?? 1) * s * 1000) / 1000} ${Math.round(s * 1000) / 1000})` : ""}`} opacity={o < 1 ? o : undefined}>{children}</g>;
}
/** A painted block: a front face with a thickness that goes up and to the right. */
export const Block = memo(function Block({ d, c, dep = 20, side, lit = true, rule }: { d: string; c: string; dep?: number; side?: string; lit?: boolean; rule?: "evenodd" }) {
  const dark = side ?? shade(c, -0.26), n = Math.max(2, Math.ceil(dep / 5));
  return (
    <g fillRule={rule}>
      {Array.from({ length: n }, (_, i) => { const k = ((n - i) / n) * dep; return <path key={i} d={d} transform={`translate(${k * 0.62} ${-k * 0.5})`} fill={dark} stroke={dark} strokeWidth={2.4} strokeLinejoin="round" />; })}
      <path d={d} fill={c} />
      {lit && <path d={d} fill="none" stroke={shade(c, 0.34)} strokeWidth={2.6} strokeLinejoin="round" opacity={0.85} />}
    </g>
  );
});
/** Lines of grain on bare wood, inside a box standing on y = 0. */
export const Grain = memo(function Grain({ w, h, c = C.bark, o = 0.3 }: { w: number; h: number; c?: string; o?: number }) {
  const n = Math.max(2, Math.round(h / 22));
  return <g fill="none" stroke={c} strokeWidth={2.2} strokeLinecap="round" opacity={o}>{Array.from({ length: n }, (_, i) => { const y = -h + ((i + 0.6) / n) * h, a = -w / 2 + 12 + ((i * 37) % 40), b = w / 2 - 14 - ((i * 53) % 46); return b > a + 10 ? <path key={i} d={`M${a} ${y}Q${(a + b) / 2} ${y + (i % 2 ? 6 : -5)} ${b} ${y}`} /> : null; })}</g>;
});
export const Rainbow = ({ w, th, cs, leg = 0, dep }: { w: number; th: number; cs: string[]; leg?: number; dep?: number }) => <g>{cs.map((c, i) => <Block key={i} d={arch(w - i * 2 * th, th, leg)} c={c} dep={dep} />)}</g>;

/** Words in the page's one typeface. */
export function Words({ children, x = 0, y = 0, size = 60, w = 600, c = C.ink, a = "start", lh = 1.12, o = 1 }: { children: string | string[]; x?: number; y?: number; size?: number; w?: 500 | 600; c?: string; a?: "start" | "middle" | "end"; lh?: number; o?: number }) {
  if (o <= 0.002) return null;
  return <text x={x} y={y} fontFamily={`${FONT}, sans-serif`} fontWeight={w} fontSize={size} fill={c} textAnchor={a} letterSpacing={0.2} opacity={o < 1 ? o : undefined}>{(Array.isArray(children) ? children : [children]).map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l.replace(/f(?=[ilf])/g, "f\u200c")}</tspan>)}</text>;
}
export type Hin = keyof typeof words;
/** A Hindi word, drawn as shapes. size is like a font size; y is the line it stands on. */
export const Hindi = memo(function Hindi({ k, x = 0, y = 0, size = 100, c = C.ink, a = "start" }: { k: Hin; x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end" }) {
  const w = words[k], s = size / 1000;
  return <path d={w.d} fill={c} transform={`translate(${x - (a === "middle" ? w.w * s * 0.5 : a === "end" ? w.w * s : 0)} ${y}) scale(${s})`} />;
});
export const hindi = (k: Hin, size: number) => (words[k].w * size) / 1000;
/** A Hindi word cut from thick wood. */
export const HindiBlock = memo(function HindiBlock({ k, size, c, dep = 60 }: { k: Hin; size: number; c: string; dep?: number }) {
  const w = words[k], s = size / 1000;
  return <g transform={`scale(${s}) translate(${-w.w / 2} 0)`}><Block d={w.d} c={c} dep={dep / s / 2.2} lit={false} /></g>;
});
export const Shadow = ({ x = 0, y = 0, w, o = 0.16 }: { x?: number; y?: number; w: number; o?: number }) => <path d={oval(x, y, w / 2, Math.max(6, w * 0.045))} fill={C.navy} opacity={o} />;
export const Floor = ({ y, c }: { y: number; c: string }) => <rect x={-3000} y={y} width={8000} height={5000} fill={c} />;
export const seen = (t: number, at: number, d = 0.5) => go(t, at, d);
