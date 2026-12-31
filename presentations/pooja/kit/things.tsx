import { memo } from "react";
import type { ReactNode } from "react";
import { Bare, C, G, Ink, Pen, Tape, W, Wire } from "./chart";
import { blob, box, disc, line, mix, shade, shape } from "./draw";
import type { P } from "./draw";

/** A torch bulb. Its base ends at y = 0 and the glass is about 130 high. on goes from 0 to 1. halo is the reach of its light. */
export function Bulb({ on = 0, halo = 260, r = 0, s = 1, x = 0, y = 0 }: { on?: number; halo?: number; r?: number; s?: number; x?: number; y?: number }) {
  const glass = blob([[0, -146], [38, -132], [52, -98], [42, -66], [24, -44], [-24, -44], [-42, -66], [-52, -98], [-38, -132]], 0.6);
  return (
    <G x={x} y={y} r={r} s={s}>
      {on > 0.02 && halo > 0 && <circle cy={-96} r={halo * (0.7 + 0.3 * on)} fill="url(#pkG)" opacity={on} />}
      <path d={glass} fill={on > 0.02 ? "#fff3b8" : "#eef3fb"} opacity={on > 0.02 ? 0.55 + 0.45 * on : 0.5} />
      <path d={glass} fill={C.yellow} opacity={0.75 * on} />
      <path d="M-12 -44L-16 -86L-8 -98L0 -86L8 -98L16 -86L12 -44" fill="none" stroke={on > 0.3 ? "#fffdf0" : "#7c86ad"} strokeWidth={on > 0.3 ? 6 : 3.4} strokeLinejoin="round" strokeLinecap="round" />
      <path d={glass} fill="none" stroke={C.ink} strokeWidth={4.5} />
      <path d="M-34 -108q4 -16 16 -22" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" />
      <Ink d={shape([[-25, -46], [25, -46], [23, -10], [10, 0], [-10, 0], [-23, -10]], 4, 0.6)} fill="#e3b04a" off={2} /><path d="M-25 -34L24 -30M-24 -22L24 -18" stroke={C.ink} strokeWidth={3} />
      {on > 0.5 && <g stroke={C.yellow} strokeWidth={7} strokeLinecap="round" opacity={(on - 0.5) * 2}>{[-150, -120, -90, -60, -30].map((a) => { const q = (a * Math.PI) / 180; return <path key={a} d={`M${Math.cos(q) * 78} ${-96 + Math.sin(q) * 78}L${Math.cos(q) * 102} ${-96 + Math.sin(q) * 102}`} />; })}</g>}
    </G>
  );
}
/** A fat torch cell lying on its side, plus end on the right. 210 by 78, from its centre. */
export const Cell = memo(function Cell() {
  return <g><path d={box(-104, -38, 208, 78, 12)} fill={C.ink} opacity={0.16} transform="translate(6 9)" /><Ink d={box(-104, -39, 200, 78, 12)} fill={C.red} /><path d={box(40, -36, 54, 74, 8, 0.6)} fill={C.yellow} transform="translate(2 2)" /><Ink d={box(96, -15, 15, 30, 4, 0.5)} fill={C.steel} off={1} /><W x={-34} y={13} size={36} a="middle" c={C.white}>CELL</W><W x={70} y={14} size={40} a="middle">+</W></g>;
});
/** The child's whole set-up: cell, bulb, two wires and a gap in front. About 620 wide and 460 high, from its centre. The gap runs from x -80 to 80 at y 180. */
export const GAP: P[] = [[-80, 180], [80, 180]];
export function Rig({ on = 0, t = 900, k = 1, halo = 300, tape = true }: { on?: number; t?: number; k?: number; halo?: number; tape?: boolean }) {
  return (
    <g>
      {on > 0.02 && <circle cy={-165} r={halo * (0.7 + 0.3 * on)} fill="url(#pkG)" opacity={on} />}
      <Wire pts={[[-104, 20], [-196, 24], [-246, 84], [-220, 160], [-116, 180]]} c={C.red} on={on} t={t} k={k} rev />
      <Wire pts={[[116, 180], [226, 160], [272, 60], [226, -60], [120, -92], [30, -84]]} c={C.blue} on={on} t={t} k={k} rev />
      <Wire pts={[[112, 20], [150, 0], [140, -40], [70, -54], [6, -54]]} c={C.green} on={on} t={t} k={k} rev />
      <Bare x={-116} y={180} /><Bare x={116} y={180} r={180} />
      <G x={0} y={26}><Cell /></G>
      <Bulb x={0} y={-52} s={1.18} on={on} halo={0} />
      {tape && <><Tape x={-172} y={24} r={6} w={62} /><Tape x={262} y={20} r={-84} w={62} /><Tape x={-236} y={120} r={76} w={56} /></>}
    </g>
  );
}
// Things a child can put in the gap. Each lies across y = 0, about 230 long.
export const Pin = memo(function Pin() { return <g><path d="M-104 0L100 0L122 1" stroke={C.ink} strokeWidth={13} strokeLinecap="round" fill="none" /><path d="M-104 0L100 0" stroke="#dfe5f2" strokeWidth={6} strokeLinecap="round" /><Ink d={disc(-112, 0, 18)} fill={C.steel} off={2} /></g>; });
export const Rubber = memo(function Rubber() { return <g><Ink d={shape([[-110, -26], [104, -30], [116, 24], [-98, 30]], 14)} fill="#f7f3ff" /><path d={shape([[-94, -27], [-6, -29], [0, 27], [-86, 29]], 3, 0.6)} fill={C.blue} transform="translate(2 1)" /><W x={-46} y={9} size={25} a="middle" c={C.white}>rubber</W></g>; });
export const Stick = memo(function Stick() { return <Ink d={shape([[-118, -11], [116, -14], [118, 12], [-116, 14]], 5)} fill="#e2b981" />; });
/** Fingers that hold something at 0, 0 and come in from the right. The outline goes under the skin so the hand reads as one shape. */
export const Fingers = memo(function Fingers({ skin = "#c98a5a", cuff = C.white }: { skin?: string; cuff?: string }) {
  const parts: [P[], number][] = [[[[60, 60], [170, 74], [330, 100]], 66], [[[88, 44], [44, 16], [4, -14]], 27], [[[96, 74], [46, 58], [2, 18]], 29], [[[110, 92], [70, 98], [54, 78]], 28], [[[128, 106], [94, 118], [78, 102]], 26]];
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {parts.map(([p, w], i) => <path key={i} d={line(p)} stroke={C.ink} strokeWidth={w + 9} />)}
      {parts.map(([p, w], i) => <path key={i} d={line(p)} stroke={skin} strokeWidth={w} />)}
      <path d="M52 74q12 10 26 6M76 102q8 8 20 4M84 40q-10 10 -4 24" stroke={shade(skin, -0.34)} strokeWidth={3.4} />
      <path d="M-8 -20q6 -6 14 0" stroke={shade(skin, 0.45)} strokeWidth={6} />
      <Ink d={shape([[250, 44], [420, 66], [408, 168], [240, 138]], 8)} fill={cuff} /><path d="M268 50L258 138" stroke={C.ink} strokeWidth={3} />
    </g>
  );
});

