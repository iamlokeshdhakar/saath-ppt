import { memo } from "react";
import type { ReactNode } from "react";
import { box, clamp, oval } from "./draw";
import words from "./words.json";

/** The album: maroon and yellow come from the school's own posters, blue from a passport photo's backdrop. Ballpoint blue is Saath's handwriting. */
export const C = {
  maroon: "#6d1424", deep: "#450b17", red: "#d93a2e", yellow: "#ffcf1f", amber: "#eb9a12", cream: "#fbf1da", sand: "#f0dfb8", card: "#f6e8c8", white: "#ffffff", print: "#fffdf7",
  album: "#2c2226", album2: "#3a2d32", pen: "#2140a0", studio: "#3d9bd8", sky: "#bfe1f4", teal: "#1f7f86", green: "#2f8a5b", ink: "#2b1a1e", grey: "#8c7f7c",
  lilac: "#cdc4e8", tie: "#4a3f78", wood: "#b9793f", wood2: "#96602f",
  skin1: "#c68a5c", skin2: "#a86e44", skin3: "#dda878", skin4: "#8a5735", hair: "#241a1f",
};
const q = (n: number) => Math.round(n * 1000) / 1000;
export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
export const Line = memo(function Line({ d, c = C.ink, w = 4, o, dash }: { d: string; c?: string; w?: number; o?: number; dash?: string }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;
});
/** A line that is being drawn. len only has to be longer than the line. */
export const Drawn = ({ d, k, len, c = C.pen, w = 6, o }: { d: string; k: number; len: number; c?: string; w?: number; o?: number }) => k <= 0 ? null : <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={k >= 1 ? undefined : `${q(len * k)} ${len * 2}`} />;

export const SANS = "Mukta, system-ui, sans-serif", HAND = "Caveat, cursive", SIGN = "Shrikhand, Mukta, system-ui, serif";
type T = { x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string };
/** Words. Each entry is one line. */
export function Words({ x = 0, y = 0, size = 64, c = C.white, a = "start", w, lh, o, children, font = SANS }: T) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w ?? (font === SANS ? 800 : font === HAND ? 700 : 400)} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={font === SANS && size > 40 ? -size * 0.014 : 0}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * (lh ?? (font === HAND ? 1.02 : 1.08)) : 0}>{l}</tspan>)}
    </text>
  );
}
/** Handwriting that appears as the pen moves. k: how much is written. Each line needs its width, so the pen knows where it ends. */
export function Write({ x = 0, y = 0, size = 52, c = C.pen, lines, k, wide, a = "start", lh = 1.02, pen = true }: { x?: number; y?: number; size?: number; c?: string; lines: string[]; k: number; wide: number; a?: "start" | "middle"; lh?: number; pen?: boolean }) {
  if (k <= 0) return null;
  const total = lines.reduce((s, l) => s + l.length, 0);
  let gone = 0, tip: [number, number] | null = null;
  const x0 = a === "middle" ? x - wide / 2 : x, most = Math.max(...lines.map((l) => l.length));
  const out = lines.map((l, i) => {
    const part = clamp((k * total - gone) / l.length), yy = y + i * size * lh; gone += l.length;
    if (part <= 0) return null;
    const lw = Math.min(wide, (l.length / most) * wide + size), lx = a === "middle" ? x - lw / 2 : x0;
    if (part < 1) tip = [lx + lw * part, yy - size * 0.18];
    const t = <Words key={i} x={(a === "middle" ? lw / 2 : 0) + size} y={size * 1.1} size={size} c={c} a={a} font={HAND}>{l}</Words>;
    return part >= 1 ? <Words key={i} x={x} y={yy} size={size} c={c} a={a} font={HAND}>{l}</Words> : <svg key={i} x={lx - size} y={yy - size * 1.1} width={size + lw * part} height={size * 1.7} viewBox={`0 0 ${q(size + lw * part)} ${size * 1.7}`} overflow="hidden">{t}</svg>;
  });
  return <g>{out}{pen && tip && k < 1 && <G x={(tip as [number, number])[0]} y={(tip as [number, number])[1]} s={size / 52}><Pen c={c} /></G>}</g>;
}
/** A ballpoint pen, its tip at 0,0. */
export const Pen = memo(function Pen({ c = C.pen }: { c?: string }) {
  return <g transform="rotate(38)"><path d="M6 12L10 -150L34 -150L38 12Z" transform="translate(-14 -30) translate(0 0)" fill="#000" opacity={0.12} /><path d="M0 0L-8 -26H8Z" fill="#d9c9a3" /><path d="M0 0L-3 -9H3Z" fill={c} /><path d={box(-12, -190, 24, 166, 8)} fill="#fff6e0" /><path d={box(-12, -190, 9, 166, 4)} fill="#e5d6b0" /><path d={box(-13, -228, 26, 52, 8)} fill={c} /><path d={box(9, -222, 7, 74, 3)} fill={c} /></g>;
});
/** Words in Hindi letters, already drawn as shapes so they look right everywhere. x is the middle. */
export function Hindi({ name, x = 0, y = 0, size = 100, c = C.white, o }: { name: keyof typeof words; x?: number; y?: number; size?: number; c?: string; o?: number }) {
  const w = words[name], k = size / 1000;
  return <G x={x - (w.w * k) / 2} y={y} s={k} o={o}>{w.parts.map((p, i) => <path key={i} d={p.d} transform={`translate(${p.x} 0)`} fill={c} />)}</G>;
}

