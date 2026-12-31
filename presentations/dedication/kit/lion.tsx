import { memo } from "react";
import { blob, line, oval } from "./draw";
import type { P } from "./draw";
import { C, G, Paint, Pen } from "./paint";

/** Our own lion. He is drawn by Saath, in the manner of a school wall. */
const locks: P[] = Array.from({ length: 13 }, (_, i): P => { const t = (i / 13) * Math.PI * 2 - Math.PI / 2; return [Math.cos(t) * 84, Math.sin(t) * 86 + 2]; });
const mane = locks.map(([x, y]) => oval(x, y, 29, 29)).join(""), curls = "M-86 -30Q-72 -34 -66 -22M-94 14Q-80 8 -72 18M-70 58Q-62 46 -52 52M86 -30Q72 -34 66 -22M94 14Q80 8 72 18M70 58Q62 46 52 52M-30 -86Q-28 -72 -18 -70M30 -86Q28 -72 18 -70M0 92Q4 80 -4 72";
const face = blob([[-62, -4], [-54, -42], [-20, -58], [20, -58], [54, -42], [62, -4], [48, 34], [0, 52], [-48, 34]]);
const muzzle = blob([[-42, 18], [-24, 2], [0, 8], [24, 2], [42, 18], [32, 40], [0, 48], [-32, 40]]), nose = blob([[-15, -2], [0, -7], [15, -2], [7, 9], [0, 13], [-7, 9]]);
const tuft = blob([[-20, -54], [-10, -84], [2, -66], [16, -86], [20, -54], [0, -44]]);
export type Mood = "smile" | "big" | "o" | "calm" | "sleep";
export const LionHead = memo(function LionHead({ look = 0, up = 0, mood = "smile", blink = false }: { look?: number; up?: number; mood?: Mood; blink?: boolean }) {
  const shut = blink || mood === "sleep";
  return (
    <g>
      <path d={mane} fill={C.mane} stroke={C.ink} strokeWidth={12} /><path d={mane + oval(0, 2, 88)} fill={C.mane} /><Pen d={curls} c={C.maroon} w={6} o={0.75} />
      {[-1, 1].map((s) => <G key={s} x={s * 50} y={-52}><Paint d={oval(0, 0, 21, 22)} c={C.lion} /><path d={oval(0, 3, 10, 11)} fill={C.pink} /></G>)}
      <G x={look * 5} y={up * -4}>
        <Paint d={face} c={C.lion} w={6} /><Paint d={tuft} c={C.mane} w={5} />
        <Paint d={muzzle} c={C.muzzle} w={4.5} />
        {[-1, 1].map((s) => <G key={s} x={s * 25} y={-18}>{shut ? <Pen d={mood === "sleep" ? "M-12 0Q0 11 12 0" : "M-12 2Q0 -9 12 2"} w={6} /> : <><Paint d={oval(0, 0, 14, 17)} c={C.white} w={4.5} off={0} /><path d={oval(look * 5, up * -5 + 1, 7.5, 9)} fill={C.ink} /><path d={oval(look * 5 + 3, up * -5 - 3, 2.6, 3)} fill="#fff" /></>}<Pen d={s < 0 ? "M-14 -25Q-2 -34 10 -27" : "M-10 -27Q2 -34 14 -25"} w={5} /></G>)}
        <G y={8}><Paint d={nose} c={C.maroon} w={4} off={0} /></G>
        {mood === "big" ? <><Paint d="M-24 24Q0 32 24 24Q20 52 0 54Q-20 52 -24 24Z" c={C.red} w={5} off={0} /><path d="M-10 46Q0 38 10 46Q4 52 0 52Q-6 52 -10 46Z" fill={C.pink} /></> : mood === "o" ? <Paint d={oval(0, 34, 9, 11)} c={C.maroon} w={4.5} off={0} /> : <Pen d="M0 21V27M0 27Q-10 40 -24 30M0 27Q10 40 24 30" w={5} />}
        <path d={oval(-26, 24, 2.4) + oval(-32, 30, 2.4) + oval(26, 24, 2.4) + oval(32, 30, 2.4)} fill={C.ink} />
        <path d={oval(-48, 10, 9, 6) + oval(48, 10, 9, 6)} fill={C.orange} opacity={0.65} />
      </G>
    </g>
  );
});
/** A painted arm or leg: ink underneath, colour on top. */
export const Limb = ({ pts, w = 34, c, ink = 6 }: { pts: P[]; w?: number; c: string; ink?: number }) => { const d = line(pts); return <><path d={d} fill="none" stroke={C.ink} strokeWidth={w + ink * 2} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></>; };
const Tail = ({ pts }: { pts: P[] }) => { const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]], r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; return <><Limb pts={pts} w={13} c={C.lion} ink={5} /><G x={b[0]} y={b[1]} r={r}><Paint d={blob([[-8, 0], [10, -20], [44, -8], [58, 2], [40, 12], [12, 20]])} c={C.mane} w={5} /></G></>; };
const body = blob([[-44, -218], [0, -228], [44, -218], [64, -150], [62, -74], [30, -40], [-30, -40], [-62, -74], [-64, -150]]), belly = blob([[-28, -196], [0, -204], [28, -196], [40, -140], [34, -76], [0, -60], [-34, -76], [-40, -140]]);
/** Standing like a person. Feet at 0,0; about 420 high. l and r are elbow and hand of each arm, from the shoulder. */
export function Lion({ l = [[-76, -168], [-84, -118]], r = [[76, -168], [84, -118]], look = 0, up = 0, mood = "smile", blink = false, tilt = 0, wag = 0, front, children }: { l?: [P, P]; r?: [P, P]; look?: number; up?: number; mood?: Mood; blink?: boolean; tilt?: number; wag?: number; front?: boolean; children?: React.ReactNode }) {
  return (
    <g>
      <Tail pts={[[40, -70], [96, -52], [128, -96], [120 + wag, -150]]} />
      {[-1, 1].map((s) => <g key={s}><Limb pts={[[s * 32, -70], [s * 34, -22]]} w={42} c={C.lion} /><Paint d={blob([[s * 34 - 30, -4], [s * 34 - 22, -26], [s * 34 + 12, -28], [s * 34 + 32, -8], [s * 34 + 20, 4], [s * 34 - 20, 4]])} c={C.lion} /><Pen d={`M${s * 34 - 6} -2V-13M${s * 34 + 10} -2V-13`} w={4} /></g>)}
      <Limb pts={[[-46, -196], l[0], l[1]]} c={C.lion} w={32} />
      {!front && <Limb pts={[[46, -196], r[0], r[1]]} c={C.lion} w={32} />}
      <Paint d={body} c={C.lion} w={7} /><Paint d={belly} c={C.muzzle} w={0} off={0} />
      {front && <Limb pts={[[46, -196], r[0], r[1]]} c={C.lion} w={32} />}
      <G x={0} y={-300} r={tilt}><LionHead look={look} up={up} mood={mood} blink={blink} /></G>
      {children}
    </g>
  );
}
const long = blob([[-150, -150], [-110, -184], [-20, -190], [90, -196], [136, -160], [128, -96], [70, -76], [-60, -72], [-136, -84], [-160, -118]]);
/** On four legs, walking to the right. step runs on; feet at 0. */
export function LionWalk({ step = 0, look = 0.8, mood = "smile", blink = false, wag = 0, nod = 0 }: { step?: number; look?: number; mood?: Mood; blink?: boolean; wag?: number; nod?: number }) {
  const leg = (x: number, ph: number, far?: boolean) => { const a = Math.sin(step + ph) * 30, u = Math.max(0, Math.cos(step + ph)) * 16; return <g opacity={1}><Limb pts={[[x, -110], [x + a * 0.35, -58], [x + a, -14 - u]]} w={36} c={far ? "#e0a92c" : C.lion} /><Paint d={blob([[x + a - 22, -2 - u], [x + a - 16, -22 - u], [x + a + 14, -24 - u], [x + a + 34, -8 - u], [x + a + 24, 4 - u], [x + a - 14, 4 - u]])} c={far ? "#e0a92c" : C.lion} /></g>; };
  return (
    <g>
      <Tail pts={[[-140, -140], [-196, -128], [-214, -180], [-196 + wag, -236]]} />
      {leg(-92, 0, true)}{leg(92, Math.PI, true)}
      <Paint d={long} c={C.lion} w={7} /><path d={blob([[-100, -92], [0, -84], [84, -92], [70, -80], [-50, -76]])} fill={C.muzzle} />
      {leg(-120, Math.PI)}{leg(64, 0)}
      <G x={134} y={-222 + nod} s={0.96}><LionHead look={look} mood={mood} blink={blink} /></G>
    </g>
  );
}
