import type { ReactNode } from "react";
import { C, G, Pen } from "./base";
import { blob, line, soft } from "./draw";
import type { P } from "./draw";

/** People from the shoulders up. 0,0 is the middle of the bottom edge; about 260 high. */
export const SKIN = { a: "#c98a5e", b: "#a9693f", c: "#8a5233", d: "#dba67c" };
const K = "#201a1c", GREY = "#b8bfbc";
export type Who = {
  skin?: string; hair?: "bun" | "long" | "short" | "grey" | "greybun" | "bald" | "bob" | "plaits" | "crop" | "scarf"; wear?: "saree" | "shirt" | "coat" | "guard" | "kurti" | "scrubs" | "kid" | "kurta";
  top?: string; trim?: string; in?: string; look?: number; mouth?: "smile" | "talk" | "flat" | "worry" | "big"; eyes?: "open" | "down" | "closed"; glasses?: boolean; bindi?: boolean; tash?: boolean; tilt?: number; cap?: string; children?: ReactNode;
};
const body = "M-118 0C-118 -58 -104 -86 -66 -98C-44 -105 -26 -108 -22 -122H22C26 -108 44 -105 66 -98C104 -86 118 -58 118 0Z";
const kid = "M-84 0C-84 -44 -74 -64 -46 -73C-30 -78 -18 -80 -15 -92H15C18 -80 30 -78 46 -73C74 -64 84 -44 84 0Z";
const shade = "#0a2b2a";

