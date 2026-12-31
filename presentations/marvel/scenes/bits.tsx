import { Dye, G, SANS, W, Words } from "../kit/wool";
import { go } from "../kit/draw";
import type { Now } from "./types";

/** The one sentence of a scene. It rises into place at each step. */
export function Title({ n, lines, tallLines, x = 110, y = 150, size = 78, a = "start", c = W.milk, at = 0.15, ty = 210, ts = 84 }: { n: Now; lines: string[]; tallLines?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; at?: number; ty?: number; ts?: number }) {
  const k = go(n.bt, at, 0.8);
  return <G y={(1 - k) * 26} o={k}><Words x={n.tall ? 450 : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={n.tall ? "middle" : a} c={c}>{n.tall ? tallLines ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, c = W.milk, o = 0.75, x = 110, a = "start", at = 0.8 }: { n: Now; children: string | string[]; c?: string; o?: number; x?: number; a?: "start" | "middle"; at?: number }) => {
  const many = Array.isArray(children) ? children.length : 1;
  return <Words x={n.tall ? 450 : x} y={n.tall ? 1610 - (many - 1) * 36 : 846} size={n.tall ? 29 : 22} font={SANS} a={n.tall ? "middle" : a} c={c} o={o * go(n.t, at)}>{n.tall || !Array.isArray(children) ? children : children.join(" ")}</Words>;
};
export const Back = ({ c }: { c: string }) => <><rect x={-3000} y={-3000} width={8000} height={8000} fill={c} /><Dye /></>;
export const Floor = ({ y, c }: { y: number; c: string }) => <rect x={-3000} y={y} width={8000} height={5000} fill={c} />;
export const small = { font: SANS, w: 700 } as const;