/** The page behind everything. */
export const Page = memo(function Page({ c, dots = "#ffffff", o = 0.05, kind = "dots", id = "p" }: { c: string; dots?: string; o?: number; kind?: "dots" | "wood" | "rays" | "plain"; id?: string }) {
  const n = `pg-${id}`;
  return <g>
    <rect x={-2700} y={-2700} width={7400} height={7200} fill={c} />
    {kind === "dots" && <><defs><pattern id={n} width={46} height={46} patternUnits="userSpaceOnUse"><path d="M6 9h5M29 6h3M19 24h4M38 30h5M9 38h3M27 42h4" stroke={dots} strokeWidth={3} strokeLinecap="round" /></pattern></defs><rect x={-2700} y={-2700} width={7400} height={7200} fill={`url(#${n})`} opacity={o} /></>}
    {kind === "wood" && <g opacity={o}>{Array.from({ length: 34 }, (_, i) => <path key={i} d={`M-2700 ${-1200 + i * 116}Q-900 ${-1186 + i * 116 + (i % 3) * 16} 800 ${-1200 + i * 116}T4700 ${-1194 + i * 116}`} stroke={dots} strokeWidth={i % 4 ? 3 : 7} fill="none" />)}</g>}
  </g>;
});
export function Glow({ id, r, c = C.yellow, o = 0.55 }: { id: string; r: number; c?: string; o?: number }) {
  return <><defs><radialGradient id={`g-${id}`}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle r={r} fill={`url(#g-${id})`} /></>;
}

