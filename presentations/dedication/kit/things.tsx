import { memo } from "react";
import type { ReactNode } from "react";
import { blob, box, oval } from "./draw";
import { C, G, Hin, Paint, Pen, SANS, Words } from "./paint";

/** A tin of paint, seen from the front. fill 0 to 1. */
export const Tin = memo(function Tin({ c, w = 90, h = 100, drip = true }: { c: string; w?: number; h?: number; drip?: boolean }) {
  return <g><Paint d={`M${-w / 2} ${-h}L${-w / 2 + 4} 0Q0 ${w * 0.16} ${w / 2 - 4} 0L${w / 2} ${-h}Z`} c={C.grey} /><Paint d={oval(0, -h, w / 2, w * 0.17)} c={c} />{drip && <Paint d={`M${-w * 0.3} ${-h + w * 0.13}V${-h * 0.62}q${w * 0.07} ${w * 0.12} ${w * 0.14} 0V${-h * 0.76}q${w * 0.06} ${w * 0.08} ${w * 0.12} 0V${-h + w * 0.17}Z`} c={c} w={4} />}<Pen d={`M${-w * 0.42} ${-h * 0.3}Q0 ${-h * 0.2} ${w * 0.42} ${-h * 0.3}`} w={4} o={0.4} /></g>;
});
/** A flat brush. The tip is at 0,0 and the handle goes up and right. */
export const Brush = memo(function Brush({ c = C.red, s = 1, r = 35 }: { c?: string; s?: number; r?: number }) {
  return <G s={s} r={r}><Paint d="M-20 -56L-17 -14Q-8 4 0 0Q10 6 17 -14L20 -56Z" c={c} w={5} /><Paint d="M-22 -86H22V-54H-22Z" c="#d6dbe0" w={5} /><Paint d="M-14 -86Q-22 -150 -9 -232Q0 -246 9 -232Q22 -150 14 -86Z" c={C.sun} w={5} /></G>;
});
export const Roller = memo(function Roller({ c, w = 200 }: { c: string; w?: number }) {
  return <g><Pen d={`M${w / 2 + 6} 0H${w / 2 + 34}V72H0V128`} w={18} /><Pen d={`M${w / 2 + 6} 0H${w / 2 + 34}V72H0V128`} c="#aab2ba" w={9} /><Paint d={box(-18, 122, 36, 130, 14)} c={C.red} /><Paint d={box(-w / 2, -34, w, 68, 20)} c={c} w={7} /></g>;
});
export const Phone = memo(function Phone({ w = 250, h = 500, children, bg = C.white }: { w?: number; h?: number; children?: ReactNode; bg?: string }) {
  return <g><Paint d={box(-w / 2 - 14, -h / 2 - 26, w + 28, h + 52, 38)} c={C.navy} w={7} /><path d={box(-w / 2, -h / 2, w, h, 16)} fill={bg} /><Pen d={`M-22 ${-h / 2 - 12}H22`} c="#6c6899" w={6} />{children}</g>;
});
/** A roll-up shutter. up 0 is closed, 1 is open. Drawn from its top left corner. */
export function Shutter({ w, h, up = 0, c = C.sky, children, inside, id }: { w: number; h: number; up?: number; c?: string; children?: ReactNode; inside?: ReactNode; id: string }) {
  const e = h * (1 - up);
  return (
    <g>
      <clipPath id={`sh-${id}`}><rect width={w} height={h} /></clipPath><clipPath id={`sd-${id}`}><rect width={w} height={Math.max(0, e)} /></clipPath>
      <rect width={w} height={h} fill={C.night} /><g clipPath={`url(#sh-${id})`}>{inside}</g>
      <g clipPath={`url(#sd-${id})`}><g transform={`translate(0 ${-h * up})`}><rect width={w} height={h} fill={c} />{children}{Array.from({ length: Math.floor(h / 20) }, (_, i) => <path key={i} d={`M0 ${i * 20 + 20}H${w}`} stroke={C.ink} strokeWidth={2.5} opacity={0.2} />)}</g></g>
      {up < 0.97 && <Paint d={box(0, e - 14, w, 14, 3)} c="#8a9096" w={4} off={0} />}
      <path d={box(0, 0, w, h, 2)} fill="none" stroke={C.ink} strokeWidth={8} /><Paint d={box(-10, -38, w + 20, 42, 6)} c="#6f7780" w={6} />
    </g>
  );
}
/** One wagon of the number train. */
export const Wagon = memo(function Wagon({ n, word, c }: { n: string; word?: string; c: string }) {
  return <g><Pen d="M-118 -34H-92M92 -34H118" w={12} /><Paint d={box(-92, -130, 184, 100, 12)} c={c} w={7} /><Paint d={box(-104, -152, 208, 26, 10)} c={C.wood} w={7} />{word ? <><Paint d={box(-62, -108, 124, 54, 8)} c={C.white} w={5} /><Words x={0} y={-69} size={34} a="middle" c={C.red}>{word}</Words></> : null}{[-52, 52].map((x) => <g key={x}><Paint d={oval(x, -22, 28)} c={C.plum} w={7} /><Paint d={oval(x, -22, 9)} c={C.sun} w={4} /></g>)}<Words x={0} y={-176} size={104} a="middle" c={C.white} ink={C.ink}>{n}</Words></g>;
});
export const Engine = memo(function Engine({ c = C.red }: { c?: string }) {
  return <g><Pen d="M-140 -34H-112" w={12} /><Paint d="M-110 -200H-14V-128H72Q104 -128 104 -92V-30H-110Z" c={c} w={7} /><Paint d={box(-90, -180, 56, 48, 8)} c={C.pale} w={6} /><Paint d={box(-122, -222, 122, 26, 10)} c={C.sun} w={7} /><Paint d="M34 -128V-176H22L30 -200H74L82 -176H70V-128Z" c={C.navy} w={7} /><Paint d="M104 -56L140 -28H96Z" c={C.sun} w={6} />{[-68, 0, 66].map((x) => <g key={x}><Paint d={oval(x, -22, 28)} c={C.plum} w={7} /><Paint d={oval(x, -22, 9)} c={C.sun} w={4} /></g>)}<path d={oval(84, -92, 10)} fill={C.sun} stroke={C.ink} strokeWidth={5} /></g>;
});
const flask = "M-10 -74H10V-46L34 -8Q38 0 28 0H-28Q-38 0 -34 -8L-10 -46Z", round = "M-9 -78H9V-50A30 30 0 1 1 -9 -50Z", jar = "M-12 -80H12V-66Q26 -62 26 -48V0H-26V-48Q-26 -62 -12 -66Z", tube = "M-8 -76H8V-8Q0 4 -8 -8Z";
const Glass = ({ d, c, fill }: { d: string; c: string; fill: string }) => <g><path d={d} fill="#ffffff" opacity={0.16} /><path d={fill} fill={c} opacity={0.92} /><path d={d} fill="none" stroke="#e8f4fb" strokeWidth={4} strokeLinejoin="round" /></g>;
export const Bottle = memo(function Bottle({ i }: { i: number }) {
  const c = [C.sky, C.sun, C.red, C.grass, C.pink, C.orange][i % 6], k = i % 4;
  return k === 0 ? <Glass d={flask} c={c} fill="M-21 -28H21L34 -8Q38 0 28 0H-28Q-38 0 -34 -8Z" /> : k === 1 ? <Glass d={round} c={c} fill="M-30 -22A30 30 0 0 0 30 -22Z" /> : k === 2 ? <Glass d={jar} c={c} fill="M-26 -38H26V0H-26Z" /> : <G><G x={-20}><Glass d={tube} c={c} fill="M-8 -40H8V-8Q0 4 -8 -8Z" /></G><G x={0}><Glass d={tube} c={C.sun} fill="M-8 -28H8V-8Q0 4 -8 -8Z" /></G><G x={20}><Glass d={tube} c={C.pink} fill="M-8 -48H8V-8Q0 4 -8 -8Z" /></G></G>;
});
/** The science shelf. Drawn from its top left corner, w by h. */
export const Shelf = memo(function Shelf({ w = 620, h = 500, rows = 4, cols = 6 }: { w?: number; h?: number; rows?: number; cols?: number }) {
  const rh = h / rows;
  return <g><Paint d={box(-16, -16, w + 32, h + 32, 8)} c={C.bark} w={8} /><rect width={w} height={h} fill="#2c1a12" />{Array.from({ length: rows }, (_, r) => <g key={r}>{Array.from({ length: cols }, (_, i) => { const x = (w / cols) * (i + 0.5); return <G key={i} x={x} y={rh * (r + 1) - 12} s={rh / 122}><Bottle i={r * 5 + i * 3} /></G>; })}<Paint d={box(-6, rh * (r + 1) - 12, w + 12, 16, 3)} c={C.wood} w={4} off={0} /></g>)}<path d={`M${w / 2} 0V${h}`} stroke={C.bark} strokeWidth={14} /></g>;
});
/** A little post, w wide and square: painted ground, words and Saath's sample mark. */
export const Post = memo(function Post({ w = 320, h = w, bg = C.sky, children }: { w?: number; h?: number; bg?: string; children?: ReactNode }) {
  return <g><Paint d={box(-w / 2, -h / 2, w, h, 12)} c={bg} w={7} />{children}</g>;
});
export const Heart = memo(function Heart({ s = 1, c = C.red }: { s?: number; c?: string }) { return <G s={s}><Paint d="M0 26C-40 0 -36 -30 -16 -30Q-4 -30 0 -16Q4 -30 16 -30C36 -30 40 0 0 26Z" c={c} w={5} /></G>; });
/** The school's badge, as our own simple sketch. */
export const Badge = memo(function Badge() {
  return <g><Paint d={oval(0, 0, 200)} c={C.navy} w={9} /><path d={oval(0, 0, 146)} fill="none" stroke={C.white} strokeWidth={7} />{[-1, 1].map((s) => <G key={s} sx={s}>{[-62, -34, -6, 22, 50].map((y, i) => <G key={y} x={108 - Math.abs(i - 1.5) * 7} y={y + 8} r={-20 + i * 14}><path d={blob([[0, -20], [10, 0], [0, 18], [-10, 0]])} fill={C.orange} /></G>)}</G>)}<Paint d="M-72 -96H72V-10Q66 56 0 84Q-66 56 -72 -10Z" c="#2a3f86" w={6} ink={C.pale} off={0} /><Pen d="M-72 -26H72M0 -96V-26" c={C.pale} w={5} /><path d={blob([[-52, -80], [-26, -62], [-18, -38], [-40, -54]])} fill={C.orange} /><path d={oval(36, -60, 17)} fill="none" stroke={C.orange} strokeWidth={9} /><Paint d="M0 48Q-28 28 -52 36V-8Q-26 -14 0 6Q26 -14 52 -8V36Q28 28 0 48Z" c={C.white} w={5} off={0} /><Pen d="M0 6V46" w={4} />{[-34, 0, 34].map((x) => <path key={x} d={`M${x} ${116 - (x ? 6 : 0)}l5 12 13 1 -10 9 4 13 -12 -7 -12 7 4 -13 -10 -9 13 -1Z`} fill={C.orange} transform={`translate(0 -24)`} />)}</g>;
});
/** Speech: a painted balloon. The tail points down at 0,0. */
export const Say = memo(function Say({ w = 300, h = 130, c = C.white, tail = 0, children }: { w?: number; h?: number; c?: string; tail?: number; children?: ReactNode }) {
  const y = -h - 40, x = -w / 2 - tail;
  return <g><Paint d={`M${x + 34} ${y}H${x + w - 34}Q${x + w} ${y} ${x + w} ${y + 34}V${y + h - 34}Q${x + w} ${y + h} ${x + w - 34} ${y + h}H26L0 0L-20 ${y + h}H${x + 34}Q${x} ${y + h} ${x} ${y + h - 34}V${y + 34}Q${x} ${y} ${x + 34} ${y}Z`} c={c} w={6} /><G x={x + w / 2} y={y + h / 2}>{children}</G></g>;
});
export const Month = memo(function Month({ en, hi, w = 330, c = C.red }: { en: string; hi: "sep" | "oct" | "nov" | "dec"; w?: number; c?: string }) { return <g><Words x={0} y={0} size={w * 0.17} a="middle" c={c} ink={C.white}>{en}</Words><Hin h={hi} x={0} y={w * 0.21} size={w * 0.19} a="middle" c={C.navy} ink={C.white} /></g>; });
export const Tag = ({ x, y, children, c = C.sun, ink = C.ink, s = 1 }: { x: number; y: number; children: string; c?: string; ink?: string; s?: number }) => { const w = children.length * 13.4 + 40; return <G x={x} y={y} s={s}><path d={box(-w / 2, -24, w, 44, 22)} fill={c} stroke={ink} strokeWidth={3} /><text x={0} y={6} fontSize={23} fontWeight={700} fontFamily={SANS} textAnchor="middle" fill={ink}>{children}</text></G>; };
export const Chalk = ({ d, k = 1, w = 5, c = C.white }: { d: string; k?: number; w?: number; c?: string }) => <><Pen d={d} c={c} w={w} k={k} o={0.95} /><Pen d={d} c={c} w={w * 2.6} k={k} o={0.13} /></>;
