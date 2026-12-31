import { memo } from "react";
import { C, Felt, G, Line } from "./felt";
import { blob, clamp, feather, line, mix, oval } from "./draw";
import type { P } from "./draw";

/**
 * The little winged foal. Our own character, inspired by the winged horse on the school's badge.
 * It stands on 0,0, looks right, and is about 260 high.
 */
export type FoalLook = {
  legs?: "stand" | "wobble" | "fly" | "sit" | number; // a number walks: one step for every 1
  wing?: number; // 0 no wing yet, 1 full
  flap?: number; // -1 down to 1 up
  nod?: number; eyes?: "open" | "closed" | "up" | "down"; mouth?: "smile" | "big" | "flat" | "o"; tail?: number; ears?: number; sh?: number;
};

const D = {
  body: blob([[-82, -112], [-64, -150], [-10, -156], [44, -152], [78, -122], [72, -80], [30, -62], [-34, -62], [-74, -78]]),
  neck: blob([[22, -124], [34, -178], [66, -214], [106, -204], [104, -160], [82, -110], [52, -88]]),
  head: blob([[48, -232], [70, -268], [112, -274], [146, -250], [152, -214], [126, -188], [84, -186], [54, -204]]),
  nose: blob([[118, -226], [146, -240], [176, -226], [182, -200], [164, -182], [134, -182], [114, -200]]),
  ear: blob([[-10, 4], [-14, -26], [2, -52], [14, -26], [12, 4]]), earIn: blob([[-4, -2], [-6, -22], [2, -36], [7, -22], [6, -2]]),
  mane: blob([[92, -276], [66, -286], [44, -266], [30, -238], [18, -204], [6, -170], [2, -140], [22, -132], [38, -156], [52, -190], [60, -222], [76, -248]]),
  lock: blob([[74, -278], [94, -290], [118, -282], [126, -262], [112, -252], [96, -262], [82, -262]]),
  tail: blob([[6, -10], [-24, -14], [-52, 8], [-62, 48], [-54, 84], [-34, 66], [-24, 34], [-4, 16]]),
};

function Leg({ x, y, a, bend, c, hoof }: { x: number; y: number; a: number; bend: number; c: string; hoof: string }) {
  // a: how far the leg swings (degrees), bend: how much the knee folds
  const r = Math.PI / 180, k: P = [x + Math.sin(a * r) * 40, y + Math.cos(a * r) * 40], h: P = [k[0] + Math.sin((a - bend) * r) * 38, k[1] + Math.cos((a - bend) * r) * 38];
  const e: P = [mix(k[0], h[0], 0.72), mix(k[1], h[1], 0.72)];
  const d = `M${x} ${y}L${k[0]} ${k[1]}L${h[0]} ${h[1]}`;
  return <g strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={d} stroke={c} strokeWidth={36} /><path d={`M${e[0]} ${e[1]}L${h[0]} ${h[1]}`} stroke={hoof} strokeWidth={36} /><path d={`M${x} ${y + 6}L${k[0]} ${k[1]}L${e[0]} ${e[1]}`} stroke={C.thread} strokeWidth={2.6} strokeDasharray="9 8" opacity={0.6} /></g>;
}

/** A wing made of felt feathers. size 0 to 1 grows it; flap opens and lifts it. */
export const Wing = ({ size = 1, flap = 0, n = 6, c = C.white, edge = "#c9d3ea" }: { size?: number; flap?: number; n?: number; c?: string; edge?: string }) => {
  if (size <= 0.02) return null;
  const shown = Math.max(2, Math.round(mix(2, n, clamp(size * 1.15))));
  const base = mix(-86, -32, (flap + 1) / 2), spread = mix(11, 17, (flap + 1) / 2);
  return (
    <g>
      {Array.from({ length: shown }, (_, i) => {
        const j = shown - 1 - i, l = mix(44, 156 - j * 13, size), w = mix(20, 34, size);
        return <G key={i} r={base - j * spread + 6} x={-j * 3 * size} y={j * 4 * size}><Felt d={feather(l, w)} c={j % 2 ? "#eef2fb" : c} st={edge} pad={3} sh={2} w={2.4} on={7} off={7} so={1} /></G>;
      })}
      <Felt d={blob([[-26 * size - 4, 14], [-30 * size - 4, -16 * size], [0, -34 * size - 6], [26 * size + 6, -12 * size], [18 * size + 4, 16], [0, 24]])} c={c} st={edge} pad={3} sh={0} w={2.4} on={7} off={7} so={1} />
    </g>
  );
};

