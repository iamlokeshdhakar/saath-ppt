import { Blocks, C, Fill, G, Ink, Pen, Small, Under, Words } from "../kit/print";
import { Shell } from "../kit/things";
import { box, cut, go, pop, sway } from "../kit/draw";
import type { Now } from "./types";
/** The one sentence of a scene. It rises into place, like something coming up through water. */
export function Title({ n, lines, tallLines, x = 110, y = 140, size = 80, a = "start", c = C.cream, at = 0.15, out, tx, ty = 220, ts = 88, ta }: { n: Now; lines: string[]; tallLines?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle" | "end"; c?: string; at?: number; out?: boolean; tx?: number; ty?: number; ts?: number; ta?: "start" | "middle" }) {
  const k = out ? 1 - go(n.bt, 0, 0.3) : go(n.bt, at, 0.8), an = n.tall ? ta ?? "middle" : a;
  return <G y={(1 - k) * 34} o={k}><Words x={n.tall ? tx ?? (an === "middle" ? 450 : 70) : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={an} c={c}>{n.tall ? tallLines ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, c = C.cream, o = 0.85, x = 110, y = 852, a = "start", at = 0.8, ty = 1610, tall }: { n: Now; children: string; c?: string; o?: number; x?: number; y?: number; a?: "start" | "middle" | "end"; at?: number; ty?: number; tall?: string[] }) =>
  <Small x={n.tall ? 450 : x} y={n.tall ? ty : y} size={n.tall ? 28 : 22} w={500} a={n.tall ? "middle" : a} c={c} o={o * go(n.bt, at)}>{n.tall ? tall ?? children : children}</Small>;
/** Where a line stands in the school's own booklet. A shell carries it. */
export const Page = ({ n, p, words, at = 1.2, x = 110, y = 806, ty = 1540 }: { n: Now; p: string; words: string; at?: number; x?: number; y?: number; ty?: number }) => {
  const w = Math.max(p.length * 14, words.length * 12.6) + 150;
  return <G x={n.tall ? 450 - w / 2 : x} y={n.tall ? ty : y} s={1} o={go(n.bt, at)}><Ink d={box(0, -52, w, 104, 18, 1.5)} fill={C.cream} /><G x={58} y={4} s={0.7}><Shell /></G><Small x={112} y={-10} size={22} w={700} c={C.maroon}>{p}</Small><Small x={112} y={26} size={25} w={700} c={C.ink}>{words}</Small></G>;
};
/** The deep sea, behind a scene. */
export const Deep = ({ n, bed = true }: { n: Now; bed?: boolean }) => <g><Blocks /><Fill c={C.abyss} /><Under t={n.t} top={-260} step={n.tall ? 560 : 320} />{bed && <Bed n={n} />}</g>;
export const Bed = ({ n }: { n: Now }) => <G x={n.tall ? -350 : 0} y={n.tall ? 800 : 0}><Ink d={cut([[-1600, 830], [-200, 800], [260, 836], [700, 806], [1150, 842], [1600, 800], [3200, 836], [3200, 1900], [-1600, 1900]], 90, 4)} fill="#c69f63" w={6} off={0} />{[120, 520, 930, 1330].map((x, i) => <Pen key={x} d={`M${x} ${868 + (i % 2) * 14}q30 -12 60 0t60 0`} w={4} o={0.4} />)}</G>;
/** A lined room, for the scenes at home. */
export const Room = ({ floor, wall = C.sand, ground = C.amber, tall }: { floor: number; wall?: string; ground?: string; tall: boolean }) => <g><Blocks /><Fill c={wall} />{Array.from({ length: tall ? 9 : 15 }, (_, i) => <Pen key={i} d={`M${20 + i * 112} -400V${floor}`} c={C.cream} w={5} o={0.55} />)}<rect x={-2600} y={floor} width={7000} height={4000} fill={ground} /><rect x={-2600} y={floor - 34} width={7000} height={34} fill={C.cream} /><Pen d={`M-2600 ${floor}H4400M-2600 ${floor - 34}H4400`} w={5} /></g>;
export const Win = ({ t, w = 230, h = 260 }: { t: number; w?: number; h?: number }) => <g><Ink d={box(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 6, 1)} fill={C.cream} /><path d={box(-w / 2, -h / 2, w, h, 4, 1)} fill={C.aqua} stroke={C.ink} strokeWidth={4.5} /><circle cx={w * 0.18} cy={-h * 0.12 + sway(t, 9, 3)} r={34} fill={C.sun} stroke={C.ink} strokeWidth={4} /><path d={`M${-w / 2} ${h * 0.24}q${w / 6} -26 ${w / 3} 0t${w / 3} 0t${w / 3} 0V${h / 2}H${-w / 2}Z`} fill={C.sea} stroke={C.ink} strokeWidth={4} /><Pen d={`M0 ${-h / 2}V${h / 2}M${-w / 2} 0H${w / 2}`} w={7} /></g>;
void pop;