/** A phone. The screen is w by h, from its centre. */
export function Phone({ w = 300, h = 560, children, id, bg = C.white }: { w?: number; h?: number; children?: ReactNode; id: string; bg?: string }) {
  return (
    <g>
      <path d={box(-w / 2 - 18, -h / 2 - 34, w + 36, h + 68, 38)} fill={C.ink} opacity={0.16} transform="translate(10 13)" />
      <path d={box(-w / 2 - 18, -h / 2 - 34, w + 36, h + 68, 38)} fill={C.ink} stroke="#5663b3" strokeWidth={3} />
      <clipPath id={id}><path d={box(-w / 2, -h / 2, w, h, 14, 0.5)} /></clipPath>
      <g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />{children}</g>
      <path d={`M-28 ${-h / 2 - 17}H28`} stroke="#5c68a5" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
}
/** Speech, drawn from its centre. tail points where the speaker is. */
export function Say({ w, h, tail, fill = C.white, children }: { w: number; h: number; tail: P; fill?: string; children?: ReactNode }) {
  const [tx, ty] = tail, down = ty > 0, side = Math.abs(ty) < h / 2, bx = Math.max(-w / 2 + 46, Math.min(w / 2 - 46, tx * 0.6));
  const pts: P[] = side ? (tx < 0 ? [[-w / 2, -14], tail, [-w / 2, 18]] : [[w / 2, -14], tail, [w / 2, 18]]) : [[bx - 20, down ? h / 2 : -h / 2], tail, [bx + 20, down ? h / 2 : -h / 2]];
  const body = box(-w / 2, -h / 2, w, h, 30, 2), t = `M${pts[0]}L${pts[1]}L${pts[2]}`;
  return <g><path d={body} fill={C.ink} opacity={0.14} transform="translate(6 8)" /><path d={body} fill={fill} stroke={C.ink} strokeWidth={4.5} /><path d={t} fill={fill} stroke={C.ink} strokeWidth={4.5} strokeLinejoin="round" /><path d={`M${pts[0]}L${pts[2]}`} stroke={fill} strokeWidth={8} />{children}</g>;
}
export const Heart = memo(function Heart({ c = C.red }: { c?: string }) { return <Ink d={blob([[0, 26], [-26, 2], [-26, -18], [-12, -26], [0, -14], [12, -26], [26, -18], [26, 2]], 0.4)} fill={c} off={2} w={4} />; });
/** A house from the lane: flat roof, water tank, a door and one window. Stands on y = 0. */
export const Home = memo(function Home({ c, lit = 0, w = 190, h = 170, tank }: { c: string; lit?: number; w?: number; h?: number; tank?: boolean }) {
  const win = mix(0, 1, lit);
  return <g>{tank && <Ink d={box(w / 2 - 66, -h - 44, 46, 40, 6)} fill={C.ink} w={3} />}<Ink d={box(-w / 2, -h, w, h, 4)} fill={c} /><Ink d={box(-w / 2 - 8, -h - 12, w + 16, 16, 4)} fill={shade(c, 0.4)} w={4} /><Ink d={box(-w / 2 + 22, -86, 46, 86, 4)} fill={shade(c, -0.35)} w={4} /><path d={box(w / 2 - 82, -112, 58, 50, 4)} fill="#5f6aa3" /><path d={box(w / 2 - 82, -112, 58, 50, 4)} fill={C.yellow} opacity={win} /><Pen d={`M${w / 2 - 82} -112h58v50h-58ZM${w / 2 - 53} -112v50`} w={4} /></g>;
});
/** The school: three floors of windows, a gate-side sign and a flag. Drawn as a simple school, not a portrait of theirs. Stands on y = 0. */
export const School = memo(function School({ lit = 1 }: { lit?: number }) {
  return (
    <g>
      <Ink d={box(-230, -330, 460, 330, 5)} fill="#fff0c2" /><Ink d={box(-244, -346, 488, 22, 5)} fill={C.red} />
      {[0, 1, 2].map((q) => [-1.5, -0.5, 0.5, 1.5].map((k) => (q === 0 && Math.abs(k) < 1 ? null : <g key={q + "-" + k}><path d={box(k * 104 - 32, -88 - q * 98, 64, 56, 4)} fill="#6a77b3" /><path d={box(k * 104 - 32, -88 - q * 98, 64, 56, 4)} fill={C.yellow} opacity={lit} /><Pen d={`M${k * 104 - 32} ${-88 - q * 98}h64v56h-64ZM${k * 104} ${-88 - q * 98}v56`} w={4} /></g>)))}
      <Ink d={box(-54, -108, 108, 108, 6)} fill={C.navy} /><Pen d="M0 -104V-4" c={C.white} w={3} />
      <Ink d={box(-172, -404, 344, 62, 8)} fill={C.navy} /><W y={-361} size={34} a="middle" c={C.yellow}>POOJA CONVENT</W>
    </g>
  );
});
/** A crow. About 120 wide, from its feet. */
export const Crow = memo(function Crow() { return <g><Pen d="M-8 0L-4 -24M12 0L10 -24" w={5} /><Ink d={blob([[-72, -30], [-30, -62], [10, -78], [40, -92], [58, -76], [44, -48], [14, -22], [-24, -22]], 0.5)} fill="#3c4470" off={2} /><path d="M56 -84L88 -74L56 -68Z" fill={C.ink} /><circle cx={42} cy={-78} r={5} fill="#fff" /><Pen d="M-46 -36Q-16 -34 12 -54" c="#8d97cf" w={4} /></g>; });
/** An orange, with or without its coat. From its centre, 50 in radius. */
export const Orange = memo(function Orange({ bare }: { bare?: boolean }) { return bare ? <g><Ink d={disc(0, 0, 44)} fill="#ffb648" />{[-60, -20, 20, 60].map((a) => <path key={a} d={`M0 -40Q${a} 0 0 40`} fill="none" stroke="#fff3da" strokeWidth={5} />)}</g> : <g><Ink d={disc(0, 0, 52)} fill="#ff8a1f" /><Ink d={blob([[2, -50], [22, -72], [46, -70], [26, -52]], 0.4)} fill={C.green} off={1} w={3.6} />{[[-20, -8], [14, 8], [-6, 24], [22, -18], [-26, 16]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill="#c95f00" />)}</g>; });
/** The big brown switch every house has. up is 1 when it is pressed on. From its centre. */
export function Switch({ up = 0 }: { up?: number }) {
  return <g><path d={box(-96, -118, 192, 236, 20)} fill={C.ink} opacity={0.18} transform="translate(9 12)" /><Ink d={box(-96, -118, 192, 236, 20)} fill={C.paper} /><circle cx={-70} cy={-94} r={7} fill={C.grey} /><circle cx={70} cy={94} r={7} fill={C.grey} /><Ink d={box(-46, -72, 92, 144, 10)} fill="#6b3f2a" /><path d={up > 0.5 ? box(-38, 4, 76, 60, 8, 0.6) : box(-38, -64, 76, 60, 8, 0.6)} fill="#8f5a3f" /><circle cy={up > 0.5 ? 34 : -34} r={7} fill={up > 0.5 ? C.red : "#4b2a1b"} /></g>;
}
