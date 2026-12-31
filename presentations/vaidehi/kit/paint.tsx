import { memo } from "react";
import type { ReactNode } from "react";
import { HINDI } from "./hindi";
import { box, clamp, disc, go, pop } from "./draw";
import type { Now } from "../scenes/types";

// Colours of a painted lane: geru (red earth), khadiya (white chalk), limewash and brass.
export const C = {
  geru: "#a5402a", geruD: "#85301f", geruL: "#bd5a3e", chalk: "#fbf1df", cream: "#f3e2c4", lime: "#c3dccb", limeD: "#a4c6b2", limeL: "#d9e9dc",
  ochre: "#e8b04f", ochreD: "#cf9335", rose: "#ecbfa8", roseD: "#dba388", sky: "#cfe3e6", skyD: "#b3d0d6", dusk: "#23405a", duskD: "#1a3047",
  brass: "#dda535", brassL: "#f4cf6d", brassD: "#a8741c", blue: "#1f5f9e", blueD: "#17497b", blueL: "#5b93c7", teal: "#1f7a74", tealD: "#155a56", leaf: "#4c8a53", leafD: "#356a3d",
  orange: "#e39144", orangeD: "#c97631", ink: "#2d1814", grey: "#7c6a62", white: "#ffffff", red: "#cf3a2c", glass: "#dff0ee",
  skin1: "#c98a5f", skin2: "#a86a43", skin3: "#dca37a", skin4: "#8a5433",
};
export const SIGN = '"Yatra One", serif', TEXT = 'Mukta, "Plus Jakarta Sans", sans-serif';