function Hair({ h, back }: { h: NonNullable<Who["hair"]>; back?: boolean }) {
  const c = h === "grey" || h === "greybun" || h === "bald" ? GREY : K;
  if (back) {
    if (h === "bun" || h === "greybun") return <><circle cx={0} cy={-62} r={26} fill={c} /><path d={blob([[-52, 6], [-54, -26], [-32, -56], [0, -64], [32, -56], [54, -26], [52, 6], [0, 20]])} fill={c} /></>;
    if (h === "long") return <path d={blob([[-54, -10], [-52, -40], [-24, -64], [24, -64], [52, -40], [54, -10], [62, 40], [58, 92], [28, 98], [0, 92], [-28, 98], [-58, 92], [-62, 40]])} fill={c} />;
    if (h === "bob") return <path d={blob([[-56, -6], [-50, -44], [-22, -66], [22, -66], [50, -44], [56, -6], [60, 30], [44, 50], [0, 42], [-44, 50], [-60, 30]])} fill={c} />;
    if (h === "plaits") return <>{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d={blob([[40, 4], [60, 14], [66, 44], [58, 78], [48, 56], [44, 30]])} fill={c} /><circle cx={57} cy={66} r={9} fill={C.red} /></g>)}<path d={blob([[-52, 2], [-52, -34], [-24, -62], [24, -62], [52, -34], [52, 2], [0, 16]])} fill={c} /></>;
    return null;
  }
  if (h === "short" || h === "grey" || h === "crop") return <path d={blob([[-47, -2], [-50, -30], [-36, -55], [-6, -64], [30, -60], [50, -36], [47, -2], [41, -20], [26, -33], [0, -31], [-24, -36], [-40, -18]])} fill={c} />;
  if (h === "bald") return <>{[-1, 1].map((s) => <path key={s} transform={`scale(${s} 1)`} d={blob([[-48, 6], [-51, -14], [-46, -32], [-40, -24], [-43, -4]])} fill={c} />)}</>;
  if (h === "scarf") return null;
  return <path d={blob([[-47, 8], [-52, -22], [-34, -54], [0, -63], [34, -54], [52, -22], [47, 8], [40, -14], [16, -36], [2, -46], [-14, -36], [-40, -14]])} fill={c} />;
}
export function Face({ skin = SKIN.a, hair = "bun", look = 0, mouth = "smile", eyes = "open", glasses, bindi, tash, cap, top }: Who) {
  const x = look * 7, g = hair === "grey" || hair === "greybun" || hair === "bald" ? "#8f9995" : K;
  return <g>
    <Hair h={hair} back />
    {hair === "scarf" && <path d={blob([[-58, 0], [-54, -44], [-22, -70], [22, -70], [54, -44], [58, 0], [64, 50], [40, 78], [0, 84], [-40, 78], [-64, 50]])} fill={top ?? C.sage} />}
    {hair !== "scarf" && hair !== "long" && hair !== "bob" && <><ellipse cx={-47} cy={2} rx={8} ry={11} fill={skin} /><ellipse cx={47} cy={2} rx={8} ry={11} fill={skin} /></>}
    <path d="M-46 -14C-46 -46 -26 -56 0 -56S46 -46 46 -14C46 26 26 52 0 52S-46 26 -46 -14Z" fill={skin} />
    <Hair h={hair} />
    {hair === "scarf" && <path d={blob([[-47, 0], [-50, -28], [-26, -58], [0, -63], [26, -58], [50, -28], [47, 0], [34, -30], [0, -44], [-34, -30]])} fill={top ?? C.sage} />}
    <g transform={`translate(${x} 0)`}>
      {eyes === "open" && <><ellipse cx={-17} cy={-1} rx={4} ry={4.8} fill={K} /><ellipse cx={17} cy={-1} rx={4} ry={4.8} fill={K} /></>}
      {eyes === "down" && <Pen d="M-24 0q7 5 14 0M10 0q7 5 14 0" w={3.4} c={K} />}
      {eyes === "closed" && <Pen d="M-24 0q7 -6 14 0M10 0q7 -6 14 0" w={3.4} c={K} />}
      <Pen d={mouth === "worry" ? "M-26 -13q8 -8 15 -7M26 -13q-8 -8 -15 -7" : "M-26 -14q9 -6 16 -2M26 -14q-9 -6 -16 -2"} w={3.6} c={g} />
      <Pen d="M0 2q5 10 -3 12" w={2.6} c={shade} o={0.35} />
      <ellipse cx={-28} cy={16} rx={9} ry={6} fill="#d8513f" opacity={0.16} /><ellipse cx={28} cy={16} rx={9} ry={6} fill="#d8513f" opacity={0.16} />
      {mouth === "smile" && <Pen d="M-12 26q12 11 24 0" w={3.6} c="#5c2018" />}{mouth === "big" && <path d="M-15 23q15 4 30 0q-2 17 -15 17t-15 -17Z" fill="#7a261d" />}{mouth === "talk" && <ellipse cx={0} cy={29} rx={9} ry={7} fill="#7a261d" />}{mouth === "flat" && <Pen d="M-10 28h20" w={3.6} c="#5c2018" />}{mouth === "worry" && <Pen d="M-10 31q10 -8 20 0" w={3.6} c="#5c2018" />}
      {tash && <path d="M-20 22q9 -11 20 -4q11 -7 20 4q-11 4 -20 0q-9 4 -20 0Z" fill={g} />}
      {bindi && <circle cx={0} cy={-19} r={3.8} fill={C.red} />}
      {glasses && <g fill="#fff" fillOpacity={0.22} stroke={C.ink} strokeWidth={3}><circle cx={-17} cy={0} r={14} /><circle cx={17} cy={0} r={14} /><path d="M-3 -1h6M-31 -3L-44 -6M31 -3L44 -6" fill="none" /></g>}
    </g>
    {cap && <><path d="M-52 -34C-52 -74 52 -74 52 -34Z" fill={cap} /><path d="M-56 -36H56C60 -24 36 -26 0 -26S-60 -24 -56 -36Z" fill={C.ink} /><circle cy={-50} r={8} fill={C.yes} /></>}
  </g>;
}
export function Person(k: Who) {
  const { skin = SKIN.a, wear = "saree", top = C.teal, trim = C.sage, tilt = 0 } = k, small = wear === "kid", inn = k.in ?? C.white;
  return <g>
    <G y={small ? -148 : -190} r={tilt} s={small ? 0.92 : 1}><g>{(k.hair === "long" || k.hair === "bob" || k.hair === "scarf") && <Face {...k} />}</g></G>
    <path d={small ? kid : body} fill={wear === "coat" ? inn : top} />
    <path d={small ? "M-15 -108H15V-88C15 -66 -15 -66 -15 -88Z" : "M-22 -146H22V-118C22 -88 -22 -88 -22 -118Z"} fill={skin} /><path d={small ? "M-15 -100Q0 -86 15 -100V-94Q0 -78 -15 -94Z" : "M-22 -134Q0 -116 22 -134V-126Q0 -106 -22 -126Z"} fill={shade} opacity={0.16} />
    {wear === "saree" && <><path d="M22 -122C26 -108 44 -105 66 -98C104 -86 118 -58 118 0H-58C-20 -20 14 -60 22 -122Z" fill={trim} /><path d="M22 -122C26 -108 34 -106 40 -104C32 -56 4 -18 -30 0H-58C-20 -20 14 -60 22 -122Z" fill={C.white} opacity={0.55} /></>}
    {wear === "kurti" && <><Pen d="M-24 -116C-20 -84 20 -84 24 -116" c={trim} w={7} /><path d="M-60 -99C-46 -40 -60 -20 -66 0H-96C-88 -40 -90 -70 -82 -92Z" fill={trim} /><path d="M60 -99C46 -40 60 -20 66 0H96C88 -40 90 -70 82 -92Z" fill={trim} /></>}
    {(wear === "shirt" || wear === "guard" || wear === "kurta") && <><path d="M-24 -121L0 -84L24 -121L40 -106L14 -66L0 -84L-14 -66L-40 -106Z" fill={trim} /><Pen d="M0 -80V0" c={shade} w={2.6} o={0.25} /></>}
    {wear === "guard" && <><rect x={-74} y={-64} width={38} height={30} rx={4} fill={shade} opacity={0.14} /><rect x={36} y={-64} width={38} height={30} rx={4} fill={shade} opacity={0.14} /><rect x={-108} y={-94} width={36} height={12} rx={5} fill={C.ink} transform="rotate(-18 -90 -88)" /><rect x={72} y={-94} width={36} height={12} rx={5} fill={C.ink} transform="rotate(18 90 -88)" /></>}
    {wear === "scrubs" && <><path d="M-28 -114L0 -68L28 -114L38 -106L0 -46L-38 -106Z" fill={trim} /><rect x={34} y={-58} width={40} height={34} rx={5} fill={shade} opacity={0.12} /></>}
    {wear === "coat" && <><path d="M-26 -112C-70 -100 -118 -92 -118 0H-14L-34 -78Z" fill="#ffffff" /><path d="M26 -112C70 -100 118 -92 118 0H14L34 -78Z" fill="#ffffff" /><path d="M-26 -114L-46 -74L-28 -62L-14 0H-20L-52 -58L-42 -106Z" fill="#dfe9e4" /><path d="M26 -114L46 -74L28 -62L14 0H20L52 -58L42 -106Z" fill="#dfe9e4" /><Pen d="M-40 -104C-44 -50 -30 -34 -26 -22M40 -104C46 -60 40 -48 36 -34" c={C.ink} w={5} /><circle cx={-25} cy={-16} r={9} fill={C.mid} stroke={C.ink} strokeWidth={4} /></>}
    {small && <><path d="M-16 -92L0 -68L16 -92L28 -82L10 -54L0 -68L-10 -54L-28 -82Z" fill={C.white} /><path d="M-6 -68H6L9 -18L0 -6L-9 -18Z" fill={trim} /></>}
    {!(k.hair === "long" || k.hair === "bob" || k.hair === "scarf") && <G y={small ? -148 : -190} r={tilt} s={small ? 0.92 : 1}><Face {...k} /></G>}
    {(k.hair === "long" || k.hair === "bob") && <G y={small ? -148 : -190} r={tilt} s={small ? 0.92 : 1}><path d="M-46 -14C-46 -46 -26 -56 0 -56S46 -46 46 -14C46 26 26 52 0 52S-46 26 -46 -14Z" fill={skin} opacity={0} /></G>}
    {k.children}
  </g>;
}
void soft; void line; export type { P };
