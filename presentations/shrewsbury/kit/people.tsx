import { memo } from "react";
import { C, Felt, G, Pen, Rope } from "./thread";
import { blob, cut, disc, line } from "./draw";
import type { P } from "./draw";

// Sewn people. Feet stand at 0,0 and a grown-up is about 330 high. Make a child smaller with G's s, and give a bigger head with `head`.
type Hair = "crop" | "curl" | "bun" | "plait" | "pony" | "bob" | "greybun" | "grey";
export type Look = {
  wear: "blazer" | "sari" | "kurta" | "cardigan" | "gown" | "night"; top?: string; low?: string; trim?: string; skin?: string; hair?: Hair; head?: number;
  l?: [P, P]; r?: [P, P]; look?: number; tilt?: number; nod?: number; eyes?: "open" | "closed" | "down" | "up"; mouth?: "smile" | "big" | "flat" | "o" | "small"; kilt?: boolean; back?: boolean; bindi?: boolean; glasses?: boolean; tash?: boolean; step?: number; bag?: string;
};
const F = {
  face: blob([[-29, -12], [-28, 12], [-18, 30], [0, 37], [18, 30], [28, 12], [29, -12], [17, -34], [-17, -34]], 0.4),
  crop: blob([[-31, -2], [-35, -22], [-24, -42], [2, -48], [26, -41], [35, -21], [31, -2], [26, -17], [9, -25], [-10, -22], [-25, -15]], 0.6),
  curl: blob([[-33, 0], [-40, -14], [-35, -30], [-26, -44], [-10, -50], [6, -52], [22, -47], [34, -36], [40, -18], [33, 0], [25, -16], [6, -22], [-12, -20], [-25, -13]], 1.4),
  part: blob([[-30, 8], [-36, -16], [-25, -41], [0, -48], [25, -41], [36, -16], [30, 8], [25, -13], [1, -31], [-24, -13]], 0.6),
  bobB: blob([[-34, -18], [-38, 14], [-29, 34], [0, 26], [29, 34], [38, 14], [34, -18], [0, -44]], 0.8),
  backH: blob([[-31, 10], [-35, -16], [-24, -41], [0, -48], [24, -41], [35, -16], [31, 10], [17, 28], [0, 32], [-17, 28]], 0.6),
  bun: disc(25, -30, 19, 17), bunB: disc(0, 6, 22, 19), pony: blob([[20, -28], [38, -22], [46, 6], [42, 40], [34, 54], [30, 26], [22, 0]], 0.8),
  plait: blob([[14, -6], [32, 8], [38, 44], [35, 82], [28, 100], [22, 82], [20, 44], [8, 12]], 0.8), plaitB: blob([[-10, 12], [10, 12], [13, 60], [8, 112], [0, 126], [-8, 112], [-13, 60]], 0.8),
  neck: cut([[-10, -262], [10, -262], [12, -226], [-12, -226]], 3, 0.4),
  jacket: cut([[-42, -226], [-15, -242], [15, -242], [42, -226], [43, -170], [42, -124], [-42, -124], [-43, -170]], 9, 0.8),
  shirtV: cut([[-14, -243], [14, -243], [0, -178]], 2, 0.3), tie: cut([[-5, -238], [5, -238], [7, -192], [0, -180], [-7, -192]], 2, 0.3), lapL: cut([[-15, -243], [-24, -222], [-1, -172]], 2, 0.3), lapR: cut([[15, -243], [24, -222], [1, -172]], 2, 0.3),
  legL: cut([[-36, -130], [-2, -130], [-5, -10], [-30, -10]], 4, 0.6), legR: cut([[2, -130], [36, -130], [30, -10], [5, -10]], 4, 0.6), sockL: cut([[-26, -70], [-7, -70], [-9, -10], [-24, -10]], 4, 0.4), sockR: cut([[7, -70], [26, -70], [24, -10], [9, -10]], 4, 0.4),
  kilt: cut([[-36, -130], [36, -130], [48, -62], [-48, -62]], 5, 0.8), shoe: disc(0, 0, 21, 8, 9, 0.02),
  sariLow: cut([[-31, -168], [31, -168], [47, -64], [56, -4], [-55, -4], [-46, -64]], 9, 0.9), blouse: blob([[-26, -238], [0, -244], [26, -238], [41, -220], [34, -190], [30, -150], [0, -146], [-30, -150], [-34, -190], [-41, -220]], 0.6),
  pallu: cut([[14, -244], [38, -238], [44, -210], [14, -156], [-35, -138], [-35, -170]], 6, 0.8), palluB: cut([[24, -238], [44, -228], [60, -150], [58, -70], [36, -76], [34, -160]], 8, 0.8),
  kurta: cut([[-40, -228], [-15, -242], [15, -242], [40, -228], [42, -170], [48, -78], [-48, -78], [-42, -170]], 9, 0.8), gown: cut([[-46, -228], [-15, -243], [15, -243], [46, -228], [56, -150], [70, -22], [-70, -22], [-56, -150]], 9, 1),
  bag: cut([[-37, -228], [37, -228], [42, -146], [-42, -146]], 16, 1),
};
const Arm = ({ from, arm, c, skin, w = 24 }: { from: P; arm: [P, P]; c: string; skin: string; w?: number }) => {
  const [e, h] = arm, dx = h[0] - e[0], dy = h[1] - e[1], n = Math.hypot(dx, dy) || 1, wr: P = [h[0] - (dx / n) * 9, h[1] - (dy / n) * 9], d = line([from, e, wr]);
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#080d22" strokeOpacity={0.2} strokeWidth={w} transform="translate(3 5)" /><circle cx={h[0]} cy={h[1]} r={w * 0.46} fill={skin} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeOpacity={0.36} strokeWidth={2.6} strokeDasharray="8 7" transform={`translate(${from[0] < 0 ? -w * 0.33 : w * 0.33} 0)`} /></g>;
};
/** A head on its own, for beds, cars and pockets. */
export const Head = memo(function Head({ skin = C.skin1, hair = "crop", look = 0, nod = 0, eyes = "open", mouth = "smile", back, bindi, glasses, tash }: Partial<Look>) {
  const hc = hair.startsWith("grey") ? C.grey : C.hair, x = look * 5, y = nod * 4;
  if (back) return <><Felt d={F.backH} c={hc} e={null} sh={3} />{(hair === "bun" || hair === "greybun") && <Felt d={F.bunB} c={hc} sh={2} w={2} />}{hair === "plait" && <Felt d={F.plaitB} c={hc} sh={3} w={2} />}{hair === "pony" && <Felt d={F.plaitB} c={hc} sh={3} w={2} />}</>;
  return (
    <>
      {(hair === "bun" || hair === "greybun") && <Felt d={F.bun} c={hc} sh={2} w={2} />}{hair === "plait" && <Felt d={F.plait} c={hc} sh={3} w={2} />}{hair === "pony" && <Felt d={F.pony} c={hc} sh={3} w={2} />}{hair === "bob" && <Felt d={F.bobB} c={hc} e={null} sh={3} />}
      <circle cx={-29} cy={3} r={7} fill={skin} /><circle cx={29} cy={3} r={7} fill={skin} />
      <Felt d={F.face} c={skin} h="sh" e={null} sh={3} />
      <circle cx={-17 + x} cy={14 + y} r={7} fill={C.madder} opacity={0.24} /><circle cx={17 + x} cy={14 + y} r={7} fill={C.madder} opacity={0.24} />
      <Felt d={hair === "curl" ? F.curl : hair === "crop" || hair === "grey" ? F.crop : F.part} c={hc} e={null} sh={0} h="sb" />
      {eyes === "open" && <><circle cx={-11 + x} cy={2 + y} r={3.6} fill={C.ink} /><circle cx={11 + x} cy={2 + y} r={3.6} fill={C.ink} /></>}
      {eyes === "up" && <><circle cx={-11 + x} cy={-1 + y} r={3.6} fill={C.ink} /><circle cx={11 + x} cy={-1 + y} r={3.6} fill={C.ink} /></>}
      {eyes === "closed" && <Pen d={`M${-17 + x} ${2 + y}q6 6 12 0M${5 + x} ${2 + y}q6 6 12 0`} w={2.8} />}
      {eyes === "down" && <Pen d={`M${-17 + x} ${4 + y}q6 4 12 0M${5 + x} ${4 + y}q6 4 12 0M${-16 + x} ${6 + y}l-2 3M${16 + x} ${6 + y}l2 3`} w={2.6} />}
      <Pen d={`M${-17 + x} ${-9 + y}q6 -4 12 -1M${5 + x} ${-10 + y}q6 -3 12 1`} w={2.6} c={hc === C.grey ? "#8c8a90" : C.ink} />
      {mouth === "smile" && <Pen d={`M${-8 + x} ${19 + y}q8 8 16 0`} w={3} c="#6d231b" />}{mouth === "small" && <Pen d={`M${-5 + x} ${21 + y}q5 4 10 0`} w={3} c="#6d231b" />}{mouth === "flat" && <Pen d={`M${-6 + x} ${22 + y}h12`} w={3} c="#6d231b" />}
      {mouth === "big" && <path d={`M${-10 + x} ${17 + y}q10 3 20 0q-2 12 -10 12t-10 -12`} fill="#6d231b" />}{mouth === "o" && <ellipse cx={x} cy={22 + y} rx={4.5} ry={5.5} fill="#6d231b" />}
      {tash && <path d={`M${x - 13} ${17 + y}q7 -8 13 -3q6 -5 13 3q-7 3 -13 0q-6 3 -13 0`} fill={hc} />}{bindi && <circle cx={x} cy={-13 + y} r={3} fill={C.madder} />}
      {glasses && <g fill="#fff" fillOpacity={0.2} stroke={C.ink} strokeWidth={2.2}><circle cx={-11 + x} cy={2 + y} r={9.5} /><circle cx={11 + x} cy={2 + y} r={9.5} /></g>}
    </>
  );
});
export function Person(p: Look) {
  const { wear, skin = C.skin1, head = 1, l, r, tilt = 0, back, kilt, step = 0, bag } = p;
  const top = p.top ?? { blazer: "#2c4187", sari: C.gold, kurta: C.linen2, cardigan: C.leaf, gown: C.deep, night: C.sky }[wear], low = p.low ?? { blazer: "#454b63", sari: C.madder, kurta: C.white, cardigan: C.linen2, gown: "#454b63", night: C.sky }[wear], trim = p.trim ?? C.gold;
  const la: [P, P] = l ?? [[-52, -178], [-46, -130]], ra: [P, P] = r ?? [[52, -178], [46, -130]], sleeve = wear === "sari" ? top : top;
  const legs = wear !== "sari" && <>{kilt ? <><path d={F.sockL} fill="#454b63" /><path d={F.sockR} fill="#454b63" /></> : <><G r={step} y={0}><Felt d={F.legL} c={low} h="sv" e={null} sh={3} /></G><G r={-step}><Felt d={F.legR} c={low} h="sv" e={null} sh={3} /></G></>}<G x={-18 + step * 1.6} y={-6}><path d={F.shoe} fill={C.hair} /></G><G x={18 - step * 1.6} y={-6}><path d={F.shoe} fill={C.hair} /></G></>;
  return (
    <>
      {wear === "sari" && !back && <Felt d={F.palluB} c={low} />}
      {legs}
      <path d={F.neck} fill={skin} />
      {(wear === "blazer" || wear === "cardigan" || wear === "night") && <>
        {kilt && <><Felt d={F.kilt} c="#3a4c86" h="sv" sh={3} /><Pen d="M-28 -128L-36 -64M-8 -128L-12 -64M12 -128L16 -64M30 -128L38 -64M-42 -84H42M-39 -108H39" c="#d9a441" w={2} o={0.7} /></>}
        <Felt d={F.jacket} c={top} e={wear === "blazer" ? "#a9b9e4" : undefined} h="sb" w={2.6} />
        {!back && wear === "blazer" && <><path d={F.shirtV} fill={C.white} /><path d={F.tie} fill={C.gold} /><Pen d="M-5 -222L6 -214M-6 -204L6 -196" c={C.night} w={4} /><path d={F.lapL} fill={C.indigo} /><path d={F.lapR} fill={C.indigo} /><circle cx={0} cy={-158} r={3.6} fill={C.gold} /><circle cx={0} cy={-140} r={3.6} fill={C.gold} /><Pen d="M17 -196h14l-2 13l-5 5l-5 -5Z" c={C.gold} w={2.4} /></>}
        {!back && wear === "cardigan" && <><path d={F.shirtV} fill={C.white} /><Rope d="M-14 -242L0 -178V-126M14 -242L0 -178" c={C.leaf2} w={5} /><Pen d="M-10 -240Q0 -200 8 -190M10 -240L8 -190" c={C.madder} w={2.6} /><path d={cut([[1, -190], [17, -190], [17, -168], [1, -168]], 2, 0.3)} fill={C.white} /></>}
        {!back && wear === "night" && <Pen d="M0 -240V-126M-30 -236V-126M30 -236V-126" c={C.white} w={3} o={0.7} />}
      </>}
      {wear === "sari" && <><Felt d={F.blouse} c={top} h="sb" /><Felt d={F.sariLow} c={low} h="sv" /><Rope d="M-54 -14L55 -14" c={trim} w={8} /><Pen d="M-6 -160L-12 -24M6 -160L4 -24M16 -160L20 -24" c="#fff" w={2.4} o={0.3} />{!back && <><Felt d={F.pallu} c={low} h="sb" /><Rope d="M38 -238L42 -210L14 -160L-34 -142" c={trim} w={5} /></>}{back && <><Felt d={F.palluB} c={low} /><Rope d="M44 -226L59 -150L57 -74" c={trim} w={5} /></>}</>}
      {wear === "kurta" && <><Felt d={F.kurta} c={top} h="sv" />{!back && <><Rope d="M0 -240V-186M-15 -240Q0 -228 15 -240" c={trim} w={5} />{[-226, -210, -194].map((y) => <circle key={y} cx={0} cy={y} r={3} fill={C.white} />)}</>}</>}
      {wear === "gown" && <><Felt d={F.gown} c={top} h="sv" e="#7f8fc0" />{!back && <><path d={F.shirtV} fill={C.white} /><path d={F.tie} fill={C.madder} /><Rope d="M-16 -243L-26 -30M16 -243L26 -30" c={C.gold2} w={5} /></>}</>}
      {back && bag && <Felt d={F.bag} c={bag} />}
      <Arm from={[-36, -218]} arm={la} c={sleeve} skin={skin} /><Arm from={[36, -218]} arm={ra} c={sleeve} skin={skin} />
      <G y={-288 + (head - 1) * -30} r={tilt} s={head}><Head {...p} skin={skin} /></G>
    </>
  );
}
