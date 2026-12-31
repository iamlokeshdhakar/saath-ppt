import { C, G, SANS, Words } from "../kit/paint";
import { go } from "../kit/draw";
import type { Now } from "./types";

/** The one sentence of a scene, painted like a sign. */
export function Title({ n, lines, tall, x = 800, y = 120, size = 82, a = "middle", c = C.white, ink = C.ink, at = 0.15, ty = 200, ts = 84, still }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; ink?: string; at?: number; ty?: number; ts?: number; still?: boolean }) {
  const k = still ? 1 : go(n.bt, at, 0.6);
  return <G x={n.tall ? 450 : x} y={(n.tall ? ty : y) + (1 - k) * 24} o={k}><Words size={n.tall ? ts : size} a={n.tall ? "middle" : a} c={c} ink={ink}>{n.tall ? tall ?? lines : lines}</Words></G>;
}
/** Small print: where something comes from, or that it is a sample. */
export function Note({ n, lines, tall = lines, c = C.ink, x = 800, y = 846, a = "middle", ty = 1600, at = 0.8, o = 0.9 }: { n: Now; lines: string[]; tall?: string[]; c?: string; x?: number; y?: number; a?: "start" | "middle"; ty?: number; at?: number; o?: number }) {
  return <Words x={n.tall ? 450 : x} y={n.tall ? ty - (tall.length - 1) * 36 : y} size={n.tall ? 28 : 22} font={SANS} w={700} lh={1.28} a={n.tall ? "middle" : a} c={c} o={o * go(n.t, at)}>{n.tall ? tall : lines}</Words>;
}
export const wide = <T,>(n: Now, w: T, t: T): T => (n.tall ? t : w);
/** A blink now and then. */
export const blink = (t: number, i = 0) => t < 900 && (t + i * 1.7) % 4.3 < 0.13;
