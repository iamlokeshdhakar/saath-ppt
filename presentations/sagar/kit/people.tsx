import { C, G, Ink, Pen } from "./print";
import { blob, box, cut, disc } from "./draw";
import type { P } from "./draw";

// Printed people. Feet stand at 0,0. Grown-ups are about 330 high, children about 220.
export type Look = {
  skin?: string; hair?: "bun" | "plait" | "short" | "crop" | "bob" | "plaits" | "grey" | "greybun"; top?: string; low?: string; trim?: string; pat?: string; wear?: "saree" | "kurta" | "shirt" | "uniform" | "frock";
  l?: [P, P]; r?: [P, P]; eyes?: "open" | "closed" | "down"; mouth?: "smile" | "big" | "o" | "flat" | "sad"; look?: number; back?: boolean; bindi?: boolean; glasses?: boolean; tash?: boolean; walk?: number; kneel?: boolean; bag?: string; legs?: "skirt" | "pants"; tilt?: number;
};
const Limb = ({ from, arm, sleeve, skin, w, long }: { from: P; arm: [P, P]; sleeve: string; skin: string; w: number; long?: boolean }) => {
  const [e, h] = arm, k = 0.8, cuff: P = [from[0] + (e[0] - from[0]) * k, from[1] + (e[1] - from[1]) * k], bend = `M${from}L${e}L${h}`;
  return <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <circle cx={h[0]} cy={h[1]} r={w * 0.62} fill={skin} stroke={C.ink} strokeWidth={4.5} />
    <path d={bend} stroke={C.ink} strokeWidth={w + 9} /><path d={bend} stroke={long ? sleeve : skin} strokeWidth={w} /><circle cx={h[0]} cy={h[1]} r={w * 0.62 - 2} fill={skin} />
    {!long && <><path d={`M${from}L${cuff}`} stroke={C.ink} strokeWidth={w + 15} strokeLinecap="butt" /><path d={`M${from}L${cuff}`} stroke={sleeve} strokeWidth={w + 6} strokeLinecap="butt" /><circle cx={from[0]} cy={from[1]} r={(w + 6) / 2} fill={sleeve} /></>}
  </g>;
};
const F = {
  face: blob([[-31, -14], [-30, 12], [-19, 32], [0, 40], [19, 32], [30, 12], [31, -14], [17, -38], [-17, -38]], 0.4),
  cap: blob([[-35, 2], [-39, -22], [-27, -45], [0, -53], [27, -45], [39, -22], [35, 2], [29, -14], [10, -30], [-6, -30], [-27, -14]], 0.4),
  crop: blob([[-35, -6], [-38, -26], [-25, -46], [2, -52], [28, -45], [39, -24], [35, -6], [28, -20], [10, -27], [-12, -23], [-29, -17]], 0.4),
  back: blob([[-34, 8], [-39, -18], [-27, -45], [0, -53], [27, -45], [39, -18], [34, 8], [20, 30], [0, 35], [-20, 30]], 0.4),
  bob: blob([[-37, -20], [-43, 14], [-32, 36], [0, 26], [32, 36], [43, 14], [37, -20], [0, -50]], 0.4),
};
export function Head({ skin = C.skin1, hair = "bun", eyes = "open", mouth = "smile", look = 0, back, bindi, glasses, tash }: Look) {
  const grey = hair.startsWith("grey"), c = grey ? C.grey : C.hair, x = look * 6;
  const plait = (s: number, k = 1) => <G sx={s * k} sy={k}><Ink d={blob([[24, 2], [44, 14], [48, 42], [40, 68], [31, 44], [24, 22]], 0.4)} fill={c} off={0} w={4} /><Ink d={cut([[28, 60], [52, 56], [47, 76], [39, 67], [28, 80]], 3, 0.4)} fill={C.white} off={0} w={3.5} /></G>;
  if (back) return <g>{hair === "plaits" && <>{plait(1)}{plait(-1)}</>}<path d={disc(-33, 2, 7, 10)} fill={skin} stroke={C.ink} strokeWidth={4} /><path d={disc(33, 2, 7, 10)} fill={skin} stroke={C.ink} strokeWidth={4} /><Ink d={F.back} fill={c} off={0} w={4} /><Pen d="M-22 -30Q0 -46 22 -30M-28 -12Q0 -30 28 -12" c={grey ? C.ink : C.foam} w={2.4} o={0.5} />
    {(hair === "bun" || hair === "greybun") && <><Ink d={disc(0, 10, 25, 21)} fill={c} off={0} line={grey ? C.ink : C.foam} w={2.6} /><circle cx={0} cy={10} r={9} fill={C.sun} /></>}{hair === "plait" && <Ink d={blob([[-12, 14], [12, 14], [15, 66], [8, 128], [0, 142], [-8, 128], [-15, 66]], 0.4)} fill={c} off={0} line={C.foam} w={2.4} />}</g>;
  return (
    <g>
      {hair === "bun" || hair === "greybun" ? <Ink d={disc(26, -32, 22, 20)} fill={c} off={0} w={4} /> : hair === "plait" ? <Ink d={blob([[14, -8], [38, 10], [44, 50], [40, 92], [31, 116], [24, 90], [20, 46], [6, 14]], 0.4)} fill={c} off={0} w={4} /> : hair === "plaits" ? <>{plait(1)}{plait(-1)}</> : hair === "bob" ? <Ink d={F.bob} fill={c} off={0} w={4} /> : null}
      <path d={disc(-32, 4, 7, 10)} fill={skin} stroke={C.ink} strokeWidth={4} /><path d={disc(32, 4, 7, 10)} fill={skin} stroke={C.ink} strokeWidth={4} />
      <Ink d={F.face} fill={skin} off={0} w={4.5} />
      <circle cx={-19 + x} cy={17} r={7} fill={C.coral} opacity={0.4} /><circle cx={19 + x} cy={17} r={7} fill={C.coral} opacity={0.4} />
      <path d={hair === "short" || hair === "crop" || hair === "grey" ? F.crop : F.cap} fill={c} stroke={C.ink} strokeWidth={3} /><Pen d="M-20 -38Q0 -48 20 -38" c={grey ? C.ink : C.foam} w={2.4} o={0.45} />
      {eyes === "open" && [-13, 13].map((e) => <G key={e} x={e + x} y={1}><path d="M-9 0Q0 -9 9 0Q0 7 -9 0Z" fill={C.white} stroke={C.ink} strokeWidth={2.6} /><circle cx={look * 2} cy={-0.5} r={4} fill={C.ink} /></G>)}
      {eyes === "closed" && <Pen d={`M${-21 + x} 0q8 7 16 0M${5 + x} 0q8 7 16 0`} w={3.2} />}
      {eyes === "down" && <Pen d={`M${-21 + x} -1q8 8 16 0M${5 + x} -1q8 8 16 0M${-13 + x} 5v4M${13 + x} 5v4`} w={3} />}
      <Pen d={`M${-22 + x} -13q8 -6 16 -1M${6 + x} -14q8 -5 16 1`} w={3.4} c={grey ? "#7b8494" : C.ink} /><Pen d={`M${1 + x * 1.2} 2q6 9 -2 11`} w={2.6} o={0.75} />
      {mouth === "smile" && <Pen d={`M${-9 + x} 22q9 9 18 0`} w={3.4} />}{mouth === "big" && <path d={`M${-12 + x} 20q12 3 24 0q-2 14 -12 14t-12 -14Z`} fill={C.wine} stroke={C.ink} strokeWidth={3} />}{mouth === "o" && <ellipse cx={x} cy={25} rx={5} ry={6} fill={C.wine} stroke={C.ink} strokeWidth={2.6} />}{mouth === "flat" && <Pen d={`M${-8 + x} 25h15`} w={3.4} />}{mouth === "sad" && <Pen d={`M${-9 + x} 28q9 -9 18 0`} w={3.4} />}
      {tash && <path d={`M${x - 16} 19q8 -9 16 -3q8 -6 16 3q-9 3 -16 0q-7 3 -16 0`} fill={c} stroke={C.ink} strokeWidth={2} />}{bindi && <circle cx={x} cy={-17} r={3.8} fill={C.maroon} />}
      {glasses && <g fill="none" stroke={C.ink} strokeWidth={3}><circle cx={-13 + x} cy={1} r={11.5} /><circle cx={13 + x} cy={1} r={11.5} /></g>}
    </g>
  );
}
const D = {
  low: cut([[-34, -172], [34, -172], [54, -70], [62, -8], [-60, -8], [-52, -70]], 12), hem: cut([[-59, -30], [60, -30], [62, -8], [-60, -8]], 3, 0.5),
  torso: blob([[-28, -244], [0, -250], [28, -244], [43, -224], [38, -188], [35, -156], [0, -150], [-35, -156], [-38, -188], [-43, -224]], 0.4), pallu: cut([[10, -248], [42, -240], [48, -206], [16, -160], [-38, -140], [-38, -176]], 7), tail: cut([[30, -238], [52, -224], [70, -130], [66, -60], [40, -66], [38, -150]], 8),
  sit: blob([[-40, -76], [36, -78], [92, -44], [104, -8], [60, 0], [-70, 0], [-96, -14], [-74, -48]], 1),
  kurta: cut([[-36, -236], [-14, -248], [14, -248], [36, -236], [40, -170], [50, -78], [-50, -78], [-40, -170]], 9), shirt: cut([[-37, -238], [-14, -248], [14, -248], [37, -238], [41, -170], [39, -136], [-39, -136], [-41, -170]], 8),
  kid: cut([[-30, -142], [-11, -151], [11, -151], [30, -142], [34, -106], [34, -76], [-34, -76], [-34, -106]], 8), frock: cut([[-28, -142], [-11, -151], [11, -151], [28, -142], [30, -108], [50, -44], [-50, -44], [-30, -108]], 8), skirt: cut([[-33, -84], [33, -84], [46, -40], [-46, -40]], 6),
  bag: cut([[-42, -150], [42, -150], [47, -80], [-47, -80]], 13), pocket: cut([[-30, -116], [30, -116], [32, -88], [-32, -88]], 6),
};
const shoe = (x: number, w = 17) => <path d={disc(x, -5, w, 8)} fill={C.ink} />;
export function Adult(k: Look) {
  const { skin = C.skin1, top = C.maroon, low = C.sun, trim = C.sun, wear = "saree", walk = 0, pat, kneel } = k, saree = wear === "saree";
  const l = k.l ?? [[-54, -188], [-42, -138]], r = k.r ?? [[54, -188], [42, -138]], dy = kneel ? 92 : 0;
  return (
    <g>
      {kneel ? <Ink d={D.sit} fill={saree ? top : low} pat={saree ? pat : undefined} /> : saree ? <>{shoe(-20)}{shoe(22)}{!k.back && <Ink d={D.tail} fill={top} pat={pat} />}<Ink d={D.low} fill={top} pat={pat} /><path d={D.hem} fill={trim} stroke={C.ink} strokeWidth={4} /><Pen d="M-8 -160Q-14 -90 -16 -34M10 -160Q10 -90 6 -34M-24 -150Q-36 -90 -38 -34" w={2.6} o={0.5} /></>
        : <>{[-1, 1].map((s) => <g key={s} strokeLinecap="round"><path d={`M${s * 17} -140L${s * (18 + walk * 17)} -14`} stroke={C.ink} strokeWidth={39} /><path d={`M${s * 17} -140L${s * (18 + walk * 17)} -14`} stroke={low} strokeWidth={30} /></g>)}{shoe(-22 - walk * 17, 19)}{shoe(22 + walk * 17, 19)}</>}
      <G y={dy}>
        <path d={box(-11, -268, 22, 34, 4, 0.4)} fill={skin} stroke={C.ink} strokeWidth={4.5} />
        <Limb from={[-36, -226]} arm={l} sleeve={saree ? low : top} skin={skin} w={18} long={wear === "kurta"} />
        {saree ? <><Ink d={D.torso} fill={low} off={0} /><Ink d={D.pallu} fill={top} off={0} pat={pat} /><Pen d="M44 -236L46 -208L15 -164L-36 -145" c={trim} w={7} /></> : wear === "kurta" ? <><Ink d={D.kurta} fill={top} pat={pat} /><Pen d="M0 -244V-186" c={trim} w={5} /></> : <><Ink d={D.shirt} fill={top} pat={pat} />{!k.back && <><Pen d="M0 -240V-142" w={2.6} o={0.6} /><path d={cut([[-15, -250], [0, -234], [15, -250], [19, -238], [0, -220], [-19, -238]], 2, 0.3)} fill={trim} stroke={C.ink} strokeWidth={3} /></>}</>}
        <Limb from={[36, -226]} arm={r} sleeve={saree ? low : top} skin={skin} w={18} long={wear === "kurta"} />
        <G y={-298} r={k.tilt ?? 0}><Head {...k} skin={skin} /></G>
        {saree && k.back && <Ink d={cut([[4, -250], [40, -242], [47, -150], [42, -56], [8, -62], [6, -150]], 8)} fill={top} pat={pat} />}
      </G>
    </g>
  );
}
export function Kid(k: Look) {
  const { skin = C.skin1, top = C.maroon, low = C.wine, wear = "uniform", walk = 0, legs = k.hair === "plaits" || k.hair === "bob" ? "skirt" : "pants" } = k;
  const l = k.l ?? [[-44, -114], [-40, -78]], r = k.r ?? [[44, -114], [40, -78]], leg = (s: number) => `M${s * 14} -70L${s * (15 + walk * 15)} -12`;
  return (
    <g>
      {k.bag && !k.back && <Ink d={D.bag} fill={k.bag} />}
      {[-1, 1].map((s) => <g key={s} strokeLinecap="round"><path d={leg(s)} stroke={C.ink} strokeWidth={legs === "pants" ? 31 : 22} /><path d={leg(s)} stroke={legs === "pants" && wear !== "frock" ? low : skin} strokeWidth={legs === "pants" ? 23 : 14} />{legs !== "pants" && <path d={`M${s * (15 + walk * 15)} -26V-12`} stroke={C.white} strokeWidth={14} />}{shoe(s * (17 + walk * 15), 15)}</g>)}
      {legs !== "pants" && wear !== "frock" && <><Ink d={D.skirt} fill={low} off={3} /><Pen d="M-16 -76L-20 -46M0 -76V-46M16 -76L20 -46" w={2.4} o={0.7} /></>}
      <path d={box(-9, -168, 18, 26, 3, 0.4)} fill={skin} stroke={C.ink} strokeWidth={4} />
      <Limb from={[-28, -134]} arm={l} sleeve={top} skin={skin} w={14} />
      <Ink d={wear === "frock" ? D.frock : D.kid} fill={top} off={4} pat={k.pat} />
      {!k.back && wear === "uniform" && <><path d={cut([[-15, -153], [0, -136], [15, -153], [19, -141], [3, -126], [0, -106], [-3, -126], [-19, -141]], 2, 0.3)} fill={C.coral} stroke={C.ink} strokeWidth={3} /><circle cx={18} cy={-118} r={6} fill={C.sun} stroke={C.ink} strokeWidth={2.4} /></>}
      <Limb from={[28, -134]} arm={r} sleeve={top} skin={skin} w={14} />
      <G y={-188} r={k.tilt ?? 0} s={1.02}><Head {...k} skin={skin} /></G>
      {k.bag && !k.back && <Pen d="M-21 -146Q-27 -116 -23 -86M21 -146Q27 -116 23 -86" c={k.bag} w={9} />}{k.bag && k.back && <><Ink d={D.bag} fill={k.bag} /><path d={D.pocket} fill={k.bag} stroke={C.ink} strokeWidth={3.5} /></>}
    </g>
  );
}
