import type { ReactNode } from "react";
import { memo } from "react";
import { C, G, Glow, Ink, Pen, Small, Words } from "./print";
import { Head } from "./people";
import type { Look } from "./people";
import { STILL, blob, box, cut, disc, line, sway } from "./draw";
import type { P } from "./draw";

// ---------- boats
const hull = blob([[-150, -44], [-70, -26], [60, -26], [158, -58], [120, 14], [70, 38], [-70, 38], [-122, 8]], 1), plank = "M-128 -20Q0 6 138 -30M-112 4Q0 28 118 0";
const sail = blob([[6, -276], [66, -206], [116, -116], [122, -56], [60, -44], [8, -52]], 1), jib = blob([[-10, -256], [-52, -168], [-98, -70], [-50, -52], [-10, -56]], 1);
export const Boat = memo(function Boat({ c = C.maroon, sails = C.cream, stripe = C.sun, name, flag, children }: { c?: string; sails?: string; stripe?: string; name?: string; flag?: string; children?: ReactNode }) {
  return <g><Pen d="M0 -34V-292" w={11} /><Ink d={jib} fill={stripe} /><Ink d={sail} fill={sails} /><Pen d="M10 -214Q44 -196 74 -196M10 -158Q60 -138 102 -142M10 -104Q66 -86 120 -92" c={stripe} w={9} />{flag && <Ink d={cut([[2, -296], [54, -284], [2, -266]], 4)} fill={flag} off={0} w={4} />}{children}<Ink d={hull} fill={c} /><Pen d={plank} c={C.cream} w={3.4} o={0.75} />{name && <Words x={2} y={8} size={40} a="middle" c={C.white}>{name}</Words>}</g>;
});
const speed = blob([[-150, -30], [-60, -36], [30, -36], [176, -56], [130, 12], [60, 30], [-120, 30], [-160, 6]], 1);
export const Speedboat = memo(function Speedboat({ c = C.coral }: { c?: string }) {
  return <g><Ink d={cut([[-40, -36], [-10, -78], [44, -78], [78, -40]], 8)} fill={C.aqua} /><Ink d={speed} fill={c} /><Pen d="M-140 -8H150" c={C.white} w={8} /><Pen d="M-40 -78L-70 -104M-10 -80L-24 -112" w={5} /></g>;
});

// ---------- shells and pearls
const lid = blob([[-150, 0], [-146, -50], [-112, -96], [-56, -122], [0, -130], [56, -122], [112, -96], [146, -50], [150, 0], [76, -14], [0, -18], [-76, -14]], 1), bowl = blob([[-150, 0], [-76, 16], [0, 20], [76, 16], [150, 0], [140, 46], [100, 82], [46, 100], [0, 104], [-46, 100], [-100, 82], [-140, 46]], 1);
const ribs = (s: number) => [-104, -66, -24, 24, 66, 104].map((x) => `M${x * 0.5} ${s * -22}Q${x * 0.86} ${s * -66} ${x} ${s * -(118 - Math.abs(x) * 0.42)}`).join("");
/** open: 0 shut, 1 wide open. What is inside sits at 0,0. */
export function Oyster({ open, c = C.coral, c2 = C.maroon, children }: { open: number; c?: string; c2?: string; children?: ReactNode }) {
  return <g><G x={0} y={10 - open * 110} sy={1 - open * 0.12}><path d={blob([[-150, 0], [-76, 22], [0, 28], [76, 22], [150, 0], [76, -14], [0, -18], [-76, -14]], 1)} fill={C.cream} stroke={C.ink} strokeWidth={5} opacity={open > 0.02 ? 1 : 0} /><Ink d={lid} fill={c} /><Pen d={ribs(1)} c={C.cream} w={4} o={0.8} /></G>{open > 0.02 && <path d={blob([[-146, 2], [-76, -26 * open], [0, -34 * open], [76, -26 * open], [146, 2], [76, 20], [0, 24], [-76, 20]], 1)} fill={C.wine} stroke={C.ink} strokeWidth={5} />}{children}<Ink d={bowl} fill={c2} /><Pen d={ribs(-1)} c={C.cream} w={4} o={0.8} /></g>;
}
export const Pearl = ({ r = 40, id, glow = 1 }: { r?: number; id: string; glow?: number }) => <g>{glow > 0 && <Glow id={`${id}g`} r={r * 3} c={C.cream} o={glow * 0.75} />}<circle r={r} fill={C.pale} stroke={C.ink} strokeWidth={Math.max(2.5, r * 0.1)} /><path d={`M${-r * 0.86} ${r * 0.2}A${r * 0.9} ${r * 0.9} 0 0 0 ${r * 0.8} ${r * 0.36}Q0 ${r * 0.7} ${-r * 0.86} ${r * 0.2}Z`} fill={C.aqua} opacity={0.75} /><circle cx={-r * 0.3} cy={-r * 0.34} r={r * 0.24} fill={C.white} /></g>;
const fan = blob([[0, 40], [-34, 26], [-52, -8], [-40, -42], [0, -54], [40, -42], [52, -8], [34, 26]], 0.6);
export const Shell = memo(function Shell({ c = C.coral }: { c?: string }) { return <g><Ink d={fan} fill={c} off={3} w={4} /><Pen d="M0 32V-44M-8 30L-30 -32M8 30L30 -32M-14 26L-42 -8M14 26L42 -8" c={C.cream} w={3.4} /></g>; });

