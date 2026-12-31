import type { ReactNode } from "react";
import { C, G } from "./sign";
import { poly } from "./draw";
import type { P } from "./draw";

// People drawn like the figures on signs, but with their own clothes. Feet at 0,0. About 210 high.
export type Hair = "short" | "bun" | "plait" | "long" | "grey" | "greybun" | "bald" | "cap" | "scarf" | "kid";
export type Look = { top?: string; low?: string; skin?: string; hair?: Hair; wear?: "shirt" | "kurta" | "saree" | "scrubs" | "coat" | "frock"; trim?: string; l?: [P, P]; r?: [P, P]; look?: number; mouth?: "smile" | "flat" | "o" | "sad" | "none"; tash?: boolean; glasses?: boolean; walk?: number; bag?: string; sit?: boolean; bindi?: boolean };
const arm = (from: P, a: [P, P], c: string, skin: string, w: number, long: boolean) => {
  const [e, h] = a, k = 0.6, m: P = [e[0] + (h[0] - e[0]) * k, e[1] + (h[1] - e[1]) * k];
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${from}L${e}L${h}`} stroke={skin} strokeWidth={w * 0.74} /><circle cx={h[0]} cy={h[1]} r={w * 0.47} fill={skin} /><path d={long ? `M${from}L${e}L${m}` : `M${from}L${e}`} stroke={c} strokeWidth={w} /></g>;
};
export function Head({ skin = C.s1, hair = "short", look = 0, mouth = "smile", tash, glasses, bindi }: Partial<Look>) {
  const e = look * 6, h = hair.startsWith("grey") ? C.grey : C.hair;
  return (
    <g>
      {(hair === "bun" || hair === "greybun") && <circle cx={-look * 15 - (look ? 0 : 14)} cy={-19} r={12} fill={h} />}
      {hair === "long" && <path d="M-27 -4Q-30 -30 0 -30Q30 -30 27 -4L30 34H-30Z" fill={h} />}
      {hair === "plait" && <path d={`M${-look * 18 - 7} 0h14l4 58q-11 14 -22 0Z`} fill={h} />}
      {hair === "scarf" && <path d="M-31 2Q-32 -32 0 -32Q32 -32 31 2L38 46H-38Z" fill={C.teal} />}
      <ellipse cx={0} cy={2} rx={24} ry={27} fill={skin} />
      {hair === "scarf" ? <path d="M-28 6Q-28 -30 0 -30Q28 -30 28 6Q24 -16 0 -17Q-24 -16 -28 6Z" fill={C.teal} />
        : hair === "cap" ? <path d="M-26 -8Q-24 -34 0 -34Q24 -34 26 -8Q0 -16 -26 -8Z" fill={C.teal} />
        : hair === "bald" ? <path d="M-25 -2q-4 10 0 16M25 -2q4 10 0 16" stroke={C.grey} strokeWidth={6} strokeLinecap="round" fill="none" />
        : <path d={hair === "short" || hair === "grey" || hair === "kid" ? `M-26 2Q-32 -31 0 -31Q32 -31 26 2Q24 -12 ${10 + e} -14Q-14 -10 -26 2Z` : `M-26 8Q-32 -31 0 -31Q32 -31 26 8Q22 -10 0 -18Q-22 -10 -26 8Z`} fill={h} />}
      <circle cx={-8 + e} cy={3} r={2.8} fill={C.ink} /><circle cx={9 + e} cy={3} r={2.8} fill={C.ink} />
      {glasses && <g fill="none" stroke={C.ink} strokeWidth={2.4}><circle cx={-8 + e} cy={3} r={7.4} /><circle cx={9 + e} cy={3} r={7.4} /></g>}
      {bindi && <circle cx={0.5 + e} cy={-7} r={2.4} fill={C.red} />}
      {tash && <path d={`M${-8 + e} 14q8.500 -7 17 0`} stroke={h} strokeWidth={4.500} strokeLinecap="round" fill="none" />}
      {mouth === "smile" && <path d={`M${-6 + e} ${tash ? 18 : 14}q6.500 6 13 0`} stroke={C.ink} strokeWidth={2.600} strokeLinecap="round" fill="none" />}
      {mouth === "flat" && <path d={`M${-5 + e} ${tash ? 19 : 16}h11`} stroke={C.ink} strokeWidth={2.600} strokeLinecap="round" fill="none" />}
      {mouth === "sad" && <path d={`M${-6 + e} 18q6.500 -6 13 0`} stroke={C.ink} strokeWidth={2.600} strokeLinecap="round" fill="none" />}
      {mouth === "o" && <ellipse cx={0.5 + e} cy={17} rx={3.4} ry={4.2} fill={C.ink} />}
    </g>
  );
}
const TORSO = poly([[-30, -146], [30, -146], [27, -74], [-27, -74]], 13), KURTA = poly([[-30, -146], [30, -146], [30, -90], [38, -40], [-38, -40], [-30, -90]], 11), COAT = poly([[-33, -147], [33, -147], [38, -50], [-38, -50]], 12), SAREE = poly([[-26, -92], [26, -92], [40, -4], [-40, -4]], 8), FROCK = poly([[-24, -146], [24, -146], [40, -62], [-40, -62]], 10);
export function Person(k: Look & { children?: ReactNode }) {
  const { top = C.blue, low = C.slateD, skin = C.s1, wear = "shirt", trim = C.warm, walk = 0, sit } = k;
  const l = k.l ?? [[-42, -112], [-36, -78]], r = k.r ?? [[42, -112], [36, -78]], long = wear === "kurta" || wear === "coat", sleeve = wear === "saree" ? low : wear === "coat" ? C.white : top;
  return (
    <g>
      {sit ? <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-12 -72L36 -70L38 -12" stroke={low} strokeWidth={21} /><path d="M32 -5h22" stroke={C.ink} strokeWidth={11} /></g>
        : wear === "saree" ? <><path d={SAREE} fill={top} /><path d="M-38 -14H38" stroke={trim} strokeWidth={8} /></>
        : <g fill="none" strokeLinecap="round"><path d={`M-13 -84L${-14 - walk * 16} -12`} stroke={wear === "frock" ? skin : low} strokeWidth={wear === "frock" ? 12 : 21} /><path d={`M13 -84L${14 + walk * 16} -12`} stroke={wear === "frock" ? skin : low} strokeWidth={wear === "frock" ? 12 : 21} /><path d={`M${-16 - walk * 16} -5h${10}M${12 + walk * 16} -5h10`} stroke={C.ink} strokeWidth={11} /></g>}
      <path d="M0 -162V-140" stroke={skin} strokeWidth={17} />
      {arm([-24, -134], l, sleeve, skin, 18, long)}
      <path d={wear === "kurta" ? KURTA : wear === "frock" ? FROCK : TORSO} fill={wear === "saree" ? low : top} />
      {wear === "saree" && <><path d={poly([[4, -147], [29, -146], [30, -120], [-4, -84], [-28, -82], [-28, -100]], 7)} fill={top} /><path d="M28 -124L-6 -86" stroke={trim} strokeWidth={5} /></>}
      {wear === "kurta" && <path d="M0 -146V-112" stroke={trim} strokeWidth={5} strokeLinecap="round" />}
      {wear === "scrubs" && <path d="M-10 -147L0 -130L10 -147Z" fill={skin} />}
      {wear === "shirt" && <path d="M-9 -147L0 -136L9 -147" stroke={C.white} strokeWidth={5} fill="none" strokeLinejoin="round" />}
      {wear === "coat" && <><path d={COAT} fill={C.white} /><path d={poly([[-9, -147], [9, -147], [0, -112]])} fill={top} /><path d="M0 -112V-52" stroke={C.shade} strokeWidth={3} /></>}
      {k.bag && <><path d="M-22 -140L26 -84" stroke={k.bag} strokeWidth={6} /><rect x={14} y={-92} width={36} height={32} rx={6} fill={k.bag} /></>}
      {arm([24, -134], r, sleeve, skin, 18, long)}
      <G y={-180}><Head {...k} skin={skin} /></G>
      {k.children}
    </g>
  );
}
/** The person from Saath: always in the hospital board's blue, with a notebook. */
export const Us = (k: Look) => <Person top={C.blue} low={C.ink} wear="kurta" trim={C.warm} hair="plait" skin={C.s1} l={[[-44, -112], [-14, -100]]} {...k}><g><rect x={-32} y={-122} width={40} height={46} rx={4} fill={C.warm2} transform="rotate(-8 -12 -100)" /></g></Person>;
export const Nurse = (k: Look) => <Person top={C.teal} low={C.teal} wear="scrubs" hair="bun" skin={C.s2} {...k} />;
export const Doc = (k: Look) => <Person top={C.blueL} low={C.slateD} wear="coat" hair="short" skin={C.s3} {...k} />;