export const Foal = memo(function Foal({ legs = "stand", wing = 1, flap = -0.4, nod = 0, eyes = "open", mouth = "smile", tail = 0, ears = 0, sh = 6 }: FoalLook) {
  const far = "#2c4494", hoof = C.gold, farHoof = "#d9a01c";
  // swing and bend for: back far, back near, front far, front near
  let L: [number, number][] = [[-2, 0], [2, 0], [-2, 0], [3, 0]], lift = 0;
  if (legs === "wobble") L = [[-20, -14], [14, 10], [-14, -10], [22, 16]];
  if (legs === "fly") L = [[-52, -6], [-64, -10], [58, 78], [72, 92]];
  if (legs === "sit") { L = [[62, 40], [70, 44], [2, 0], [8, 2]]; }
  if (typeof legs === "number") { const s = (o: number) => Math.sin((legs + o) * Math.PI * 2), b = (o: number) => Math.max(0, Math.cos((legs + o) * Math.PI * 2)) * 38; L = [[s(0) * 24, b(0)], [s(0.5) * 24, b(0.5)], [s(0.5) * 24, b(0.5)], [s(0) * 24, b(0)]]; lift = -Math.abs(Math.sin(legs * Math.PI * 2)) * 5; }
  const back = legs === "sit" ? 22 : 0;
  return (
    <g>
      {legs !== "fly" && sh > 0 && <ellipse cx={6} cy={6} rx={104} ry={13} fill="#0d1433" opacity={0.17} />}
      <G y={lift - 8}>
        <G r={legs === "sit" ? -14 : 0} x={legs === "sit" ? -6 : 0}>
          <G x={-78} y={-118 + back} r={tail}><Felt d={D.tail} c={C.gold} st={C.amber} pad={4} sh={sh * 0.5} /></G>
          <Leg x={-54} y={-80 + back} a={L[0][0]} bend={L[0][1]} c={far} hoof={farHoof} />
          <Leg x={42} y={-80} a={L[2][0]} bend={L[2][1]} c={far} hoof={farHoof} />
          {wing > 0.3 && <G x={14} y={-138}><g opacity={0.9}><Wing size={wing * 0.9} flap={Math.min(1, flap + 0.25)} c="#dbe3f6" edge="#aebce0" /></g></G>}
          <Felt d={D.body} c={C.blue} st={C.soft} sh={sh} />
          <Leg x={-40} y={-78 + back} a={L[1][0]} bend={L[1][1]} c={C.blue} hoof={hoof} />
          <Leg x={56} y={-80} a={L[3][0]} bend={L[3][1]} c={C.blue} hoof={hoof} />
          <G x={52} y={-128} r={nod}><G x={-52} y={128}>
            <Felt d={D.neck} c={C.blue} st={false} sh={0} />
            <Felt d={D.mane} c={C.gold} st={C.amber} pad={4} sh={3} />
            <G x={82} y={-268} r={8 + ears}><Felt d={D.ear} c={far} st={false} pad={4} sh={0} /></G>
            <Felt d={D.head} c={C.blue} st={C.soft} sh={0} />
            <Felt d={D.nose} c={C.cream} st="#dcc48f" pad={4} sh={0} w={2.4} on={7} off={7} />
            <G x={64} y={-262} r={-14 + ears}><Felt d={D.ear} c={C.blue} st={false} pad={4} sh={2} /><path d={D.earIn} fill={C.rose} /></G>
            <Felt d={D.lock} c={C.gold} st={C.amber} pad={3} sh={0} />
            <ellipse cx={104} cy={-204} rx={13} ry={9} fill={C.coral} opacity={0.5} />
            {eyes === "closed" ? <Line d="M100 -230q11 9 22 0" w={5} /> : (
              <><circle cx={112} cy={-233} r={14.5} fill={C.white} /><circle cx={eyes === "up" ? 115 : 114} cy={eyes === "up" ? -237 : eyes === "down" ? -228 : -233} r={10.5} fill={C.ink} /><circle cx={eyes === "up" ? 119 : 118} cy={eyes === "up" ? -242 : eyes === "down" ? -232 : -238} r={3.8} fill={C.white} /></>
            )}
            <ellipse cx={164} cy={-214} rx={4.2} ry={5.4} fill="#a07a45" />
            {mouth === "smile" && <Line d="M140 -196q12 11 27 3" w={3.6} c="#8a6433" />}
            {mouth === "big" && <path d="M138 -200q17 7 32 -1q-1 17 -16 17t-16 -16Z" fill="#a5402f" />}
            {mouth === "flat" && <Line d="M144 -194q11 -3 21 1" w={3.6} c="#8a6433" />}
            {mouth === "o" && <ellipse cx={156} cy={-194} rx={6} ry={7} fill="#a5402f" />}
          </G></G>
          <G x={-2} y={-132}><Wing size={wing} flap={flap} /></G>
        </G>
      </G>
    </g>
  );
});
/** The same foal as a patch on a badge: rearing up, wings open. */
export const Patch = memo(function Patch({ w = 200, ring = C.navy, foal = true }: { w?: number; ring?: string; foal?: boolean }) {
  const k = w / 200, d = blob([[0, -118], [60, -112], [100, -90], [96, -4], [62, 62], [0, 110], [-62, 62], [-96, -4], [-100, -90], [-60, -112]]);
  return <G s={k}><Felt d={d} c={ring} st={false} pad={13} sh={6} /><Felt d={d} c={C.gold} st={C.amber} pad={0} sh={0} w={4} on={13} off={9} so={1} />{foal && <G x={-16} y={52} s={0.6} r={-16}><Foal legs="fly" wing={1} flap={0.5} sh={0} /></G>}</G>;
});
export const Feather = memo(function Feather({ l = 90, w = 26, c = C.white, st = "#c9d3ea", sh = 3 }: { l?: number; w?: number; c?: string; st?: string; sh?: number }) {
  return <g><Felt d={feather(l, w)} c={c} st={false} pad={3} sh={sh} /><Line d={line([[0, l * 0.12], [w * 0.05, -l * 0.4], [0, -l * 0.86]])} c={st} w={2.6} dash="8 6" /></g>;
});
export const Heart = memo(function Heart({ s = 1, c = C.coral }: { s?: number; c?: string }) { return <G s={s}><Felt d="M0 26C-44 -4 -34 -36 -14 -34C-4 -33 0 -24 0 -20C0 -24 4 -33 14 -34C34 -36 44 -4 0 26Z" c={c} pad={4} sh={3} w={2.4} on={7} off={6} /></G>; });
export { oval };
