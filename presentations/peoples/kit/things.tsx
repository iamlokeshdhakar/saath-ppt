import type { ReactNode } from "react";
import { memo } from "react";
import { C, G, HAND, Ink, Pen, SERIF, TYPE, Words } from "./ink";
import { blob, box, clamp, cut, disc, line, mix, perf, pop } from "./draw";
import type { P } from "./draw";

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const blend = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return "#" + x.map((v, i) => Math.round(mix(v, y[i], clamp(k))).toString(16).padStart(2, "0")).join(""); };

// ---------- post
/** The round mark a post office hits onto a stamp. */
export function Mark({ time, sub = "BHOPAL", c = C.ink, o = 0.85, waves = true }: { time: string; sub?: string; c?: string; o?: number; waves?: boolean }) {
  return (
    <g opacity={o}>
      <circle r={62} fill="none" stroke={c} strokeWidth={4.5} /><circle r={47} fill="none" stroke={c} strokeWidth={2.4} />
      <Words x={0} y={3} size={time.length > 6 ? 19.5 : 23} a="middle" font={TYPE} c={c}>{time}</Words><Words x={0} y={23} size={14} a="middle" font={TYPE} c={c} ls={1}>{sub}</Words>
      <Pen d="M-26 -18H26M-20 -27H20" c={c} w={2.4} />
      {waves && [-26, -9, 8, 25].map((y) => <Pen key={y} d={`M66 ${y}q14 -9 28 0t28 0t28 0t28 0`} c={c} w={4} />)}
    </g>
  );
}
/** A mark that comes down hard. k: 0 above the paper, 1 landed. */
export const Thump = ({ k, r = 0, children }: { k: number; r?: number; children: ReactNode }) => (k <= 0 ? null : <G r={r} s={mix(2.4, 1, k)} o={clamp(k * 1.4)}>{children}</G>);

const env = box(-250, -160, 500, 320, 10, 2);
/** An envelope, front side, with the red and blue edge. */
export const Envelope = memo(function Envelope({ w = 500, h = 320, fill = C.paper, edge = true, id }: { w?: number; h?: number; fill?: string; edge?: boolean; id: string }) {
  const d = w === 500 && h === 320 ? env : box(-w / 2, -h / 2, w, h, 10, 2);
  return (
    <g>
      <Ink d={d} fill={fill} />
      {edge && <g><defs><pattern id={id} width={72} height={40} patternUnits="userSpaceOnUse" patternTransform="skewX(-32)"><rect width={24} height={40} fill={C.red} /><rect x={36} width={24} height={40} fill={C.blue} /></pattern></defs>
        <path d={`M${-w / 2 + 4} ${-h / 2 + 4}H${w / 2 - 4}V${h / 2 - 4}H${-w / 2 + 4}ZM${-w / 2 + 20} ${-h / 2 + 20}V${h / 2 - 20}H${w / 2 - 20}V${-h / 2 + 20}Z`} fill={`url(#${id})`} fillRule="evenodd" /></g>}
    </g>
  );
});
/** A small closed letter seen from behind. */
export const Back = memo(function Back({ w = 150, h = 100, fill = C.paper }: { w?: number; h?: number; fill?: string }) {
  return <g><Ink d={box(-w / 2, -h / 2, w, h, 5, 1)} fill={fill} w={2.8} /><Pen d={`M${-w / 2 + 3} ${-h / 2 + 3}L0 ${h * 0.12}L${w / 2 - 3} ${-h / 2 + 3}`} w={2.8} /></g>;
});
/** The red pillar box. Its foot is at 0,0. mouth: how wide the slot opens. */
export const Postbox = memo(function Postbox({ mouth = 0.4 }: { mouth?: number }) {
  return (
    <g>
      <Ink d={box(-104, -26, 208, 28, 6, 1)} fill={C.ink} />
      <Ink d={cut([[-92, -26], [-92, -430], [92, -430], [92, -26]], 8, 1.2)} fill={C.red} />
      <path d={cut([[44, -30], [44, -426], [88, -426], [88, -30]], 6, 1)} fill={C.redD} opacity={0.6} />
      <Ink d={blob([[-108, -428], [-104, -458], [-70, -492], [0, -510], [70, -492], [104, -458], [108, -428], [0, -420]], 1)} fill={C.red} />
      <Pen d="M-94 -62H94M-94 -396H94" w={3} />
      <Ink d={box(-64, -352, 128, 20 + mouth * 16, 6, 0.8)} fill={C.night2} />
      <Ink d={box(-58, -296, 116, 130, 5, 1)} fill={C.paper} /><Words x={0} y={-250} size={23} a="middle" font={TYPE}>LETTERS</Words><Pen d="M-38 -228H38M-38 -208H38M-38 -188H14" w={3} c={C.khaki} />
      <circle cx={48} cy={-116} r={8} fill={C.gold} stroke={C.ink} strokeWidth={2.6} />
    </g>
  );
});
/** The postman's cycle. Wheels stand on 0. */
export function Cycle({ turn = 0 }: { turn?: number }) {
  const wheel = (x: number) => <G x={x} y={-62}><circle r={60} fill="none" stroke={C.ink} strokeWidth={9} /><circle r={60} fill="none" stroke={C.khaki} strokeWidth={2} /><G r={turn}>{[0, 45, 90, 135].map((a) => <G key={a} r={a}><Pen d="M-56 0H56" w={1.8} /></G>)}</G><circle r={8} fill={C.ink} /></G>;
  return <g>{wheel(-110)}{wheel(110)}<Pen d="M-110 -62L-54 -148H70L-6 -62H-110M-54 -148L-6 -62M66 -176L110 -62M-62 -170L-54 -148" c={C.ink} w={13} /><Pen d="M-110 -62L-54 -148H70L-6 -62H-110M-54 -148L-6 -62M66 -176L110 -62M-62 -170L-54 -148" c={C.red} w={7} /><Pen d="M66 -176q-4 -22 24 -20" w={9} /><Ink d={blob([[-92, -178], [-60, -186], [-34, -178], [-52, -166], [-84, -166]], 0.5)} fill={C.brownD} /><circle cx={-6} cy={-62} r={12} fill={C.gold} stroke={C.ink} strokeWidth={3} /></g>;
}

