import { memo } from "react";
import { C, Felt, G, Line } from "./felt";
import { blob, box, oval, poly } from "./draw";
import type { P } from "./draw";

// Felt dolls with button eyes. Feet at 0,0. Children are about 205 high, grown-ups about 335.
type Hair = "crop" | "bob" | "buns" | "ponytail" | "bun" | "long" | "short" | "scarf" | "grey";
export type Look = { skin?: string; hair?: Hair; top?: string; trim?: string; low?: string; wear?: "sian" | "frock" | "shirt" | "saree" | "kurti" | "kurta"; l?: [P, P]; r?: [P, P]; eyes?: "open" | "closed" | "down" | "side"; mouth?: "smile" | "big" | "flat" | "sad" | "o"; look?: number; bag?: string; back?: boolean; step?: number; tilt?: number; specs?: boolean; sleeve?: string; kneel?: boolean };

const Arm = ({ from, arm, c, skin, w }: { from: P; arm: [P, P]; c: string; skin: string; w: number }) => {
  const [e, h] = arm;
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${from}L${e}L${h}`} stroke="#0d1433" opacity={0.14} strokeWidth={w} transform="translate(3 5)" /><path d={`M${from}L${e}L${h}`} stroke={skin} strokeWidth={w * 0.86} /><path d={`M${from}L${(from[0] + e[0] * 2) / 3} ${(from[1] + e[1] * 2) / 3}`} stroke={c} strokeWidth={w * 1.12} /><circle cx={h[0]} cy={h[1]} r={w * 0.58} fill={skin} /></g>;
};

export function Face({ skin = C.skin1, hair = "crop", eyes = "open", mouth = "smile", look = 0, back, specs }: Partial<Look>) {
  const hc = hair === "grey" ? C.grey : hair === "scarf" ? C.coral : C.hair, x = look * 6;
  const cap = <Felt d={blob([[-41, 2], [-43, -24], [-24, -46], [0, -51], [24, -46], [43, -24], [41, 2], [31, -16], [6, -25], [-22, -20], [-33, -8]])} c={hc} st={false} pad={2} sh={0} />;
  return (
    <g>
      {!back && hair === "bob" && <Felt d={blob([[-46, -10], [-48, 22], [-36, 40], [0, 30], [36, 40], [48, 22], [46, -10], [0, -50]])} c={hc} st={false} pad={2} sh={3} />}
      {!back && hair === "long" && <Felt d={blob([[-44, -10], [-52, 40], [-46, 92], [-20, 84], [20, 84], [46, 92], [52, 40], [44, -10], [0, -50]])} c={hc} st={false} pad={2} sh={3} />}
      {hair === "buns" && [-1, 1].map((s) => <Felt key={s} d={oval(s * 38, -40, 17)} c={hc} st={false} pad={2} sh={3} />)}
      {hair === "bun" && <Felt d={oval(back ? 0 : 20, -54, 20, 17)} c={hc} st={false} pad={2} sh={3} />}
      {hair === "ponytail" && <Felt d={blob([[30, -30], [62, -30], [70, 4], [58, 40], [48, 14], [40, -8]])} c={hc} st={false} pad={2} sh={3} />}
      {hair === "scarf" && <Felt d={blob([[-48, -8], [-50, 30], [-34, 58], [0, 64], [34, 58], [50, 30], [48, -8], [30, -48], [0, -58], [-30, -48]])} c={hc} st={C.rose} pad={2} sh={3} />}
      <Felt d={oval(0, 0, 41, 40)} c={back ? hc : skin} st={false} pad={2} sh={hair === "scarf" ? 0 : 4} />
      {back && hair === "crop" && <path d={oval(0, 34, 16, 8)} fill={skin} />}
      {!back && hair !== "scarf" && cap}
      {!back && <>
        <circle cx={-24 + x} cy={15} r={8} fill={C.coral} opacity={0.38} /><circle cx={24 + x} cy={15} r={8} fill={C.coral} opacity={0.38} />
        {(eyes === "open" || eyes === "side") && [-14, 14].map((e) => <g key={e}><circle cx={e + x + (eyes === "side" ? 3 : 0)} cy={2} r={5.6} fill={C.ink} /><circle cx={e + x + 2 + (eyes === "side" ? 3 : 0)} cy={0} r={1.8} fill={C.white} /></g>)}
        {eyes === "closed" && <Line d={`M${-21 + x} 1q7 7 14 0M${7 + x} 1q7 7 14 0`} w={3.4} />}
        {eyes === "down" && <Line d={`M${-21 + x} 5q7 5 14 0M${7 + x} 5q7 5 14 0`} w={3.4} />}
        {mouth === "smile" && <Line d={`M${-10 + x} 18q10 10 20 0`} w={3.4} c="#7b2f2a" />}
        {mouth === "big" && <path d={`M${-12 + x} 15q12 4 24 0q-2 15 -12 15t-12 -15Z`} fill="#8f2f28" />}
        {mouth === "flat" && <Line d={`M${-8 + x} 21h16`} w={3.4} c="#7b2f2a" />}
        {mouth === "sad" && <Line d={`M${-9 + x} 25q9 -9 18 0`} w={3.4} c="#7b2f2a" />}
        {mouth === "o" && <ellipse cx={x} cy={22} rx={5.5} ry={6.5} fill="#8f2f28" />}
        {specs && <><circle cx={-14 + x} cy={2} r={11.5} fill="none" stroke={C.ink} strokeWidth={2.6} /><circle cx={14 + x} cy={2} r={11.5} fill="none" stroke={C.ink} strokeWidth={2.6} /></>}
      </>}
    </g>
  );
}

export const Kid = memo(function Kid({ skin = C.skin1, hair = "crop", top, trim, low, wear = "sian", l, r, eyes, mouth, look, bag, back, step = 0, tilt = 0, sleeve }: Look) {
  const t = wear === "sian" ? C.gold : top ?? C.coral, tr = wear === "sian" ? C.navy : trim ?? C.cream, lo = wear === "sian" ? C.navy : low ?? C.navy;
  const s = Math.sin(step * Math.PI * 2) * 13, L = l ?? [[-44, -72], [-50, -40]], R = r ?? [[44, -72], [50, -40]];
  return (
    <g>
      <ellipse cx={0} cy={3} rx={46} ry={8} fill="#0d1433" opacity={0.15} />
      {bag && !back && <Felt d={box(-40, -106, 80, 60, 20)} c={bag} pad={4} sh={3} />}
      <g strokeLinecap="round" fill="none">{[[-15, s], [15, -s]].map(([x, m], i) => <g key={i}><path d={`M${x} -40L${x + m * 0.6} ${-10 - Math.max(0, m) * 0.5}`} stroke={wear === "frock" ? skin : lo} strokeWidth={21} /><path d={`M${x + m * 0.6 - 1} ${-7 - Math.max(0, m) * 0.5}h9`} stroke="#3a2b3c" strokeWidth={15} /></g>)}</g>
      {wear === "frock" ? <Felt d={blob([[-20, -112], [20, -112], [30, -80], [46, -40], [0, -32], [-46, -40], [-30, -80]])} c={t} pad={4} sh={4} /> : <><Felt d={box(-27, -112, 54, 66, 18)} c={t} st={wear === "sian" ? C.amber : undefined} pad={5} sh={4} /><path d={box(-32, -52, 64, 15, 6)} fill={lo} /></>}
      {!back && wear !== "frock" && <path d={poly([[-19, -121], [19, -121], [12, -106], [0, -97], [-12, -106]], 3)} fill={tr} />}
      {!back && wear === "sian" && <G x={15} y={-84} s={0.11}><path d={blob([[0, -118], [60, -112], [100, -90], [96, -4], [62, 62], [0, 110], [-62, 62], [-96, -4], [-100, -90], [-60, -112]])} fill={C.white} stroke={C.navy} strokeWidth={26} /><path d="M-40 40C-30 -40 10 -70 50 -60C30 -20 20 30 -40 40Z" fill={C.navy} /></G>}
      {bag && back && <Felt d={box(-34, -112, 68, 66, 18)} c={bag} pad={5} sh={4} />}
      <Arm from={[-30, -104]} arm={L} c={sleeve ?? (wear === "sian" ? C.gold : t)} skin={skin} w={18} /><Arm from={[30, -104]} arm={R} c={sleeve ?? (wear === "sian" ? C.gold : t)} skin={skin} w={18} />
      <G y={-158} r={tilt}><Face {...{ skin, hair, eyes, mouth, look, back }} /></G>
    </g>
  );
});

export const Adult = memo(function Adult({ skin = C.skin1, hair = "bun", top = C.coral, trim = C.gold, low = C.cream, wear = "saree", l, r, eyes, mouth, look, back, tilt = 0, specs, sleeve, kneel }: Look) {
  const L = l ?? [[-56, -172], [-52, -120]], R = r ?? [[56, -172], [52, -120]], sl = sleeve ?? (wear === "saree" ? trim : top);
  const skirt = blob([[-34, -206], [34, -206], [46, -110], [58, -14], [0, -4], [-58, -14], [-46, -110]]);
  if (kneel) return (
    <g>
      <ellipse cx={10} cy={4} rx={96} ry={11} fill="#0d1433" opacity={0.15} />
      <Felt d={blob([[-34, -104], [34, -104], [58, -56], [92, -16], [78, -2], [0, 0], [-66, -4], [-56, -50]])} c={wear === "saree" ? top : low} st={false} pad={5} />
      {wear === "saree" && <Line d="M-58 -14Q10 -6 84 -14" c={trim} w={8} />}
      <G y={104}>
        {wear === "saree" ? <><Felt d={box(-30, -246, 60, 48, 18)} c={trim} st={false} pad={5} sh={0} /><Felt d={blob([[-34, -250], [-14, -258], [30, -214], [46, -190], [10, -188], [-20, -206]])} c={top} st={trim} pad={4} sh={3} /></> : <Felt d={blob([[-30, -246], [30, -246], [40, -190], [44, -168], [0, -160], [-44, -168], [-40, -190]])} c={top} st={trim} pad={5} />}
        <Arm from={[-36, -236]} arm={L} c={sl} skin={skin} w={22} /><Arm from={[36, -236]} arm={R} c={sl} skin={skin} w={22} />
        <G y={-292} r={tilt}><Face {...{ skin, hair, eyes, mouth, look, back, specs }} /></G>
      </G>
    </g>
  );
  return (
    <g>
      <ellipse cx={0} cy={4} rx={70} ry={10} fill="#0d1433" opacity={0.15} />
      {(wear === "shirt" || wear === "kurta" || wear === "kurti") && <g strokeLinecap="round" fill="none">{[-17, 17].map((x) => <g key={x}><path d={`M${x} -110V-16`} stroke={low} strokeWidth={30} /><path d={`M${x - 2} -8h12`} stroke="#3a2b3c" strokeWidth={17} /></g>)}</g>}
      {wear === "saree" && <><Felt d={skirt} c={top} st={false} pad={5} /><Line d="M-46 -34Q0 -22 48 -34" c={trim} w={9} /><Felt d={box(-30, -246, 60, 56, 20)} c={trim} st={false} pad={5} sh={0} /><Felt d={blob([[-34, -250], [-14, -258], [30, -196], [52, -140], [30, -130], [-14, -178], [-36, -214]])} c={top} st={trim} pad={4} sh={4} /></>}
      {(wear === "kurti" || wear === "kurta") && <><Felt d={blob([[-30, -246], [30, -246], [38, -180], [48, -92], [0, -84], [-48, -92], [-38, -180]])} c={top} st={trim} pad={5} /><Line d="M0 -248V-206" c={trim} w={6} /></>}
      {wear === "shirt" && <><Felt d={box(-34, -246, 68, 118, 20)} c={top} pad={5} /><path d={poly([[-19, -258], [19, -258], [0, -230]], 3)} fill={trim} /></>}
      <Arm from={[-36, -236]} arm={L} c={sl} skin={skin} w={22} /><Arm from={[36, -236]} arm={R} c={sl} skin={skin} w={22} />
      <G y={-292} r={tilt}><Face {...{ skin, hair, eyes, mouth, look, back, specs }} /></G>
    </g>
  );
});
