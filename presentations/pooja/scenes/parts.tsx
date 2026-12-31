import type { ReactNode } from "react";
import { C, G, Ink, Page, Pen, Tape, W, Wire } from "../kit/chart";
import { Bulb, Cell, Fingers, Pin } from "../kit/things";
import { box, go, line, pop } from "../kit/draw";
import type { Now } from "./types";

/** One value for a laptop, one for a phone. */
export const wide = <T,>(n: Now, a: T, b: T): T => (n.tall ? b : a);
/** The big line. On a phone it may break differently and sit in the middle. */
export function Title({ n, lines, tall, x = 100, y = 170, size = 82, ts = 82, ty = 190, c = C.ink, o, mid }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; ts?: number; ty?: number; c?: string; o?: number; mid?: boolean }) {
  return n.tall ? <W x={450} y={ty} size={ts} a="middle" c={c} o={o}>{tall ?? lines}</W> : <W x={mid ? 800 : x} y={y} size={size} a={mid ? "middle" : "start"} c={c} o={o}>{lines}</W>;
}
/** The quieter line under it. */
export const Small = ({ n, lines, tall, x = 104, y, ty, c = C.ink, size = 32, ts = 34, o, a }: { n: Now; lines: string[]; tall?: string[]; x?: number; y: number; ty: number; c?: string; size?: number; ts?: number; o?: number; a?: "start" | "middle" | "end" }) => <W x={wide(n, x, 450)} y={wide(n, y, ty)} size={wide(n, size, ts)} w={600} lh={1.35} a={wide(n, a ?? "start", "middle") as "start"} c={c} o={o}>{wide(n, lines, tall ?? lines)}</W>;
/** A question a parent keeps to themselves, on a strip of paper. From its centre. */
export function Ask({ lines, w, size = 34, on = 0, fill = C.paper }: { lines: string[]; w: number; size?: number; on?: number; fill?: string }) {
  const h = lines.length * size * 1.25 + 40;
  return <g><path d={box(-w / 2, -h / 2, w, h, 8)} fill={C.ink} opacity={0.18} transform="translate(6 8)" /><Ink d={box(-w / 2, -h / 2, w, h, 8)} fill={on > 0.5 ? C.lamp : fill} streak={false} off={2} /><W y={-h / 2 + 20 + size * 0.95} size={size} a="middle" lh={1.25}>{lines}</W></g>;
}
/** The question again, at the top of the scene that answers it, with its bulb now lit. */
export const Asked = ({ n, lines, tall, w, tw }: { n: Now; lines: string[]; tall?: string[]; w: number; tw?: number }) => {
  const k = go(n.t, 0.1, 0.6), L = wide(n, lines, tall ?? lines);
  return <G x={wide(n, 1500 - w / 2, 450)} y={wide(n, 96, 120 + (L.length - 1) * 20) - (1 - k) * 120} r={wide(n, 1.2, -1)} o={k}><Ask lines={L} w={wide(n, w, tw ?? w)} size={wide(n, 28, 34)} fill={C.white} /><Tape x={0} y={-24 - L.length * wide(n, 17, 21)} w={86} h={26} r={-3} /></G>;
};
/** The film, as a small picture: their child's hand, a cell, a bulb. 300 by 300 from the centre. */
export const Film = ({ on = 1, t = 900 }: { on?: number; t?: number }) => (
  <g>
    <rect x={-150} y={-150} width={300} height={300} fill={C.sky} /><G s={0.36} y={16}><Page w={680} h={560} tape={false} /></G>
    <G y={12} s={0.42}>
      {on > 0 && <circle cy={-165} r={330} fill="url(#pkG)" opacity={on} />}
      <Wire pts={[[-104, 20], [-196, 24], [-246, 84], [-220, 160], [-104, 180]]} c={C.red} on={on} t={t} w={13} rev /><Wire pts={[[116, 180], [226, 160], [272, 60], [226, -60], [120, -92], [30, -84]]} c={C.blue} on={on} t={t} w={13} rev /><Wire pts={[[112, 20], [150, 0], [140, -40], [70, -54], [6, -54]]} c={C.green} w={13} />
      <G y={26}><Cell /></G><Bulb y={-52} s={1.18} on={on} halo={0} /><G y={180}><Pin /><Fingers /></G>
    </G>
  </g>
);
export const PlayMark = ({ s = 1 }: { s?: number }) => <G s={s}><circle r={40} fill={C.ink} opacity={0.75} /><path d="M-13 -20L22 0L-13 20Z" fill={C.white} stroke={C.white} strokeWidth={5} strokeLinejoin="round" /></G>;
/** A pen underline that draws itself. */
export const Under = ({ x, y, w, k, c = C.red }: { x: number; y: number; w: number; k: number; c?: string }) => (k <= 0 ? null : <path d={line([[x, y + 3], [x + w * 0.3, y - 3], [x + w * 0.7, y + 3], [x + w, y - 2]])} fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeDasharray={k >= 1 ? undefined : `${w * k * 1.05} ${w * 3}`} />);
export const Tick = ({ k = 1, c = C.green, s = 1 }: { k?: number; c?: string; s?: number }) => <G s={s * k}><Pen d="M-18 0L-5 15L22 -17" w={10} c={c} /></G>;
export const Up = ({ n, at, x, y, s = 1, children }: { n: Now; at: number; x: number; y: number; s?: number; children: ReactNode }) => { const k = pop(n.bt, at, 0.55); return <G x={x} y={y} s={s * k}>{children}</G>; };