// ---------- phone
export function Phone({ id, w = 330, h = 650, bg = C.white, children }: { id: string; w?: number; h?: number; bg?: string; children?: ReactNode }) {
  return (
    <g>
      <defs><clipPath id={id}><rect x={-w / 2 + 13} y={-h / 2 + 13} width={w - 26} height={h - 26} rx={24} /></clipPath></defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={36} fill={C.ink} /><g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />{children}</g>
      <rect x={-30} y={-h / 2 + 20} width={60} height={12} rx={6} fill={C.ink} />
    </g>
  );
}
export const Handset = ({ c = C.ink }: { c?: string }) => <G r={-12}><rect x={-13} y={-32} width={26} height={64} rx={7} fill={c} stroke={C.ink} strokeWidth={2.6} /><rect x={-9} y={-25} width={18} height={46} rx={2} fill={C.letter} /></G>;
/** A spoken line. */
export function Say({ w, h, fill = C.white, tail = "left", children }: { w: number; h: number; fill?: string; tail?: "left" | "right" | "none"; children?: ReactNode }) {
  const s = tail === "right" ? -1 : 1, y = h / 2;
  const d = tail === "none" ? cut([[-w / 2, -y], [w / 2, -y], [w / 2, y], [-w / 2, y]], 26, 2) : s > 0 ? cut([[-w / 2, -y], [w / 2, -y], [w / 2, y], [-w / 4 + 26, y], [-w / 4 - 30, y + 40], [-w / 4 - 8, y], [-w / 2, y]], 16, 1.5) : cut([[-w / 2, -y], [w / 2, -y], [w / 2, y], [w / 4 + 8, y], [w / 4 + 30, y + 40], [w / 4 - 26, y], [-w / 2, y]], 16, 1.5);
  return <g><Ink d={d} fill={fill} />{children}</g>;
}