// ---------- sea life
const fishD = blob([[-60, 0], [-26, -30], [24, -32], [62, -4], [24, 28], [-26, 26]], 0.8), tailD = cut([[-54, 0], [-96, -30], [-84, 0], [-96, 30]], 6);
export const Fish = ({ c = C.sun, c2 = C.coral, t = 0 }: { c?: string; c2?: string; t?: number }) => <g><G r={sway(t, 0.7, 7)}><Ink d={tailD} fill={c2} off={3} w={4} /></G><Ink d={fishD} fill={c} off={3} w={4} /><Pen d="M22 -26Q8 0 22 24M-2 -22q-12 10 0 20q-12 10 0 20M-22 -16q-10 8 0 16q-10 8 0 16" w={3} o={0.8} /><circle cx={42} cy={-7} r={5} fill={C.ink} /></g>;
const frondD = blob([[-9, 0], [-17, -70], [-5, -150], [-15, -220], [2, -290], [15, -220], [7, -150], [19, -70], [9, 0]], 1);
export const Weed = ({ t, c = C.leaf, i = 0, s = 1 }: { t: number; c?: string; i?: number; s?: number }) => <G s={s}>{[-34, 0, 32].map((x, k) => <G key={x} x={x} r={sway(t, 4 + k, 5, i + k) + (k - 1) * 9} sy={[0.72, 1, 0.6][k]}><Ink d={frondD} fill={c} off={3} w={4} /><Pen d="M0 -14V-262" c={C.foam} w={2.6} o={0.6} /></G>)}</G>;
export const Coral = memo(function Coral({ c = C.coral }: { c?: string }) { return <g strokeLinecap="round" strokeLinejoin="round" fill="none">{[[C.ink, 34], [c, 24]].map(([k, w]) => <path key={k} d="M0 0V-110M0 -50L-54 -100V-150M0 -70L52 -118V-168M-54 -118L-86 -140M52 -134L84 -160M0 -110L-8 -168" stroke={k as string} strokeWidth={w as number} />)}</g>; });

