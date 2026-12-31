// Sketch-pen people. Every limb is drawn twice, ink under colour, so a figure reads as one outline.
import { C, G, Ink, SKIN } from "./chart";
import { blob, disc, line, shade, shape } from "./draw";
import type { P } from "./draw";
export type Look = { skin?: number; hair?: "crop" | "plaits" | "bun" | "bob" | "grey"; wear?: "school" | "skirt" | "saree" | "kurta" | "shirt"; top?: string; low?: string; look?: number; mouth?: "smile" | "big" | "o" | "flat"; eyes?: "open" | "closed" | "up"; l?: P[]; r?: P[]; bag?: string; glasses?: boolean; tash?: boolean; back?: boolean; step?: number };
const Limb = ({ p, c, w }: { p: P[]; c: string; w: number }) => <><path d={line(p)} stroke={C.ink} strokeWidth={w + 8} strokeLinecap="round" fill="none" /><path d={line(p)} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" /></>;
const Arm = ({ p, c, skin }: { p: P[]; c: string; skin: string }) => { const e = p[p.length - 1], m = p[0], half: P = [m[0] + (p[1][0] - m[0]) * 0.62, m[1] + (p[1][1] - m[1]) * 0.62]; return <g><Limb p={p} c={skin} w={13} /><circle cx={e[0]} cy={e[1]} r={12} fill={skin} stroke={C.ink} strokeWidth={4} /><Limb p={[m, half]} c={c} w={19} /></g>; };
/** Stands on y = 0. A child is about 215 high, a grown-up about 300. */
export function Person({ skin = 1, hair = "crop", wear = "school", top, low, look = 0, mouth = "smile", eyes = "open", l = [[-30, -118], [-50, -84], [-48, -54]], r = [[30, -118], [50, -84], [48, -54]], bag, glasses, tash, back, step = 0 }: Look) {
  const kid = wear === "school" || wear === "skirt", sk = SKIN[skin], main = top ?? (kid ? C.white : wear === "saree" ? C.pink : wear === "kurta" ? "#fff0c2" : C.sky), lo = low ?? (kid ? C.navy : wear === "saree" ? C.red : wear === "kurta" ? C.white : C.navy);
  const up = kid ? 0 : -74, hy = -166 + up, R = 42, black = hair === "grey" ? "#d9d9e4" : "#2a2342", lx = look * 9, s = step * 13;
  const hip = wear === "shirt" ? -122 : -44 + up * 0.5;
  const move = (p: P[]) => p.map(([x, y]): P => [x, y + up]);
  return (
    <g>
      <path d={disc(2, 0, 50, 8)} fill={C.ink} opacity={0.14} />
      {hair === "plaits" && [-1, 1].map((q) => <g key={q}><Limb p={[[q * (R - 6), hy + 10], [q * (R + 12), hy + 40], [q * (R + 4), hy + 74]]} c={black} w={13} /><circle cx={q * (R + 4)} cy={hy + 80} r={9} fill={C.red} stroke={C.ink} strokeWidth={3.4} /></g>)}
      {bag && !back && <Ink d={shape([[-46, -136 + up], [46, -136 + up], [50, -64 + up], [-50, -64 + up]], 16)} fill={bag} />}
      {wear !== "saree" && <><Limb p={[[-14, hip], [-15 - s, -6]]} c={wear === "skirt" ? sk : lo} w={15} /><Limb p={[[14, hip], [15 + s, -6]]} c={wear === "skirt" ? sk : lo} w={15} /><path d={`M${-26 - s} -3h20M${6 + s} -3h20`} stroke={C.ink} strokeWidth={13} strokeLinecap="round" /></>}
      {wear === "skirt" && <Ink d={shape([[-30, -74], [30, -74], [46, -32], [-46, -32]], 6)} fill={lo} off={2} />}
      {wear === "school" && <Ink d={shape([[-31, -74], [31, -74], [33, -34], [3, -34], [0, -46], [-3, -34], [-33, -34]], 5)} fill={lo} off={2} />}
      {wear === "saree" && <Ink d={shape([[-34, -150], [34, -150], [54, -4], [-54, -4]], 10)} fill={main} off={2} />}
      <Ink d={wear === "kurta" ? shape([[-34, hy + 40], [34, hy + 40], [48, -74], [-48, -74]], 12) : shape([[-30, hy + 40], [30, hy + 40], [36, wear === "shirt" ? -112 : -72 + up], [-36, wear === "shirt" ? -112 : -72 + up]], 12)} fill={wear === "saree" ? lo : main} off={2} />
      {wear === "saree" && <><Ink d={shape([[-36, -136], [24, hy + 40], [38, hy + 44], [36, -120], [-38, -102]], 8)} fill={main} off={1} /><path d={`M-34 -124L30 ${hy + 48}`} stroke={C.yellow} strokeWidth={5} /></>}
      {wear === "shirt" && <path d={`M-12 ${hy + 42}L0 ${hy + 60}L12 ${hy + 42}M0 ${hy + 60}V-152`} stroke={C.ink} strokeWidth={3.4} fill="none" />}
      {kid && !back && <path d={`M-7 ${hy + 46}h14l5 36l-12 11l-12 -11Z`} fill={C.red} stroke={C.ink} strokeWidth={3.4} strokeLinejoin="round" />}
      {back && bag && <><Ink d={shape([[-40, -134 + up], [40, -134 + up], [44, -62 + up], [-44, -62 + up]], 15)} fill={bag} /><path d={`M-24 ${-92 + up}H24V${-70 + up}H-24Z`} fill="none" stroke={C.ink} strokeWidth={3.6} /></>}
      <Arm p={move(l)} c={wear === "saree" ? lo : main} skin={sk} /><Arm p={move(r)} c={wear === "saree" ? lo : main} skin={sk} />
      {hair === "bun" && <circle cx={-look * 16} cy={hy - R - 8} r={19} fill={black} stroke={C.ink} strokeWidth={4} />}
      <Ink d={disc(0, hy, R, R - 1)} fill={back ? black : sk} off={0} streak={false} />
      {!back && <>
        {hair === "bob" ? <path d={`M${-R - 5} ${hy + 26}V${hy - 2}A${R + 5} ${R + 3} 0 0 1 ${R + 5} ${hy - 2}V${hy + 26}Q${R - 8} ${hy + 8} ${R - 10} ${hy - 12}Q0 ${hy - 20} ${-R + 10} ${hy - 12}Q${-R + 8} ${hy + 8} ${-R - 5} ${hy + 26}Z`} fill={black} />
          : hair === "crop" || hair === "grey" ? <path d={blob([[-R - 1, hy - 4], [-R + 2, hy - 30], [-14, hy - R - 7], [16, hy - R - 5], [R, hy - 26], [R, hy - 4], [R - 12, hy - 20], [8, hy - 22], [-16, hy - 18], [-R + 10, hy - 16]], 0.4)} fill={black} />
          : <path d={`M${-R - 2} ${hy + 2}A${R + 2} ${R + 2} 0 0 1 ${R + 2} ${hy + 2}Q${R - 10} ${hy - 18} 0 ${hy - 26}Q${-R + 10} ${hy - 18} ${-R - 2} ${hy + 2}Z`} fill={black} />}
        <g transform={`translate(${lx} ${eyes === "up" ? -5 : 0})`}>
          {eyes === "closed" ? <path d={`M-21 ${hy + 3}q7 7 14 0M7 ${hy + 3}q7 7 14 0`} stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" /> : <g fill={C.ink}><circle cx={-14} cy={hy + 3} r={5} /><circle cx={14} cy={hy + 3} r={5} /></g>}
          {glasses && <g fill="none" stroke={C.ink} strokeWidth={3}><circle cx={-14} cy={hy + 3} r={12} /><circle cx={14} cy={hy + 3} r={12} /><path d={`M-2 ${hy + 3}h4`} /></g>}
          {wear === "saree" && <circle cy={hy - 12} r={4} fill={C.red} />}
          <path d={`M-28 ${hy + 14}h9M19 ${hy + 14}h9`} stroke={shade(sk, -0.18)} strokeWidth={7} strokeLinecap="round" opacity={0.5} />
          {tash && <path d={`M-16 ${hy + 18}Q0 ${hy + 8} 16 ${hy + 18}Q0 ${hy + 21} -16 ${hy + 18}Z`} fill={black} />}
          {mouth === "smile" && <path d={`M-10 ${hy + 20}q10 10 20 0`} stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" />}
          {mouth === "flat" && <path d={`M-8 ${hy + 23}h16`} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />}
          {mouth === "big" && <path d={`M-13 ${hy + 16}h26q-2 17 -13 17t-13 -17Z`} fill="#9c2a34" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />}
          {mouth === "o" && <ellipse cy={hy + 23} rx={7} ry={9} fill="#9c2a34" stroke={C.ink} strokeWidth={3} />}
        </g>
      </>}
    </g>
  );
}
export const At = ({ x, y, s = 1, o, flip, ...p }: Look & { x: number; y: number; s?: number; o?: number; flip?: boolean }) => <G x={x} y={y} s={s} sx={flip ? -1 : undefined} o={o}><Person {...p} /></G>;
