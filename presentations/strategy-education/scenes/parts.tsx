// Small pieces that come back in many scenes.
import type { ReactNode } from "react";
import { C, G, Txt, width } from "../kit/base";
import { go, pop } from "../kit/draw";
import { FRUIT, M, MONTHS } from "../kit/mandi";
import { SKIN } from "../kit/people";
import type { Now } from "../kit/types";

const PART = ["The question", "The child", "The year", "The care"];
/** Where we are: four parts. */
export function Part({ n, no, dark }: { n: Now; no: number; dark?: boolean }) {
  const s = n.tall ? 1.22 : 1, name = PART[no - 1], w = 74 + width(name, 24, 700) + 22, k = go(n.t, 0, 0.6);
  return <G x={n.tall ? 70 : 110} y={n.tall ? 150 : 96} s={s} o={k}><rect x={0} y={-25} width={w} height={50} rx={25} fill={dark ? "#ffffff" : C.teal} fillOpacity={dark ? 0.12 : 1} /><circle cx={25} cy={0} r={18} fill={dark ? C.sage : C.white} /><Txt x={25} y={8.5} size={23} w={800} a="middle" c={dark ? C.dark : C.teal}>{String(no)}</Txt><Txt x={56} y={8.5} size={24} c={C.white}>{name}</Txt>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={w + 22 + i * 30} y={-3} width={22} height={6} rx={3} fill={i < no ? (dark ? C.sage : C.teal) : dark ? "#ffffff" : C.line} fillOpacity={dark && i >= no ? 0.2 : 1} />)}</G>;
}
/** The fruit sticker on every idea: which month it is in season, and for which age. */
export function Ripe({ n, m, age, at = 0.9, dark, x = 110, y = 790 }: { n: Now; m: number; age: string; at?: number; dark?: boolean; x?: number; y?: number }) {
  const F = FRUIT[m], k = pop(n.b ? n.bt : 0, at), s = n.tall ? 1.36 : 1.06, w1 = width(MONTHS[m], 27, 800), w2 = width(age, 25, 700);
  return <G x={n.tall ? 70 : x} y={n.tall ? 1530 : y} s={s * k}><rect x={0} y={-38} width={104 + w1 + 46 + w2 + 26} height={76} rx={38} fill={C.white} stroke={dark ? "none" : C.line} strokeWidth={2} /><G x={48} y={0} s={0.62}><F /></G><Txt x={94} y={9.5} size={27} w={800}>{MONTHS[m]}</Txt><rect x={94 + w1 + 21} y={-16} width={2.5} height={32} fill={C.line} /><Txt x={94 + w1 + 42} y={9} size={25} c={C.mid}>{age}</Txt></G>;
}
/** A hand seen from the back, fingers up. up: thumb, then four fingers. */
export function Fingers({ up = [1, 1, 1, 1, 1], skin = SKIN.a, sleeve = "#fff", flour, flip }: { up?: number[]; skin?: string; sleeve?: string; flour?: boolean; flip?: boolean }) {
  const d = "#8f5a36", X = [0, -48, -16, 16, 48], L = [0, 104, 126, 118, 90], A = [0, -9, -3, 3, 10];
  return <G sx={flip ? -1 : 1}><path d="M-52 96H52L64 230H-64Z" fill={sleeve} /><rect x={-60} y={92} width={120} height={26} rx={10} fill={sleeve} stroke="#0a2b2a" strokeOpacity={0.12} strokeWidth={2} />
    <g transform="rotate(-46 -50 40)"><rect x={-70} y={-54 + (1 - up[0]) * 62} width={36} height={104 - (1 - up[0]) * 50} rx={18} fill={skin} /></g>
    {[1, 2, 3, 4].map((i) => { const h = up[i] * L[i] + (1 - up[i]) * 34; return <g key={i} transform={`rotate(${A[i]} ${X[i]} 0)`}><rect x={X[i] - 15.5} y={-20 - h} width={31} height={h + 50} rx={15.5} fill={skin} />{up[i] > 0.5 ? <rect x={X[i] - 9} y={-14 - h} width={18} height={20} rx={8} fill="#fff" opacity={0.5} /> : <path d={`M${X[i] - 10} ${-6 - h + 14}h20`} stroke={d} strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />}</g>; })}
    <rect x={-66} y={-24} width={132} height={130} rx={42} fill={skin} />{flour && [[-34, 10, 16], [20, 40, 20], [34, -6, 11], [-14, 64, 13], [-20, 88, 7], [44, 62, 8]].map(([x, y, r]) => <circle key={x + "," + y} cx={x} cy={y} r={r} fill="#fff" opacity={0.42} />)}</G>;
}
/** An arm that reaches in from the right. 0,0 is the fingertips. */
export const Reach = ({ skin = SKIN.b, sleeve = C.teal, trim }: { skin?: string; sleeve?: string; trim?: string }) => <g><path d="M150 -52C260 -66 420 -70 900 -90V130C420 104 260 70 150 58Z" fill={sleeve} />{trim && <path d="M150 -52L190 -56V64L150 58Z" fill={trim} />}<path d="M150 -36C110 -46 70 -46 40 -40C10 -36 -6 -22 2 -12C12 -4 34 -12 56 -14C40 -6 6 0 -6 10C-10 22 6 26 20 20C10 30 8 40 22 42C34 42 44 34 54 30C48 40 58 48 68 44C96 40 126 44 150 40Z" fill={skin} /></g>;
/** A child's arm from below. 0,0 is the fingertips. */
export const Small = ({ skin = SKIN.a, sleeve = "#fff" }: { skin?: string; sleeve?: string }) => <g><path d="M-34 96L-52 420H60L36 96Z" fill={sleeve} /><path d="M-34 104C-40 70 -36 40 -28 18C-24 0 -8 -6 0 6C6 -4 20 0 18 14C26 10 34 20 30 34C36 60 38 84 36 104Z" fill={skin} /></g>;
export const Heart = ({ x = 0, y = 0, s = 1, c = "#e2506a" }: { x?: number; y?: number; s?: number; c?: string }) => <G x={x} y={y} s={s}><path d="M0 26C-40 0 -32 -30 -14 -30C-5 -30 0 -22 0 -18C0 -22 5 -30 14 -30C32 -30 40 0 0 26Z" fill={c} /></G>;
export const Paper = ({ w, h, children, r = 14, fill = C.white }: { w: number; h: number; children?: ReactNode; r?: number; fill?: string }) => <g><rect x={-w / 2} y={-h / 2 + 8} width={w} height={h} rx={r} fill="#0a2b2a" opacity={0.12} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={fill} />{children}</g>;
export { M };
