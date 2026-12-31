import { memo } from "react";
import type { ReactNode } from "react";
import { curve, mix } from "./draw";
import type { P } from "./draw";

/** Wool colours. Rust is the mother's yarn, leaf is the baby's, honey is the hospital's plain facts. No pink and no blue, on purpose. */
export const W = {
  night: "#2d1a13", night2: "#1f110c", cocoa: "#4b2d20", cocoa2: "#6b4431", ink: "#34201a",
  milk: "#fff5e2", cream: "#f6e4c3", sand: "#e6cb98", tan: "#c9a36c",
  rust: "#d9682c", rustD: "#a8481a", rustL: "#f2a471", leaf: "#729c47", leafD: "#4a6d2e", leafL: "#b3cf8b", honey: "#f0b445", honeyD: "#c38420", honeyL: "#f9d68c",
  wood: "#d2a26a", woodD: "#8d6135", white: "#fffdf8", grey: "#cdbfae",
  skin1: "#b9774c", skin2: "#955b38", skin3: "#d4a06f", hair: "#241613",
};
export type Yarn = "rust" | "leaf" | "honey" | "milk" | "cocoa" | "sand";
const DYE: Record<Yarn, [string, string]> = { rust: [W.rust, W.rustD], leaf: [W.leaf, W.leafD], honey: [W.honey, W.honeyD], milk: [W.milk, "#dcc6a0"], cocoa: [W.cocoa2, W.night], sand: [W.sand, W.tan] };

const q = (n: number) => Math.round(n * 10) / 10;
/** One knitted stitch, a small V, at x, y. */
const stitch = (x: number, y: number, s: number) => {
  const h = s * 0.5, t = s * 1.02;
  return `M${q(x + 0.4)} ${q(y)}C${q(x + h * 0.55)} ${q(y - s * 0.12)} ${q(x + h)} ${q(y + t * 0.5)} ${q(x + h)} ${q(y + t)}C${q(x + h * 0.35)} ${q(y + t * 0.98)} ${q(x - h * 0.05)} ${q(y + t * 0.5)} ${q(x + 0.4)} ${q(y)}ZM${q(x + s - 0.4)} ${q(y)}C${q(x + s - h * 0.55)} ${q(y - s * 0.12)} ${q(x + h)} ${q(y + t * 0.5)} ${q(x + h)} ${q(y + t)}C${q(x + s - h * 0.35)} ${q(y + t * 0.98)} ${q(x + s + h * 0.05)} ${q(y + t * 0.5)} ${q(x + s - 0.4)} ${q(y)}Z`;
};
export const ROW = 0.84;

/** Knitted cloth fills, for clothes and big areas. Put <Dye/> once in each scene. */
export const Dye = memo(function Dye() {
  return (
    <defs>
      {(Object.keys(DYE) as Yarn[]).map((k) => (
        <pattern key={k} id={`k-${k}`} width={13} height={11} patternUnits="userSpaceOnUse"><rect width={13} height={11} fill={DYE[k][1]} /><path d={stitch(0, -11, 13) + stitch(0, 0, 13)} fill={DYE[k][0]} /></pattern>
      ))}
    </defs>
  );
});
export const knit = (y: Yarn) => `url(#k-${y})`;

/** A piece of knitting from a chart. Each letter is one stitch: r rust, l leaf, h honey, m milk, c cocoa, s sand, R L H light ones. show: how many rows are done, counted from the bottom. */
const INKS: Record<string, [string, string]> = { r: DYE.rust, l: DYE.leaf, h: DYE.honey, m: DYE.milk, c: DYE.cocoa, s: DYE.sand, R: [W.rustL, W.rustD], L: [W.leafL, W.leafD], H: [W.honeyL, W.honeyD] };
export const Knit = memo(function Knit({ chart, s = 12, show, edge = true }: { chart: string[]; s?: number; show?: number; edge?: boolean }) {
  const rows = show === undefined ? chart : chart.slice(chart.length - show);
  if (!rows.length) return null;
  const by = new Map<string, string>(), w = chart[0].length * s, h = rows.length * s * ROW;
  let under = "";
  const runs = new Map<string, string>();
  rows.forEach((row, r) => {
    let start = 0;
    for (let c = 0; c < row.length; c++) {
      if (row[c] === ".") { start = c + 1; continue; }
      by.set(row[c], (by.get(row[c]) ?? "") + stitch(c * s, r * s * ROW, s));
      if (c === row.length - 1 || row[c + 1] !== row[c]) { runs.set(row[c], (runs.get(row[c]) ?? "") + `M${q(start * s)} ${q(r * s * ROW)}h${q((c - start + 1) * s)}v${q(s * ROW + 1)}h${q(-(c - start + 1) * s)}z`); start = c + 1; }
    }
  });
  under = `M0 0h${q(w)}v${q(h + s * 0.2)}h${q(-w)}z`;
  return (
    <g>
      {edge && <path d={under} fill="#000" opacity={0.16} transform="translate(5 8)" />}
      {[...runs].map(([k, d]) => <path key={`u${k}`} d={d} fill={INKS[k][1]} />)}
      {[...by].map(([k, d]) => <path key={k} d={d} fill={INKS[k][0]} />)}
    </g>
  );
});
/** The size a chart takes. */
export const sizeOf = (chart: string[], s: number) => [chart[0].length * s, chart.length * s * ROW] as const;

