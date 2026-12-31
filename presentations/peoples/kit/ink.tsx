import { memo } from "react";
import type { ReactNode } from "react";

/** The post office's colours: inland-letter blue, postbox red, brown paper, and the school's own blue and khaki. */
export const C = {
  ink: "#1c2340", paper: "#f8efdc", paper2: "#eddcb8", white: "#fffaf0",
  sky: "#c3dfee", letter: "#9cc7e0", blue: "#2f6fb0", polo: "#2456a8", navy: "#1f2f63",
  red: "#cf3b2e", redD: "#a52b22", rose: "#e9a08f", gold: "#edb431", khaki: "#c89f63", brown: "#8d5a35", brownD: "#5d3924",
  grass: "#8fb565", grassD: "#5f8d4b", leaf: "#3f7050", night: "#1e2654", night2: "#161c40", dusk: "#4b4f91", mauve: "#8f92c9", moon: "#f6e7b4",
  skin1: "#bd7f52", skin2: "#905a38", skin3: "#d7a276", hair: "#231d24", grey: "#b7b4b0",
};
export const SERIF = "Young Serif, Georgia, serif", HAND = "Kalam, cursive", TYPE = "Courier Prime, monospace";

/** One printed shape: the colour, then the ink line, which never lands exactly on it. */
export const Ink = memo(function Ink({ d, fill, w = 3.2, c = C.ink, off = 2, o }: { d: string; fill: string; w?: number; c?: string; off?: number; o?: number }) {
  return <g opacity={o}><path d={d} fill={fill} transform={off ? `translate(${off} ${off})` : undefined} />{w > 0 && <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" />}</g>;
});
export const Pen = memo(function Pen({ d, w = 3.2, c = C.ink, o, dash }: { d: string; w?: number; c?: string; o?: number; dash?: string }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;
});
export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
/** Words. Each entry is one line. */
export function Words({ x = 0, y = 0, size = 64, c = C.ink, a = "start", w, lh = 1.14, o, font = SERIF, ls, children }: { x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; font?: string; ls?: number; children: string | string[] }) {
  if (o !== undefined && o <= 0.001) return null;
  const lines = Array.isArray(children) ? children : [children];
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w ?? (font === HAND ? 700 : font === TYPE ? 700 : 400)} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={ls ?? (font === SERIF && size > 40 ? -size * 0.012 : 0)}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  );
}
/** The engraver's lines: shade inside any shape. */
export const Hatch = ({ id, d, c = C.ink, gap = 9, w = 2, r = 35, o = 0.35 }: { id: string; d: string; c?: string; gap?: number; w?: number; r?: number; o?: number }) => (
  <g opacity={o}><defs><pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${r})`}><rect width={gap} height={w} fill={c} /></pattern></defs><path d={d} fill={`url(#${id})`} /></g>
);
