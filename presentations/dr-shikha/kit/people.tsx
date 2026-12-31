import type { ReactNode } from "react";
import { C, Flat, G, Ink, Pen } from "./print";
import { blob, cut, disc, line } from "./draw";
import type { P } from "./draw";

// Printed people. Feet at 0,0. About 372 high.
export type Hair = "bun" | "long" | "short" | "bob" | "plait" | "bald" | "greybun" | "grey";
export type Look = {
  skin?: string; hair?: Hair; wear?: "coat" | "kurti" | "shirt" | "saree" | "tee"; top: string; low?: string; trim?: string;
  l?: [P, P]; r?: [P, P]; eyes?: "open" | "closed" | "down" | "wide"; mouth?: "smile" | "flat" | "o" | "big" | "sad"; look?: number; glasses?: boolean; bindi?: boolean; tash?: boolean; blush?: boolean; walk?: number; cheek?: boolean;
};
const outline = (d: string, c: string, w: number, i: number) => <g key={i}><path d={d} stroke={C.ink} strokeWidth={w + 7} /><path d={d} stroke={c} strokeWidth={w} /></g>;
export function Arm({ from, arm, sleeve, skin, w = 24, short }: { from: P; arm: [P, P]; sleeve: string; skin: string; w?: number; short?: boolean }) {
  const [e, h] = arm, k = short ? 0.75 : 1, m = (a: P, b: P, q: number): P => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q];
  const wrist = short ? m(from, e, k) : m(e, h, 0.74);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {outline(`M${from}L${e}L${h}`, skin, w * 0.72, 0)}<circle cx={h[0]} cy={h[1]} r={w * 0.52} fill={skin} stroke={C.ink} strokeWidth={3.5} />
      <path d={`M${m(e, h, 0.5)}L${m(e, h, 0.96)}`} stroke={skin} strokeWidth={w * 0.72} />
      {outline(short ? `M${from}L${wrist}` : `M${from}L${e}L${wrist}`, sleeve, w, 1)}
    </g>
  );
}
const FACE = blob([[-37, -14], [-35, 14], [-22, 38], [0, 47], [22, 38], [35, 14], [37, -14], [20, -42], [-20, -42]], 0.4);
const BACK: Partial<Record<Hair, string>> = {
  long: blob([[-44, -18], [-50, 28], [-46, 78], [-20, 88], [20, 88], [46, 78], [50, 28], [44, -18], [0, -58]], 0.6),
  bob: blob([[-44, -20], [-50, 16], [-42, 44], [0, 34], [42, 44], [50, 16], [44, -20], [0, -58]], 0.6),
};
const FRINGE = blob([[-39, 8], [-45, -20], [-30, -50], [0, -59], [30, -50], [45, -20], [39, 8], [30, -18], [6, -36], [-28, -14]], 0.5);
const CROP = blob([[-38, -4], [-43, -28], [-28, -52], [2, -59], [32, -51], [44, -26], [38, -4], [31, -22], [10, -30], [-12, -26], [-30, -18]], 0.5);
export function Head({ skin = C.skin1, hair = "bun", eyes = "open", mouth = "smile", look = 0, glasses, bindi, tash, blush = true, cheek }: Partial<Look>) {
  const hc = hair.startsWith("grey") ? C.grey : C.hair, e = look * 5;
  return (
    <>
      {(hair === "bun" || hair === "greybun") && <Flat d={disc(26, -44, 23, 21, 9, 0.02)} fill={hc} />}
      {hair === "plait" && <><Flat d={blob([[22, -10], [44, 14], [50, 60], [44, 108], [34, 120], [28, 100], [28, 54], [14, 20]], 0.5)} fill={hc} /><Pen d="M32 36L46 42M31 60L47 66M32 84L44 90" c={C.grey} w={3} /></>}
      {BACK[hair] && <Flat d={BACK[hair]!} fill={hc} />}
      {hair === "long" && <Pen d="M-40 40Q-40 62 -34 80M40 40Q40 62 34 80M-28 58V84M28 58V84" c={C.grey} w={2.6} o={0.8} />}
      <Flat d={disc(-37, 6, 8, 11, 8, 0.01)} fill={skin} /><Flat d={disc(37, 6, 8, 11, 8, 0.01)} fill={skin} />
      <Flat d={FACE} fill={skin} />
      {blush && <><circle cx={-21 + e} cy={19} r={8} fill={C.red} opacity={0.28} /><circle cx={21 + e} cy={19} r={8} fill={C.red} opacity={0.28} /></>}
      {cheek && <><circle cx={21 + e} cy={17} r={4.5} fill={C.red} /><circle cx={13 + e} cy={24} r={3} fill={C.red} /></>}
      {hair !== "bald" && <Flat d={hair === "short" || hair === "grey" ? CROP : FRINGE} fill={hc} />}
      {(hair === "long" || hair === "bun" || hair === "plait") && <Pen d="M3 -55Q0 -46 5 -38M-12 -54Q-26 -46 -32 -28M20 -53Q32 -46 37 -30" c={C.grey} w={2.6} o={0.7} />}
      {hair === "bald" && <Pen d="M-36 -8Q-44 8 -34 22M36 -8Q44 8 34 22" c={C.grey} w={9} />}
      {eyes === "open" && <><circle cx={-14 + e} cy={2} r={4.6} fill={C.ink} /><circle cx={14 + e} cy={2} r={4.6} fill={C.ink} /></>}
      {eyes === "wide" && <>{[-14, 14].map((x) => <g key={x}><circle cx={x + e} cy={1} r={9} fill="#fff" stroke={C.ink} strokeWidth={3} /><circle cx={x + e + look * 2} cy={2} r={4.2} fill={C.ink} /></g>)}</>}
      {eyes === "closed" && <Pen d={`M${-21 + e} 2q7 7 14 0M${7 + e} 2q7 7 14 0`} w={3.6} />}
      {eyes === "down" && <Pen d={`M${-21 + e} 3q7 5 14 0M${7 + e} 3q7 5 14 0M${-19 + e} 6l-3 4M${19 + e} 6l3 4`} w={3.4} />}
      <Pen d={`M${-21 + e} -12q7 -6 14 -1M${7 + e} -13q7 -5 14 1`} w={3.6} />
      <Pen d={`M${1 + e * 1.3} 5q6 9 -3 11`} w={2.8} o={0.7} />
      {mouth === "smile" && <Pen d={`M${-10 + e} 26q10 9 20 0`} w={3.6} />}
      {mouth === "big" && <path d={`M${-13 + e} 23q13 3 26 0q-2 15 -13 15t-13 -15`} fill="#7c1f1a" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />}
      {mouth === "o" && <ellipse cx={e} cy={29} rx={5.5} ry={6.5} fill="#7c1f1a" stroke={C.ink} strokeWidth={2.5} />}
      {mouth === "flat" && <Pen d={`M${-9 + e} 28h17`} w={3.6} />}
      {mouth === "sad" && <Pen d={`M${-10 + e} 31q10 -9 20 0`} w={3.6} />}
      {tash && <path d={`M${e - 17} 22q8 -9 17 -3q9 -6 17 3q-9 4 -17 0q-8 4 -17 0`} fill={hc} />}
      {bindi && <circle cx={e} cy={-17} r={3.6} fill={C.red} />}
      {glasses && <><circle cx={-14 + e} cy={3} r={13} fill="#fff" fillOpacity={0.25} stroke={C.ink} strokeWidth={3} /><circle cx={14 + e} cy={3} r={13} fill="#fff" fillOpacity={0.25} stroke={C.ink} strokeWidth={3} /></>}
    </>
  );
}
const D = {
  neck: cut([[-12, -286], [12, -286], [13, -250], [-13, -250]], 3, 0.4),
  kurta: cut([[-38, -254], [-14, -266], [14, -266], [38, -254], [42, -180], [54, -88], [-54, -88], [-42, -180]], 10, 0.8),
  shirt: cut([[-41, -255], [-15, -266], [15, -266], [41, -255], [45, -180], [43, -146], [-43, -146], [-45, -180]], 9, 0.8),
  coatL: cut([[-42, -256], [-13, -266], [-8, -210], [-12, -66], [-60, -66], [-50, -160]], 9, 0.8),
  coatR: cut([[42, -256], [13, -266], [8, -210], [12, -66], [60, -66], [50, -160]], 9, 0.8),
  skirt: cut([[-34, -176], [34, -176], [52, -60], [58, -10], [-58, -10], [-50, -60]], 10, 0.8),
  blouse: blob([[-30, -258], [0, -264], [30, -258], [46, -238], [40, -200], [36, -166], [0, -160], [-36, -166], [-40, -200], [-46, -238]], 0.6),
  pallu: cut([[16, -262], [44, -254], [48, -222], [16, -168], [-42, -148], [-42, -182]], 7, 0.6),
};
export function Person(k: Look & { children?: ReactNode }) {
  const { skin = C.skin1, top, low = C.plum, trim = C.sun, wear = "kurti", walk = 0 } = k;
  const l = k.l ?? [[-60, -206], [-52, -150]], r = k.r ?? [[60, -206], [52, -150]], saree = wear === "saree", short = saree || wear === "tee" || wear === "shirt";
  const sleeve = saree ? low : wear === "coat" ? C.white : top;
  return (
    <g>
      {!saree && <g fill="none" strokeLinecap="round">{outline(`M-17 -150L${-19 - walk * 18} -14`, low, 24, 0)}{outline(`M17 -150L${19 + walk * 18} -14`, low, 24, 1)}</g>}
      <Flat d={disc(-23 - walk * 18, -6, 20, 8, 9, 0.01)} fill={C.ink} w={0} /><Flat d={disc(23 + walk * 18, -6, 20, 8, 9, 0.01)} fill={C.ink} w={0} />
      {saree && <><Ink d={D.skirt} fill={top} /><Pen d="M-50 -30H52" c={trim} w={9} /><Pen d="M-6 -150Q-12 -90 -14 -44M10 -150Q12 -90 6 -44" w={3} o={0.5} /></>}
      <Flat d={D.neck} fill={skin} />
      <Arm from={[-37, -240]} arm={l} sleeve={sleeve} skin={skin} short={short} />
      {saree && <><Ink d={D.blouse} fill={low} /><Ink d={D.pallu} fill={top} /><Pen d="M44 -250L42 -222L10 -176L-38 -156" c={trim} w={7} /></>}
      {(wear === "kurti" || wear === "coat") && <><Ink d={D.kurta} fill={top} />{wear === "kurti" && <><Pen d="M0 -262V-196" c={trim} w={6} /><Pen d="M-46 -98H47" c={trim} w={9} /></>}</>}
      {(wear === "shirt" || wear === "tee") && <><Ink d={D.shirt} fill={top} />{wear === "shirt" && <><Pen d="M0 -250V-150" w={3} /><Flat d={cut([[-17, -268], [0, -248], [17, -268], [23, -254], [0, -230], [-23, -254]], 3, 0.3)} fill={trim} w={3} /></>}</>}
      {wear === "coat" && <><Ink d={D.coatL} fill={C.white} /><Ink d={D.coatR} fill={C.white} /><Pen d="M-13 -264L-24 -228L-10 -206M13 -264L24 -228L10 -206" w={3.4} /><Pen d="M22 -140h24v26h-24z" w={3} /><Pen d="M28 -140v-15M36 -140v-18" c={C.red} w={5} /></>}
      <Arm from={[37, -240]} arm={r} sleeve={sleeve} skin={skin} short={short} />
      <G y={-322}><Head {...k} skin={skin} /></G>
      {k.children}
    </g>
  );
}
/** The doctor in this story. A drawing, not a portrait. */
export const Doctor = (k: Partial<Look> & { children?: ReactNode }) => <Person top={C.red} low={C.plum} wear="coat" hair="bun" skin={C.skin3} {...k} />;
/** The person from Saath: always in blue, always with the ledger under one arm. */
export const Us = (k: Partial<Look>) => <Person top={C.blue} low={C.cream} trim={C.sun} wear="kurti" hair="plait" skin={C.skin1} l={[[-62, -200], [-14, -182]]} {...k}><G x={-14} y={-186} r={-5}><Ink d={cut([[-40, -36], [32, -36], [32, 40], [-40, 40]], 4, 0.6)} fill={C.sun} /><Pen d="M-28 -36V40" w={3} /></G></Person>;
/** A big hand, palm or finger. Wrist at 0,0, pointing up. */
export const Hand = ({ skin = C.skin3, sleeve = C.white, point }: { skin?: string; sleeve?: string; point?: boolean }) => (
  <g>
    <Ink d={cut([[-40, 150], [40, 150], [36, 0], [-36, 0]], 6, 0.6)} fill={sleeve} />
    <g fill="none" strokeLinecap="round">
      {outline("M-26 -40Q-58 -62 -62 -98", skin, 24, 0)}
      {point ? <>{outline("M-14 -60V-176", skin, 24, 1)}</> : [[-22, -156], [0, -172], [22, -160], [42, -132]].map(([x, y], i) => outline(`M${-20 + i * 14} -70L${x} ${y}`, skin, 21, i + 1))}
    </g>
    <Flat d={blob([[-36, -6], [-40, -50], [-24, -86], [24, -86], [40, -50], [34, -6]], 0.5)} fill={skin} w={0} /><Pen d="M-36 -6L-40 -34M34 -6L40 -50L36 -74" w={3.6} /><Pen d={line([[-20, -30], [0, -40], [20, -34]])} w={3} o={0.5} />
    {point && <Pen d="M0 -84q12 14 0 26M16 -82q12 12 0 24M30 -72q8 10 -2 18" w={3.4} />}
  </g>
);
