import { memo } from "react";
import type { ReactNode } from "react";
import { clamp, go, line, pop, sway } from "./draw";
import type { P } from "./draw";
import type { Now } from "./types";
import letters from "./letters.json";
import hindi from "./hindi.json";

/** Saath's colours, from its website. Marigold is kept for one thing only: the client's yes. */
export const C = {
  ink: "#12302f", dark: "#0c3b3a", deep: "#114f4a", teal: "#19615c", mid: "#3f8378", sage: "#8db9a0", mist: "#bcd6c8", mint: "#dfece6", pale: "#f0f6f3", paper: "#fbfdfb", white: "#ffffff",
  yes: "#f2a93b", yesDark: "#b86f0c", yesPale: "#fdeccd", red: "#d8513f", grey: "#9fb0aa", line: "#cfe0d8",
};
export const SANS = "Plus Jakarta Sans, system-ui, sans-serif";
const q = (n: number) => Math.round(n * 1000) / 1000;

export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if ((o !== undefined && o <= 0.002) || Math.abs(s) < 0.004) return null;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
export const Fill = ({ c }: { c: string }) => <rect x={-3000} y={-3000} width={8000} height={8000} fill={c} />;
export const Pen = ({ d, w = 4, c = C.ink, o, dash }: { d: string; w?: number; c?: string; o?: number; dash?: string }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;
/** A line that draws itself. k from 0 to 1. */
export const Draws = ({ d, k, w = 4, c = C.ink, length = 1000 }: { d: string; k: number; w?: number; c?: string; length?: number }) => (k <= 0.001 ? null : <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={k >= 1 ? undefined : `${q(k * length)} ${length * 3}`} />);

// ---------- words
type W = 500 | 700 | 800;
const wid = letters.wid as unknown as Record<string, Record<string, number>>, glyph = letters.it as unknown as Record<string, [number, string]>, kern = letters.kern as Record<string, number>;
const track = (size: number, w: number) => (size > 40 && w === 800 ? -0.032 : size > 26 && w >= 700 ? -0.018 : -0.004);
export const width = (s: string, size: number, w: W = 700) => [...s].reduce((a, c) => a + (wid[w][c] ?? 600) / 1000 + track(size, w), 0) * size;
export const widthIt = (s: string, size: number) => { let a = 0; const l = [...s]; l.forEach((c, i) => { a += (glyph[c]?.[0] ?? 400) + (kern[c + l[i + 1]] ?? 0) - 6; }); return (a * size) / 1000; };
/** Saath's italic, drawn as shapes so it looks the same on every screen. */
export const It = memo(function It({ children, x = 0, y = 0, size = 60, c = C.teal, a = "start", o, r }: { children: string; x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; r?: number }) {
  if (o !== undefined && o <= 0.002) return null;
  const all = widthIt(children, size), l = [...children]; let at = 0;
  return <g transform={`translate(${q(x - (a === "middle" ? all / 2 : a === "end" ? all : 0))} ${q(y)})${r ? ` rotate(${r})` : ""} scale(${q(size / 1000)})`} fill={c} opacity={o}>{l.map((ch, i) => { const gl = glyph[ch], here = at; at += (gl?.[0] ?? 400) + (kern[ch + l[i + 1]] ?? 0) - 6; return gl?.[1] ? <path key={i} d={gl[1]} transform={`translate(${here} 0)`} /> : null; })}</g>;
});
/** Hindi words, drawn as shapes. */
export const Hi = memo(function Hi({ w, x = 0, y = 0, size = 40, c = C.ink, a = "start", o }: { w: keyof typeof hindi; x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle"; o?: number }) {
  const [n, d] = hindi[w] as [number, string], k = size / 1000;
  return <path d={d} fill={c} opacity={o} transform={`translate(${q(x - (a === "middle" ? (n * k) / 2 : 0))} ${q(y)}) scale(${q(k)})`} />;
});
export const Txt = memo(function Txt({ children, x = 0, y = 0, size = 28, c = C.ink, w = 700, a = "start", o, lh = 1.28, sp }: { children: string | string[]; x?: number; y?: number; size?: number; c?: string; w?: W; a?: "start" | "middle" | "end"; o?: number; lh?: number; sp?: number }) {
  if (o !== undefined && o <= 0.002) return null;
  const l = Array.isArray(children) ? children : [children];
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={SANS} fill={c} textAnchor={a} opacity={o} letterSpacing={q(sp ?? size * track(size, w))}>{l.map((s, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{s}</tspan>)}</text>;
});
/** One line of a heading. *These words* are in the italic. Returns its pieces and its width. */
const cutUp = (s: string, size: number) => { let at = 0; const parts = s.split("*").map((p, i) => { const it = i % 2 === 1, sz = it ? size * 1.13 : size, w = p ? (it ? widthIt(p, sz) : width(p, size, 800)) : 0, lead = p.length - p.trimStart().length, r = { p: p.trimStart(), it, x: at + (it ? widthIt(p.slice(0, lead), sz) : width(p.slice(0, lead), size, 800)), sz }; at += w; return r; }).filter((r) => r.p); return { parts, w: at }; };
export function Head({ lines, x, y, size, a = "start", c, ic, k = () => 1, lh = 1.08 }: { lines: string[]; x: number; y: number; size: number; a?: "start" | "middle"; c: string; ic: string; k?: (i: number) => number; lh?: number }) {
  return <>{lines.map((l, i) => { const { parts, w } = cutUp(l, size), z = k(i), left = a === "middle" ? -w / 2 : 0; return <G key={i} x={x + left} y={y + i * size * lh + (1 - z) * size * 0.45} o={z}>{parts.map((p, j) => p.it ? <It key={j} x={p.x} size={p.sz} c={ic}>{p.p}</It> : <Txt key={j} x={p.x} size={size} w={800} c={c}>{p.p}</Txt>)}</G>; })}</>;
}
/** The one sentence of a step. It rises line by line. */
export function Title({ n, lines, tall, x = 110, y = 210, size = 72, a = "start", dark, c, ic, tx, ty = 270, ts = 76, ta = "start", at = 0.1, still }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; dark?: boolean; c?: string; ic?: string; tx?: number; ty?: number; ts?: number; ta?: "start" | "middle"; at?: number; still?: boolean }) {
  const l = n.tall ? tall ?? lines : lines, an = n.tall ? ta : a, T = n.b === 0 || still ? n.t : n.bt;
  return <Head lines={l} x={n.tall ? tx ?? (an === "middle" ? 450 : 70) : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={an} c={c ?? (dark ? C.white : C.ink)} ic={ic ?? (dark ? C.sage : C.teal)} k={(i) => go(T, at + i * 0.13, 0.75)} />;
}

// ---------- the small things that repeat
/** Where we are: step number, its name, and seven small marks. */
export function Step({ n, no, name, dark }: { n: Now; no: number; name: string; dark?: boolean }) {
  const x = n.tall ? 70 : 110, y = n.tall ? 150 : 96, s = n.tall ? 1.22 : 1, w = 74 + width(name, 24, 700) + 22, k = go(n.t, 0, 0.6);
  return <G x={x} y={y} s={s} o={k}>
    <rect x={0} y={-25} width={w} height={50} rx={25} fill={dark ? "#ffffff" : C.teal} fillOpacity={dark ? 0.12 : 1} />
    <circle cx={25} cy={0} r={18} fill={dark ? C.sage : C.white} /><Txt x={25} y={8.5} size={23} w={800} a="middle" c={dark ? C.dark : C.teal}>{String(no)}</Txt>
    <Txt x={56} y={8.5} size={24} c={C.white}>{name}</Txt>
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={w + 22 + i * 30} y={-3} width={i === no - 1 ? 22 * k : 22} height={6} rx={3} fill={i < no ? (dark ? C.sage : C.teal) : dark ? "#ffffff" : C.line} fillOpacity={dark && i >= no ? 0.2 : 1} />)}
  </G>;
}
/** What the client holds in hand after a step. */
export function Get({ n, children, at = 0.6, x = 110, y = 818, tx = 70, ty = 1560, dark }: { n: Now; children: string; at?: number; x?: number; y?: number; tx?: number; ty?: number; dark?: boolean }) {
  const s = n.tall ? 1.3 : 1, k = go(n.bt, at, 0.6), w = width(children, 27, 700);
  return <G x={n.tall ? tx : x} y={(n.tall ? ty : y) + (1 - k) * 24} s={s} o={k}><rect x={0} y={-30} width={150 + w + 30} height={60} rx={14} fill={dark ? C.white : C.white} stroke={dark ? "none" : C.line} strokeWidth={2} /><path d="M14 -30H122V30H14A14 14 0 0 1 0 16V-16A14 14 0 0 1 14 -30Z" fill={C.teal} /><Txt x={61} y={8} size={22} a="middle" c={C.white}>You get</Txt><Txt x={142} y={9.5} size={27} c={C.ink}>{children}</Txt></G>;
}
export const Note = ({ n, children, dark, x, y = 862, a = "start", ty = 1636, o = 0.78, at = 0.7, c }: { n: Now; c?: string; children: string | string[]; dark?: boolean; x?: number; y?: number; a?: "start" | "middle" | "end"; ty?: number; o?: number; at?: number }) =>
  <Txt x={n.tall ? 70 : x ?? (a === "middle" ? 800 : a === "end" ? 1490 : 110)} y={n.tall ? ty : y} size={n.tall ? 27 : 20} w={500} a={n.tall ? "start" : a} c={c ?? (dark ? C.mist : C.mid)} o={o * go(n.bt, at)}>{children}</Txt>;
/** A little line in italic with an arrow, the way Saath's site points at things. */
export function Point({ x, y, children, to, bend = 0.25, k, c = C.teal, size = 38, a = "start", from }: { x: number; y: number; children: string | string[]; to?: P; from?: P; bend?: number; k: number; c?: string; size?: number; a?: "start" | "middle" | "end" }) {
  const l = Array.isArray(children) ? children : [children];
  let ar: ReactNode = null;
  if (to && from) { const mx = (from[0] + to[0]) / 2 + (to[1] - from[1]) * bend, my = (from[1] + to[1]) / 2 - (to[0] - from[0]) * bend, an = Math.atan2(to[1] - my, to[0] - mx), h = (d: number): P => [to[0] - Math.cos(an + d) * 17, to[1] - Math.sin(an + d) * 17], L = Math.hypot(to[0] - from[0], to[1] - from[1]) * 1.3, z = clamp((k - 0.4) / 0.6);
    ar = <><Draws d={`M${from}Q${mx} ${my} ${to}`} k={z} length={L} w={3.4} c={c} />{z > 0.95 && <Pen d={`M${h(0.5)}L${to}L${h(-0.5)}`} w={3.4} c={c} />}</>; }
  return <g>{l.map((s, i) => <It key={i} x={x} y={y + i * size * 0.98} size={size} a={a} c={c} o={clamp(k * 1.6)}>{s}</It>)}{ar}</g>;
}
const TICK = "M-20 2L-6 16L22 -16";
/** The client's yes. */
export function Yes({ k = 1, s = 1, x = 0, y = 0, word = true }: { k?: number; s?: number; x?: number; y?: number; word?: boolean }) {
  if (k <= 0.004) return null;
  return <G x={x} y={y} s={s * k} r={(1 - clamp(k)) * -30 - 6}><circle r={62} fill={C.yes} /><circle r={52} fill="none" stroke={C.white} strokeWidth={2.5} opacity={0.75} />{word ? <><Pen d={TICK} w={9} c={C.white} /><g transform="translate(0 -4)" /></> : <Pen d={TICK} w={10} c={C.white} />}</G>;
}
export const Tick = ({ x = 0, y = 0, s = 1, k = 1, c = C.yes }: { x?: number; y?: number; s?: number; k?: number; c?: string }) => <G x={x} y={y} s={s * clamp(k, 0, 1.2)}><circle r={24} fill={c} /><Pen d="M-10 1L-3 8L11 -7" w={5.5} c={C.white} /></G>;
/** A touch by the client: a marigold ring that opens. */
export const Touch = ({ t, at, x, y, s = 1 }: { t: number; at: number; x: number; y: number; s?: number }) => { const k = clamp((t - at) / 0.8); if (k <= 0) return null; return <G x={x} y={y} s={s}><circle r={24 + k * 56} fill="none" stroke={C.yes} strokeWidth={7} opacity={(1 - k)} /><circle r={k < 0.25 ? 26 : 22} fill={C.yes} opacity={t >= 900 ? 0 : clamp(1.6 - k)} /></G>; };

/** A card: soft shadow, white edge. x, y is its middle. */
export const Card = ({ w, h, r = 22, fill = C.white, edge = 0, ec = C.white, sh = 1, children }: { w: number; h: number; r?: number; fill?: string; edge?: number; ec?: string; sh?: number; children?: ReactNode }) => (
  <g>{sh > 0 && <><rect x={-w / 2 + 6} y={-h / 2 + 22 * sh} width={w - 12} height={h} rx={r} fill="#0a2b2a" opacity={0.07} /><rect x={-w / 2} y={-h / 2 + 8 * sh} width={w} height={h} rx={r} fill="#0a2b2a" opacity={0.1} /></>}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={edge ? ec : fill} />{edge > 0 && <rect x={-w / 2 + edge} y={-h / 2 + edge} width={w - edge * 2} height={h - edge * 2} rx={Math.max(4, r - edge)} fill={fill} />}{children}</g>
);
export function Phone({ id, w = 340, h = 690, bg = C.white, children, c = C.ink }: { id: string; w?: number; h?: number; bg?: string; children?: ReactNode; c?: string }) {
  return <g><rect x={-w / 2 + 4} y={-h / 2 + 26} width={w - 8} height={h} rx={50} fill="#0a2b2a" opacity={0.13} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={50} fill={c} /><clipPath id={id}><rect x={-w / 2 + 13} y={-h / 2 + 13} width={w - 26} height={h - 26} rx={38} /></clipPath><g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />{children}</g><rect x={-42} y={-h / 2 + 24} width={84} height={20} rx={10} fill={c} /></g>;
}
/** Saath's ribbon, the big S from the website, down the right side. */
export function Ribbon({ n, a = C.teal, b = C.sage, x = 0, flip }: { n: Now; a?: string; b?: string; x?: number; flip?: boolean }) {
  const w = sway(n.t, 11, 14), v = sway(n.t, 9, 12, 1);
  return n.tall
    ? <g transform={flip ? "translate(900 0) scale(-1 1)" : undefined}><path d={`M-1500 ${1160 + w}C-100 ${1080 + v} 140 ${1330 + w} 420 ${1280}S820 ${1010 + v} 1000 ${1040 + w}L2600 900V4000H-1500Z`} fill={a} /><path d={`M-1500 ${1600 + v}C0 ${1560} 260 ${1660 + w} 520 ${1600 + v}S880 ${1330 + w} 1010 ${1310}L2600 1200V4000H-1500Z`} fill={b} /></g>
    : <g transform={`translate(${x} 0)`}><path d={`M${1420 + w} -2400V-60C${1240 + w} 180 ${1360 + v} 380 ${1340 + v} 560S${1120 + w} 800 ${1080} 1000L900 3400H5000V-2400Z`} fill={a} /><path d={`M${1900 + v} -2400V60C${1500 + v} 240 ${1560 + w} 420 ${1540 + v} 560S${1330} 790 ${1270 + w} 1000L1100 3400H5000V-2400Z`} fill={b} /></g>;
}
export const Glow = ({ id, r, c = C.white, o = 1 }: { id: string; r: number; c?: string; o?: number }) => <><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="0.5" stopColor={c} stopOpacity={0.3} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle r={r} fill={`url(#${id})`} opacity={o} /></>;
export const Bubble = ({ w, h, fill = C.white, tail = "left", c, children }: { w: number; h: number; fill?: string; tail?: "left" | "right" | "none"; c?: string; children?: ReactNode }) => {
  const s = tail === "right" ? -1 : 1, x = s * (-w / 2 + 44);
  return <g><rect x={-w / 2} y={-h / 2 + 7} width={w} height={h} rx={Math.min(28, h / 2)} fill="#0a2b2a" opacity={0.1} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(28, h / 2)} fill={fill} stroke={c} strokeWidth={c ? 2.5 : 0} />{tail !== "none" && <path d={`M${x - 16} ${h / 2 - 3}L${x + 18} ${h / 2 - 3}L${x - s * 22} ${h / 2 + 24}Z`} fill={fill} />}{children}</g>;
};
/** A bubble that fits its words. */
export const Said = ({ children, size = 28, fill, tail, c = C.ink }: { children: string | string[]; size?: number; fill?: string; tail?: "left" | "right" | "none"; c?: string }) => { const l = Array.isArray(children) ? children : [children], w = Math.max(...l.map((s) => width(s, size, 700))) + size * 1.7, h = l.length * size * 1.28 + size * 1.25; return <Bubble w={w} h={h} fill={fill} tail={tail}><Txt a="middle" y={-((l.length - 1) * size * 1.28) / 2 + size * 0.35} size={size} c={c}>{l}</Txt></Bubble>; };
export const Bar = ({ x, y, w, h = 12, c = C.line }: { x: number; y: number; w: number; h?: number; c?: string }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
export const Pencil = ({ c = C.teal, tip = C.ink }: { c?: string; tip?: string }) => <g><path d="M0 0L-11 -34H11Z" fill="#f0d3a4" /><path d="M0 0L-4 -12H4Z" fill={tip} /><rect x={-11} y={-196} width={22} height={163} fill={c} /><rect x={-11} y={-196} width={8} height={163} fill="#fff" opacity={0.18} /><rect x={-11} y={-210} width={22} height={18} fill={C.mist} /><rect x={-11} y={-226} width={22} height={20} rx={6} fill="#e79a8c" /></g>;
export const wave = (pts: P[]) => line(pts);
export const rise = (n: Now, at: number, d = 0.7) => go(n.bt, at, d);
export { pop };
