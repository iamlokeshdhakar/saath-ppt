import { C, G, SANS, Words } from "../kit/ink";
import { go } from "../kit/draw";
import type { Now } from "./types";

/** The one sentence of a scene. It settles into place like a print on a table. */
export function Title({ n, lines, tall, x = 110, y = 150, size = 84, a = "start", c = C.white, at = 0.12, ty = 230, ts = 84 }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; at?: number; ty?: number; ts?: number }) {
  const k = go(n.bt, at, 0.6);
  return <G x={n.tall ? 450 : x} y={(n.tall ? ty : y) + (1 - k) * 22} o={k} r={(1 - k) * -0.8}><Words size={n.tall ? ts : size} a={n.tall ? "middle" : a} c={c}>{n.tall ? tall ?? lines : lines}</Words></G>;
}
/** Small print: where a number comes from, or that something is a sample. */
export function Note({ n, lines, tall = lines, c = C.white, o = 0.85, x = 110, y = 860, a = "start", ty = 1610, at = 0.7 }: { n: Now; lines: string[]; tall?: string[]; c?: string; o?: number; x?: number; y?: number; a?: "start" | "middle"; ty?: number; at?: number }) {
  return <Words x={n.tall ? 450 : x} y={n.tall ? ty - (tall.length - 1) * 36 : y - (lines.length - 1) * 29} size={n.tall ? 29 : 23} font={SANS} w={500} lh={1.25} a={n.tall ? "middle" : a} c={c} o={o * go(n.t, at)}>{n.tall ? tall : lines}</Words>;
}
export const wide = <T,>(n: Now, w: T, t: T): T => (n.tall ? t : w);
