import type { ReactNode } from "react";
import { C, Cloth, Defs, G, SANS, Tag, Words } from "../kit/thread";
import { go } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now } from "./types";

/** The cloth, the patterns and Saath's tag. Every scene starts with these. */
export const Base = ({ n, fill, light, tag = true, children }: { n: Now; fill: string; light?: boolean; tag?: boolean; children?: ReactNode }) => <><Defs /><Cloth fill={fill} light={light} />{children}{tag && <Tag tall={n.tall} />}</>;
/** The one sentence of a scene. It rises into place. */
export function Title({ n, lines, tl, x = 110, y = 150, size = 74, a = "start", c = C.white, at = 0.15, tx, ty = 230, ts = 76, ta, scene }: { n: Now; lines: string[]; tl?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; at?: number; tx?: number; ty?: number; ts?: number; ta?: "start" | "middle"; scene?: boolean }) {
  const k = go(scene ? n.t : n.bt, at, 0.9), an = n.tall ? ta ?? "middle" : a;
  return <G y={(1 - k) * 24} o={k}><Words x={n.tall ? tx ?? (an === "middle" ? 450 : 70) : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={an} c={c}>{n.tall ? tl ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, c = C.white, o = 0.75, x = 110, y = 846, ty = 1600, a = "start", at = 0.9, tl }: { n: Now; children: string | string[]; tl?: string | string[]; c?: string; o?: number; x?: number; y?: number; ty?: number; a?: "start" | "middle"; at?: number }) =>
  <Words x={n.tall ? 450 : x} y={n.tall ? Math.min(ty, Array.isArray(tl ?? children) ? 1550 - ((tl ?? children).length - 1) * 38 : 1550) : y} size={n.tall ? 28 : 22} w={500} lh={1.35} font={SANS} a={n.tall ? "middle" : a} c={c} o={o * go(n.bt, at)}>{n.tall ? tl ?? children : children}</Words>;
/** Pick the place for a laptop or for a phone. */
export const at = (n: Now, wide: P, tall: P): { x: number; y: number } => { const [x, y] = n.tall ? tall : wide; return { x, y }; };
export const ground = (y: number, h = 40) => `M-2600 ${y}Q-900 ${y - h} 300 ${y - h * 0.3}T2300 ${y - h * 0.5}T4400 ${y}V4600H-2600Z`;
