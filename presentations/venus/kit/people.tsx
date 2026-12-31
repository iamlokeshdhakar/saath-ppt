import type { ReactNode } from "react";
import { C, G, Pen } from "./base";
// Poster people: circles, trapezoids and one side in shade. Feet stand at 0,0. Grown-ups are about 330 high, children about 220.
export type XY = [number, number];
type Hair = "short" | "bun" | "plait" | "bob" | "cap" | "scarf" | "bald";
export type Look = { wear?: "saree" | "kurta" | "kurti" | "shirt" | "coat" | "scrubs" | "guard" | "frock" | "shawl"; top?: string; low?: string; trim?: string; skin?: string; hair?: Hair; hc?: string; l?: [XY, XY]; r?: [XY, XY]; mouth?: "smile" | "flat" | "o" | "big"; eyes?: "open" | "closed"; look?: number; back?: boolean; glasses?: boolean; bindi?: boolean; tash?: boolean; step?: number; front?: ReactNode };

export function Head({ skin = C.s1, hair = "short", hc = C.hair, mouth = "smile", eyes = "open", look = 0, back, glasses, bindi, tash, trim = C.star }: Look) {
  const e = look * 6, long = hair === "bun" || hair === "plait" || hair === "bob";
  if (back) return <g>{hair === "plait" && <path d="M-9 20L9 20L13 96L0 118L-13 96Z" fill={hc} />}<circle cx={-33} cy={6} r={8} fill={skin} /><circle cx={33} cy={6} r={8} fill={skin} /><circle r={36} fill={hair === "scarf" ? trim : hair === "bald" ? skin : hc} />{hair === "bun" && <circle cy={18} r={19} fill={hc} stroke="#ffffff" strokeOpacity={0.16} strokeWidth={3} />}{hair === "cap" && <path d="M-37 -2A37 37 0 0 1 37 -2Z" fill={trim} />}{hair === "short" && <path d="M-30 20A36 36 0 0 0 30 20L20 34H-20Z" fill={skin} />}</g>;
  return (
    <g>
      {hair === "bun" && <circle cx={26} cy={-28} r={18} fill={hc} />}{hair === "plait" && <path d="M20 -8L40 2L42 78L31 98L22 78Z" fill={hc} />}{hair === "bob" && <path d="M-39 0A39 39 0 0 1 39 0V28H-39Z" fill={hc} />}{hair === "scarf" && <path d="M-42 -2A42 42 0 0 1 42 -2L48 56H-48Z" fill={trim} />}
      <circle cx={-34} cy={6} r={7.5} fill={skin} /><circle cx={34} cy={6} r={7.5} fill={skin} />
      <circle r={35} fill={skin} /><path d="M0 -35A35 35 0 0 1 0 35A52 52 0 0 0 0 -35Z" fill="#0a2033" opacity={0.13} />
      {hair === "short" && <path d="M-36 -4A36 36 0 0 1 36 -4Q30 -20 8 -20Q-20 -20 -36 -4Z" fill={hc} />}
      {long && <path d="M-37 6A37 37 0 0 1 37 6Q30 -14 2 -26Q-28 -16 -37 6Z" fill={hc} />}
      {hair === "scarf" && <path d="M-38 4A38 38 0 0 1 38 4Q28 -20 0 -22Q-28 -20 -38 4Z" fill={trim} />}
      {hair === "cap" && <><path d="M-38 -10A38 34 0 0 1 38 -10Z" fill={trim} /><path d={`M${-34 + e} -12H${44 + e}L${36 + e} -4H${-26 + e}Z`} fill={C.ink} /></>}
      {eyes === "open" ? <><circle cx={-12 + e} cy={4} r={3.6} fill={C.ink} /><circle cx={12 + e} cy={4} r={3.6} fill={C.ink} /></> : <Pen d={`M${-17 + e} 4q5 5 10 0M${7 + e} 4q5 5 10 0`} w={2.8} />}
      {mouth === "smile" && <Pen d={`M${-8 + e} 17q8 8 16 0`} w={3} />}{mouth === "flat" && <Pen d={`M${-7 + e} 19h14`} w={3} />}{mouth === "o" && <circle cx={e} cy={19} r={5} fill="#6d1f22" />}{mouth === "big" && <path d={`M${-10 + e} 14h20a10 10 0 0 1 -20 0Z`} fill="#6d1f22" />}
      {tash && <path d={`M${-13 + e} 14q6 -7 13 -2q7 -5 13 2q-7 3 -13 0q-6 3 -13 0Z`} fill={hc} />}{bindi && <circle cx={e} cy={-9} r={3} fill="#d8343a" />}
      {glasses && <g fill="none" stroke={C.ink} strokeWidth={2.6}><circle cx={-12 + e} cy={4} r={10} /><circle cx={12 + e} cy={4} r={10} /><path d={`M${-2 + e} 4h4`} /></g>}
    </g>
  );
}
const Arm = ({ from, a, sleeve, skin, w = 19, short }: { from: XY; a: [XY, XY]; sleeve: string; skin: string; w?: number; short?: boolean }) => { const [e, h] = a, m: XY = short ? [from[0] + (e[0] - from[0]) * 0.75, from[1] + (e[1] - from[1]) * 0.75] : [e[0] + (h[0] - e[0]) * 0.72, e[1] + (h[1] - e[1]) * 0.72]; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${from}L${e}L${h}`} stroke={skin} strokeWidth={w * 0.76} /><circle cx={h[0]} cy={h[1]} r={w * 0.54} fill={skin} /><path d={short ? `M${from}L${m}` : `M${from}L${e}L${m}`} stroke={sleeve} strokeWidth={w} /></g>; };

export function Adult(k: Look) {
  const { wear = "kurta", top = C.green, low = C.ink, trim = C.star, skin = C.s1, step = 0 } = k;
  const l = k.l ?? [[-48, -182], [-42, -136]], r = k.r ?? [[48, -182], [42, -136]];
  const saree = wear === "saree" || wear === "shawl", coat = wear === "coat", sleeve = coat ? C.white : saree ? low : top;
  const body = saree ? "M-28 -240H28L56 -6H-56Z" : wear === "kurti" || wear === "kurta" ? "M-31 -240H31L46 -84H-46Z" : coat ? "M-34 -240H34L46 -92H-46Z" : "M-33 -240H33L37 -138H-37Z";
  const shade = saree ? "M8 -240H28L56 -6H20Z" : wear === "kurti" || wear === "kurta" ? "M10 -240H31L46 -84H16Z" : coat ? "M12 -240H34L46 -92H18Z" : "M12 -240H33L37 -138H14Z";
  return (
    <g>
      {!saree && <g><path d={`M-26 -150H-1L${-6 - step * 20} -10H${-30 - step * 20}Z`} fill={low} /><path d={`M1 -150H26L${30 + step * 20} -10H${6 + step * 20}Z`} fill={low} /></g>}
      <path d={`M${-36 - step * 20} -8a17 9 0 0 1 32 0v8h-32Z`} fill={C.ink} /><path d={`M${4 + step * 20} -8a17 9 0 0 1 32 0v8h-32Z`} fill={C.ink} />
      <rect x={-10} y={-264} width={20} height={32} fill={skin} /><rect x={-10} y={-252} width={20} height={12} fill={C.ink} opacity={0.16} />
      <Arm from={[-28, -226]} a={l} sleeve={sleeve} skin={skin} short={saree || wear === "scrubs"} />
      <path d={body} fill={coat ? C.white : top} strokeLinejoin="round" stroke={coat ? C.white : top} strokeWidth={8} />
      {saree && <><path d="M-28 -240H28L34 -168H-34Z" fill={low} stroke={low} strokeWidth={8} strokeLinejoin="round" /><path d="M30 -244L-40 -150L-46 -110L38 -196Z" fill={top} /><path d="M30 -244L38 -240L38 -196L-46 -110L-48 -122L28 -204Z" fill={trim} /><path d="M-56 -22H56L58 -4H-58Z" fill={trim} /></>}
      {wear === "shawl" && <path d="M-44 -236L44 -236L52 -130L0 -104L-52 -130Z" fill={trim} />}
      {coat && <><path d="M-13 -244H13L9 -96H-9Z" fill={top} /><path d="M-13 -244L-4 -176L-20 -204ZM13 -244L4 -176L20 -204Z" fill={C.wall2} /><Pen d="M-17 -240Q-22 -196 -2 -190Q18 -196 17 -240" w={4} /><circle cx={-2} cy={-186} r={7} fill={C.green} /></>}
      {wear === "shirt" && <path d="M-14 -246L0 -222L14 -246Z" fill={trim} />}{wear === "scrubs" && <path d="M-14 -246L0 -214L14 -246Z" fill={skin} />}
      {(wear === "kurta" || wear === "kurti") && <Pen d="M0 -240V-196" c={trim} w={5} />}
      {wear === "guard" && <><path d="M-38 -152H38V-138H-38Z" fill={C.ink} /><path d="M-22 -214H-6V-202H-22Z" fill={trim} /></>}
      <path d={shade} fill={C.ink} opacity={0.13} />
      <Arm from={[28, -226]} a={r} sleeve={sleeve} skin={skin} short={saree || wear === "scrubs"} />
      <G y={-292}><Head {...k} /></G>{k.front}
    </g>
  );
}
export function Kid(k: Look) {
  const { top = C.coral, low = C.ink, skin = C.s2, wear = "shirt", step = 0 } = k, l = k.l ?? [[-34, -106], [-30, -74]], r = k.r ?? [[34, -106], [30, -74]];
  return <g><path d={`M${-18 - step * 12} -60H-3L${-4 - step * 12} -8H${-20 - step * 12}Z`} fill={wear === "frock" ? skin : low} /><path d={`M3 -60H${18 + step * 12}L${20 + step * 12} -8H${4 + step * 12}Z`} fill={wear === "frock" ? skin : low} /><path d={`M${-26 - step * 12} -6a13 8 0 0 1 25 0v6h-25Z`} fill={C.ink} /><path d={`M${1 + step * 12} -6a13 8 0 0 1 25 0v6h-25Z`} fill={C.ink} /><rect x={-8} y={-158} width={16} height={20} fill={skin} /><Arm from={[-20, -132]} a={l} sleeve={top} skin={skin} w={16} short /><path d={wear === "frock" ? "M-20 -142H20L40 -44H-40Z" : "M-24 -142H24L27 -56H-27Z"} fill={top} stroke={top} strokeWidth={6} strokeLinejoin="round" /><Arm from={[20, -132]} a={r} sleeve={top} skin={skin} w={16} short /><G y={-184} s={0.92}><Head {...k} skin={skin} /></G></g>;
}
