// Wooden peg people. The uniform is drawn from the school's own admission board: sky-blue shirt, navy tie, navy skirt or trousers, two plaits.
import { C, G, SKIN } from "./wood";
import { line, oval, peg, shade } from "./draw";
import type { P } from "./draw";

export type Look = { skin?: number; hair?: "crop" | "plaits" | "bun" | "grey" | "bob"; wear?: "school" | "little" | "saree" | "kurta" | "shirt"; top?: string; trim?: string; look?: number; mouth?: "smile" | "big" | "o" | "flat"; eyes?: "open" | "closed"; l?: P[]; r?: P[]; glasses?: boolean; tash?: boolean; tall?: number; bag?: string };
const Arm = ({ p, c, skin }: { p: P[]; c: string; skin: string }) => { const [x, y] = p[p.length - 1]; return <g><path d={line(p)} fill="none" stroke={shade(c, -0.2)} strokeWidth={20} strokeLinecap="round" /><path d={line(p)} fill="none" stroke={c} strokeWidth={15} strokeLinecap="round" /><circle cx={x} cy={y} r={11} fill={skin} /></g>; };

/** Stands on y = 0. A child is about 170 high, a grown-up about 235. */
export function Peg({ skin = 1, hair = "crop", wear = "school", top, trim, look = 0, mouth = "smile", eyes = "open", l, r, glasses, tash, tall, bag }: Look) {
  const child = wear === "school" || wear === "little", W = child ? 74 : 92, H = tall ?? (child ? 112 : 168), sk = SKIN[skin], hy = -H - 24, R = child ? 37 : 39;
  const main = top ?? (wear === "school" ? "#a9d4f3" : wear === "little" ? C.yellow : wear === "saree" ? C.green : wear === "kurta" ? C.paper : C.red), low = trim ?? (wear === "school" ? C.navy : wear === "little" ? C.red : wear === "saree" ? C.yellow : wear === "kurta" ? C.bark : C.navy);
  const black = hair === "grey" ? "#e9e4dc" : "#2b1d1a", h = H * (wear === "kurta" ? 0.22 : 0.42), lx = look * 8;
  return (
    <g>
      <path d={oval(4, 0, W * 0.62, 8)} fill={C.navy} opacity={0.16} />
      {hair === "plaits" && [-1, 1].map((q) => <g key={q}><path d={`M${q * (R - 5)} ${hy + 8}q${q * 15} 30 ${q * 7} 66`} stroke={black} strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={q * (R + 3)} cy={hy + 70} r={8} fill={C.red} /></g>)}
      {bag && <path d={peg(W + 28, H * 0.76, 20)} fill={bag} transform={`translate(0 ${-H * 0.14})`} />}
      <path d={peg(W, H)} fill={shade(main, -0.22)} transform="translate(9 -4)" />
      <path d={peg(W, H)} fill={main} />
      <path d={`M${-W / 2} ${-h}H${W / 2}V-6Q${W / 2} 0 ${W / 2 - 6} 0H${-W / 2 + 6}Q${-W / 2} 0 ${-W / 2} -6Z`} fill={low} />
      {wear === "school" && <><path d={`M-14 ${-H + 14}L0 ${-H + 32}L14 ${-H + 14}Z`} fill={C.white} /><path d={`M-6 ${-H + 24}h12l4 34l-10 9l-10 -9Z`} fill={C.navy} /></>}
      {wear === "little" && <path d={`M-16 ${-H + 14}Q0 ${-H + 34} 16 ${-H + 14}Z`} fill={C.white} />}
      {wear === "saree" && <path d={`M${-W / 2} ${-H + 52}Q${-10} ${-H + 30} ${W / 2 - 4} ${-H + 14}L${W / 2} ${-H + 46}Q0 ${-H + 74} ${-W / 2} ${-h}Z`} fill={low} />}
      {wear === "kurta" && <g fill={C.bark}>{[34, 50, 66].map((q) => <circle key={q} cy={-H + q} r={3.2} />)}</g>}
      {wear === "shirt" && <path d={`M-15 ${-H + 12}L0 ${-H + 32}L15 ${-H + 12}Z`} fill={shade(main, 0.6)} />}
      {l && <Arm p={l} c={main} skin={sk} />}{r && <Arm p={r} c={main} skin={sk} />}
      {hair === "bun" && <circle cx={-look * 20} cy={hy - R - 4} r={17} fill={black} />}
      <circle cx={5} cy={hy - 2} r={R} fill={shade(sk, -0.2)} /><circle cy={hy} r={R} fill={sk} />
      {hair === "bob" && <path d={`M${-R - 5} ${hy + 22}V${hy}A${R + 5} ${R + 5} 0 0 1 ${R + 5} ${hy}V${hy + 22}Q${R - 6} ${hy + 10} ${R - 9} ${hy - 9}Q0 ${hy - 22} ${-R + 9} ${hy - 9}Q${-R + 6} ${hy + 10} ${-R - 5} ${hy + 22}Z`} fill={black} />}
      {hair !== "bob" && <path d={hair === "crop" || hair === "grey" ? `M${-R - 2} ${hy - 2}A${R + 2} ${R + 2} 0 0 1 ${R + 2} ${hy - 2}Q${R - 8} ${hy - 20} ${6 + lx} ${hy - 18}Q${-R + 14} ${hy - 20} ${-R - 2} ${hy - 2}Z` : `M${-R - 2} ${hy + 4}A${R + 2} ${R + 2} 0 0 1 ${R + 2} ${hy + 4}Q${R - 8} ${hy - 16} 0 ${hy - 24}Q${-R + 8} ${hy - 16} ${-R - 2} ${hy + 4}Z`} fill={black} />}
      <g transform={`translate(${lx} 0)`}>
        {eyes === "open" ? <g fill={C.ink}><circle cx={-12} cy={hy + 3} r={4.6} /><circle cx={12} cy={hy + 3} r={4.6} /></g> : <path d={`M-18 ${hy + 3}q6 6 12 0M6 ${hy + 3}q6 6 12 0`} stroke={C.ink} strokeWidth={3.4} fill="none" strokeLinecap="round" />}
        {glasses && <g fill="none" stroke={C.ink} strokeWidth={2.8}><circle cx={-12} cy={hy + 3} r={10} /><circle cx={12} cy={hy + 3} r={10} /><path d={`M-2 ${hy + 3}h4`} /></g>}
        {tash && <path d={`M-14 ${hy + 16}Q0 ${hy + 8} 14 ${hy + 16}Q0 ${hy + 20} -14 ${hy + 16}Z`} fill={black} />}
        {mouth === "smile" && <path d={`M-9 ${hy + 17}q9 9 18 0`} stroke="#7c2d22" strokeWidth={3.6} fill="none" strokeLinecap="round" />}
        {mouth === "flat" && <path d={`M-7 ${hy + 20}h14`} stroke="#7c2d22" strokeWidth={3.6} strokeLinecap="round" />}
        {mouth === "big" && <path d={`M-11 ${hy + 14}h22q-2 14 -11 14t-11 -14Z`} fill="#7c2d22" />}
        {mouth === "o" && <circle cy={hy + 20} r={6} fill="#7c2d22" />}
      </g>
    </g>
  );
}
/** Same, placed. */
export const At = ({ x, y, s = 1, o = 1, turn = 0, ...p }: Look & { x: number; y: number; s?: number; o?: number; turn?: number }) => <G x={x} y={y} s={s} o={o} r={turn}><Peg {...p} /></G>;
