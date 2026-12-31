import type { ReactNode } from "react";
import { C, G, HEAD, NIGHT, SANS, Star, Words } from "./base";
import { Head } from "./people";
import { Label, icons } from "./things";
import { STILL, sway } from "./draw";

// Every sample is 300 wide and 400 high, drawn from its middle. Blank lines are for the hospital to fill.
function Frame({ id, bg, title, ink = C.paper, children }: { id: string; bg: string; title: string[]; ink?: string; children: ReactNode }) {
  return (
    <g>
      <rect x={-144} y={-192} width={300} height={400} rx={18} fill={C.night0} opacity={0.35} /><defs><clipPath id={id}><rect x={-150} y={-200} width={300} height={400} rx={18} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><rect x={-150} y={-200} width={300} height={400} fill={bg} />{children}
        <Words x={-128} y={-152} size={31} c={ink} lh={1.12} font={HEAD}>{title}</Words>
        <rect x={-150} y={152} width={300} height={48} fill={C.paper} /><Label x={-128} y={182} size={18} a="start" c={C.ink}>Venus Hospital</Label><rect x={62} y={163} width={70} height={26} rx={13} fill={C.green} /><Label x={97} y={181} size={14}>Sample</Label></g>
    </g>
  );
}
const Blank = ({ x, y, w, c = "#ffffff" }: { x: number; y: number; w: number; c?: string }) => <rect x={x} y={y} width={w} height={5} rx={2.5} fill={c} opacity={0.75} />;
export const cards: ((id: string, t?: number) => ReactNode)[] = [
  (id, t = STILL) => <Frame id={id} bg={NIGHT[1]} title={["One number.", "Day and night."]}><circle cy={24} r={154} fill="#0f3049" /><circle cy={24} r={96} fill="#17496c" /><G y={24}><Star t={t} s={0.95} glow={2} /><circle r={36} fill={C.paper} /><G s={0.72 + sway(t, 1.2, 0.03)} r={sway(t, 0.9, 5)}>{icons.phone}</G></G><Blank x={-90} y={132} w={180} c={C.star} /></Frame>,
  (id, t = STILL) => <Frame id={id} bg="#17695a" title={["Who mops the", "floor at 4 AM?"]}><rect x={-150} y={92} width={300} height={70} fill="#a9dcc8" />{[-110, -30, 50, 130].map((x) => <path key={x} d={`M${x} 92L${x * 1.5} 160`} stroke="#7fc4ab" strokeWidth={3} />)}
    <G x={-26 + sway(t, 3, 8)} y={138}><path d="M-22 -118H22L36 -4H-36Z" fill={C.star} stroke={C.star} strokeWidth={6} strokeLinejoin="round" /><path d="M8 -118H22L36 -4H14Z" fill={C.ink} opacity={0.12} /><rect x={-7} y={-136} width={14} height={16} fill={C.s2} /><G y={-158} s={0.72}><Head hair="bun" skin={C.s2} look={0.6} /></G><g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M96 10L46 -112" stroke="#0a4a42" strokeWidth={7} /><path d="M20 -106L58 -84L74 -44" stroke={C.s2} strokeWidth={11} /><path d="M20 -106L44 -92" stroke={C.star} strokeWidth={14} /></g><path d="M74 6H122L128 18H68Z" fill={C.paper} /></G></Frame>,
  (id, t = STILL) => <Frame id={id} bg={C.blue} title={["OPD, or", "emergency?"]}><G y={36}><circle r={92} fill={C.night0} /><circle r={78} fill="none" stroke={C.star} strokeWidth={20} /><circle r={50} fill="none" stroke="#1a4d70" strokeWidth={20} /><path d="M47 17A50 50 0 0 1 -47 17" fill="none" stroke={C.glass2} strokeWidth={20} strokeLinecap="round" /><circle r={32} fill={C.paper} /><G r={40 + sway(t, 5, 26)}><path d="M0 5L-4 0L0 -26L4 0Z" fill={C.coral} /></G></G></Frame>,
  (id) => <Frame id={id} bg={C.coral} title={["Which doctor", "is here today?"]}><rect x={-126} y={-84} width={252} height={218} rx={12} fill={C.paper} />{([["short", C.s1], ["bun", C.s3], ["short", C.s2]] as const).map(([h, s], i) => <G key={i} y={-50 + i * 70}><G x={-90} s={0.56}><Head hair={h} skin={s} glasses={i === 2} /></G><rect x={-56} y={-16} width={[140, 118, 150][i]} height={9} rx={4.5} fill={C.ink} opacity={0.75} /><rect x={-56} y={2} width={108} height={7} rx={3.5} fill={C.ink} opacity={0.35} /><circle cx={104} cy={-4} r={9} fill={i === 1 ? C.wall2 : C.green} /></G>)}</Frame>,
];
void SANS;
