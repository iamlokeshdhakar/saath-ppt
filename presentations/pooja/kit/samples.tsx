// Six posts Saath drew to show how the page could look. The wire leaves each post at the height where it enters the next one.
import type { ReactNode } from "react";
import { C, G, Ink, Pen, W, Wire } from "./chart";
import { Bulb, Orange, Pin } from "./things";
import { box, shape } from "./draw";
import type { P } from "./draw";

const Y = 236;
function Post({ id, bg, kind, tab, ink = C.ink, children, wire, on, t }: { id: string; bg: string; kind: string; tab: string; ink?: string; children: ReactNode; wire?: P[][]; on: number; t: number }) {
  return (
    <g>
      <clipPath id={id}><rect width={300} height={300} rx={6} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width={300} height={300} fill={bg} /><rect width={300} height={300} fill="url(#pkF)" />
        {(wire ?? [[[-10, Y], [80, Y + 7], [200, Y - 6], [310, Y]]]).map((p, i) => <Wire key={i} pts={p as P[]} c={C.red} on={on} t={t} w={7} />)}
        {children}
        <path d={shape([[-8, 16], [kind.length * 12.6 + 34, 16], [kind.length * 12.6 + 24, 32], [kind.length * 12.6 + 34, 48], [-8, 48]], 2, 0.4)} fill={tab} /><W x={16} y={39} size={18} c={tab === C.yellow ? C.ink : C.white}>{kind}</W>
        <W x={284} y={287} size={15} a="end" w={600} c={ink}>Pooja Convent, Bhopal</W>
      </g>
    </g>
  );
}
const T = ({ y, size = 34, c = C.ink, children, x = 18 }: { y: number; size?: number; c?: string; children: string[]; x?: number }) => <W x={x} y={y} size={size} c={c} lh={1.14}>{children}</W>;
type Draw = (id: string, on: number, t: number) => ReactNode;
export const posts: Draw[] = [
  (id, on, t) => <Post id={id} bg={C.yellow} kind="WE FOUND OUT" tab={C.red} on={on} t={t} wire={[[[-10, Y], [40, Y + 6], [86, Y]], [[196, Y], [250, Y - 6], [310, Y]]]}><T y={92} size={31}>{["A pin lets", "the light", "through."]}</T><Bulb x={236} y={206} s={0.78} on={on} halo={150} /><G x={142} y={Y} s={0.48}><Pin /></G></Post>,
  (id, on, t) => <Post id={id} bg={C.orange} kind="TRY TONIGHT" tab={C.blue} on={on} t={t}><T y={86} size={30}>{["An orange floats.", "Without its coat?"]}</T><G x={96} y={190} s={0.66}><Orange /></G><G x={202} y={190} s={0.66}><Orange bare /></G></Post>,
  (id, on, t) => <Post id={id} bg={C.pink} kind="TRY TONIGHT" tab={C.blue} on={on} t={t}><T y={88} size={29} c="#b3324a">{["“Careless!”"]}</T><Pen d="M16 80L186 76" w={5} /><T y={134} size={36}>{["“Carry", "the one.”"]}</T><G x={232} y={186} s={0.82}><Ink d={box(-46, -80, 92, 122, 6)} fill={C.white} streak={false} off={2} /><W x={30} y={-34} size={30} a="end">27</W><W x={30} y={-4} size={30} a="end">+15</W><path d="M-30 4H34" stroke={C.ink} strokeWidth={3.6} /><W x={30} y={34} size={30} a="end" c={C.green}>42</W></G></Post>,
  (id, on, t) => <Post id={id} bg="#9aa3e6" kind="WE FOUND OUT" tab={C.red} on={on} t={t}><T y={88} size={30}>{["Fold it once.", "Both sides match."]}</T><G x={150} y={186} s={0.78}><path d="M0 -74V74" stroke={C.white} strokeWidth={4} strokeDasharray="9 9" />{[[62, 12], [38, 9], [16, 5]].map(([r, k], q) => Array.from({ length: k }, (_, i) => { const a = ((i + 0.5) / k) * Math.PI - Math.PI / 2; return [-1, 1].map((m) => <circle key={`${q}-${i}-${m}`} cx={m * (Math.cos(a) * r + 6)} cy={Math.sin(a) * r} r={7.6} fill={[C.red, C.yellow, C.white][(i + q) % 3]} stroke={C.ink} strokeWidth={2} />); }))}</G></Post>,
  (id, on, t) => <Post id={id} bg={C.sky} kind="TRY TONIGHT" tab={C.blue} on={on} t={t}><T y={88} size={31}>{["Close the book.", "Tell me 3 things."]}</T><G x={206} y={188} r={-5}><Ink d={box(-62, -26, 124, 34, 5)} fill={C.green} off={2} /><path d="M-54 -2H60" stroke={C.white} strokeWidth={5} /></G>{[1, 2, 3].map((k) => <G key={k} x={8 + k * 34} y={184}><circle r={15} fill={C.yellow} stroke={C.ink} strokeWidth={3.4} /><W y={7} size={19} a="middle">{String(k)}</W></G>)}</Post>,
  (id, on, t) => <Post id={id} bg={C.navy} kind="SINCE 1997" tab={C.yellow} ink={C.white} on={on} t={t} wire={[[[-10, Y], [50, Y - 24], [150, Y - 34], [250, Y - 24], [310, Y]]]}><T y={120} size={66} c={C.yellow}>{["30"]}</T><T y={104} x={112} size={27} c={C.white}>{["years,", "in 2027."]}</T>{[40, 95, 150, 205, 260].map((x, i) => <G key={x} x={x} y={[210, 204, 202, 204, 210][i]} r={180}><Bulb s={0.32} on={on} halo={120} /></G>)}</Post>,
];
