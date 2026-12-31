import { memo } from "react";
import { C, G, Line } from "./ink";
import { blob, box, oval, poly, seeded } from "./draw";
import type { P } from "./draw";

// Nobody here is a real child. Faces are made up, from a few skins, hairs and shirts.
export type Hair = "crop" | "side" | "quiff" | "curly" | "braids" | "bob" | "scarf" | "bun" | "long" | "thin";
export type Look = { skin?: string; hair?: Hair; specs?: boolean; mouth?: "flat" | "smile" | "big" | "o" | "sad"; eyes?: "open" | "closed" | "down" | "up" | "side"; brow?: number; beard?: boolean; bindi?: boolean; hc?: string; scarf?: string };

/** A head. Chin near 0,36. About 62 wide and 84 high. */
export const Head = memo(function Head({ skin = C.skin1, hair = "crop", specs, mouth = "flat", eyes = "open", brow = 0, beard, bindi, hc = C.hair, scarf = "#efe6da" }: Look) {
  const dark = "#3a2220";
  const ex = 11.5, lid = eyes === "closed", dy = eyes === "down" ? 2 : eyes === "up" ? -2 : 0, dx = eyes === "side" ? 2.4 : 0;
  return (
    <g>
      {hair === "long" && <path d={blob([[-33, -14], [-40, 18], [-41, 50], [-33, 74], [-20, 66], [-22, 30], [-14, -10], [14, -10], [22, 30], [20, 66], [33, 74], [41, 50], [40, 18], [33, -14], [0, -46]])} fill={hc} />}
      {hair === "bob" && <path d={blob([[-34, -14], [-37, 14], [-30, 34], [0, 30], [30, 34], [37, 14], [34, -14], [0, -46]])} fill={hc} />}
      {hair === "bun" && <path d={oval(0, -48, 17, 14)} fill={hc} />}
      {hair !== "scarf" && [-1, 1].map((s) => <path key={s} d={oval(s * 29.5, 2, 5.5, 8.5)} fill={skin} />)}
      <path d={blob([[-28, -20], [-29, 4], [-24, 22], [-10, 36], [0, 38], [10, 36], [24, 22], [29, 4], [28, -20], [0, -40]])} fill={skin} />
      <path d={blob([[10, 36], [24, 22], [29, 4], [28, -20], [22, 0], [16, 20], [2, 37]])} fill="#5a2a18" opacity={0.13} />
      {beard && <path d={blob([[-26, 8], [-24, 24], [-10, 39], [0, 41], [10, 39], [24, 24], [26, 8], [16, 16], [0, 15], [-16, 16]])} fill={hc} opacity={0.88} />}
      {hair === "crop" && <path d={blob([[-30, 0], [-32, -20], [-22, -38], [0, -45], [22, -38], [32, -20], [30, 0], [26, -14], [12, -24], [-12, -24], [-26, -14]], 0.9)} fill={hc} />}
      {hair === "thin" && <path d={blob([[-30, 2], [-32, -16], [-24, -32], [-10, -37], [10, -37], [24, -32], [32, -16], [30, 2], [26, -12], [18, -28], [-18, -28], [-26, -12]], 0.9)} fill={hc} />}
      {hair === "side" && <path d={blob([[-30, 0], [-33, -22], [-20, -40], [4, -46], [26, -38], [32, -18], [30, 0], [25, -16], [10, -22], [-6, -30], [-18, -20], [-26, -12]], 0.9)} fill={hc} />}
      {hair === "quiff" && <path d={blob([[-30, 0], [-32, -22], [-18, -42], [2, -54], [24, -46], [32, -22], [30, 0], [26, -14], [16, -26], [-4, -22], [-20, -26], [-26, -12]], 0.9)} fill={hc} />}
      {hair === "curly" && <g fill={hc}>{[[-27, -18, 11], [-20, -32, 12], [-6, -40, 13], [10, -40, 13], [22, -31, 12], [28, -17, 11], [0, -30, 14]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>}
      {["braids", "bob", "bun", "long"].includes(hair) && <path d={blob([[-30, 4], [-34, -20], [-20, -40], [0, -45], [20, -40], [34, -20], [30, 4], [25, -12], [0, -32], [-25, -12]], 0.85)} fill={hc} />}
      {["braids", "bob", "bun", "long"].includes(hair) && <Line d="M0 -44V-31" c={skin} w={1.6} o={0.8} />}
      {hair === "scarf" && <path fillRule="evenodd" d={blob([[-36, -14], [-38, 18], [-34, 52], [0, 62], [34, 52], [38, 18], [36, -14], [0, -48]]) + blob([[-24, -16], [-25, 6], [-18, 24], [0, 33], [18, 24], [25, 6], [24, -16], [0, -31]])} fill={scarf} />}
      {bindi && <circle cx={0} cy={-13} r={2.1} fill={C.red} />}
      {[-1, 1].map((s) => <g key={s}>
        <path d={`M${s * ex - 6} ${-8 + s * brow}Q${s * ex} ${-12.5} ${s * ex + 6} ${-8 - s * brow}`} fill="none" stroke={hc} strokeWidth={2.6} strokeLinecap="round" />
        {lid ? <path d={`M${s * ex - 5} 0Q${s * ex} 4 ${s * ex + 5} 0`} fill="none" stroke={dark} strokeWidth={2.2} strokeLinecap="round" /> : <><path d={oval(s * ex, 0, 5.6, 4)} fill="#fff" /><circle cx={s * ex + dx} cy={dy} r={3.3} fill={dark} /><circle cx={s * ex + dx + 1} cy={dy - 1.2} r={0.9} fill="#fff" /></>}
      </g>)}
      <path d="M-1 4Q-4.5 13 1 14" fill="none" stroke="#5a2a18" strokeWidth={2} strokeLinecap="round" opacity={0.55} />
      {mouth === "flat" && <path d="M-7 23Q0 24.5 7 23" fill="none" stroke="#7c332c" strokeWidth={2.6} strokeLinecap="round" />}
      {mouth === "smile" && <path d="M-9 21Q0 30 9 21" fill="none" stroke="#7c332c" strokeWidth={2.8} strokeLinecap="round" />}
      {mouth === "sad" && <path d="M-8 25Q0 19 8 25" fill="none" stroke="#7c332c" strokeWidth={2.6} strokeLinecap="round" />}
      {mouth === "big" && <path d="M-11 20Q0 22 11 20Q8 32 0 32Q-8 32 -11 20Z" fill="#7c332c" />}
      {mouth === "big" && <path d="M-8.5 21.5Q0 23 8.5 21.5L7.5 24.5H-7.5Z" fill="#fff" />}
      {mouth === "o" && <path d={oval(0, 24, 4.6, 5.6)} fill="#7c332c" />}
      {specs && <g fill="none" stroke="#3a2a30" strokeWidth={2.2}><path d={oval(-ex, 0, 9.4, 8)} /><path d={oval(ex, 0, 9.4, 8)} /><path d="M-2.4 -1Q0 -3 2.4 -1M-21 -1L-29 -3M21 -1L29 -3" /></g>}
    </g>
  );
});
const Braid = ({ s, y = 26, n = 5, c = C.hair }: { s: number; y?: number; n?: number; c?: string }) => <g>{Array.from({ length: n }, (_, i) => <path key={i} d={oval(s * (30 + Math.min(i, 2) * 1.6), y - 14 + i * 13, 7.5 - i * 0.4, 9)} fill={c} />)}<path d={`M${s * 34} ${y + n * 13 - 14}l-9 -5v10ZM${s * 34} ${y + n * 13 - 14}l9 -5v10Z`} fill={C.maroon} /></g>;
/** The check of a school shirt. */
const Check = memo(function Check({ id, c, a = "#a89ad0", b = "#fff" }: { id: string; c: string; a?: string; b?: string }) { return <defs><pattern id={id} width={9} height={9} patternUnits="userSpaceOnUse"><rect width={9} height={9} fill={c} /><path d="M2 0V9" stroke={a} strokeWidth={1.2} /><path d="M6.5 0V9" stroke={b} strokeWidth={1} opacity={0.6} /></pattern></defs>; });
/** Head and shoulders in uniform, for a passport photo. Fits 120 by 150 around 0,0. */
export const Bust = memo(function Bust({ look = {}, bg = C.studio, lanyard = false }: { look?: Look; bg?: string; lanyard?: boolean }) {
  const skin = look.skin ?? C.skin1, girl = look.hair === "braids" || look.hair === "bob" || look.hair === "scarf";
  return (
    <g>
      <rect x={-90} y={-110} width={180} height={220} fill={bg} />
      <path d={oval(0, -20, 74, 84)} fill="#fff" opacity={0.13} />
      <Check id="uni" c={C.lilac} />
      <path d={blob([[-74, 112], [-66, 56], [-44, 40], [-16, 32], [16, 32], [44, 40], [66, 56], [74, 112]], 0.8)} fill="url(#uni)" />
      <path d={poly([[-13, 14], [13, 14], [15, 40], [0, 50], [-15, 40]], 6)} fill={skin} /><path d="M-13 24Q0 34 13 24V30Q0 42 -13 30Z" fill="#5a2a18" opacity={0.18} />
      <path d="M-15 30L-26 40L-8 58L0 46Z" fill="#e6dff6" /><path d="M15 30L26 40L8 58L0 46Z" fill="#e6dff6" />
      <path d="M-6 47H6L8 56L11 100H-11L-8 56Z" fill={C.tie} /><path d="M-8 66L9 60M-9 80L10 74M-10 94L11 88" stroke={C.yellow} strokeWidth={2.4} opacity={0.75} />
      {lanyard && <Line d="M-24 38Q-20 66 -4 84M24 38Q20 66 4 84" c="#2d5fc0" w={4} />}
      <G y={-16} s={1.08}>{look.hair === "braids" && <><Braid s={-1} /><Braid s={1} /></>}<Head {...look} /></G>
    </g>
  );
});
const skins = [C.skin1, C.skin2, C.skin3, C.skin1, C.skin4], boys: Hair[] = ["crop", "side", "quiff", "curly", "side", "crop"], girls: Hair[] = ["braids", "braids", "bob", "braids", "scarf", "braids"];
const backs = [C.studio, "#4aa6de", "#e9eef2", "#2f7fc4", "#59b1c9", "#e9eef2", "#3d9bd8"];
/** A made-up pupil for each number. */
export const pupil = (i: number): { look: Look; bg: string; lanyard: boolean } => { const a = seeded(i + 3), b = seeded(i * 3 + 11), girl = seeded(i * 7 + 5) > 0.5; return { look: { skin: skins[Math.floor(a * skins.length)], hair: (girl ? girls : boys)[Math.floor(b * 6)], specs: seeded(i * 5 + 1) > 0.86, bindi: girl && b > 0.7, mouth: "flat", brow: 0 }, bg: backs[Math.floor(seeded(i * 11 + 2) * backs.length)], lanyard: seeded(i * 13) > 0.7 }; };

type Arm = [P, P];
export type Body = Look & { wear?: "uniform" | "polo" | "saree" | "kurti" | "suit" | "shirt" | "frock"; top?: string; low?: string; l?: Arm; r?: Arm; kid?: boolean; back?: boolean; sit?: boolean; tilt?: number; step?: number; half?: boolean; look?: Look };
const Limb = ({ from, arm, c, skin, w, long }: { from: P; arm: Arm; c: string; skin: string; w: number; long?: boolean }) => { const [e, h] = arm; const m: P = long ? [e[0] + (h[0] - e[0]) * 0.82, e[1] + (h[1] - e[1]) * 0.82] : [from[0] + (e[0] - from[0]) * 0.8, from[1] + (e[1] - from[1]) * 0.8]; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${from}L${e}L${h}`} stroke={skin} strokeWidth={w * 0.8} /><path d={long ? `M${from}L${e}L${m}` : `M${from}L${m}`} stroke={c} strokeWidth={w * 1.12} /><circle cx={h[0]} cy={h[1]} r={w * 0.56} fill={skin} /></g>; };
/** A whole person. Feet at 0,0. A child is about 290 high, a grown-up about 420. */
export function Person({ wear = "uniform", top, low, l, r, kid = false, half = false, tilt = 0, step = 0, ...look }: Body) {
  const skin = look.skin ?? C.skin1, H = kid ? 1 : 1.0, leg = kid ? 104 : 178, tor = kid ? 108 : 138, w = kid ? 38 : 47;
  const hip = -leg, sh = hip - tor, uniform = wear === "uniform" || wear === "polo", dress = wear === "saree" || wear === "kurti" || wear === "frock";
  const tc = top ?? (wear === "uniform" ? "url(#uni)" : wear === "polo" ? C.maroon : wear === "suit" ? "#3d3558" : C.teal), sleeve = top ?? (wear === "uniform" ? C.lilac : wear === "polo" ? C.maroon : wear === "suit" ? "#3d3558" : C.teal), lc = low ?? (uniform ? C.tie : "#3a3040");
  const girl = kid && ["braids", "bob", "scarf"].includes(look.hair ?? "");
  const L: Arm = l ?? [[-w - 14, sh + tor * 0.55], [-w - 8, sh + tor * 0.98]], R: Arm = r ?? [[w + 14, sh + tor * 0.55], [w + 8, sh + tor * 0.98]];
  return (
    <g>
      <Check id="uni" c={C.lilac} />
      {!half && <><ellipse cx={0} cy={4} rx={w * 1.7} ry={9} fill="#000" opacity={0.16} />
        {!(wear === "saree") && [-1, 1].map((s) => <g key={s}><path d={poly([[s * (w * 0.5) - 13, hip - 8], [s * (w * 0.5) + 13, hip - 8], [s * (w * 0.46 + step * s * 9) + 11, -10], [s * (w * 0.46 + step * s * 9) - 11, -10]], 5)} fill={girl || wear === "frock" ? skin : lc} />{girl && <path d={box(s * w * 0.46 - 11, -46, 22, 38, 4)} fill="#fff" />}<path d={blob([[s * w * 0.46 - 14, -14], [s * w * 0.46 + 14, -14], [s * w * 0.46 + 16 + s * 6, 0], [s * w * 0.46 - 14 + s * 6, 0]])} fill="#2b2024" /></g>)}
        {girl && <path d={poly([[-w + 4, hip - 14], [w - 4, hip - 14], [w + 14, hip + 44], [-w - 14, hip + 44]], 6)} fill={lc} />}</>}
      {wear === "saree" && <path d={blob([[-w, sh + tor * 0.6], [w, sh + tor * 0.6], [w + 16, -20], [w + 20, 0], [-w - 20, 0], [-w - 16, -20]], 0.7)} fill={tc} />}
      <path d={blob([[-w, sh + 14], [-16, sh - 2], [16, sh - 2], [w, sh + 14], [w - 1, sh + tor * 0.6], [w + (dress ? 6 : 0), hip + (wear === "kurti" || wear === "frock" ? 58 : 6)], [-w - (dress ? 6 : 0), hip + (wear === "kurti" || wear === "frock" ? 58 : 6)], [-w + 1, sh + tor * 0.6]], 0.75)} fill={tc} />
      {wear === "saree" && <><path d={blob([[-w + 2, sh + 12], [-8, sh + 4], [w + 6, hip - 6], [w + 4, hip + 60], [-6, hip - 14]], 0.7)} fill={low ?? C.yellow} opacity={0.95} /><path d={`M${-w + 4} ${sh + 16}Q${-4} ${sh + tor * 0.5} ${w + 4} ${hip + 40}`} stroke={C.maroon} strokeWidth={5} fill="none" opacity={0.5} /></>}
      <path d={poly([[-12, sh - 20], [12, sh - 20], [14, sh + 6], [0, sh + 16], [-14, sh + 6]], 5)} fill={skin} />
      {wear === "uniform" && <><path d={`M-14 ${sh}L-22 ${sh + 8}L-6 ${sh + 24}L0 ${sh + 14}Z`} fill="#e6dff6" /><path d={`M14 ${sh}L22 ${sh + 8}L6 ${sh + 24}L0 ${sh + 14}Z`} fill="#e6dff6" /><path d={`M-5 ${sh + 15}H5L9 ${sh + 78}L0 ${sh + 88}L-9 ${sh + 78}Z`} fill={C.tie} /></>}
      {wear === "polo" && <path d={`M-15 ${sh}L-20 ${sh + 9}L-4 ${sh + 22}H4L20 ${sh + 9}L15 ${sh}L0 ${sh + 15}Z`} fill={C.yellow} />}
      {wear === "suit" && <><path d={`M-14 ${sh}L0 ${sh + 62}L14 ${sh}L0 ${sh + 14}Z`} fill="#fff" /><path d={`M-5 ${sh + 13}H5L7 ${sh + 48}L0 ${sh + 58}L-7 ${sh + 48}Z`} fill={C.maroon} /></>}
      {wear === "shirt" && <path d={`M-14 ${sh}L-20 ${sh + 9}L-4 ${sh + 22}L0 ${sh + 12}L4 ${sh + 22}L20 ${sh + 9}L14 ${sh}L0 ${sh + 14}Z`} fill="#fff" opacity={0.7} />}
      <Limb from={[-w + 5, sh + 20]} arm={L} c={sleeve} skin={skin} w={kid ? 21 : 25} long={wear === "suit"} /><Limb from={[w - 5, sh + 20]} arm={R} c={sleeve} skin={skin} w={kid ? 21 : 25} long={wear === "suit"} />
      <G y={sh - 44 * H} r={tilt} s={kid ? 1.04 : 1.1}>{look.hair === "braids" && <><Braid s={-1} n={4} /><Braid s={1} n={4} /></>}<Head {...look} /></G>
    </g>
  );
}
