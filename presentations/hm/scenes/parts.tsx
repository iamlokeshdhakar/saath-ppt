import type { ReactNode } from "react";
import { Block, C, G, Words } from "../kit/wood";
import { box, cube, go, half, on, oval, poly, stone } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now } from "./types";

/** The one sentence of a scene. It rises into place. */
export function Title({ n, lines, tall, x = 110, y = 165, size = 84, a = "start", c = C.navy, at = 0.15, ty = 210, ts = 82 }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; at?: number; ty?: number; ts?: number }) {
  const k = go(n.bt, at, 0.7);
  return <G y={(1 - k) * 28} o={k}><Words x={n.tall ? 450 : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={n.tall ? "middle" : a} c={c}>{n.tall ? tall ?? lines : lines}</Words></G>;
}
/** Small print: where a number comes from, or that something is a sample. */
export function Note({ n, lines, tall = lines, c = C.navy, o = 0.75, x = 110, y = 852, a = "start", ty = 1610, at = 0.8 }: { n: Now; lines: string[]; tall?: string[]; c?: string; o?: number; x?: number; y?: number; a?: "start" | "middle"; ty?: number; at?: number }) {
  return <Words x={n.tall ? 450 : x} y={n.tall ? ty - (tall.length - 1) * 36 : y - (lines.length - 1) * 27} size={n.tall ? 29 : 22} w={500} lh={1.24} a={n.tall ? "middle" : a} c={c} o={o * go(n.t, at)}>{n.tall ? tall : lines}</Words>;
}
export const wide = <T,>(n: Now, w: T, t: T): T => (n.tall ? t : w);

/** A speech block. The tail points to (tx, ty) from its bottom edge. */
export function Say({ x, y, w, h, tx = 0, c = C.paper, children, up }: { x: number; y: number; w: number; h: number; tx?: number; c?: string; children?: ReactNode; up?: boolean }) {
  const q = up ? -1 : 1, e = (h / 2) * q;
  return <G x={x} y={y}><Block d={poly([[tx - 22, e - 12 * q], [tx + 22, e - 12 * q], [tx + (tx > 0 ? 16 : -16), e + 34 * q]], 5)} c={c} dep={8} lit={false} /><Block d={box(-w / 2, -h / 2, w, h, 22)} c={c} dep={12} /><path d={poly([[tx - 21, e - 14 * q], [tx + 21, e - 14 * q], [tx + (tx > 0 ? 15 : -15), e + 32 * q]], 5)} fill={c} />{children}</G>;
}
/** The school's gate, made of blocks. Stands on y = 0, about 470 high and 440 wide. Our own drawing of it. */
export const R1 = 220, R0 = 152, LEG = 236;
export function Pillars({ y = [0, 0, 0, 0], paint = 1 }: { y?: number[]; paint?: number }) {
  const w = R1 - R0 + 6, m = (R1 + R0) / 2;
  return (
    <g>
      {[-1, 1].map((q, i) => <g key={q}>
        <G x={q * m} y={-y[i * 2]}><Block d={cube(w, LEG / 2 - 1)} c={C.navy} /></G>
        <G x={q * m} y={-LEG / 2 - y[i * 2 + 1]}><Block d={cube(w, LEG / 2 - 1)} c={C.blue} /></G>
      </g>)}
      {paint > 0 && <g opacity={paint}>
        <G x={m} y={-LEG + 42}><path d={oval(-12, -4, 11, 14)} fill={C.mint} /><path d={oval(12, -6, 11, 14)} fill={C.pink} /><path d="M-12 10Q-6 34 0 44M12 8Q6 32 0 44" stroke={C.cream} strokeWidth={2.4} fill="none" /></G>
        <G x={-m} y={-LEG + 52}><Flower /></G>
        <G x={m} y={-46}><Flower c={C.yellow} e={C.red} /></G>
        <G x={-m} y={-40}><path d={half(20)} fill={C.red} /><path d={poly([[-20, 4], [20, 4], [20, 16], [-20, 16]], 3)} fill={C.yellow} /></G>
      </g>}
    </g>
  );
}
export const Flower = ({ c = C.cream, e = C.yellow }: { c?: string; e?: string }) => <g>{[0, 72, 144, 216, 288].map((a) => { const [x, y] = on(13, a + 90); return <circle key={a} cx={x} cy={y} r={9.5} fill={c} />; })}<circle r={7} fill={e} /></g>;
/** The curve of the gate. place says where each stone is while it is on its way. */
export function Curve({ n = 9, cs = [C.blue, "#2f60c8"], place, r0 = R0, r1 = R1, dep = 20, inside }: { n?: number; cs?: string[]; place?: (i: number) => { x?: number; y?: number; r?: number; o?: number } | null; r0?: number; r1?: number; dep?: number; inside?: (i: number) => ReactNode }) {
  const step = 180 / n, order = Array.from({ length: n }, (_, i) => i);
  return <g>{order.map((i) => {
    const p = place ? place(i) : {}; if (!p) return null;
    const mid = 180 - (i + 0.5) * step, [cx, cy] = on((r0 + r1) / 2, mid);
    return <G key={i} x={cx + (p.x ?? 0)} y={cy + (p.y ?? 0)} r={p.r ?? 0} o={p.o ?? 1}><g transform={`translate(${-cx} ${-cy})`}><Block d={stone(r0, r1, 180 - i * step - 0.35, 180 - (i + 1) * step + 0.35)} c={cs[i % cs.length]} dep={dep} /></g>{inside?.(i)}</G>;
  })}</g>;
}
/** Letters along the curve. */
export function Around({ text, r, size, c = C.white, from = 176, to = 4, o = 1 }: { text: string; r: number; size: number; c?: string; from?: number; to?: number; o?: number }) {
  if (o <= 0) return null;
  const W: Record<string, number> = { I: 0.32, " ": 0.42, M: 0.9, H: 0.74, N: 0.76, O: 0.8, D: 0.74, G: 0.78, C: 0.68, A: 0.72, L: 0.5, E: 0.58, S: 0.6, R: 0.64, Y: 0.62 };
  const ws = [...text].map((q) => W[q] ?? 0.65), all = ws.reduce((a, b) => a + b, 0); let at = 0;
  return <g opacity={o}>{[...text].map((q, i) => { const a = from + ((to - from) * (at + ws[i] / 2)) / all; at += ws[i]; const [x, y] = on(r, a); return q === " " ? null : <text key={i} transform={`translate(${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}) rotate(${Math.round((90 - a) * 10) / 10})`} fontFamily="Fredoka, sans-serif" fontWeight={600} fontSize={size} fill={c} textAnchor="middle" dy={size * 0.35}>{q}</text>; })}</g>;
}
export function Gate({ paint = 1, letters = 1, board }: { paint?: number; letters?: number; board?: ReactNode }) {
  return <g><path d={oval(0, 2, 260, 13)} fill={C.navy} opacity={0.14} /><Pillars paint={paint} /><G y={-LEG}><Curve /><Around text="HM HIGHER SECONDARY SCHOOL" r={(R0 + R1) / 2} size={34} o={letters} /></G>{board}</g>;
}
/** A house or shop made of a cube and a roof block. */
export function House({ c = C.yellow, roof = C.red, w = 130, h = 110, kind = "tri", door = C.navy, win = C.cream }: { c?: string; roof?: string; w?: number; h?: number; kind?: "tri" | "half" | "flat"; door?: string; win?: string }) {
  const pts: P[] = [[-w / 2 - 10, 0], [w / 2 + 10, 0], [0, -w * 0.5]];
  return <g><Block d={cube(w, h)} c={c} dep={18} /><path d={`M-15 0V-34A15 15 0 0 1 15 -34V0Z`} fill={door} transform={`translate(${-w * 0.2} 0)`} /><path d={box(w * 0.06, -h + 26, 34, 34, 6)} fill={win} /><G y={-h}><Block d={kind === "tri" ? poly(pts, 6) : kind === "half" ? half(w / 2) : cube(w + 18, 22)} c={roof} dep={18} /></G></g>;
}
/** A phone cut from wood. Screen is w by h, centred. */
export function Phone({ w = 300, h = 560, children, screen = C.paper }: { w?: number; h?: number; children?: ReactNode; screen?: string }) {
  return <g><Block d={box(-w / 2 - 16, -h / 2 - 34, w + 32, h + 68, 38)} c={C.navy} dep={26} /><path d={box(-w / 2, -h / 2, w, h, 16)} fill={screen} />{children}<path d={box(-34, -h / 2 - 22, 68, 9, 5)} fill="#3c549c" /></g>;
}
export const Tick = ({ c = C.green, r = 22 }: { c?: string; r?: number }) => <g><circle r={r} fill={c} /><path d={`M${-r * 0.45} 0l${r * 0.33} ${r * 0.36}l${r * 0.6} ${-r * 0.7}`} stroke={C.white} strokeWidth={r * 0.24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
export const Pin = ({ c = C.red, s = 1, q }: { c?: string; s?: number; q?: string }) => <G s={s}><Block d="M0 0Q-42 -52 -42 -84A42 42 0 0 1 42 -84Q42 -52 0 0Z" c={c} dep={12} />{q ? <Words y={-68} size={48} a="middle" c={C.white}>{q}</Words> : <circle cy={-84} r={16} fill={C.white} />}</G>;
