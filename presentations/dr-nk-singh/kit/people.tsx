import { C, Cut, G, Pen } from "./paper";
import { blob, box, cut, disc, line } from "./draw";
import type { P } from "./draw";

// Cut-paper people. Feet stand at 0,0. Grown-ups are about 330 high, children about 215.
type Hair = "bun" | "plait" | "short" | "crop" | "bob" | "plaits" | "grey" | "greybun";
export type Look = {
  skin?: string; hair?: Hair; top: string; low?: string; trim?: string; wear?: "saree" | "kurti" | "shirt" | "kurta" | "uniform" | "frock";
  l?: [P, P]; r?: [P, P]; // elbow and hand of each arm
  eyes?: "open" | "closed" | "down"; mouth?: "smile" | "o" | "flat" | "sad" | "big"; look?: number; bag?: string; bindi?: boolean; glasses?: boolean; tie?: string; back?: boolean; walk?: number; tash?: boolean; coat?: boolean; legs?: "skirt" | "pants";
};

function Limb({ from, arm, sleeve, skin, w, short }: { from: P; arm: [P, P]; sleeve: string; skin: string; w: number; short?: boolean }) {
  const [e, h] = arm;
  const cuff: P = short ? [from[0] + (e[0] - from[0]) * 0.72, from[1] + (e[1] - from[1]) * 0.72] : e;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${from}L${e}L${h}`} stroke="#1a1440" strokeWidth={w} opacity={0.13} transform="translate(3 5)" />
      <path d={`M${from}L${e}L${h}`} stroke={skin} strokeWidth={w * 0.8} />
      <circle cx={h[0]} cy={h[1]} r={w * 0.52} fill={skin} />
      <path d={`M${from}L${cuff}`} stroke={sleeve} strokeWidth={w * 1.12} />
    </g>
  );
}

function HairBack({ h }: { h: Hair }) {
  const c = h.startsWith("grey") ? C.grey : C.hair;
  if (h === "bun" || h === "greybun") return <Cut d={disc(24, -30, 21, 19)} fill={c} sh={3} />;
  if (h === "plait") return <><Cut d={blob([[14, -10], [34, 6], [40, 44], [36, 84], [28, 104], [22, 84], [20, 44], [6, 12]])} fill={c} sh={3} /><Pen d="M24 30L38 36M23 50L38 55M24 70L36 75" c="#ffffff" w={1.6} o={0.35} /></>;
  if (h === "plaits") return <>{[-1, 1].map((s) => <G key={s} sx={s}><Cut d={blob([[20, -4], [38, 8], [42, 36], [36, 58], [28, 38], [22, 14]])} fill={c} sh={3} /><Cut d={cut([[26, 50], [48, 46], [44, 66], [36, 56], [26, 68]], 3, 0.6)} fill={C.red} sh={2} /></G>)}</>;
  if (h === "bob") return <Cut d={blob([[-36, -20], [-40, 12], [-30, 32], [0, 24], [30, 32], [40, 12], [36, -20], [0, -46]])} fill={c} sh={3} />;
  return null;
}
function HairFront({ h }: { h: Hair }) {
  const c = h.startsWith("grey") ? C.grey : C.hair;
  if (h === "short" || h === "crop" || h === "grey")
    return <path d={blob([[-34, -4], [-37, -24], [-24, -43], [2, -48], [27, -42], [38, -22], [34, -3], [29, -17], [12, -24], [-10, -21], [-28, -14]])} fill={c} />;
  return <path d={blob([[-33, 6], [-38, -18], [-26, -42], [0, -49], [26, -42], [38, -18], [33, 6], [27, -12], [2, -32], [-25, -12]])} fill={c} />;
}

export function Head({ skin = C.skin1, hair = "bun", eyes = "open", mouth = "smile", look = 0, bindi, glasses, back, tash }: Partial<Look>) {
  const c = hair.startsWith("grey") ? C.grey : C.hair;
  if (back)
    return (
      <>
        <path d={disc(-32, 2, 7, 9)} fill={skin} /><path d={disc(32, 2, 7, 9)} fill={skin} />
        <Cut d={blob([[-33, 8], [-37, -18], [-25, -42], [0, -49], [25, -42], [37, -18], [33, 8], [18, 28], [0, 32], [-18, 28]])} fill={c} sh={3} />
        {hair === "bun" && <><path d={disc(0, 14, 24, 20)} fill={c} /><Pen d={line([[-20, 6], [0, 0], [20, 6]])} c="#fff" w={2} o={0.25} /></>}
        {hair === "plait" && <Cut d={blob([[-11, 14], [11, 14], [14, 60], [9, 118], [0, 134], [-9, 118], [-14, 60]])} fill={c} sh={3} />}
        {hair === "plaits" && [-1, 1].map((s) => <G key={s} sx={s}><Cut d={blob([[18, 10], [36, 14], [40, 40], [34, 64], [26, 44], [20, 26]])} fill={c} sh={3} /><Cut d={cut([[24, 56], [46, 52], [42, 72], [34, 62], [24, 74]], 3, 0.6)} fill={C.red} sh={2} /></G>)}
      </>
    );
  const ex = look * 4;
  return (
    <>
      <HairBack h={hair} />
      <path d={disc(-32, 4, 6.5, 9)} fill={skin} /><path d={disc(32, 4, 6.5, 9)} fill={skin} />
      <Cut d={blob([[-32, -12], [-31, 10], [-20, 30], [0, 38], [20, 30], [31, 10], [32, -12], [18, -36], [-18, -36]])} fill={skin} sh={3} />
      <circle cx={-19 + ex} cy={16} r={7} fill="#d9432f" opacity={0.22} /><circle cx={19 + ex} cy={16} r={7} fill="#d9432f" opacity={0.22} />
      <HairFront h={hair} />
      {eyes === "open" && <><circle cx={-12 + ex} cy={3} r={3.4} fill={C.ink} /><circle cx={12 + ex} cy={3} r={3.4} fill={C.ink} /></>}
      {eyes === "closed" && <Pen d={`M${-18 + ex} 3q6 6 12 0M${6 + ex} 3q6 6 12 0`} w={2.6} />}
      {eyes === "down" && <Pen d={`M${-18 + ex} 5q6 4 12 0M${6 + ex} 5q6 4 12 0M${-16 + ex} 8l-2 3M${16 + ex} 8l2 3`} w={2.4} />}
      <Pen d={`M${-18 + ex} -8q6 -5 12 -1M${6 + ex} -9q6 -4 12 1`} w={2.6} c={c === C.grey ? "#8a918d" : C.ink} />
      <Pen d={`M${1 + ex * 1.3} 5q5 8 -2 9`} w={2} o={0.55} />
      {mouth === "smile" && <Pen d={`M${-8 + ex} 21q8 8 16 0`} w={2.8} />}
      {mouth === "big" && <path d={`M${-10 + ex} 19q10 2 20 0q-2 12 -10 12t-10 -12`} fill="#7c1f1a" />}
      {mouth === "o" && <ellipse cx={ex} cy={24} rx={4.5} ry={5.5} fill="#7c1f1a" />}
      {mouth === "flat" && <Pen d={`M${-7 + ex} 23h13`} w={2.8} />}
      {mouth === "sad" && <Pen d={`M${-8 + ex} 26q8 -8 16 0`} w={2.8} />}
      {tash && <path d={`M${ex - 14} 18q7 -8 14 -3q7 -5 14 3q-8 3 -14 0q-6 3 -14 0`} fill={c} />}
      {bindi && <circle cx={ex} cy={-13} r={3} fill={C.red} />}
      {glasses && <><circle cx={-12 + ex} cy={3} r={10} fill="#fff" fillOpacity={0.2} stroke={C.ink} strokeWidth={2.2} /><circle cx={12 + ex} cy={3} r={10} fill="#fff" fillOpacity={0.2} stroke={C.ink} strokeWidth={2.2} /><Pen d={`M${-2 + ex} 3h4`} w={2.2} /></>}
    </>
  );
}

const D = {
  neck: box(-10, -262, 20, 34, 4, 0.5),
  sareeLow: cut([[-30, -168], [30, -168], [46, -60], [54, -8], [-52, -8], [-44, -60]], 10),
  torso: blob([[-26, -240], [0, -246], [26, -240], [40, -222], [34, -190], [30, -152], [0, -148], [-30, -152], [-34, -190], [-40, -222]]),
  pallu: cut([[14, -244], [38, -238], [44, -210], [12, -158], [-34, -140], [-34, -170]], 6),
  palluBack: cut([[24, -238], [44, -228], [58, -150], [56, -76], [36, -80], [34, -160]], 8),
  kurta: cut([[-32, -232], [-14, -244], [14, -244], [32, -232], [36, -170], [46, -82], [-46, -82], [-36, -170]], 9),
  shirt: cut([[-34, -234], [-14, -244], [14, -244], [34, -234], [37, -170], [36, -138], [-36, -138], [-37, -170]], 8),
  coatL: cut([[-36, -236], [-14, -246], [-9, -170], [-11, -78], [-46, -80], [-40, -170]], 7),
  coatR: cut([[36, -236], [14, -246], [9, -170], [11, -78], [46, -80], [40, -170]], 7),
  kid: cut([[-27, -140], [-10, -148], [10, -148], [27, -140], [30, -104], [30, -78], [-30, -78], [-30, -104]], 7),
  frock: cut([[-25, -140], [-10, -148], [10, -148], [25, -140], [26, -108], [46, -46], [-46, -46], [-26, -108]], 8),
  skirt: cut([[-30, -84], [30, -84], [42, -42], [-42, -42]], 6),
  bag: cut([[-40, -146], [40, -146], [44, -84], [-44, -84]], 12),
};

export function Adult(k: Look) {
  const { skin = C.skin1, top, low = C.deep, trim = C.lamp, wear = "saree", walk = 0 } = k;
  const l = k.l ?? [[-50, -186], [-40, -140]], r = k.r ?? [[50, -186], [40, -140]];
  const saree = wear === "saree", pants = wear === "shirt" || wear === "kurta";
  return (
    <g>
      {(pants || wear === "kurti") && (
        <g fill="none" strokeLinecap="round">
          <path d={`M-15 -140L${-17 - walk * 16} -10M15 -140L${17 + walk * 16} -10`} stroke={low} strokeWidth={wear === "kurti" ? 21 : 26} />
        </g>
      )}
      <path d={disc(-20 - walk * 16, -4, 17, 7)} fill={C.ink} /><path d={disc(20 + walk * 16, -4, 17, 7)} fill={C.ink} />
      {saree && k.back !== true && <Cut d={D.palluBack} fill={top} sh={4} />}
      {saree && <><Cut d={D.sareeLow} fill={top} /><path d={cut([[-52, -24], [53, -24], [54, -8], [-52, -8]], 4)} fill={trim} /><Pen d="M-8 -150Q-14 -90 -16 -28M8 -150Q8 -90 4 -28M-22 -140Q-34 -90 -36 -28" c={C.ink} w={2} o={0.22} /></>}
      <path d={D.neck} fill={skin} />
      <Limb from={[-33, -224]} arm={l} sleeve={k.coat ? "#ffffff" : saree ? low : top} skin={skin} w={20} short={!k.coat && (saree || wear === "shirt")} />
      {saree && <Cut d={D.torso} fill={low} sh={4} />}
      {(wear === "kurta" || wear === "kurti") && <><Cut d={D.kurta} fill={top} /><Pen d="M0 -240V-190" c={trim} w={4} /><path d={cut([[-45, -92], [45, -92], [46, -82], [-46, -82]], 3)} fill={trim} /></>}
      {wear === "shirt" && <><Cut d={D.shirt} fill={top} /><Pen d="M0 -238V-142" c={C.ink} w={2} o={0.3} /><path d={cut([[-14, -246], [0, -230], [14, -246], [18, -236], [0, -218], [-18, -236]], 2, 0.4)} fill={trim} /></>}
      {k.coat && <><Cut d={D.coatL} fill="#ffffff" sh={3} /><Cut d={D.coatR} fill="#ffffff" sh={3} /><path d={box(14, -176, 18, 20, 3, 0.6)} fill="#dfe6f2" /><Pen d="M-15 -244Q-24 -206 -8 -196M15 -244Q22 -214 12 -200" c={C.ink} w={4} /><circle cx={12} cy={-196} r={6} fill={C.brick} /></>}
      {saree && <><Cut d={D.pallu} fill={top} sh={3} /><Pen d="M40 -232L42 -210L12 -160L-32 -142" c={trim} w={7} /></>}
      <Limb from={[33, -224]} arm={r} sleeve={k.coat ? "#ffffff" : saree ? low : top} skin={skin} w={20} short={!k.coat && (saree || wear === "shirt")} />
      <G y={-292}><Head {...k} skin={skin} /></G>
      {saree && k.back && <Cut d={cut([[8, -246], [36, -238], [42, -150], [38, -60], [10, -64], [8, -150]], 8)} fill={top} sh={3} />}
    </g>
  );
}

export function Kid(k: Look) {
  const { skin = C.skin1, top, low = C.teal, wear = "uniform", walk = 0, legs = k.hair === "plaits" || k.hair === "bob" ? "skirt" : "pants" } = k;
  const l = k.l ?? [[-40, -112], [-36, -78]], r = k.r ?? [[40, -112], [36, -78]];
  return (
    <g>
      {k.bag && !k.back && <Cut d={D.bag} fill={k.bag} sh={3} />}
      <g fill="none" strokeLinecap="round">
        <path d={`M-13 -70L${-14 - walk * 14} -12M13 -70L${14 + walk * 14} -12`} stroke={skin} strokeWidth={13} />
        <path d={`M${-14 - walk * 14} -22L${-14 - walk * 14} -10M${14 + walk * 14} -22L${14 + walk * 14} -10`} stroke={C.white} strokeWidth={14} />
      </g>
      <path d={disc(-17 - walk * 14, -4, 14, 7)} fill={C.ink} /><path d={disc(17 + walk * 14, -4, 14, 7)} fill={C.ink} />
      {legs === "pants" ? <g fill="none" stroke={low} strokeWidth={25} strokeLinecap="round"><path d={`M-13 -82L${-14 - walk * 7} -52M13 -82L${14 + walk * 7} -52`} /></g> : wear !== "frock" && <Cut d={D.skirt} fill={low} sh={3} />}
      <path d={box(-8, -164, 16, 24, 3, 0.5)} fill={skin} />
      <Limb from={[-26, -134]} arm={l} sleeve={top} skin={skin} w={15} short />
      <Cut d={wear === "frock" ? D.frock : D.kid} fill={top} sh={4} />
      {wear === "uniform" && !k.back && <><path d={cut([[-13, -150], [0, -136], [13, -150], [15, -142], [0, -126], [-15, -142]], 2, 0.4)} fill={C.white} /><path d={cut([[-5, -136], [5, -136], [7, -98], [0, -90], [-7, -98]], 2, 0.4)} fill={k.tie ?? C.red} /></>}
      <Limb from={[26, -134]} arm={r} sleeve={top} skin={skin} w={15} short />
      <G y={-184} s={0.98}><Head {...k} skin={skin} /></G>
      {k.bag && !k.back && <Pen d="M-18 -144Q-24 -116 -20 -88M18 -144Q24 -116 20 -88" c={k.bag} w={8} />}
      {k.bag && k.back && <><Cut d={D.bag} fill={k.bag} /><path d={cut([[-30, -118], [30, -118], [32, -94], [-32, -94]], 6)} fill="#1a1440" opacity={0.18} /></>}
    </g>
  );
}

/** A round of light. */
export function Glow({ id, r, c = C.lamp, o = 1 }: { id: string; r: number; c?: string; o?: number }) {
  return <><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.75} /><stop offset="0.45" stopColor={c} stopOpacity={0.28} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle r={r} fill={`url(#${id})`} opacity={o} /></>;
}