// ---------- the person from Saath: always teal, always goes below
export function Diver({ t, reach = 0, lamp = 0, hair = "bob", mouth = "smile" }: { t: number; reach?: number; lamp?: number } & Pick<Look, "hair" | "mouth">) {
  const kick = sway(t, 1.1, 16), leg = (y: number): P[] => [[-78, 12], [-150, 14 + y * 0.6], [-214, 10 + y]];
  const tube = (p: P[], w: number, c: string) => { const d = line(p); return <g fill="none" strokeLinecap="round"><path d={d} stroke={C.ink} strokeWidth={w + 10} /><path d={d} stroke={c} strokeWidth={w} /></g>; };
  const flip = cut([[-206, -12], [-290, -28], [-300, 6], [-206, 14]], 8);
  return (
    <g>
      {lamp > 0 && <path d="M112 30L560 -90L560 260Z" fill={C.sun} opacity={0.26 * lamp} />}
      {[-kick, kick].map((k, i) => <g key={i}><G y={k + 8} r={-k * 0.4}><Ink d={flip} fill={C.sun} off={3} /></G>{tube(leg(k + (i ? 16 : -6)), 24, C.teal)}</g>)}
      <Ink d={blob([[-92, -44], [-30, -58], [-16, -34], [-34, -20], [-92, -14]], 0.6)} fill={C.amber} off={3} />
      {tube([[-78, 10], [-20, 8], [10, 4]], 54, C.teal)}<Pen d="M-62 -6Q-30 -14 -2 -10" c={C.foam} w={4} o={0.8} />
      {tube([[0, 24], [48, 48 - reach * 10], [104 + reach * 26, 32 - reach * 8]], 18, C.teal)}<circle cx={112 + reach * 26} cy={30 - reach * 8} r={12} fill={C.skin3} stroke={C.ink} strokeWidth={4.5} />
      <G x={46} y={-26} r={10}><Head hair={hair} skin={C.skin3} look={1} mouth={mouth} /><circle r={56} cy={-4} fill={C.foam} fillOpacity={0.2} stroke={C.ink} strokeWidth={6} /><path d="M-38 -34A52 52 0 0 1 -6 -52" fill="none" stroke={C.white} strokeWidth={7} strokeLinecap="round" /><Ink d={box(-34, 44, 68, 16, 7, 0.6)} fill={C.amber} off={0} w={4} /></G>
    </g>
  );
}

