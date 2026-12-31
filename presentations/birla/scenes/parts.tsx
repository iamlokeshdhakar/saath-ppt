import type { ReactNode } from "react";
import { G, HAND, K, Rolls, Sew, TAG, Words, roll } from "../kit/cloth";
import { go, pop, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now } from "./types";

/** The wide value on a laptop, the tall value on a phone. */
export const at = <T,>(n: Now, wide: T, tall: T): T => (n.tall ? tall : wide);
export function Room({ cloth, children }: { cloth: string; children: ReactNode }) {
  return <g><Rolls /><rect x={-3000} y={-3000} width={8000} height={8000} fill={roll(cloth)} />{children}</g>;
}
/** The one line of a step. Each line is laid down in turn; sew underlines one of them: [line, from, to]. */
export function Title({ n, wide, tall, x = 90, y = 140, tx = 64, ty = 190, size = 84, tsize = 88, c = K.ink, a = "start", sew, tsew, thread = K.red, wait = 0.1 }: { n: Now; wide: string[]; tall: string[]; x?: number; y?: number; tx?: number; ty?: number; size?: number; tsize?: number; c?: string; a?: "start" | "middle"; sew?: [number, number, number]; tsew?: [number, number, number]; thread?: string; wait?: number }) {
  const lines = at(n, wide, tall), S = at(n, size, tsize), X = at(n, x, tx), Y = at(n, y, ty), u = at(n, sew, tsew), t = n.bt;
  const pts: P[] | null = u ? [[u[1], Y + u[0] * S * 1.08 + S * 0.24], [(u[1] + u[2]) / 2, Y + u[0] * S * 1.08 + S * 0.3], [u[2], Y + u[0] * S * 1.08 + S * 0.22]] : null;
  return <g>{lines.map((l, i) => { const k = go(t, wait + i * 0.16, 0.6); return <G key={l} y={(1 - k) * 34} r={(1 - k) * 1.5} o={k}><Words x={X} y={Y + i * S * 1.08} size={S} c={c} a={a}>{l}</Words></G>; })}{pts && <Sew pts={pts} k={go(t, wait + 0.7, 1.5)} c={thread} w={S * 0.075} />}</g>;
}
/** Small print at the foot of a scene. */
export function Note({ n, children, tall, c = K.ink, x = 90, a = "start", y = 846, ty = 1600, wait = 0.8 }: { n: Now; children: string; tall?: string[]; c?: string; x?: number; a?: "start" | "middle"; y?: number; ty?: number; wait?: number }) {
  return <Words x={at(n, x, a === "middle" ? 450 : 64)} y={at(n, y, ty)} size={at(n, 27, 34)} w={600} font={TAG} c={c} a={a} lh={1.2} o={go(n.bt, wait) * 0.85}>{n.tall && tall ? tall : children}</Words>;
}
export const Hand = ({ x, y, size = 46, c = K.ink, a = "start", o, children, w = 400 }: { x: number; y: number; size?: number; c?: string; a?: "start" | "middle"; o?: number; children: string | string[]; w?: number }) => <Words x={x} y={y} size={size} c={c} a={a} o={o} font={HAND} w={w} lh={1.22}>{children}</Words>;
/** Drops onto the page. */
export const Drop = ({ n, at: s, x, y, sc = 1, r = 0, children }: { n: Now; at: number; x: number; y: number; sc?: number; r?: number; children: ReactNode }) => { const k = pop(n.bt, s); return <G x={x} y={y - (1 - Math.min(1, k)) * 40} s={sc * (0.7 + 0.3 * k)} r={r} o={go(n.bt, s, 0.25)}>{children}</G>; };
export { sway };