export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const f = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${f(s * (sx ?? 1))} ${f(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : f(o)}>{children}</g>;
}
export const SERIF = "Fraunces, Georgia, serif", SANS = "Figtree, system-ui, sans-serif";
/** Words. Each entry is one line. */
export function Words({ x, y, size = 64, c = W.milk, a = "start", w, lh = 1.12, o, children, font = SERIF }: { x: number; y: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w ?? (font === SERIF ? 800 : 500)} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={font === SERIF && size > 34 ? -size * 0.022 : 0}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  );
}
export const Pen = memo(function Pen({ d, w = 3, c = W.ink, o, fill = "none" }: { d: string; w?: number; c?: string; o?: number; fill?: string }) {
  return <path d={d} fill={fill} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
});

/** A length of yarn through the points. k: how much of it is there, 0 to 1. */
export function Thread({ pts, y = "rust", w = 9, k = 1, o }: { pts: P[]; y?: Yarn; w?: number; k?: number; o?: number }) {
  if (k <= 0.001 || (o !== undefined && o <= 0.001)) return null;
  const { d, len } = curve(pts), dash = k < 0.999 ? `${q(len * k)} ${q(len + 50)}` : undefined;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      <path d={d} stroke="#000" strokeOpacity={0.14} strokeWidth={w} strokeDasharray={dash} transform="translate(2 5)" />
      <path d={d} stroke={DYE[y][1]} strokeWidth={w} strokeDasharray={dash} />
      <path d={d} stroke={DYE[y][0]} strokeWidth={w * 0.78} strokeDasharray={dash} />
      {k >= 0.999 && <path d={d} stroke={DYE[y][1]} strokeWidth={w * 0.62} strokeDasharray={`${q(w * 0.16)} ${q(w * 0.85)}`} strokeLinecap="butt" opacity={0.55} />}
    </g>
  );
}

const arcs = [[-62, -8, 0, -70, 62, -8], [-66, 12, 0, -40, 66, 12], [-58, 34, 0, -8, 58, 34], [-40, 54, 0, 26, 42, 52]] as const;
/** A ball of yarn, 70 from the middle to the edge. */
export const Ball = memo(function Ball({ y = "rust" }: { y?: Yarn }) {
  const [a, b] = DYE[y];
  return (
    <g>
      <ellipse cx={6} cy={64} rx={62} ry={12} fill="#000" opacity={0.18} />
      <circle r={70} fill={a} />
      <g fill="none" stroke={b} strokeWidth={5} strokeLinecap="round" opacity={0.75}>
        {arcs.map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}Q${p[2]} ${p[3]} ${p[4]} ${p[5]}`} />)}
        <path d="M-44 -52Q-6 -10 -20 64M-22 -66Q22 -20 12 68M10 -69Q52 -26 44 54" />
      </g>
      <path d="M-46 -38Q-28 -60 -2 -62" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.28} />
    </g>
  );
});
/** A knitting needle. Its point is at 0,0 and it runs back to the left, `l` long. */
export const Needle = memo(function Needle({ l = 420, knob = "rust" }: { l?: number; knob?: Yarn }) {
  return <g><path d={`M0 0L-34 -9H${-l}V9H-34Z`} fill="#000" opacity={0.15} transform="translate(4 9)" /><path d={`M0 0L-34 -9H${-l}V9H-34Z`} fill={W.wood} /><path d={`M-6 1.5L-34 3H${-l}V9H-34Z`} fill={W.woodD} opacity={0.6} /><circle cx={-l} r={21} fill={DYE[knob][0]} /><circle cx={-l - 5} cy={-6} r={6} fill="#fff" opacity={0.35} /></g>;
});
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const blend = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], k))).join(" ")})`; };
