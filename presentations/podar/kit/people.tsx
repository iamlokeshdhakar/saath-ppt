import { memo } from "react";
import { C, G, Line, Paint, wash } from "./paint";
import { curve, oval, straight } from "./pencil";
import type { P } from "./pencil";

export type Look = {
  kind?: "small" | "kid" | "teen" | "adult"; skin?: string; hair?: "crop" | "curl" | "bob" | "plaits" | "pony" | "bun" | "bald" | "long"; hairc?: string;
  wear?: "shirt" | "frock" | "saree" | "kurta" | "pinafore" | "coat"; top?: string; low?: string; eyes?: "open" | "closed" | "down" | "happy" | "wide"; mouth?: "smile" | "grin" | "flat" | "o" | "small" | "sad";
  look?: number; up?: number; tilt?: number; l?: [P, P]; r?: [P, P]; bag?: string; tie?: boolean; bindi?: boolean; specs?: boolean; legs?: boolean; back?: boolean; walk?: number; ribbon?: string;
};
const size = { small: { t: 84, h: 33, s: 27, leg: 74, head: 0.98 }, kid: { t: 100, h: 36, s: 31, leg: 100, head: 1 }, teen: { t: 126, h: 38, s: 39, leg: 158, head: 0.98 }, adult: { t: 140, h: 45, s: 45, leg: 186, head: 1 } };
/** How far the feet are below the shoulders. */
export const feet = (k: Look["kind"] = "kid") => size[k].t + size[k].leg;
/** From the soles to the top of the head. */
export const tallness = (k: Look["kind"] = "kid") => feet(k) + 14 + 118 * size[k].head;

/** An arm or a leg: a soft tube with a line on each side. */
export const Limb = memo(function Limb({ p, w = 24, c }: { p: P[]; w?: number; c: string }) {
  const d = "M" + curve(p).map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join("L");
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={C.ink} strokeWidth={w + 5} opacity={0.88} /><path d={d} stroke={c} strokeWidth={w} /></g>;
});
const face = oval(0, 0, 48, 53), ear = oval(0, 0, 9, 13), cap = {
  crop: curve([[-50, 6], [-53, -26], [-34, -56], [2, -66], [36, -56], [53, -26], [50, 4], [42, -18], [20, -32], [-8, -27], [-34, -30], [-43, -14]], true),
  curl: curve([[-52, 8], [-60, -14], [-50, -34], [-46, -54], [-22, -60], [-4, -72], [20, -62], [42, -56], [50, -36], [60, -16], [51, 6], [40, -18], [18, -28], [-8, -24], [-32, -28], [-43, -10]], true),
  girl: curve([[-51, 12], [-56, -24], [-36, -58], [0, -67], [36, -58], [56, -24], [51, 12], [43, -14], [22, -38], [0, -45], [-20, -38], [-43, -14]], true),
  bob: curve([[-54, 40], [-62, 4], [-54, -40], [-24, -64], [6, -68], [38, -58], [59, -30], [61, 8], [52, 42], [42, 38], [44, 0], [34, -24], [0, -22], [-34, -24], [-44, 0], [-42, 38]], true),
  long: curve([[-54, 70], [-64, 10], [-56, -36], [-26, -64], [6, -68], [38, -58], [60, -30], [64, 14], [56, 72], [38, 66], [44, 6], [38, -20], [10, -42], [-16, -36], [-42, -12], [-42, 40], [-38, 68]], true),
};
const backHair = oval(0, -2, 53, 58), bun = oval(34, -46, 24, 21), pony = curve([[34, -40], [64, -48], [82, -14], [76, 30], [60, 40], [58, 6], [44, -16]], true), plait = (q: number) => curve([[q * 42, 14], [q * 60, 24], [q * 62, 58], [q * 54, 88], [q * 44, 86], [q * 44, 52], [q * 38, 28]], true);
const pl = plait(-1), pr = plait(1), strand = curve([[-28, -48], [-4, -58], [24, -50]]), strand2 = curve([[-40, -30], [-24, -46], [-6, -50]]);
const smile = curve([[-14, 0], [-6, 8], [6, 8], [14, 0]]), grin = curve([[-17, -2], [-8, 2], [8, 2], [17, -2], [9, 13], [-9, 13]], true), small = curve([[-8, 2], [0, 6], [8, 2]]), sad = curve([[-10, 7], [0, 1], [10, 7]]), flat = straight([[-9, 3], [9, 3]]), oh = oval(0, 4, 6, 8), nose = curve([[-2, -4], [3, 5], [-3, 8]]);
const lidD = curve([[-8, 0], [0, 5], [8, 0]]), lidH = curve([[-8, 3], [0, -5], [8, 3]]), brow = curve([[-9, 2], [0, -2], [9, 1]]);

