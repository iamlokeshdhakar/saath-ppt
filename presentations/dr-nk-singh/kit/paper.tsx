import { memo } from "react";
import type { ReactNode } from "react";

/** One day in Bhopal: marigold morning, brick evening, indigo night. */
export const C = {
  ink: "#1f2347", night: "#232a63", night2: "#181d4a", dusk: "#e9764a", brick: "#cf4527", gold: "#ffb01f", sun: "#ffd35c", peach: "#ffe0ae", cream: "#fff7e8", white: "#ffffff",
  leaf: "#2f8f5b", leaf2: "#8fcb9c", moss: "#1f6b45", sky: "#9fd8ea", sky2: "#d3eef5", road: "#4b5078", road2: "#6a6f96", wood: "#a8683c", wood2: "#7f4a28",
  // names the paper people use
  deep: "#1f6b45", lamp: "#ffb01f", teal: "#2f8f5b", red: "#cf4527",
  skin1: "#b9764a", skin2: "#8f5534", skin3: "#d39a6a", hair: "#1d1a1c", grey: "#b9bdc6",
};

/** One piece of paper: its shadow, then the piece. */
export const Cut = memo(function Cut({ d, fill, sh = 5, o }: { d: string; fill: string; sh?: number; o?: number }) {
  return (
    <>
      {sh > 0 && <path d={d} fill="#1a1440" opacity={0.17} transform={`translate(${sh * 0.7} ${sh})`} />}
      <path d={d} fill={fill} opacity={o} />
    </>
  );
});
export const Pen = memo(function Pen({ d, w = 3, c = C.ink, o }: { d: string; w?: number; c?: string; o?: number }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
});
export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
export const SANS = "Bricolage Grotesque, system-ui, sans-serif";
/** The doctor's hand. */
export const HAND = "Kalam, cursive";
/** Words. Each entry is one line. */
export function Words({ x, y, size = 64, c = C.white, a = "start", w = 800, lh = 1.1, o, children, font = SANS }: { x: number; y: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={size > 34 && font === SANS ? -size * 0.025 : 0}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  );
}