type GP = { x?: number; y?: number; s?: number; sx?: number; r?: number; o?: number; children?: ReactNode };
export const G = ({ x = 0, y = 0, s = 1, sx, r = 0, o = 1, children }: GP) => (o <= 0 || s === 0 ? null : <g transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ""}${s !== 1 || sx !== undefined ? ` scale(${sx ?? s} ${s})` : ""}`} opacity={o < 1 ? o : undefined}>{children}</g>);
export const Fill = ({ c }: { c: string }) => <rect x={-6000} y={-6000} width={14000} height={14000} fill={c} />;
export const S = ({ d, c, o }: { d: string; c: string; o?: number }) => <path d={d} fill={c} opacity={o} />;
export const L = ({ d, c = C.chalk, w = 4, o, dash }: { d: string; c?: string; w?: number; o?: number; dash?: string }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;

type WP = { x?: number; y?: number; size: number; c?: string; a?: "start" | "middle" | "end"; font?: string; w?: number; o?: number; lh?: number; ls?: number; children: string | string[] };
export function Words({ x = 0, y = 0, size, c = C.ink, a = "start", font = SIGN, w = 400, o = 1, lh = 1.12, ls, children }: WP) {
  if (o <= 0) return null;
  const rows = Array.isArray(children) ? children : [children];
  return <text x={x} y={y} fontSize={size} fill={c} textAnchor={a} fontFamily={font} fontWeight={w} opacity={o < 1 ? o : undefined} letterSpacing={ls}>{rows.map((r, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{r}</tspan>)}</text>;
}
/** A line of the story, painted on the wall like a sign, one row after another. */
export function Title({ n, lines, tall, x, y, tx, ty, size, ts, at = 0.15, c = C.ink, a, ta = "middle" }: { n: Now; lines: string[]; tall?: string[]; x?: number; y: number; tx?: number; ty?: number; size: number; ts?: number; at?: number; c?: string; a?: "start" | "middle" | "end"; ta?: "start" | "middle" }) {
  const rows = n.tall ? tall ?? lines : lines, z = n.tall ? ts ?? size : size, k = n.bt;
  return <>{rows.map((r, i) => { const q = go(k, at + i * 0.16, 0.7); return <Words key={r + i} x={n.tall ? tx ?? 450 : x ?? 100} y={(n.tall ? ty ?? y : y) + i * z * 1.1 + (1 - q) * 22} size={z} a={n.tall ? ta : a ?? "start"} c={c} o={q}>{r}</Words>; })}</>;
}
/** Small, quiet line in plain lettering. */
export const Note = ({ n, x = 100, y, tx = 450, ty, a, c = C.ink, at = 1.4, size = 25, ts = 31, children, tall }: { n: Now; x?: number; y: number; tx?: number; ty: number; a?: "start" | "middle" | "end"; c?: string; at?: number; size?: number; ts?: number; children: string | string[]; tall?: string[] }) => <Words x={n.tall ? tx : x} y={n.tall ? ty : y} size={n.tall ? ts : size} font={TEXT} w={500} a={n.tall ? "middle" : a ?? "start"} c={c} lh={1.32} o={go(n.bt, at)}>{n.tall && tall ? tall : children}</Words>;
export const Hindi = ({ word, x = 0, y = 0, size, c = C.ink, o, mid = true }: { word: keyof typeof HINDI; x?: number; y?: number; size: number; c?: string; o?: number; mid?: boolean }) => { const k = size / 1000, h = HINDI[word]; return <path transform={`translate(${x - (mid ? (h.w * k) / 2 : 0)} ${y}) scale(${k})`} d={h.d} fill={c} opacity={o} />; };

// ---- the wall, the ground and the white chalk drawings people make at a doorstep
/** Dry brush marks in the limewash. */
const MARKS = Array.from({ length: 46 }, (_, i) => { const x = ((i * 733) % 3600) - 1000, y = ((i * 397) % 1900) - 100, w = 90 + ((i * 53) % 190); return `M${x} ${y}q${w / 2} ${(i % 5) - 2} ${w} ${(i % 3) - 1}`; }).join("");
export const Wall = memo(function Wall({ c, m = "#fff", o = 0.28 }: { c: string; m?: string; o?: number }) { return <><Fill c={c} /><path d={MARKS} fill="none" stroke={m} strokeWidth={9} strokeLinecap="round" opacity={o} /><path d={MARKS} transform="translate(60 26)" fill="none" stroke={m} strokeWidth={4} strokeLinecap="round" opacity={o} /></>; });
/** A chalk flower. */
export const Flower = ({ r = 40, c = C.chalk, n = 8, w = 4 }: { r?: number; c?: string; n?: number; w?: number }) => <g fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round"><circle r={r * 0.2} fill={c} /><circle r={r * 0.36} />{Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i})`}><path d={`M0 ${-r * 0.4}Q${r * 0.26} ${-r * 0.7} 0 ${-r}Q${-r * 0.26} ${-r * 0.7} 0 ${-r * 0.4}`} /><path d={`M0 ${-r * 0.55}V${-r * 0.8}`} /></g>)}</g>;
const EDGE = Array.from({ length: 60 }, (_, i) => { const x = i * 80 - 1600; return `M${x} 0l40 34l40 -34M${x + 16} 0l24 20l24 -20`; }).join("");
const DOTS = Array.from({ length: 60 }, (_, i) => `M${i * 80 - 1560} 56h.1`).join("") + Array.from({ length: 60 }, (_, i) => `M${i * 80 - 1600} 24h.1`).join("");
/** Red earth with a chalk border along the edge. */
export const Ground = memo(function Ground({ y, c = C.geru, edge = true }: { y: number; c?: string; edge?: boolean }) { return <g transform={`translate(0 ${y})`}><rect x={-6000} width={14000} height={6000} fill={c} /><rect x={-6000} width={14000} height={8} fill={C.geruD} opacity={0.6} />{edge && <g transform="translate(0 20)"><path d={EDGE} fill="none" stroke={C.chalk} strokeWidth={3.6} strokeLinejoin="round" /><path d={DOTS} stroke={C.chalk} strokeWidth={9} strokeLinecap="round" /></g>}</g>; });
/** The square drawn at a doorstep, line by line. k: 0 to 1. */
export const Chowk = ({ k = 1, s = 1, c = C.chalk }: { k?: number; s?: number; c?: string }) => { const p = (a: number) => clamp((k - a) / 0.35), one = (d: string, a: number, w = 5) => <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={k >= 1 ? undefined : "1 1"} strokeDashoffset={k >= 1 ? undefined : 1 - p(a)} />; return k <= 0 ? null : <g transform={`scale(${s} ${s * 0.42})`}>{one("M0 -150L150 0L0 150L-150 0Z", 0, 8)}{one("M0 -122L122 0L0 122L-122 0Z", 0.1)}{one("M0 -190L190 0L0 190L-190 0Z", 0.2)}{[45, 135, 225, 315].map((r) => <g key={r} transform={`rotate(${r}) translate(0 -150)`} opacity={p(0.5)}><Flower r={42} n={5} c={c} w={6} /></g>)}<g opacity={p(0.6)}><Flower r={86} c={c} w={7} /></g></g>; };
/** The tag that marks every sample. */
export const Sample = ({ x = 0, y = 0, o = 1, a = "middle", c = C.ink, size = 23 }: { x?: number; y?: number; o?: number; a?: "start" | "middle" | "end"; c?: string; size?: number }) => <Words x={x} y={y} size={size} font={TEXT} w={500} a={a} o={o} c={c}>Sample by Saath. The hospital confirms every word.</Words>;
export const Pill = ({ t, at = 0, x = 0, y = 0, w, c = C.geru, tc = C.chalk, size = 27, children }: { t: number; at?: number; x?: number; y?: number; w: number; c?: string; tc?: string; size?: number; children: string }) => <G x={x} y={y} s={pop(t, at)}><path d={box(-w / 2, -size * 0.95, w, size * 1.9, 10, 1.2)} fill={c} /><Words y={size * 0.35} size={size} a="middle" font={TEXT} w={700} c={tc}>{children}</Words></G>;
export { disc };
