import { memo } from "react";
import { G, Pen, W, knit } from "./wool";
import type { Yarn } from "./wool";
import type { P } from "./draw";

// Woollen people. Feet stand at 0,0. Grown-ups are about 320 high.
export type Look = {
  skin?: string; hair?: "bun" | "short" | "plait" | "bob" | "grey"; wear?: "coat" | "saree" | "kurti" | "shirt" | "shawl"; y?: Yarn; y2?: Yarn;
  l?: [P, P]; r?: [P, P]; eyes?: "open" | "closed" | "down"; mouth?: "smile" | "flat" | "o" | "big"; look?: number; bindi?: boolean; sit?: boolean; back?: boolean; scope?: boolean;
};
const SOLID: Record<Yarn, string> = { rust: W.rust, leaf: W.leaf, honey: W.honey, milk: W.milk, cocoa: W.cocoa2, sand: W.sand };
const DARK: Record<Yarn, string> = { rust: W.rustD, leaf: W.leafD, honey: W.honeyD, milk: "#dcc6a0", cocoa: W.night, sand: W.tan };

function Arm({ from, a, c, skin, w = 25 }: { from: P; a: [P, P]; c: string; skin: string; w?: number }) {
  const [e, h] = a;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${from}L${e}L${h}`} stroke="#000" strokeOpacity={0.13} strokeWidth={w} transform="translate(3 6)" />
      <circle cx={h[0]} cy={h[1]} r={w * 0.52} fill={skin} />
      <path d={`M${from}L${e}L${h[0] + (e[0] - h[0]) * 0.26} ${h[1] + (e[1] - h[1]) * 0.26}`} stroke={c} strokeWidth={w} />
    </g>
  );
}
export const Head = memo(function Head({ skin = W.skin1, hair = "bun", eyes = "open", mouth = "smile", look = 0, bindi, back }: Look) {
  const h = hair === "grey" ? W.grey : W.hair, x = look * 6;
  if (back) return <g><circle r={46} fill={h} />{hair === "bun" && <circle cy={-2} r={24} fill="#3a2722" />}{hair === "plait" && <path d="M-12 20Q0 90 -4 130Q0 144 8 130Q18 80 14 20Z" fill={h} />}</g>;
  return (
    <g>
      {hair === "bun" && <circle cx={30} cy={-36} r={21} fill={h} />}
      {hair === "plait" && <path d="M26 -10Q58 20 50 86Q46 104 38 88Q36 40 18 16Z" fill={h} />}
      {hair === "bob" && <path d="M-50 -4Q-56 -52 0 -54Q56 -52 50 -4Q54 34 38 42L-38 42Q-54 34 -50 -4Z" fill={h} />}
      <circle cx={2} cy={4} r={46} fill="#000" opacity={0.12} />
      <circle r={45} fill={skin} />
      {hair === "short" || hair === "grey" ? <path d="M-46 -2Q-50 -50 0 -52Q50 -50 46 -2Q38 -24 14 -28Q-20 -26 -46 -2Z" fill={h} /> : <path d="M-46 4Q-52 -48 0 -52Q52 -48 46 4Q34 -24 4 -34Q-28 -24 -46 4Z" fill={h} />}
      <circle cx={-24 + x} cy={16} r={8} fill={W.rust} opacity={0.28} /><circle cx={24 + x} cy={16} r={8} fill={W.rust} opacity={0.28} />
      {eyes === "open" && <><circle cx={-15 + x} cy={3} r={4.6} fill={W.ink} /><circle cx={15 + x} cy={3} r={4.6} fill={W.ink} /></>}
      {eyes === "closed" && <Pen d={`M${-22 + x} 3q7 7 14 0M${8 + x} 3q7 7 14 0`} w={3.4} />}
      {eyes === "down" && <Pen d={`M${-22 + x} 6q7 4 14 0M${8 + x} 6q7 4 14 0`} w={3.4} />}
      {mouth === "smile" && <Pen d={`M${-9 + x} 20q9 9 18 0`} w={3.4} />}
      {mouth === "flat" && <Pen d={`M${-7 + x} 23h14`} w={3.4} />}
      {mouth === "o" && <ellipse cx={x} cy={24} rx={5} ry={6} fill="#6b1f14" />}
      {mouth === "big" && <path d={`M${-11 + x} 17q11 3 22 0q-2 14 -11 14t-11 -14`} fill="#6b1f14" />}
      {bindi && <circle cx={x} cy={-13} r={3.6} fill={W.rustD} />}
    </g>
  );
});
export function Doll(k: Look) {
  const { skin = W.skin1, wear = "kurti", y = "rust", y2 = "cocoa", sit } = k;
  const l = k.l ?? [[-62, -140], [-52, -92]], r = k.r ?? [[62, -140], [52, -92]];
  const coat = wear === "coat", saree = wear === "saree", sleeve = coat ? "#f4ead6" : saree ? DARK[y] : SOLID[y];
  return (
    <g>
      {!sit && <><ellipse cx={0} cy={2} rx={62} ry={10} fill="#000" opacity={0.16} />
        {!saree && <path d="M-20 -80V-12M20 -80V-12" stroke={coat ? DARK.cocoa : DARK[y2]} strokeWidth={28} strokeLinecap="round" />}
        <path d="M-40 0Q-40 -18 -20 -18T-4 0ZM4 0Q4 -18 20 -18T40 0Z" fill={W.night2} /></>}
      {saree && <><path d="M-42 -120Q-58 -50 -60 -8H60Q58 -50 42 -120Z" fill={knit(y)} /><path d="M-60 -24H60V-8H-60Z" fill={knit(y2)} /></>}
      <rect x={-13} y={-212} width={26} height={28} rx={8} fill={skin} />
      <Arm from={[-42, -178]} a={l} c={sleeve} skin={skin} />
      {wear === "shirt" || wear === "shawl" ? <path d="M-54 -176Q-52 -200 -24 -202H24Q52 -200 54 -176L50 -78Q0 -66 -50 -78Z" fill={knit(y)} />
        : saree ? <path d="M-50 -176Q-48 -200 -22 -202H22Q48 -200 50 -176L44 -112Q0 -100 -44 -112Z" fill={SOLID[y2]} />
        : <path d="M-52 -176Q-50 -200 -24 -202H24Q50 -200 52 -176L58 -56Q0 -44 -58 -56Z" fill={coat ? knit(y) : knit(y)} />}
      {coat && !k.back && <><path d="M-52 -176Q-50 -200 -26 -202L-12 -130L-14 -46Q-40 -46 -66 -54Z" fill="#fbf3e3" /><path d="M52 -176Q50 -200 26 -202L12 -130L14 -46Q40 -46 66 -54Z" fill="#fbf3e3" /><path d="M-26 -202L-12 -130L-30 -150ZM26 -202L12 -130L30 -150Z" fill="#e6d8bd" /></>}
      {coat && k.back && <path d="M-52 -176Q-50 -200 -24 -202H24Q50 -200 52 -176L66 -54Q0 -40 -66 -54Z" fill="#fbf3e3" />}
      {coat && !k.back && k.scope !== false && <><Pen d="M-22 -200Q-26 -150 0 -142Q26 -150 22 -200M0 -142V-120" c={W.cocoa2} w={5} /><circle cy={-112} r={8} fill={W.honey} stroke={W.cocoa2} strokeWidth={4} /></>}
      {saree && !k.back && <path d="M24 -202Q50 -200 52 -176L-6 -108L-46 -104L-40 -132Q10 -150 24 -202Z" fill={knit(y)} />}
      {saree && k.back && <path d="M-10 -202H24Q52 -198 52 -172L46 -60H4Z" fill={knit(y)} />}
      <Arm from={[42, -178]} a={r} c={sleeve} skin={skin} />
      <G y={-248}><Head {...k} skin={skin} /></G>
      {wear === "shawl" && <path d="M-58 -170Q-62 -206 -20 -208Q0 -190 20 -208Q62 -206 58 -170L62 -100Q30 -120 0 -118T-62 -100Z" fill={knit(y2)} />}
    </g>
  );
}
/** A newborn, wrapped. Lies with the head to the left. About 170 long. */
export const Bundle = memo(function Bundle({ y = "honey", skin = W.skin3 }: { y?: Yarn; skin?: string }) {
  return (
    <g>
      <path d="M-70 -34Q-84 4 -58 34Q10 58 84 22Q104 0 84 -20Q10 -58 -70 -34Z" fill="#000" opacity={0.14} transform="translate(3 9)" />
      <path d="M-70 -34Q-84 4 -58 34Q10 58 84 22Q104 0 84 -20Q10 -58 -70 -34Z" fill={knit(y)} />
      <path d="M-34 -42Q0 -10 -28 42M-20 -44Q40 -10 92 6" fill="none" stroke="#000" strokeOpacity={0.16} strokeWidth={5} strokeLinecap="round" />
      <circle cx={-52} cy={-4} r={34} fill={skin} />
      <path d="M-72 22Q-96 0 -80 -28Q-62 -48 -38 -36Q-66 -30 -72 22Z" fill={knit("milk")} />
      <path d="M-58 -12q6 6 2 0" fill="none" /><Pen d="M-62 -10q2 7 9 6M-44 -16q4 6 10 2M-52 10q7 4 10 -3" w={3} />
      <circle cx={-34} cy={6} r={6} fill={W.rust} opacity={0.26} />
    </g>
  );
});