// ---------- things on land and shore
export const Bottle = ({ children }: { children?: ReactNode }) => <g><path d={blob([[-128, -46], [40, -50], [74, -26], [116, -22], [116, 22], [74, 26], [40, 50], [-128, 46], [-146, 0]], 0.8)} fill={C.pale} fillOpacity={0.7} stroke={C.ink} strokeWidth={5.5} />{children ?? <><Ink d={box(-104, -27, 124, 54, 8, 1)} fill={C.cream} off={0} w={4} /><Pen d="M-86 -10H2M-86 8H-16" c={C.maroon} w={4} /></>}<Ink d={box(108, -20, 34, 40, 5, 1)} fill={C.amber} off={2} /><Pen d="M-110 -28Q-40 -38 30 -34" c={C.white} w={6} o={0.9} /></g>;
export const Phone = ({ id, w = 300, h = 600, bg = C.cream, children }: { id: string; w?: number; h?: number; bg?: string; children?: ReactNode }) => <g><defs><clipPath id={id}><rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={24} /></clipPath></defs><rect x={-w / 2 + 8} y={-h / 2 + 7} width={w} height={h} rx={38} fill={C.maroon} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} fill={C.ink} /><g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />{children}</g></g>;
export function Say({ w, h, fill = C.white, tail = "left", children }: { w: number; h: number; fill?: string; tail?: "left" | "right" | "none"; children?: ReactNode }) {
  const s = tail === "right" ? -1 : 1, x = -w / 4;
  const p: P[] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], ...(tail === "none" ? [] : s > 0 ? [[x + 26, h / 2], [x - 26, h / 2 + 40], [x - 14, h / 2]] as P[] : [[-x + 14, h / 2], [-x + 26, h / 2 + 40], [-x - 26, h / 2]] as P[]), [-w / 2, h / 2]];
  return <g><Ink d={cut(p, 18, 1.5)} fill={fill} />{children}</g>;
}
const bagD = cut([[-74, -150], [74, -150], [84, 0], [-84, 0]], 22), bagP = cut([[-54, -72], [54, -72], [58, -14], [-58, -14]], 10);
export const Bag = ({ c = C.blue, open = 0 }: { c?: string; open?: number }) => <g><Pen d="M-30 -148Q-30 -186 0 -186T30 -148" w={12} />{open > 0 && <path d={disc(0, -148, 74, 20)} fill={C.night} stroke={C.ink} strokeWidth={5} />}<Ink d={bagD} fill={c} />{open > 0 && <path d={disc(0, -146, 70, 15 * open)} fill={C.night} stroke={C.ink} strokeWidth={4} />}<Ink d={bagP} fill={C.sun} off={0} w={4} /><Pen d="M-40 -100H40" c={C.foam} w={4} /></g>;
export const Water = memo(function WaterBottle({ c = C.coral }: { c?: string }) { return <g><Ink d={box(-18, -84, 36, 84, 9, 0.8)} fill={c} off={3} w={4} /><Ink d={box(-12, -104, 24, 22, 5, 0.6)} fill={C.cream} off={0} w={4} /><Pen d="M-10 -58H10M-10 -44H10" c={C.cream} w={4} /></g>; });
export const Bookie = memo(function Bookie({ c = C.leaf }: { c?: string }) { return <g><Ink d={box(-34, -92, 68, 92, 5, 1)} fill={c} off={3} w={4} /><Ink d={box(-20, -74, 40, 22, 3, 0.6)} fill={C.cream} off={0} w={3} /></g>; });
export const Tiffin = memo(function Tiffin() { return <g><Pen d="M-26 -58Q-26 -92 0 -92T26 -58" w={7} /><Ink d={box(-36, -60, 72, 30, 6, 0.8)} fill={C.pale} off={3} w={4} /><Ink d={box(-36, -30, 72, 30, 6, 0.8)} fill={C.aqua} off={3} w={4} /></g>; });
/** The parents' booklet, as we draw it. */
export const Booklet = memo(function Booklet() { return <g><Ink d={cut([[-120, -160], [120, -160], [120, 160], [-120, 160]], 5, 1.5)} fill={C.cream} /><path d={box(-104, -146, 208, 292, 3, 0.8)} fill="none" stroke={C.maroon} strokeWidth={3} /><Words x={0} y={-50} size={50} a="middle" c={C.blue}>Sagar</Words><Words x={0} y={4} size={50} a="middle" c={C.maroon}>Sangam</Words><Small x={0} y={62} size={18} a="middle" c={C.ink}>For parents</Small><Pen d="M-62 96q16 -14 31 0t31 0t31 0t31 0M-46 116q12 -10 23 0t23 0t23 0t23 0" c={C.sea} w={5} /></g>; });
export const Lighthouse = ({ t, on = 1 }: { t: number; on?: number }) => <g>{on > 0 && <G y={-392} r={sway(t, 7, 6)}><path d="M0 0L-1500 -190L-1500 150Z" fill={C.sun} opacity={0.3 * on} /><path d="M0 0L1700 -190L1700 170Z" fill={C.sun} opacity={0.3 * on} /></G>}<Ink d={cut([[-56, 0], [-36, -350], [36, -350], [56, 0]], 6)} fill={C.cream} />{[-300, -200, -100].map((y, i) => <path key={y} d={cut([[-39 - i * 5.6, y], [39 + i * 5.6, y], [42 + i * 5.6, y + 48], [-42 - i * 5.6, y + 48]], 2, 0.5)} fill={C.maroon} stroke={C.ink} strokeWidth={4} />)}<Ink d={box(-50, -366, 100, 20, 5, 1)} fill={C.sun} off={0} /><Ink d={box(-27, -420, 54, 54, 4, 1)} fill={on > 0 ? C.sun : C.pale} off={0} /><Ink d={cut([[-40, -418], [0, -466], [40, -418]], 6)} fill={C.maroon} off={0} /></g>;
export const Buoy = ({ c = C.maroon }: { c?: string }) => <g><Pen d="M0 -80V-128" w={7} /><circle cx={0} cy={-138} r={13} fill={C.sun} stroke={C.ink} strokeWidth={4.5} /><Ink d={cut([[-26, -84], [26, -84], [54, 10], [-54, 10]], 8)} fill={c} /><path d={cut([[-37, -48], [37, -48], [44, -22], [-44, -22]], 2, 0.4)} fill={C.cream} stroke={C.ink} strokeWidth={4} /></g>;
const palmLeaf = blob([[0, 0], [44, -36], [104, -30], [140, 12], [94, -4], [46, -6]], 1);
export const Palm = memo(function Palm() { return <g><Ink d={cut([[-14, 0], [4, -150], [18, -300], [36, -300], [28, -150], [14, 0]], 5)} fill={C.amber} /><Pen d="M-4 -60H16M0 -110H22M6 -160H28M10 -210H32M14 -256H36" w={3} o={0.6} /><G x={27} y={-300}>{[-170, -130, -86, -42, 0, 34].map((r, i) => <G key={r} r={r} sy={i < 2 ? -1 : 1}><Ink d={palmLeaf} fill={C.leaf} off={0} w={4} /></G>)}</G></g>; });
export const Sun = ({ t, r = 90, c = C.sun }: { t: number; r?: number; c?: string }) => <g><G r={t >= STILL ? 0 : t * 4}>{Array.from({ length: 16 }, (_, i) => <G key={i} r={i * 22.5}><path d={cut([[-r * 0.1, -r * 1.2], [r * 0.1, -r * 1.2], [0, -r * (i % 2 ? 1.5 : 1.75)]], 3, 0.6)} fill={c} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" /></G>)}</G><circle r={r} fill={c} stroke={C.ink} strokeWidth={6} /><circle r={r * 0.74} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="14 12" /></g>;
export const Trophy = memo(function Trophy({ c = C.sun }: { c?: string }) { return <g><Pen d="M-44 -118Q-88 -122 -76 -84T-34 -62M44 -118Q88 -122 76 -84T34 -62" w={9} /><Ink d={blob([[-52, -134], [52, -134], [44, -70], [14, -44], [-14, -44], [-44, -70]], 0.8)} fill={c} /><Ink d={cut([[-10, -46], [10, -46], [14, -18], [34, -14], [34, 0], [-34, 0], [-34, -14], [-14, -18]], 4)} fill={C.amber} /></g>; });
export const Play = ({ r = 24 }: { r?: number }) => <g><circle r={r} fill={C.maroon} stroke={C.ink} strokeWidth={4} /><path d={`M${-r * 0.3} ${-r * 0.48}L${r * 0.52} 0L${-r * 0.3} ${r * 0.48}Z`} fill={C.cream} /></g>;
/** A small school on the shore, no name, no crest. */
export const Campus = memo(function Campus({ c = C.maroon, w = 1 }: { c?: string; w?: number }) { return <g><Ink d={box(-150 * w, -130, 300 * w, 130, 4, 1.5)} fill={C.cream} /><Ink d={box(-162 * w, -150, 324 * w, 26, 4, 1)} fill={c} off={0} /><Ink d={box(-46, -190, 92, 190, 4, 1)} fill={C.cream} off={0} /><Ink d={cut([[-62, -186], [0, -232], [62, -186]], 6)} fill={c} off={0} />{[-116, -78, 78, 116].map((x) => <g key={x}>{[-104, -56].map((y) => <path key={y} d={box(x * w - 13, y, 26, 32, 3, 0.6)} fill={C.sea} stroke={C.ink} strokeWidth={4} />)}</g>)}<path d={cut([[-20, 0], [-20, -58], [0, -74], [20, -58], [20, 0]], 4)} fill={C.wine} stroke={C.ink} strokeWidth={4} /><circle cx={0} cy={-124} r={17} fill={C.sun} stroke={C.ink} strokeWidth={4} /></g>; });