export const Head = memo(function Head({ skin = C.skin, hair = "crop", hairc = C.hair, eyes = "open", mouth = "smile", look = 0, up = 0, bindi, specs, back, ribbon = C.coral }: Look) {
  const x = look * 15, y = -up * 9 + 4, H = ({ p }: { p: P[] }) => <Paint p={p} c={hairc} a={0.82} off={0} under={C.page} w={2.3} />;
  const top = hair === "crop" ? cap.crop : hair === "curl" ? cap.curl : hair === "bob" ? cap.bob : hair === "long" ? cap.long : cap.girl;
  return <g>
    {hair === "bun" && <H p={bun} />}{hair === "pony" && <><H p={pony} /><circle cx={44} cy={-36} r={8} fill={ribbon} /></>}{hair === "plaits" && <><H p={pl} /><H p={pr} /><circle cx={-50} cy={62} r={8} fill={ribbon} /><circle cx={50} cy={62} r={8} fill={ribbon} /></>}
    {hair !== "bob" && hair !== "long" && [-1, 1].map((q) => <G key={q} x={q * 48 - look * 4} y={6}><Paint p={ear} c={skin} a={0.86} off={0} under={C.page} w={2.3} /></G>)}
    <Paint p={face} c={skin} a={0.86} off={0} under={C.page} w={2.6} />
    {back ? <H p={backHair} /> : <>
      <G x={x - 27} y={y + 17}><path d="M-11 0A11 8 0 1 0 11 0A11 8 0 1 0 -11 0Z" fill={C.coral} opacity={0.32} /></G><G x={x + 27} y={y + 17}><path d="M-11 0A11 8 0 1 0 11 0A11 8 0 1 0 -11 0Z" fill={C.coral} opacity={0.32} /></G>
      {[-1, 1].map((q) => <G key={q} x={x + q * 18} y={y}>
        {eyes === "open" || eyes === "wide" ? <><ellipse rx={eyes === "wide" ? 5.6 : 4.6} ry={eyes === "wide" ? 7 : 5.8} fill={C.ink} /><circle cx={1.6} cy={-2} r={1.6} fill="#fff" /></> : <Line p={eyes === "happy" ? lidH : lidD} w={3.2} />}
        <G y={eyes === "wide" ? -19 : -16}><Line p={brow} w={2.6} o={0.7} /></G>{specs && <ellipse rx={14} ry={13} fill="none" stroke={C.ink} strokeWidth={2.6} />}</G>)}
      {specs && <path d={`M${x - 4} ${y}h8`} stroke={C.ink} strokeWidth={2.6} />}
      <G x={x + look * 3} y={y + 9}><Line p={nose} w={2} o={0.6} /></G>
      <G x={x} y={y + 24}>{mouth === "grin" ? <Paint p={grin} c="#fff" a={1} off={0} w={2.6} /> : mouth === "o" ? <Paint p={oh} c={C.coral} off={0} w={2.6} /> : <Line p={mouth === "smile" ? smile : mouth === "small" ? small : mouth === "sad" ? sad : flat} w={3} />}</G>
      <H p={top} /><Line p={strand} w={1.6} c="#8a7d88" o={0.7} />{hair !== "bun" && <Line p={strand2} w={1.4} c="#8a7d88" o={0.6} />}
      {bindi && <circle cx={x * 1.1} cy={y - 24} r={4} fill={C.coral} />}
    </>}
  </g>;
});

