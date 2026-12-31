import type { ReactNode } from "react";
import { C, S } from "./paint";
import { blob, cut, disc } from "./draw";
import type { P } from "./draw";

// People painted on a wall: flat colour, big folk eyes, white borders on the clothes. Feet at 0,0, about 380 high.
export type Hair = "bun" | "long" | "short" | "plait" | "greybun" | "grey" | "scarf";
export type Look = {
  skin?: string; hair?: Hair; wear?: "saree" | "kurta" | "shirt" | "coat"; top: string; low?: string; trim?: string;
  l?: [P, P]; r?: [P, P]; mouth?: "smile" | "o" | "flat"; look?: number; eyes?: "open" | "shut" | "down"; glasses?: boolean; bindi?: boolean; tash?: boolean; walk?: number; beard?: boolean; back?: ReactNode;
};
const HC = "#33201b", GR = "#b9b0a6";
const FACE = blob([[-36, -16], [-35, 12], [-21, 38], [0, 48], [21, 38], [35, 12], [36, -16], [20, -44], [-20, -44]], 0.3), SHADE = blob([[8, -46], [30, -34], [37, -10], [35, 14], [21, 38], [2, 48], [20, 26], [24, -6]], 0.3);
const TOPH = blob([[-39, 2], [-44, -24], [-28, -54], [0, -61], [28, -54], [44, -24], [39, 2], [28, -24], [0, -37], [-28, -24]], 0.4), CROP = blob([[-38, -8], [-43, -32], [-26, -56], [4, -61], [34, -51], [44, -28], [39, -4], [30, -26], [4, -32], [-30, -26]], 0.4);
export function Head({ skin = C.skin1, hair = "bun", mouth = "smile", look = 0, eyes = "open", glasses, bindi, tash, beard }: Partial<Look>) {
  const h = hair.startsWith("grey") ? GR : HC, e = look * 6;
  return (
    <>
      {(hair === "bun" || hair === "greybun") && <><S d={disc(-look * 26 || 24, -42, 24, 22, 9, 0.02)} c={h} /><circle cx={-look * 26 || 24} cy={-58} r={5} fill={C.chalk} /><circle cx={(-look * 26 || 24) + 12} cy={-54} r={5} fill={C.chalk} /></>}
      {hair === "long" && <S d={blob([[-44, -20], [-49, 26], [-44, 76], [-18, 84], [18, 84], [44, 76], [49, 26], [44, -20], [0, -60]], 0.5)} c={h} />}
      {hair === "plait" && <S d={blob([[20, -14], [44, 10], [52, 56], [46, 112], [36, 126], [28, 104], [28, 54], [12, 18]], 0.5)} c={h} />}
      {hair === "scarf" && <S d={blob([[-47, -14], [-54, 34], [-52, 80], [0, 96], [52, 80], [54, 34], [47, -14], [30, -56], [0, -67], [-30, -56]], 0.4)} c={C.rose} />}
      <circle cx={-36} cy={5} r={9} fill={skin} /><circle cx={36} cy={5} r={9} fill={skin} />
      <S d={FACE} c={skin} /><S d={SHADE} c={C.geruD} o={0.16} />
      {beard && <S d={blob([[-35, 8], [-28, 34], [0, 52], [28, 34], [35, 8], [20, 20], [0, 18], [-20, 20]], 0.4)} c={h} />}
      {hair === "scarf" ? <S d={blob([[-41, 8], [-47, -22], [-28, -57], [0, -66], [28, -57], [47, -22], [41, 8], [30, -24], [0, -40], [-30, -24]], 0.4)} c={C.rose} /> : <S d={hair === "short" || hair === "grey" ? CROP : TOPH} c={h} />}
      {eyes === "open" && [-15, 15].map((x) => <g key={x}><path d={`M${x + e - 11} 1Q${x + e} -9 ${x + e + 11} 1Q${x + e} 9 ${x + e - 11} 1Z`} fill="#fff" /><circle cx={x + e + look * 3} cy={0.5} r={4.9} fill={HC} /></g>)}
      {eyes !== "open" && <path d={eyes === "shut" ? `M${-25 + e} 1q10 8 20 0M${5 + e} 1q10 8 20 0` : `M${-25 + e} -1q10 9 20 0M${5 + e} -1q10 9 20 0`} fill="none" stroke={HC} strokeWidth={4} strokeLinecap="round" />}
      <path d={`M${-26 + e} -14q11 -8 21 -2M${5 + e} -16q11 -5 21 3`} fill="none" stroke={h === GR ? "#8b8178" : HC} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${2 + e * 1.4} 4q7 10 -4 12`} fill="none" stroke={C.geruD} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      {mouth === "smile" && <path d={`M${-13 + e} 25q13 13 26 0q-13 5 -26 0Z`} fill={beard ? C.rose : C.geruD} stroke={beard ? C.rose : C.geruD} strokeWidth={2.5} strokeLinejoin="round" />}
      {mouth === "o" && <ellipse cx={e} cy={30} rx={6} ry={7} fill={C.geruD} />}
      {mouth === "flat" && <path d={`M${-9 + e} 29h18`} stroke={C.geruD} strokeWidth={4} strokeLinecap="round" />}
      {tash && <path d={`M${e - 18} 22q9 -10 18 -3q9 -7 18 3q-10 3 -18 0q-8 3 -18 0`} fill={h} />}
      {bindi && <circle cx={e} cy={-18} r={4.4} fill={C.red} />}
      {glasses && <g fill="#fff" fillOpacity={0.22} stroke={C.ink} strokeWidth={3.2}><circle cx={-15 + e} cy={2} r={14.5} /><circle cx={15 + e} cy={2} r={14.5} /><path d={`M${-1 + e} 1h2`} /></g>}
    </>
  );
}
const mid = (a: P, b: P, q: number): P => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q];
function Arm({ from, arm, c, skin, trim, short }: { from: P; arm: [P, P]; c: string; skin: string; trim: string; short?: boolean }) {
  const [e, h] = arm, end = short ? mid(from, e, 0.72) : mid(e, h, 0.72);
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${from}L${e}L${h}`} stroke={skin} strokeWidth={18} /><circle cx={h[0]} cy={h[1]} r={13} fill={skin} /><path d={short ? `M${from}L${end}` : `M${from}L${e}L${end}`} stroke={c} strokeWidth={27} />{short ? <path d={`M${mid(from, e, 0.7)}L${end}`} stroke={trim} strokeWidth={27} strokeLinecap="butt" /> : <path d={`M${mid(e, h, 0.62)}L${end}`} stroke={trim} strokeWidth={27} strokeLinecap="butt" />}</g>;
}
const B = {
  shirt: cut([[-41, -258], [-14, -268], [14, -268], [41, -258], [46, -186], [44, -146], [-44, -146], [-46, -186]], 11, 0.6),
  kurta: cut([[-40, -258], [-14, -268], [14, -268], [40, -258], [45, -186], [58, -84], [-58, -84], [-45, -186]], 11, 0.6),
  coat: cut([[-44, -258], [-14, -268], [14, -268], [44, -258], [50, -176], [60, -66], [-60, -66], [-50, -176]], 11, 0.6),
  skirt: cut([[-38, -184], [38, -184], [54, -70], [66, -8], [-66, -8], [-54, -70]], 9, 0.6),
  pallu: cut([[10, -270], [44, -258], [50, -214], [8, -168], [-46, -142], [-46, -186]], 8, 0.5),
};
export function Person(k: Look & { children?: ReactNode }) {
  const { skin = C.skin1, top, low = C.dusk, trim = C.chalk, wear = "kurta", walk = 0 } = k, l = k.l ?? [[-62, -206], [-56, -150]] as [P, P], r = k.r ?? [[62, -206], [56, -150]] as [P, P];
  const sleeve = wear === "saree" ? low : top, w = walk * 24;
  return (
    <g>
      {k.back}
      {wear !== "saree" && <path d={`M-18 -150L${-18 - w} -12M18 -150L${18 + w} -12`} stroke={wear === "shirt" || wear === "coat" ? low : low} strokeWidth={30} strokeLinecap="round" />}
      <S d={disc(-22 - w, -6, 22, 8, 9, 0.01)} c={HC} /><S d={disc(22 + w, -6, 22, 8, 9, 0.01)} c={HC} />
      {wear === "saree" && <><S d={B.skirt} c={top} /><path d="M-66 -14H66M-62 -30H62" stroke={trim} strokeWidth={5} /><path d="M-22 -180Q-34 -90 -36 -34M2 -180Q0 -90 0 -34M24 -180Q34 -90 38 -34" fill="none" stroke={C.ink} strokeWidth={3} opacity={0.16} /></>}
      <path d="M0 -290V-256" stroke={skin} strokeWidth={26} />
      <Arm from={[-36, -244]} arm={l} c={sleeve} skin={skin} trim={trim} short={wear === "saree"} />
      {wear === "saree" ? <><S d={B.shirt} c={low} /><S d={B.pallu} c={top} /><path d="M44 -256L50 -216L10 -166L-45 -143" fill="none" stroke={trim} strokeWidth={7} strokeLinejoin="round" /></>
        : wear === "coat" ? <><S d={B.coat} c={C.white} /><path d="M0 -262V-70" stroke={C.skyD} strokeWidth={4} /><S d="M-15 -268L0 -226L15 -268Z" c={low} /><path d="M-24 -262q-4 44 10 52M24 -262q4 38 -4 48" fill="none" stroke={C.blueD} strokeWidth={5} strokeLinecap="round" /><circle cx={19} cy={-206} r={8} fill={C.blueD} /><path d="M18 -168h26v24h-26z" fill="none" stroke={C.skyD} strokeWidth={4} /></>
          : wear === "shirt" ? <><S d={B.shirt} c={top} /><path d="M0 -264V-150" stroke={trim} strokeWidth={4} /><S d="M-16 -270L0 -248L16 -270Z" c={skin} /></>
            : <><S d={B.kurta} c={top} /><path d="M-57 -92H57M-55 -106H55" stroke={trim} strokeWidth={5} /><S d="M-12 -270L0 -236L12 -270Z" c={skin} /><path d="M-13 -270L0 -234L13 -270" fill="none" stroke={trim} strokeWidth={5} strokeLinejoin="round" /></>}
      <S d="M20 -262L42 -256L46 -186L44 -150L26 -150Z" c={C.ink} o={0.08} />
      <Arm from={[36, -244]} arm={r} c={wear === "coat" ? C.white : sleeve} skin={skin} trim={wear === "coat" ? C.skyD : trim} short={wear === "saree"} />
      <g transform="translate(0 -322)"><Head {...k} /></g>
      {k.children}
    </g>
  );
}
// The same faces come back through the story. None of them is a real person.
export const cast = {
  asha: { top: C.blue, low: C.ochre, wear: "saree", hair: "bun", bindi: true, skin: C.skin1 } as Look,
  ravi: { top: C.lime, low: C.dusk, wear: "shirt", hair: "short", tash: true, skin: C.skin2 } as Look,
  nayi: { top: C.ochre, low: C.teal, trim: C.geru, wear: "kurta", hair: "plait", skin: C.skin3 } as Look,
  dadi: { top: C.chalk, low: C.teal, trim: C.teal, wear: "saree", hair: "greybun", glasses: true, skin: C.skin2 } as Look,
  doc: { top: C.white, low: C.blue, trim: C.skyD, wear: "coat", hair: "short", skin: C.skin1 } as Look,
  saath: { top: C.tealD, low: C.cream, trim: C.brassL, wear: "kurta", hair: "short", beard: true, skin: C.skin1 } as Look,
  nurse: { top: C.limeL, low: C.teal, trim: C.teal, wear: "kurta", hair: "bun", skin: C.skin4 } as Look,
};
