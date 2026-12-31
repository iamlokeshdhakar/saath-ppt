import { memo } from "react";
import type { ReactNode } from "react";
import { STILL, sway } from "./draw";

/** Night over the bypass, and the hospital's own glass blue and green. One warm colour is kept for the star. */
export const C = {
  ink: "#0a2033", night0: "#07192b", night: "#0b2740", night2: "#113753", night3: "#1a4d70", blue: "#1f6ea6", glass: "#2b8fd6", glass2: "#6cc0ee",
  green: "#1fa07f", green2: "#0f6b58", mint: "#a9dcc8", star: "#ffd23f", star2: "#fff0ae", paper: "#fff6e3", white: "#ffffff", wall: "#eef3f2", wall2: "#c9d8dc", road: "#0d2030",
  coral: "#ef7d5c", rose: "#c85a62", peach: "#ffc58f", sand: "#f3d9b0", grey: "#8fa6b3",
  s1: "#b9764a", s2: "#8f5534", s3: "#d39a6a", hair: "#14161f", old: "#c3ccd2",
};
export const Pen = memo(function Pen({ d, w = 3, c = C.ink, o, dash }: { d: string; w?: number; c?: string; o?: number; dash?: string }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;
});
export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
export const HEAD = "Righteous, system-ui, sans-serif", SANS = "Outfit, system-ui, sans-serif";
/** Words. Each entry is one line. */
export function Words({ x, y, size = 64, c = C.white, a = "start", w = 400, lh = 1.12, o, children, font = HEAD }: { x: number; y: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={font} fill={c} textAnchor={a} opacity={o}>{lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}</text>;
}
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const blend = (a: string, b: string, k: number) => { const A = hx(a), B = hx(b), q = Math.max(0, Math.min(1, k)); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * q).toString(16).padStart(2, "0")).join(""); };

/** A printed sky: flat rings of colour around the place where the sun is, just under the horizon. Colours run from the outside in. */
export function Sky({ x, y, colors, r0 = 330, step = 210 }: { x: number; y: number; colors: string[]; r0?: number; step?: number }) {
  return <g><rect x={-3000} y={-3000} width={9000} height={9000} fill={colors[0]} />{colors.slice(1).map((c, i) => <circle key={i} cx={x} cy={y} r={r0 + (colors.length - 2 - i) * step} fill={c} />)}</g>;
}
export const DUSK = ["#0b2740", "#123c58", "#22566f", "#5a7480", "#b9857a", "#ef8f6c", "#ffc58f"];
export const DAWN = ["#17486b", "#2f6d8f", "#6c9fb0", "#b9c6b8", "#ffd9a6", "#ffc58f", "#fff0cf"];
export const NIGHT = ["#07192b", "#0a2136", "#0d2a43", "#113550"];

/** Small stars. They never move, they only breathe. */
export function Field({ t, n = 70, h = 700, o = 1, tall }: { t: number; n?: number; h?: number; o?: number; tall?: boolean }) {
  if (o <= 0.01) return null;
  const W = tall ? 1300 : 2300, x0 = tall ? -200 : -350;
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = x0 + ((i * 397.3) % W), y = 14 + ((i * 263.7 + (i % 7) * 61) % h), r = 1.3 + (i % 4) * 0.55; return <circle key={i} cx={x} cy={y} r={r} fill={i % 5 ? "#d9ecf5" : C.star2} opacity={0.42 + (i % 3) * 0.14 + sway(t, 2.4 + (i % 5) * 0.7, 0.2, i)} />; })}</g>;
}
const ray = (a: number, w: number) => `M0 ${-a}C${w * 0.35} ${-w * 1.5} ${w * 1.5} ${-w * 0.35} ${a} 0C${w * 1.5} ${w * 0.35} ${w * 0.35} ${w * 1.5} 0 ${a}C${-w * 0.35} ${w * 1.5} ${-w * 1.5} ${w * 0.35} ${-a} 0C${-w * 1.5} ${-w * 0.35} ${-w * 0.35} ${-w * 1.5} 0 ${-a}Z`;
const LONG = ray(100, 17), SMALL = ray(52, 15);
/** Venus. s = 1 is a star 200 across. glow: how many printed rings stand around it. */
export function Star({ t = STILL, s = 1, c = C.star, glow = 3, o, gc }: { t?: number; s?: number; c?: string; glow?: number; o?: number; gc?: string }) {
  const k = 1 + sway(t, 3.2, 0.045);
  return <G s={s} o={o}>{Array.from({ length: glow }, (_, i) => <circle key={i} r={(58 + (glow - i) * 34) * (1 + sway(t, 3.2, 0.03, i))} fill={gc ?? c} opacity={0.07 + i * 0.035} />)}<G s={k}><G r={45}><path d={SMALL} fill={c} /></G><path d={LONG} fill={c} /><circle r={23} fill={C.paper} /></G></G>;
}
/** A fact that nobody has lit yet: only its ring. */
export const Dark = ({ s = 1, c = "#5d8199" }: { s?: number; c?: string }) => <G s={s}><circle r={24} fill="none" stroke={c} strokeWidth={5} strokeDasharray="9 9" /></G>;
export const Tick = ({ k = 1, r = 40, bg = C.green }: { k?: number; r?: number; bg?: string }) => <G s={k}><circle r={r} fill={bg} /><Pen d={`M${-r * 0.42} ${r * 0.02}L${-r * 0.1} ${r * 0.34}L${r * 0.44} ${-r * 0.32}`} c={C.white} w={r * 0.2} /></G>;