// ---------- photographs. All are drawn around 0,0.
/** A white-edged print. The picture inside is cut to its frame. */
export function Print({ w, h, edge = 14, foot = edge, children, sh = 1, c = C.print, vb }: { w: number; h: number; edge?: number; foot?: number; children?: ReactNode; sh?: number; c?: string; vb?: string }) {
  const iw = w - edge * 2, ih = h - edge - foot;
  return <g>
    {sh > 0 && <path d={box(-w / 2 + 5, -h / 2 + 12, w, h, 5)} fill="#1a0a0e" opacity={0.26 * sh} />}
    <path d={box(-w / 2, -h / 2, w, h, 4)} fill={c} />
    <svg x={-iw / 2} y={-h / 2 + edge} width={iw} height={ih} viewBox={vb ?? `${-iw / 2} ${-ih / 2} ${iw} ${ih}`} overflow="hidden" preserveAspectRatio="xMidYMid slice">{children}</svg>
  </g>;
}
/** The back of a print: plain card, faint studio lines, and whatever is written on it. */
export function Back({ w, h, children, sh = 1, lines = true }: { w: number; h: number; children?: ReactNode; sh?: number; lines?: boolean }) {
  const n = Math.floor((h - 60) / 58);
  return <g>
    {sh > 0 && <path d={box(-w / 2 + 5, -h / 2 + 12, w, h, 5)} fill="#1a0a0e" opacity={0.26 * sh} />}
    <path d={box(-w / 2, -h / 2, w, h, 4)} fill={C.card} />
    <path d={box(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 3)} fill="none" stroke="#e3cf9f" strokeWidth={2} />
    {lines && Array.from({ length: n }, (_, i) => <path key={i} d={`M${-w / 2 + 30} ${-h / 2 + 76 + i * 58}H${w / 2 - 30}`} stroke="#e3cf9f" strokeWidth={2} />)}
    {children}
  </g>;
}
/** Turning a print over. k goes from 0, the front, to 1, the back. */
export function Flip({ k, front, back, lift = 0.07 }: { k: number; front: ReactNode; back: ReactNode; lift?: number }) {
  const a = Math.cos(Math.PI * clamp(k)), up = Math.sin(Math.PI * clamp(k));
  return <G sx={Math.max(0.012, Math.abs(a))} sy={1 + up * lift} y={-up * 26} r={up * -3}>{a > 0 ? front : back}</G>;
}
/** Paper corners that hold a print on an album page. */
export const Corners = memo(function Corners({ w, h, s = 46, c = C.album }: { w: number; h: number; s?: number; c?: string }) {
  return <g>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => { const x = (a * w) / 2 + a * 8, y = (b * h) / 2 + b * 8; return <g key={i}><path d={`M${x} ${y}V${y - b * s}L${x - a * s} ${y}Z`} fill={c} /><path d={`M${x - a * 4} ${y - b * (s - 9)}L${x - a * (s - 9)} ${y - b * 4}`} stroke="#fff" strokeWidth={2} opacity={0.25} /></g>; })}</g>;
});
export const Tape = memo(function Tape({ w = 120, h = 36, c = "#ffe9a0" }: { w?: number; h?: number; c?: string }) {
  const z = (x: number, up: boolean) => Array.from({ length: 5 }, (_, i) => `L${x + (i % 2 ? 5 : 0)} ${up ? h / 2 - (i * h) / 4 : -h / 2 + (i * h) / 4}`).join("");
  return <path d={`M${-w / 2} ${-h / 2}H${w / 2}${z(w / 2, false)}H${-w / 2}${z(-w / 2, true)}Z`} fill={c} opacity={0.82} />;
});
export const Staple = () => <g><path d="M-17 3H17" stroke="#000" strokeWidth={5} opacity={0.2} strokeLinecap="round" transform="translate(2 4)" /><path d="M-17 0H17" stroke="#c9ced6" strokeWidth={6} strokeLinecap="round" /><path d="M-14 -1.5H14" stroke="#fff" strokeWidth={2} strokeLinecap="round" /></g>;
export const Pin = ({ c = C.red }: { c?: string }) => <g><ellipse cx={7} cy={11} rx={13} ry={8} fill="#000" opacity={0.2} /><circle r={14} fill={c} /><circle cx={-4} cy={-5} r={4.5} fill="#fff" opacity={0.65} /></g>;
/** A red pencil ring, as a photographer marks the picture to keep. */
export const Ring = ({ k, rx, ry, c = C.red, w = 9 }: { k: number; rx: number; ry: number; c?: string; w?: number }) => <Drawn k={k} len={Math.PI * (rx + ry) * 1.25} c={c} w={w} d={`M${-rx * 0.75} ${-ry * 0.72}C${-rx * 0.1} ${-ry * 1.25} ${rx * 1.02} ${-ry * 1.05} ${rx} ${ry * 0.02}C${rx * 0.98} ${ry * 1.12} ${-rx * 0.9} ${ry * 1.18} ${-rx * 1.02} ${ry * 0.1}C${-rx * 1.06} ${-ry * 0.6} ${-rx * 0.5} ${-ry * 1.08} ${rx * 0.2} ${-ry * 1.1}`} />;
export const Tick = ({ k = 1, c = C.green, w = 11 }: { k?: number; c?: string; w?: number }) => <Drawn k={k} len={110} c={c} w={w} d="M-28 2L-8 24L32 -26" />;
export const Cross = ({ k = 1, c = C.red, w = 9 }: { k?: number; c?: string; w?: number }) => <g><Drawn k={clamp(k * 2)} len={90} c={c} w={w} d="M-24 -24Q2 -2 26 26" /><Drawn k={clamp(k * 2 - 1)} len={90} c={c} w={w} d="M26 -25Q0 2 -25 25" /></g>;
export const dot = (x: number, y: number, r: number, c: string) => <path d={oval(x, y, r)} fill={c} />;
