import { memo } from "react";
import type { ReactNode } from "react";
import { ARROW, go, pop, sway } from "./draw";

/** Colours from the front of the building and from the board over its inside door. */
export const C = {
  night: "#1c1130", night2: "#2a1a44", dusk: "#4a2352", plum: "#8a1f4f", plumD: "#64143a", plumL: "#b9487a", jali: "#f7efe8", shade: "#e4d8d0", slate: "#69707d", slateD: "#454b57", slateL: "#a9afb9",
  blue: "#1d59a8", blueD: "#143f7a", blueL: "#cfe0f4", red: "#d62839", warm: "#ffd98a", warm2: "#ffc04a", white: "#ffffff", ink: "#22172e", teal: "#1f8a83", tealL: "#bfe3dd", rose: "#f3c9d6", wood: "#b06a3b", leaf: "#4d8b57",
  s1: "#c98a5e", s2: "#a86a42", s3: "#e0ab80", s4: "#80492c", hair: "#241826", grey: "#cfc8cf",
};
export const F = "Overpass, system-ui, sans-serif";

export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if ((o !== undefined && o <= 0.001) || Math.abs(s) < 0.004) return null;
  const q = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
export const Box = memo(function Box({ x = 0, y = 0, w, h, r = 0, c, o }: { x?: number; y?: number; w: number; h: number; r?: number; c: string; o?: number }) { return <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={c} opacity={o} />; });
export const Pen = memo(function Pen({ d, w = 6, c = C.ink, o, dash, cap = "round" }: { d: string; w?: number; c?: string; o?: number; dash?: string; cap?: "round" | "butt" }) { return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" opacity={o} strokeDasharray={dash} />; });
export function Words({ x = 0, y = 0, size = 40, c = C.ink, a = "start", w = 800, lh = 1.12, o, ls, children }: { x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; ls?: number; children: string | string[] }) {
  if (o !== undefined && o <= 0.001) return null;
  const lines = Array.isArray(children) ? children : [children];
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={F} fill={c} textAnchor={a} opacity={o} letterSpacing={ls ?? (size > 60 ? -size * 0.022 : 0)}>{lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}</text>;
}
export const Fill = ({ c }: { c: string }) => <rect x={-4000} y={-4000} width={10000} height={10000} fill={c} />;
export const Ground = ({ y, c }: { y: number; c: string }) => <rect x={-4000} y={y} width={10000} height={5000} fill={c} />;

/** dir: up 0, right 90, down 180, left -90 */
export const Arrow = ({ dir = 0, s = 1, c = C.red, x = 0, y = 0, o }: { dir?: number; s?: number; c?: string; x?: number; y?: number; o?: number }) => <G x={x} y={y} s={s} r={dir} o={o}><path d={ARROW} fill={c} /></G>;

export type Now = { t: number; b: number; bt: number; tall: boolean };
/** The one sentence of a scene. */
export function Title({ n, lines, tallLines, x = 100, y = 170, size = 84, c = C.ink, at = 0.12, tx = 70, ty = 230, ts = 92, a = "start", ta = "start", still }: { n: Now; lines: string[]; tallLines?: string[]; x?: number; y?: number; size?: number; c?: string; at?: number; tx?: number; ty?: number; ts?: number; a?: "start" | "middle"; ta?: "start" | "middle"; still?: boolean }) {
  const k = still ? 1 : go(n.bt, at, 0.7);
  return <G y={(1 - k) * 26} o={k}><Words x={n.tall ? (ta === "middle" ? 450 : tx) : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={n.tall ? ta : a} c={c} w={900} lh={1.04}>{n.tall ? tallLines ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, tallLines, c = C.ink, x = 100, y = 850, a = "start", ty = 1610, at = 0.9 }: { n: Now; children: string; tallLines?: string[]; c?: string; x?: number; y?: number; a?: "start" | "middle" | "end"; ty?: number; at?: number }) =>
  <Words x={n.tall ? 70 : x} y={n.tall ? ty : y} size={n.tall ? 31 : 25} w={600} a={n.tall ? "start" : a} c={c} o={0.85 * go(n.t, at)} lh={1.3}>{n.tall ? tallLines ?? children : children}</Words>;

/** The little display over a lift door. It says which part of the story we are in. */
export function Lift({ n, floor, name, c = C.ink }: { n: Now; floor: string; name: string; c?: string }) {
  const x = n.tall ? 70 : 1500, y = n.tall ? 96 : 84, up = n.t < 1.2;
  return (
    <G x={x} y={y}>
      <G x={n.tall ? 0 : -104} y={-36}><Box w={104} h={54} r={8} c={C.ink} /><path d={ARROW} fill={C.red} transform={`translate(28 ${27 + (up ? sway(n.t, 0.6, 4) : 0)}) scale(.34)`} /><Words x={70} y={40} size={36} a="middle" c={C.warm2} w={900}>{floor}</Words></G>
      <Words x={n.tall ? 124 : -122} y={2} size={26} w={600} a={n.tall ? "start" : "end"} c={c} o={0.85}>{name}</Words>
    </G>
  );
}
/** A hanging sign. */
export const Plate = ({ w, h, c = C.blue, children, x = 0, y = 0, hang = 40, frame }: { w: number; h: number; c?: string; children?: ReactNode; x?: number; y?: number; hang?: number; frame?: string }) => (
  <G x={x} y={y}>{hang > 0 && <Pen d={`M${-w * 0.32} ${-h / 2}v${-hang}M${w * 0.32} ${-h / 2}v${-hang}`} w={5} c={C.slate} />}<Box x={-w / 2} y={-h / 2} w={w} h={h} r={14} c={frame ?? c} />{frame && <Box x={-w / 2 + 9} y={-h / 2 + 9} w={w - 18} h={h - 18} r={7} c={c} />}{children}</G>
);
/** Something said out loud. tail: -1 left, 1 right. */
export const Say = ({ w, h = 84, c = C.white, tail = -1, children }: { w: number; h?: number; c?: string; tail?: number; children?: ReactNode }) => <g><path d={`M${tail * w * 0.22 - 22} ${h / 2 - 4}L${tail * w * 0.3} ${h / 2 + 32}L${tail * w * 0.22 + 26} ${h / 2 - 4}Z`} fill={c} /><Box x={-w / 2} y={-h / 2} w={w} h={h} r={18} c={c} />{children}</g>;
export const Button = ({ on, label, r = 40, t = 0, at = 0 }: { on?: boolean; label: string; r?: number; t?: number; at?: number }) => <G s={on ? 1 + 0.12 * (1 - pop(t, at, 0.4)) : 1}><circle r={r + 7} fill={on ? C.warm2 : C.slateL} /><circle r={r} fill={on ? C.warm : C.white} /><Words y={r * 0.34} size={r * 0.92} a="middle" c={on ? C.plumD : C.slateD} w={900}>{label}</Words></G>;