/** A whole person. Placed by the middle of the shoulders; arms are an elbow and a hand from there. */
export const Person = memo(function Person(q: Look) {
  const { kind = "kid", skin = C.skin, wear = "shirt", top = C.sky, low = C.night, l = [[-46, 52], [-44, 100]], r = [[46, 52], [44, 100]], bag, tie, legs = true, walk = 0, look = 0, tilt = 0, back } = q;
  const z = size[kind], sk = wash(skin, 0.86), tc = wash(top, 0.66), lc = wash(low, 0.7), big = kind === "adult" || kind === "teen", aw = big ? 25 : 20, long = wear === "saree" || wear === "kurta" || wear === "coat";
  const f1: P = [-15 - walk * 26, z.t + z.leg - 6 - Math.max(0, walk) * 6], f2: P = [15 + walk * 26, z.t + z.leg - 6 - Math.max(0, -walk) * 6];
  const hem = !legs ? z.t + 14 : wear === "saree" ? z.t + z.leg - 14 : wear === "kurta" ? z.t + z.leg * 0.42 : wear === "coat" ? z.t + 50 : wear === "frock" || wear === "pinafore" ? z.t + z.leg * 0.42 : z.t;
  const flare = !legs ? 4 : wear === "frock" || wear === "pinafore" ? 20 : wear === "saree" ? 14 : long ? 6 : 0;
  const torso = curve([[-z.s * 0.5, -4], [-z.s, 6], [-z.h, z.t * 0.55], [-z.h - 2, z.t], [-z.h - flare, hem], [0, hem + (flare ? 7 : 3)], [z.h + flare, hem], [z.h + 2, z.t], [z.h, z.t * 0.55], [z.s, 6], [z.s * 0.5, -4]], true);
  const pants = straight([[-z.h - 1, z.t - 12], [z.h + 1, z.t - 12], [z.h - 1, z.t + (big ? 30 : 40)], [2, z.t + (big ? 34 : 44)], [-2, z.t + (big ? 34 : 44)], [-z.h + 1, z.t + (big ? 30 : 40)]], true);
  const arm = (a: [P, P], s: number) => { const sh: P = [s * (z.s - 5), 16]; const mid: P = [(sh[0] + a[0][0]) / 2, (sh[1] + a[0][1]) / 2]; const sleeve = big || wear === "coat"; return <><Limb p={[sh, a[0], a[1]]} w={aw - 5} c={sk} /><Limb p={sleeve ? [sh, a[0], [(a[0][0] * 0.35 + a[1][0] * 0.65), (a[0][1] * 0.35 + a[1][1] * 0.65)]] : [sh, mid]} w={aw + 2} c={wear === "saree" ? wash(low, 0.6) : tc} /><circle cx={a[1][0]} cy={a[1][1]} r={aw * 0.46} fill={sk} stroke={C.ink} strokeWidth={2.6} /></>; };
  const front = (a: [P, P]) => Math.abs(a[1][0]) < z.h * 0.9 || a[1][1] < 30;
  return <g>
    {bag && !back && <Paint p={curve([[-z.s - 9, 12], [-z.s - 13, z.t - 10], [0, z.t + 2], [z.s + 13, z.t - 10], [z.s + 9, 12], [0, 2]], true)} c={bag} />}
    {legs && wear !== "saree" && <>{[f1, f2].map((e, i) => <g key={i}><Limb p={[[(i ? 1 : -1) * z.h * 0.45, z.t], [(e[0] + (i ? 1 : -1) * z.h * 0.45) / 2, z.t + z.leg * 0.5], e]} w={big ? 26 : 19} c={big ? lc : sk} /><Paint p={curve([[e[0] - 14, e[1] - 4], [e[0] + (i ? 10 : 2), e[1] - 10], [e[0] + 17, e[1] + 4], [e[0] + 14, e[1] + 9], [e[0] - 14, e[1] + 9]], true)} c={C.ink} a={0.85} off={0} under={C.ink} w={2} /></g>)}{(wear === "shirt" || wear === "coat") && <Paint p={pants} c={low} a={0.7} off={0} />}</>}
    {legs && wear === "saree" && [-16, 16].map((x) => <ellipse key={x} cx={x} cy={z.t + z.leg - 4} rx={13} ry={6} fill={sk} stroke={C.ink} strokeWidth={2.4} />)}
    {!front(l) && arm(l, -1)}{!front(r) && arm(r, 1)}
    <Limb p={[[0, -16], [0, 4]]} w={big ? 22 : 18} c={sk} />
    <Paint p={torso} c={wear === "pinafore" ? low : top} a={wear === "pinafore" ? 0.7 : 0.66} off={3} />
    {wear === "pinafore" && <Paint p={curve([[-z.s * 0.6, -4], [-z.s, 8], [-z.s + 2, 34], [-12, 36], [0, 22], [12, 36], [z.s - 2, 34], [z.s, 8], [z.s * 0.6, -4], [0, 6]], true)} c={top} off={0} w={2.4} />}
    {wear === "saree" && <><Paint p={curve([[z.s * 0.5, -6], [z.s + 2, 8], [z.s - 4, z.t * 0.5], [-z.h * 0.2, z.t * 0.9], [-z.h - 6, z.t + 8], [-z.h + 2, z.t * 0.5], [-4, 18]], true)} c={low} a={0.72} off={0} w={2.8} />{legs && <><Line p={curve([[-z.h, z.t + 26], [0, z.t + 60], [z.h + 4, z.t + 50]])} w={2} o={0.5} /><Line p={curve([[-8, z.t + 40], [-14, z.t + 110], [-10, z.t + z.leg - 24]])} w={2} o={0.5} /><Line p={curve([[12, z.t + 56], [12, z.t + 120], [18, z.t + z.leg - 24]])} w={2} o={0.5} /></>}</>}
    {(wear === "shirt" || wear === "kurta" || wear === "coat") && !back && <><Line p={straight([[-12, -4], [0, 14], [12, -4]])} w={2.6} /><Line p={straight([[0, 14], [0, wear === "kurta" ? 62 : z.t - 6]])} w={1.8} o={0.55} /></>}
    {wear === "coat" && <><Line p={straight([[-14, -4], [-6, 50], [0, 70]])} w={2.6} /><Line p={straight([[14, -4], [6, 50], [0, 70]])} w={2.6} /></>}
    {tie && !back && <Paint p={straight([[-6, 10], [6, 10], [9, 48], [0, 58], [-9, 48]], true)} c={C.coral} a={0.8} off={0} w={2.4} />}
    {bag && !back && [-1, 1].map((s) => <Line key={s} p={curve([[s * (z.s - 11), 0], [s * (z.s - 8), 30], [s * (z.s + 1), 58]])} w={7} c={bag} o={1} />)}
    {back && bag && <><Paint p={curve([[-z.s - 2, 16], [-z.s - 6, z.t - 6], [0, z.t + 6], [z.s + 6, z.t - 6], [z.s + 2, 16], [0, 6]], true)} c={bag} /><Paint p={curve([[-22, z.t * 0.52], [22, z.t * 0.52], [24, z.t * 0.88], [-24, z.t * 0.88]], true)} c={bag} a={0.85} off={0} w={2.4} /></>}
    {front(l) && arm(l, -1)}{front(r) && arm(r, 1)}
    <G y={-14 - 50 * z.head} s={z.head} r={tilt} x={look * 3}><Head {...q} /></G>
  </g>;
});
/** Someone standing on the floor at y. */
export function Stand({ x, y, s = 1, turn = 0, flip, ...q }: Look & { x: number; y: number; s?: number; turn?: number; flip?: boolean }) {
  return <G x={x} y={y} r={turn}><G y={-feet(q.kind) * s - 4} s={s} sx={flip ? -1 : 1}><Person {...q} /></G></G>;
}