// ---------- the campus
/** The school in its real colours: pale yellow, with its name in red letters. Stands on 0. */
export const School = memo(function School({ day = 1, lit = 0 }: { day?: number; lit?: number }) {
  const wall = blend("#8f8bb0", "#f4e2ae", day), side = blend("#7a76a0", "#ecd391", day), pane = lit ? C.gold : blend("#2a2f60", "#3d5f86", day);
  return (
    <g>
      <Ink d={box(-300, -210, 600, 210, 4, 1.5)} fill={side} /><Ink d={box(-190, -262, 380, 262, 4, 1.5)} fill={wall} />
      <Ink d={box(-204, -276, 408, 18, 3, 1)} fill={blend("#6a6690", "#d8b66a", day)} />
      <Words x={0} y={-226} size={22} a="middle" font={TYPE} c={blend("#e98f86", C.red, day)}>PEOPLE’S PUBLIC SCHOOL</Words>
      {[-150, -78, 22, 94].map((x) => <Ink key={x} d={box(x, -196, 56, 60, 3, 0.8)} fill={pane} w={2.6} />)}
      {[-280, 224].map((x) => [0, 1].map((k) => <Ink key={x + "" + k} d={box(x, -180 + k * 84, 56, 50, 3, 0.8)} fill={pane} w={2.6} />))}
      <Ink d={blob([[-120, -96], [-60, -118], [0, -124], [60, -118], [120, -96], [118, -82], [0, -96], [-118, -82]], 0.6)} fill={wall} />
      {[-104, -40, 40, 104].map((x) => <Pen key={x} d={`M${x} -88V0`} w={8} />)}{[-104, -40, 40, 104].map((x) => <Pen key={x + "w"} d={`M${x} -88V0`} w={3} c={wall} />)}
      <path d={box(-30, -70, 60, 70, 3, 0.6)} fill={pane} />
    </g>
  );
});
export const Hostel = memo(function Hostel({ day = 1, lit = () => 0 }: { day?: number; lit?: (i: number) => number }) {
  const wall = blend("#6d76ae", "#e9a08f", day);
  return (
    <g>
      <Ink d={box(-150, -250, 300, 250, 4, 1.5)} fill={wall} /><Ink d={box(-162, -266, 324, 20, 3, 1)} fill={blend("#4b4f91", C.red, day)} />
      {[0, 1, 2].map((row) => [0, 1, 2, 3].map((k) => { const i = row * 4 + k; return row === 2 && (k === 1 || k === 2) ? null : <g key={i}><Ink d={box(-130 + k * 68, -230 + row * 76, 48, 50, 3, 0.8)} fill={blend(blend("#262c5c", "#3d5f86", day), C.gold, lit(i))} w={2.6} /></g>; }))}
      <Ink d={box(-36, -72, 72, 72, 4, 0.8)} fill={blend("#262c5c", C.brownD, day)} />
    </g>
  );
});
export const Hospital = memo(function Hospital({ day = 1 }: { day?: number }) {
  return <g><Ink d={box(-130, -300, 260, 300, 4, 1.5)} fill={blend("#8a93bd", C.white, day)} />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((k) => <Ink key={r + "-" + k} d={box(-108 + k * 78, -216 + r * 52, 58, 32, 2, 0.6)} fill={blend("#3a4176", C.letter, day)} w={2.2} />))}<Ink d={box(-34, -286, 68, 58, 4, 0.6)} fill={C.red} w={2.6} /><path d="M-6 -280H6V-264H22V-251H6V-235H-6V-251H-22V-264H-6Z" fill={C.white} /></g>;
});
export const Stable = memo(function Stable({ day = 1 }: { day?: number }) {
  return <g><Ink d={box(-230, -130, 460, 130, 3, 1.2)} fill={blend("#6b5a72", C.khaki, day)} /><Ink d={cut([[-256, -124], [-206, -196], [206, -196], [256, -124]], 5, 1.5)} fill={blend("#4c3b56", C.brown, day)} />{[-172, -58, 56, 170].map((x) => <g key={x}><Ink d={box(x - 42, -106, 84, 106, 4, 0.8)} fill={C.brownD} w={2.6} /><Ink d={box(x - 42, -46, 84, 46, 3, 0.8)} fill={blend("#7e6a80", "#d9b57c", day)} w={2.6} /><Pen d={`M${x - 38} -42L${x + 38} -4`} w={2.4} /></g>)}</g>;
});
const crown = [blob([[-64, -96], [-86, -150], [-50, -214], [8, -236], [64, -204], [84, -146], [58, -98], [0, -84]], 2), blob([[-30, -150], [-40, -190], [-4, -214], [34, -196], [38, -164], [6, -146]], 1)];
export const Tree = memo(function Tree({ c = C.grassD, c2 = C.grass }: { c?: string; c2?: string }) {
  return <g><Ink d={cut([[-10, 0], [-6, -120], [8, -120], [12, 0]], 3)} fill={C.brown} w={2.8} /><Ink d={crown[0]} fill={c} /><path d={crown[1]} fill={c2} /><Pen d="M-40 -120q10 8 20 2M20 -116q12 6 24 -4M-54 -160q8 6 16 0" w={2.4} o={0.5} /></g>;
});
export const Pole = ({ h = 420, c = C.brownD }: { h?: number; c?: string }) => <g><Ink d={box(-7, -h, 14, h, 3, 0.8)} fill={c} w={2.6} /><Ink d={box(-46, -h + 24, 92, 12, 3, 0.8)} fill={c} w={2.6} />{[-36, 36].map((x) => <circle key={x} cx={x} cy={-h + 18} r={6} fill={C.white} stroke={C.ink} strokeWidth={2} />)}</g>;
export const wire = (a: P, b: P, sag: number) => `M${a}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b}`;
export const Moon = ({ s = 1, c = C.moon }: { s?: number; c?: string }) => <G s={s}><path d="M8 -44A44 44 0 1 0 42 18A38 38 0 0 1 8 -44Z" fill={c} /></G>;

