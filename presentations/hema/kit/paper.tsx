import { memo } from "react";
import type { ReactNode } from "react";

/** Saath's colours, plus lamp light. */
export const C = {
  ink: "#12302f", night: "#0f3b3b", night2: "#0b2f30", deep: "#114f4a", teal: "#19615d", mid: "#3f8378", sage: "#8db9a0", mint: "#dfece6", pale: "#f0f6f3", white: "#ffffff",
  lamp: "#ffc83d", glow: "#ffe08a", dusk: "#e8793a", red: "#d9432f",
  skin1: "#b9764a", skin2: "#8f5534", skin3: "#d39a6a", hair: "#1d1a1c", grey: "#b9bdb9",
};

/** One piece of paper: its shadow, then the piece. */
export const Cut = memo(function Cut({ d, fill, sh = 5, o }: { d: string; fill: string; sh?: number; o?: number }) {
  return (
    <>
      {sh > 0 && <path d={d} fill="#04201f" opacity={0.17} transform={`translate(${sh * 0.7} ${sh})`} />}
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
export const SANS = "Plus Jakarta Sans, system-ui, sans-serif";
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
