import { C, G, SANS, Words } from "../kit/felt";
import { go } from "../kit/draw";
import type { Now } from "./types";

/** The one sentence of a scene. It rises into place. */
export function Title({ n, lines, tall, x = 110, y = 160, size = 80, a = "start", c = C.white, at = 0.15, ty = 220, ts = 80, tx = 450 }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; at?: number; ty?: number; ts?: number; tx?: number }) {
  const k = go(n.bt, at, 0.7);
  return <G y={(1 - k) * 28} o={k}><Words x={n.tall ? tx : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={n.tall ? "middle" : a} c={c}>{n.tall ? tall ?? lines : lines}</Words></G>;
}
/** Small print: where a number comes from, or that something is a sample. */
export function Note({ n, children, lines, tall = lines, c = C.white, o = 0.8, x = 110, y = 852, a = "start", ty = 1610, at = 0.8 }: { n: Now; children?: string; lines?: string[]; tall?: string[]; c?: string; o?: number; x?: number; y?: number; a?: "start" | "middle"; ty?: number; at?: number }) {
  return <Words x={n.tall ? 450 : x} y={n.tall ? ty - ((tall?.length ?? 1) - 1) * 34 : y} size={n.tall ? 27 : 21} font={SANS} w={500} lh={1.28} a={n.tall ? "middle" : a} c={c} o={o * go(n.t, at)}>{n.tall ? tall ?? children ?? "" : lines ?? children ?? ""}</Words>;
}
export const wide = <T,>(n: Now, w: T, t: T): T => (n.tall ? t : w);
export const Hill = ({ y, h = 40, c }: { y: number; h?: number; c: string }) => <path d={`M-2600 ${y}Q-900 ${y - h * 2} 300 ${y - h * 0.4}T2300 ${y - h * 0.6}T4400 ${y}V4400H-2600Z`} fill={c} />;