// ---------- small things
export const Carrot = ({ s = 1 }: { s?: number }) => <G s={s}><Pen d="M-30 -4q-12 -14 -22 -8M-32 0h-20M-30 4q-10 12 -22 8" c={C.grassD} w={6} /><Ink d={blob([[-32, -9], [4, -7], [34, 0], [4, 8], [-32, 10]], 0.4)} fill="#ee8434" w={2.8} /><Pen d="M-16 -7v6M2 -5v5" w={2} /></G>;
export const Ball = ({ r = 0, s = 1 }: { r?: number; s?: number }) => <G r={r} s={s}><Ink d={disc(0, 0, 26, 26, 12, 0.005)} fill={C.white} /><path d={cut([[0, -10], [10, -3], [6, 9], [-6, 9], [-10, -3]], 2, 0.3)} fill={C.ink} /><Pen d="M0 -10V-24M10 -3L23 -8M6 9L14 21M-6 9L-14 21M-10 -3L-23 -8" w={2.4} /></G>;
export const Plate = memo(function Plate() {
  return <g><Ink d={disc(0, 0, 92, 34, 16, 0.004)} fill="#dfe3e8" /><path d={disc(0, -1, 78, 26, 16, 0.004)} fill="#c9ced8" /><Ink d={disc(-34, -5, 21, 9, 9, 0.01)} fill={C.gold} w={2.4} /><Ink d={disc(8, -13, 19, 8, 9, 0.01)} fill={C.grassD} w={2.4} /><Ink d={blob([[18, 4], [44, -8], [66, 0], [56, 12], [30, 14]], 0.4)} fill={C.white} w={2.4} /><Ink d={disc(-4, 12, 26, 9, 9, 0.02)} fill="#d8a55d" w={2.4} /></g>;
});
export const Tick = ({ c = C.grassD, w = 9 }: { c?: string; w?: number }) => <Pen d="M-18 0L-5 14L20 -16" c={c} w={w} />;
/** Lines of handwriting nobody needs to read. k: how much is written. */
export const Scribble = ({ rows, w, gap = 26, k = 1, c = C.ink, o = 0.55 }: { rows: number; w: number; gap?: number; k?: number; c?: string; o?: number }) => <g opacity={o}>{Array.from({ length: rows }, (_, i) => { const p = clamp(k * rows - i), len = w * (i === rows - 1 ? 0.55 : 0.86 + ((i * 37) % 14) / 100) * p; return len < 8 ? null : <Pen key={i} d={`M0 ${i * gap}` + Array.from({ length: Math.floor(len / 14) }, (_, j) => `q3.5 ${j % 3 ? -9 : -14} 7 0t7 0`).join("")} c={c} w={2.8} />; })}</g>;
/** Four little corners that hold a photograph. */
export const Corners = ({ w, h, c = C.ink }: { w: number; h: number; c?: string }) => <g>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => <path key={i} d={`M${(a * w) / 2} ${(b * h) / 2}h${-a * 34}l${a * 34} ${b * -1 * -0 - b * 34}z`} fill={c} />)}</g>;
void HAND; void SERIF; void line; void perf; void pop;
