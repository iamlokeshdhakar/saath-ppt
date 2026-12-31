import { C, G, Ink, Pen } from "./ink";
import { blob, box, cut, disc, line } from "./draw";
import type { P } from "./draw";

// Printed people. Feet stand at 0,0. Grown-ups are about 350 high, children about 240.
type Hair = "bun" | "plait" | "short" | "crop" | "plaits" | "bald" | "wavy";
export type Look = {
  skin?: string; hair?: Hair; hairC?: string; hat?: "cap" | "chef" | "helmet" | "postman" | "none";
  wear?: "saree" | "kurta" | "shirt" | "coat" | "apron" | "shawl" | "polo" | "night";
  top?: string; low?: string; trim?: string;
  l?: [P, P]; r?: [P, P]; eyes?: "open" | "closed" | "down" | "wide"; mouth?: "smile" | "flat" | "sad" | "big" | "o"; look?: number; tilt?: number;
  glasses?: boolean; tash?: boolean; bindi?: boolean; back?: boolean; walk?: number; sit?: boolean;
};

function Arm({ from, arm, c, skin, w, half }: { from: P; arm: [P, P]; c: string; skin: string; w: number; half?: boolean }) {
  const [e, h] = arm, whole = `M${from}L${e}L${h}`;
  const m: P = half ? [from[0] + (e[0] - from[0]) * 0.75, from[1] + (e[1] - from[1]) * 0.75] : [e[0] + (h[0] - e[0]) * 0.72, e[1] + (h[1] - e[1]) * 0.72];
  const sleeve = half ? `M${from}L${m}` : `M${from}L${e}L${m}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={whole} stroke={C.ink} strokeWidth={w * 0.78 + 6} /><circle cx={h[0]} cy={h[1]} r={w * 0.52 + 3} fill={C.ink} />
      <path d={sleeve} stroke={C.ink} strokeWidth={w + 6} />
      <path d={whole} stroke={skin} strokeWidth={w * 0.78} /><circle cx={h[0]} cy={h[1]} r={w * 0.52} fill={skin} />
      <path d={sleeve} stroke={c} strokeWidth={w} />
    </g>
  );
}

const F = {
  face: blob([[-31, -16], [-32, 8], [-22, 32], [0, 43], [22, 32], [32, 8], [31, -16], [17, -38], [-17, -38]], 0.6),
  crop: blob([[-35, -4], [-38, -28], [-22, -48], [6, -53], [32, -42], [38, -22], [34, -2], [27, -20], [8, -26], [-14, -20], [-27, -18]], 0.8),
  parted: blob([[-34, 10], [-39, -16], [-27, -45], [0, -53], [27, -45], [39, -16], [34, 10], [27, -12], [4, -34], [-24, -14]], 0.6),
  wavy: blob([[-36, 30], [-44, 4], [-38, -30], [-18, -52], [10, -54], [34, -40], [43, -10], [40, 28], [32, 6], [26, -16], [2, -34], [-22, -16], [-30, 8]], 0.8),
  backHead: blob([[-33, 10], [-38, -18], [-25, -45], [0, -53], [25, -45], [38, -18], [33, 10], [18, 32], [0, 37], [-18, 32]], 0.6),
};
export function Head({ skin = C.skin1, hair = "bun", hairC = C.hair, hat, eyes = "open", mouth = "smile", look = 0, tilt = 0, glasses, tash, bindi, back }: Look) {
  const e = look * 5, side = look >= 0 ? 1 : -1;
  const behind = (
    <>
      {hair === "bun" && <Ink d={disc(back ? 0 : -24 * side, back ? 6 : -34, 21, 19, 9, 0.04)} fill={hairC} />}
      {hair === "plait" && <><Ink d={blob([[-20 * side, 0], [-40 * side, 18], [-44 * side, 60], [-36 * side, 108], [-28 * side, 118], [-24 * side, 70], [-14 * side, 30]], 0.8)} fill={hairC} /><Pen d={`M${-42 * side} 44l${16 * side} 6M${-42 * side} 66l${15 * side} 6M${-38 * side} 88l${11 * side} 5`} c={C.grey} w={2} /></>}
      {hair === "plaits" && [-1, 1].map((s) => <G key={s} sx={s}><Ink d={blob([[24, 4], [42, 14], [47, 44], [40, 72], [31, 50], [25, 26]], 0.7)} fill={hairC} /><Ink d={cut([[30, 62], [52, 58], [47, 80], [40, 70], [29, 82]], 3, 0.6)} fill={C.red} w={2.4} /></G>)}
      {hair === "wavy" && <Ink d={blob([[-38, 0], [-46, 40], [-30, 60], [0, 52], [30, 60], [46, 40], [38, 0], [0, -30]], 0.8)} fill={hairC} />}
    </>
  );
  const hats = (
    <>
      {hat === "cap" && <><Ink d={blob([[-37, -20], [-34, -48], [-8, -62], [20, -58], [37, -38], [38, -20], [0, -27]], 0.6)} fill={C.grassD} /><Ink d={cut([[side * 12, -30], [side * 66, -24], [side * 64, -14], [side * 10, -18]], 5, 0.6)} fill={C.grassD} /></>}
      {hat === "postman" && <><Ink d={blob([[-36, -22], [-46, -50], [-18, -64], [18, -64], [46, -50], [36, -22], [0, -28]], 0.6)} fill={C.khaki} /><Ink d={cut([[-37, -34], [37, -34], [38, -20], [-38, -20]], 3, 0.5)} fill={C.red} w={2.4} /><Ink d={cut([[side * -8, -22], [side * 54, -18], [side * 50, -10], [side * -6, -14]], 5, 0.5)} fill={C.ink} w={0} /></>}
      {hat === "chef" && <><Ink d={blob([[-34, -40], [-50, -72], [-30, -98], [0, -106], [30, -98], [50, -72], [34, -40]], 0.8)} fill={C.white} /><Ink d={cut([[-36, -48], [36, -48], [35, -24], [-35, -24]], 3, 0.5)} fill={C.white} /></>}
      {hat === "helmet" && <><Ink d={blob([[-39, -10], [-40, -42], [-18, -62], [10, -64], [34, -50], [41, -26], [40, -10], [0, -20]], 0.6)} fill={C.navy} /><Ink d={cut([[side * 16, -22], [side * 60, -14], [side * 56, -6], [side * 14, -10]], 4, 0.5)} fill={C.navy} /><Pen d="M-34 -8Q-30 24 -8 42M34 -8Q30 24 8 42" w={3} /></>}
    </>
  );
  if (back) return <G r={tilt}><Ink d={disc(-33, 6, 7, 10, 7)} fill={skin} w={2.4} /><Ink d={disc(33, 6, 7, 10, 7)} fill={skin} w={2.4} /><Ink d={F.backHead} fill={hairC} />{behind}{hats}</G>;
  return (
    <G r={tilt}>
      {behind}
      <Ink d={disc(-33 + e * 0.5, 6, 7, 10, 7)} fill={skin} w={2.6} /><Ink d={disc(33 + e * 0.5, 6, 7, 10, 7)} fill={skin} w={2.6} />
      <Ink d={F.face} fill={skin} />
      <Pen d={`M${-25 + e} 18l7 5M${-27 + e} 23l7 5M${18 + e} 23l7 -5M${20 + e} 28l7 -5`} c={C.redD} w={2} o={0.45} />
      {hair !== "bald" && <Ink d={hair === "crop" || hair === "short" ? F.crop : F.parted} fill={hairC} w={2} />}
      {hair === "bald" && <Pen d="M-33 -6Q-38 6 -34 14M33 -6Q38 6 34 14" c={hairC} w={8} />}
      {eyes === "open" && <><circle cx={-12 + e} cy={3} r={3.6} fill={C.ink} /><circle cx={13 + e} cy={3} r={3.6} fill={C.ink} /></>}
      {eyes === "wide" && [-12, 13].map((x) => <g key={x}><circle cx={x + e} cy={3} r={7} fill={C.white} stroke={C.ink} strokeWidth={2} /><circle cx={x + e * 1.3} cy={3} r={3} fill={C.ink} /></g>)}
      {eyes === "closed" && <Pen d={`M${-18 + e} 4q6 6 12 0M${7 + e} 4q6 6 12 0`} w={2.8} />}
      {eyes === "down" && <Pen d={`M${-18 + e} 3q6 5 12 0M${7 + e} 3q6 5 12 0M${-12 + e} 6v3M${13 + e} 6v3`} w={2.6} />}
      <Pen d={mouth === "sad" ? `M${-19 + e} -7q5 -6 12 -6M${7 + e} -13q7 0 12 6` : `M${-19 + e} -9q6 -5 12 -2M${7 + e} -11q6 -3 12 2`} w={3} c={hairC === C.grey ? C.grey : C.ink} />
      <Pen d={`M${2 + e * 1.4} 3q${6 * side} 9 ${1 * side} 12q-3 2 -6 0`} w={2.4} />
      {mouth === "smile" && <Pen d={`M${-9 + e} 25q9 8 18 0`} w={3} />}
      {mouth === "big" && <path d={`M${-11 + e} 23q11 3 22 0q-2 13 -11 13t-11 -13`} fill="#7c1f1a" stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />}
      {mouth === "flat" && <Pen d={`M${-7 + e} 27h14`} w={3} />}
      {mouth === "sad" && <Pen d={`M${-8 + e} 30q8 -7 16 0`} w={3} />}
      {mouth === "o" && <ellipse cx={e} cy={28} rx={5} ry={6} fill="#7c1f1a" stroke={C.ink} strokeWidth={2} />}
      {tash && <path d={`M${e - 16} 22q8 -9 16 -3q8 -6 16 3q-9 4 -16 0q-7 4 -16 0`} fill={hairC} />}
      {bindi && <circle cx={e} cy={-14} r={3.4} fill={C.red} />}
      {glasses && <><circle cx={-12 + e} cy={3} r={11} fill="#fff" fillOpacity={0.25} stroke={C.ink} strokeWidth={2.6} /><circle cx={13 + e} cy={3} r={11} fill="#fff" fillOpacity={0.25} stroke={C.ink} strokeWidth={2.6} /><Pen d={`M${-1 + e} 3h3`} w={2.6} /></>}
      {hats}
    </G>
  );
}

const B = {
  neck: box(-11, -272, 22, 34, 4, 0.5),
  sareeLow: cut([[-32, -176], [32, -176], [50, -70], [58, -8], [-58, -8], [-48, -70]], 10), blouse: cut([[-35, -240], [-14, -254], [14, -254], [35, -240], [36, -176], [-36, -176]], 9),
  drape: cut([[12, -254], [38, -242], [42, -206], [4, -148], [-40, -124], [-42, -170]], 7), fall: cut([[24, -246], [44, -236], [62, -150], [58, -70], [38, -74], [36, -160]], 8),
  shirt: cut([[-36, -242], [-14, -254], [14, -254], [36, -242], [38, -178], [37, -136], [-37, -136], [-38, -178]], 8),
  kurta: cut([[-34, -242], [-14, -254], [14, -254], [34, -242], [37, -176], [48, -80], [-48, -80], [-37, -176]], 9),
  coat: cut([[-38, -242], [-14, -254], [14, -254], [38, -242], [42, -176], [46, -84], [-46, -84], [-42, -176]], 9),
  apron: cut([[-22, -226], [22, -226], [28, -180], [38, -90], [-38, -90], [-28, -180]], 8),
  shawl: cut([[-40, -238], [0, -256], [40, -238], [56, -160], [30, -150], [0, -206], [-30, -150], [-56, -160]], 12),
  kid: cut([[-28, -158], [-10, -168], [10, -168], [28, -158], [31, -118], [30, -86], [-30, -86], [-31, -118]], 7),
  skirt: cut([[-30, -92], [30, -92], [42, -46], [-42, -46]], 6),
};
const legs = (xs: number[], top: number, w: number, c: string, walk: number, foot: string) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    {xs.map((x, i) => { const s = (i ? 1 : -1) * walk * 20; return <g key={i}><path d={`M${x} ${top}L${x + s} -12`} stroke={C.ink} strokeWidth={w + 6} /><path d={`M${x} ${top}L${x + s} -12`} stroke={c} strokeWidth={w} /></g>; })}
    {xs.map((x, i) => { const s = (i ? 1 : -1) * walk * 20; return <path key={i} d={disc(x + s + 4, -4, w * 0.72, 8, 7, 0.03)} fill={foot} />; })}
  </g>
);

export function Grown(k: Look) {
  const { skin = C.skin1, wear = "shirt", top = C.gold, low = C.navy, trim = C.red, walk = 0, back } = k;
  const l = k.l ?? [[-54, -196], [-44, -146]], r = k.r ?? [[54, -196], [44, -146]], half = wear === "saree" || wear === "shirt" || wear === "polo" || wear === "apron", w = 21;
  const sleeve = wear === "saree" ? low : wear === "shawl" ? low : top;
  return (
    <g>
      {wear !== "saree" && wear !== "shawl" && !k.sit && legs([-16, 17], -140, 27, low, walk, C.ink)}
      {(wear === "saree" || wear === "shawl") && !k.sit && <><path d={disc(-20, -4, 18, 8, 7)} fill={C.ink} /><path d={disc(22, -4, 18, 8, 7)} fill={C.ink} /></>}
      {wear === "saree" && !back && <Ink d={B.fall} fill={top} />}
      {(wear === "saree" || wear === "shawl") && <><Ink d={B.sareeLow} fill={wear === "shawl" ? low : top} /><Pen d="M-54 -26L55 -26" c={trim} w={9} /><Pen d="M-10 -160Q-16 -90 -18 -34M8 -160Q10 -90 6 -34" w={2.2} o={0.5} /></>}
      <Ink d={B.neck} fill={skin} w={2.6} />
      <Arm from={[-34, -230]} arm={l} c={sleeve} skin={skin} w={w} half={half} />
      {wear === "saree" && <Ink d={B.blouse} fill={low} />}
      {(wear === "shirt" || wear === "polo" || wear === "apron") && <><Ink d={B.shirt} fill={top} />{!back && <Pen d="M0 -244V-150M-14 -254L0 -238L14 -254" w={2.6} />}</>}
      {wear === "apron" && <><Ink d={B.apron} fill={C.white} /><Pen d="M-18 -150h36v26q-18 8 -36 0z" w={2.4} /></>}
      {wear === "kurta" && <><Ink d={B.kurta} fill={top} /><Pen d="M0 -250V-196" c={trim} w={4} /><Pen d="M-45 -90L45 -90" c={trim} w={6} /></>}
      {wear === "coat" && <><Ink d={B.coat} fill={C.white} /><Pen d="M-14 -254L0 -196L14 -254M0 -196V-90M-28 -140h16M12 -140h16" w={2.6} /><Pen d="M-20 -246Q-26 -196 -8 -186M20 -246Q28 -200 14 -184" c={C.red} w={4} /><circle cx={13} cy={-180} r={6} fill={C.red} stroke={C.ink} strokeWidth={2} /></>}
      {wear === "shawl" && <><Ink d={B.blouse} fill={low} /><Ink d={B.shawl} fill={top} /><Pen d="M-50 -164L-30 -154M50 -164L30 -154" c={trim} w={6} /></>}
      {wear === "saree" && !back && <><Ink d={B.drape} fill={top} /><Pen d="M42 -236L42 -206L4 -148L-40 -126" c={trim} w={7} /></>}
      <Arm from={[34, -230]} arm={r} c={sleeve} skin={skin} w={w} half={half} />
      <G y={-308}><Head {...k} skin={skin} /></G>
      {wear === "saree" && back && <Ink d={cut([[6, -254], [38, -244], [44, -160], [40, -64], [10, -66], [6, -160]], 8)} fill={top} />}
    </g>
  );
}

/** Children wear the uniform in the school's own gallery photos: a blue polo and khaki. */
export function Child(k: Look) {
  const { skin = C.skin2, wear = "polo", top = wear === "night" ? C.sky : C.polo, low = wear === "night" ? C.sky : C.khaki, walk = 0, hair = "crop", back } = k;
  const l = k.l ?? [[-44, -128], [-38, -88]], r = k.r ?? [[44, -128], [38, -88]];
  return (
    <g>
      {!k.sit && legs([-14, 14], -82, 21, low, walk, C.ink)}
      <Arm from={[-27, -148]} arm={l} c={top} skin={skin} w={16} half={wear === "polo"} />
      <Ink d={box(-8, -178, 16, 24, 4, 0.4)} fill={skin} w={2.4} />
      <Ink d={B.kid} fill={top} />
      {wear === "polo" && !back && <><Pen d="M-11 -168L0 -152L11 -168M0 -152V-134" c={C.white} w={3} /><path d={disc(15, -134, 5, 6, 7)} fill={C.gold} /></>}
      {wear === "night" && <Pen d="M-16 -160V-90M0 -164V-90M16 -160V-90" c={C.blue} w={2.4} o={0.6} />}
      <Arm from={[27, -148]} arm={r} c={top} skin={skin} w={16} half={wear === "polo"} />
      <G y={-204} s={0.92}><Head {...k} hair={hair} skin={skin} /></G>
    </g>
  );
}
void line;
