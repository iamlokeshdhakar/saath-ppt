// The fruit stall: twelve fruits for twelve months, baskets, slates, the cart and the scales.
import type { ReactNode } from "react";
import { C, G, Hi, It, Pen, Txt, widthIt } from "./base";
import { blob, clamp, line, mix, pop, sway } from "./draw";
import type { P } from "./draw";

export const M = { wood: "#c48a57", woodD: "#9c673b", woodL: "#dcab7a", slate: "#26343a", slateE: "#8a5a34", cream: "#fff8ea", sun: "#fbe3ae", leaf: "#4c8f55", leafD: "#2f6b45", stem: "#7a4f2e" };
const sh = "#0a2b2a";
const Leaf = ({ x = 0, y = 0, r = 0, s = 1, c = M.leaf }: { x?: number; y?: number; r?: number; s?: number; c?: string }) => <G x={x} y={y} r={r} s={s}><path d="M0 0C6 -22 34 -30 52 -18C44 2 18 12 0 0Z" fill={c} /><path d="M4 -3Q24 -14 44 -16" stroke="#fff" strokeOpacity={0.35} strokeWidth={2.5} fill="none" /></G>;
const Shine = ({ x = -16, y = -18, r = -32, rx = 14, ry = 7, o = 0.38 }: { x?: number; y?: number; r?: number; rx?: number; ry?: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" opacity={o} transform={`rotate(${r} ${x} ${y})`} />;

const Peas = () => <g transform="rotate(-24)"><path d="M-62 0C-44 -34 44 -34 64 -4C44 30 -44 32 -62 0Z" fill="#4f9a45" /><path d="M-52 0C-36 -20 38 -20 54 -3C38 16 -36 18 -52 0Z" fill="#2f7438" />{[-34, -12, 11, 33].map((x, i) => <g key={x}><circle cx={x} cy={-1} r={[11, 13, 13, 11][i]} fill="#a5d86a" /><circle cx={x - 4} cy={-5} r={3.5} fill="#fff" opacity={0.6} /></g>)}<Pen d="M-62 0Q-74 -4 -80 -14" w={6} c="#2f7438" /></g>;
const Orange = () => <g><circle r={46} fill="#f2892b" /><path d="M46 0A46 46 0 0 1 -20 41A54 54 0 0 0 46 0Z" fill="#d86d14" opacity={0.6} /><Shine /><circle cx={2} cy={-32} r={4} fill="#a5530f" /><Leaf x={2} y={-36} r={-14} s={0.72} /></g>;
const Grapes = () => <g><Pen d="M0 -52V-34" w={6} c={M.stem} /><Leaf x={0} y={-40} r={-10} s={0.72} />{([[-24, -24], [2, -26], [26, -22], [-34, -2], [-12, -4], [12, -4], [34, 0], [-22, 18], [0, 18], [22, 18], [-10, 36], [12, 36], [0, 52]] as P[]).map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={15} fill={i % 3 ? "#8fbf4d" : "#7cae3f"} /><circle cx={x - 5} cy={y - 5} r={4} fill="#fff" opacity={0.5} /></g>)}</g>;
const Melon = () => <g><circle r={50} fill="#3f8a4c" />{[-34, -14, 8, 30].map((x, i) => <path key={x} d={`M${x} ${[-34, -48, -49, -39][i]}q${[-8, -8, 8, 8][i]} 22 0 44t0 ${[28, 50, 50, 36][i]}`} fill="none" stroke="#1f5a34" strokeWidth={8} strokeLinecap="round" />)}<Shine x={-20} y={-24} rx={12} ry={6} /></g>;
export const Slice = () => <g><path d="M-58 -20A58 58 0 0 0 58 -20Z" fill="#2f7a42" /><path d="M-50 -20A50 50 0 0 0 50 -20Z" fill="#e9f3cf" /><path d="M-43 -20A43 43 0 0 0 43 -20Z" fill="#e4523f" />{[[-22, -8], [0, -4], [22, -8], [-10, 8], [11, 8]].map(([x, y]) => <ellipse key={x + "," + y} cx={x} cy={y} rx={3} ry={5} fill="#3a1b16" />)}</g>;
export const Mango = () => <g><path d={blob([[-40, 14], [-34, -20], [-4, -44], [30, -34], [44, -2], [34, 34], [2, 48], [-28, 40]])} fill="#f6b22d" /><path d={blob([[8, -42], [32, -32], [44, -2], [38, 22], [24, 4], [20, -20]])} fill="#e8763a" opacity={0.75} /><path d={blob([[-38, 18], [-20, 30], [6, 34], [30, 32], [6, 48], [-26, 41]])} fill="#d88a12" opacity={0.45} /><Shine x={-14} y={-14} rx={15} ry={8} /><Pen d="M-2 -44Q0 -54 8 -58" w={6} c={M.stem} /><Leaf x={6} y={-54} r={14} s={0.8} /></g>;
const Jamun = () => <g>{([[-22, -6, -14], [20, -10, 16], [-2, 24, 4]] as [number, number, number][]).map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={19} ry={26} fill="#46224f" /><ellipse cx={-6} cy={-9} rx={5} ry={8} fill="#fff" opacity={0.4} /></g>)}<Pen d="M-22 -30Q-10 -46 0 -52M20 -34Q12 -46 0 -52" w={5} c={M.stem} /><Leaf x={0} y={-50} r={-4} s={0.8} /></g>;
const Corn = () => <g transform="rotate(18)"><path d="M0 -62C24 -50 27 0 20 40H-20C-27 0 -24 -50 0 -62Z" fill="#f4c33d" />{[-12, 0, 12].map((x) => [-40, -26, -12, 2, 16, 30].map((y) => <rect key={x + "," + y} x={x - 5} y={y - 5} width={10} height={10} rx={4} fill="#fbdc7c" />))}<path d="M-6 62C-40 40 -36 0 -28 -18C-18 6 -10 22 -6 62Z" fill="#7bb35a" /><path d="M6 62C40 40 36 -4 28 -22C16 4 10 22 6 62Z" fill="#5b9a48" /><path d="M0 66C-16 44 -10 30 0 14C10 30 16 44 0 66Z" fill="#8cc168" /></g>;
const Anar = () => <g><path d="M-16 -40L-20 -58L-8 -50L0 -60L8 -50L20 -58L16 -40Z" fill="#b22f3a" /><circle r={46} fill="#cf3f49" /><path d={blob([[-10, -12], [14, -18], [32, -2], [28, 22], [4, 30], [-14, 14]])} fill="#f7dfc4" />{[[2, -6], [15, -8], [24, 4], [12, 6], [0, 8], [20, 16], [8, 19]].map(([x, y]) => <ellipse key={x + "," + y} cx={x} cy={y} rx={6} ry={7} fill="#a51f33" />)}<Shine x={-24} y={-18} rx={9} ry={5} /></g>;
const Apple = () => <g><path d={blob([[0, -30], [24, -40], [46, -18], [40, 22], [16, 46], [0, 41], [-16, 46], [-40, 22], [-46, -18], [-24, -40]])} fill="#d8413b" /><path d={blob([[34, -26], [46, -12], [40, 22], [18, 44], [26, 14]])} fill="#a82a2b" opacity={0.6} /><Shine x={-20} y={-16} /><Pen d="M0 -28Q0 -46 8 -54" w={6} c={M.stem} /><Leaf x={5} y={-44} r={10} s={0.7} /></g>;
const Sita = () => <g><circle r={42} fill="#6f9f58" />{Array.from({ length: 3 }, (_, k) => k).flatMap((k) => Array.from({ length: [1, 6, 11][k] }, (_, i) => { const a = (i / [1, 6, 11][k]) * Math.PI * 2 + k * 0.4, r = [0, 21, 39][k]; return <circle key={k + "-" + i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={12.5} fill={k % 2 ? "#a9cf86" : "#93bf72"} stroke="#5d8c49" strokeWidth={2.5} />; }))}<Pen d="M0 -48V-60" w={7} c={M.stem} /></g>;
const Guava = () => <g><path d={blob([[-4, -46], [16, -40], [30, -14], [42, 14], [28, 42], [0, 48], [-30, 42], [-44, 14], [-32, -14], [-18, -40]])} fill="#b9d36b" /><path d={blob([[-14, 2], [8, -8], [26, 8], [24, 28], [4, 38], [-16, 26]])} fill="#f8e9d8" /><path d={blob([[-7, 8], [8, 0], [20, 11], [18, 24], [4, 31], [-9, 22]])} fill="#ee8f86" />{[[2, 12], [11, 14], [5, 21]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.4} fill="#fbeccf" />)}<Pen d="M0 -44V-58" w={6} c={M.stem} /><Leaf x={0} y={-52} r={8} s={0.72} /></g>;
const Carrot = () => <g transform="rotate(32)"><Leaf x={-4} y={-34} r={-70} s={0.95} c={M.leafD} /><Leaf x={0} y={-34} r={-44} s={0.95} /><path d="M-22 -34C-10 -44 12 -44 22 -34C22 0 12 40 0 66C-12 40 -22 0 -22 -34Z" fill="#d9472b" /><Pen d="M-18 -14H-6M18 4H6M-12 22H-4M9 34H3" w={4} c="#a93118" /><Shine x={-10} y={-20} r={80} rx={12} ry={4} /></g>;
/** April first, as a school counts its year. */
export const FRUIT = [Melon, Mango, Jamun, Corn, Anar, Apple, Sita, Guava, Carrot, Peas, Orange, Grapes];
export const MONTHS = ["April", "May", "June", "July", "August", "September", "October", "November", "December", "January", "February", "March"];
export const FCOL = ["#3f8a4c", "#f0a020", "#5b2f66", "#e6ad22", "#c93b46", "#d8413b", "#6f9f58", "#93b548", "#d9472b", "#4f9a45", "#ee8226", "#7cae3f"];

/** A wooden crate full of one fruit. 0,0 is the middle of its bottom edge. */
export function Crate({ m, w = 220, k = 1, label, rows = 2, h = 74 }: { m: number; w?: number; k?: number; label?: string; rows?: number; h?: number }) {
  const F = FRUIT[m], n = Math.max(2, Math.round(w / 66)), fs = (w / n / 100) * 1.16, st = w / n;
  return <g><ellipse cx={0} cy={3} rx={w * 0.56} ry={10} fill={sh} opacity={0.12} />
    <path d={`M${-w / 2 + 6} ${-h - 10}H${w / 2 - 6}V-6H${-w / 2 + 6}Z`} fill={M.woodD} />
    {Array.from({ length: rows }, (_, r) => rows - 1 - r).map((r) => Array.from({ length: n - r }, (_, i) => { const q = pop(k * 1.6, 0.12 * (r + i * 0.35), 0.6); return <G key={r + "-" + i} x={(i - (n - r - 1) / 2) * st} y={-h - 6 - r * st * 0.66 - (1 - q) * 60} s={fs * clamp(q, 0, 1.2)} r={((i * 47 + r * 31) % 26) - 13}><F /></G>; }))}
    {[0, 1].map((i) => <g key={i}><rect x={-w / 2} y={-h + i * (h / 2) + 2} width={w} height={h / 2 - 5} rx={5} fill={i ? M.wood : M.woodL} /><Pen d={`M${-w / 2 + 14} ${-h + i * (h / 2) + 12}H${w / 2 - 30}`} w={2} c={M.woodD} o={0.3} /></g>)}
    {[-1, 1].map((s) => <rect key={s} x={s * (w / 2 - 9) - 9} y={-h - 4} width={18} height={h + 4} rx={4} fill={M.woodD} />)}
    {label && <Txt a="middle" y={-h / 2 + 11} size={Math.min(32, w / 6.4)} w={800} c="#4a2c14">{label}</Txt>}
  </g>;
}
/** The black slate a fruit seller sticks into the heap. 0,0 is its middle. */
export function Slate({ w = 260, h = 130, children, r = 0, pin }: { w?: number; h?: number; children?: ReactNode; r?: number; pin?: number }) {
  return <G r={r}>{pin && <rect x={-5} y={h / 2 - 4} width={10} height={pin} fill={M.woodD} />}<rect x={-w / 2} y={-h / 2 + 7} width={w} height={h} rx={12} fill={sh} opacity={0.16} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={M.slateE} /><rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={6} fill={M.slate} /><path d={`M${-w / 2 + 20} ${h / 2 - 22}L${w / 2 - 60} ${-h / 2 + 14}M${-w / 2 + 60} ${h / 2 - 14}L${w / 2 - 20} ${-h / 2 + 24}`} stroke="#fff" strokeOpacity={0.045} strokeWidth={16} />{children}</G>;
}
/** Chalk words, in the italic, middle of a slate. */
export const Chalk = ({ children, size = 34, y = 0, c = "#f6f4ea", o, w }: { children: string | string[]; size?: number; y?: number; c?: string; o?: number; w?: number }) => { const l = Array.isArray(children) ? children : [children], big = Math.max(...l.map((s) => widthIt(s, size))), z = w && big > w ? (size * w) / big : size, st = z * 1.0; return <>{l.map((s, i) => <It key={i} a="middle" y={y + z * 0.3 + (i - (l.length - 1) / 2) * st} size={z} c={c} o={o}>{s}</It>)}</>; };
/** A slate that turns over. k 0 front, 1 back. */
export const Turn = ({ k, front, back }: { k: number; front: ReactNode; back: ReactNode }) => <G sx={Math.max(0.03, Math.abs(Math.cos(clamp(k) * Math.PI)))}>{k < 0.5 ? front : back}</G>;

/** The cart. 0,0 is the middle of the ground under it. The top of the board is at -190. */
export function Cart({ w = 760, t = 0, children, roof = true, c = C.teal, c2 = "#fff" }: { w?: number; t?: number; children?: ReactNode; roof?: boolean; c?: string; c2?: string }) {
  const y = -190, wh = (x: number) => <g transform={`translate(${x} -72)`}><circle r={70} fill="none" stroke={C.ink} strokeWidth={11} /><circle r={57} fill="none" stroke={M.woodD} strokeWidth={5} />{[0, 30, 60, 90, 120, 150].map((r) => <path key={r} d="M0 -57V57" stroke="#8b9a96" strokeWidth={3.5} transform={`rotate(${r + 8})`} />)}<circle r={12} fill={C.ink} /></g>, n = 9, e = w / 2 + 40, fl = sway(t, 5, 3);
  return <g><ellipse cy={2} rx={w * 0.56} ry={16} fill={sh} opacity={0.14} />
    {roof && <>{[-1, 1].map((s) => <rect key={s} x={s * (w / 2 - 30) - 6} y={-620} width={12} height={440} fill={M.woodD} />)}</>}
    {wh(-w / 2 + 130)}{wh(w / 2 - 130)}<rect x={-w / 2} y={y + 8} width={w} height={34} rx={6} fill={M.wood} /><rect x={-w / 2 - 14} y={y} width={w + 28} height={18} rx={9} fill={M.woodL} /><path d={`M${-w / 2 + 40} ${y + 42}H${w / 2 - 40}V${y + 58}H${-w / 2 + 40}Z`} fill={M.woodD} />
    <G y={y}>{children}</G>
    {roof && <g><path d={`M${-e + 60} -690H${e - 60}L${e} -606H${-e}Z`} fill={c} />{Array.from({ length: n }, (_, i) => { const a = (e * 2) / n, x = -e + i * a, ty = (e * 2 - 120) / n, tx = -e + 60 + i * ty, col = i % 2 ? c2 : c; return <g key={i}><path d={`M${tx} -690H${tx + ty}L${x + a} -606H${x}Z`} fill={col} /><path d={`M${x} -607H${x + a}V-580Q${x + a / 2} ${-540 + fl} ${x} -580Z`} fill={col} /><path d={`M${x} -607H${x + a}V-596H${x}Z`} fill={sh} opacity={0.1} /></g>; })}</g>}
  </g>;
}
/** Shop scales. tip -1 left goes down, 1 right goes down. 0,0 is where the beam hangs. */
export function Tarazu({ tip = 0, arm = 300, drop = 230, left, right, s = 1 }: { tip?: number; arm?: number; drop?: number; left?: ReactNode; right?: ReactNode; s?: number }) {
  const a = tip * 13, r = (a * Math.PI) / 180, lx = -Math.cos(r) * arm, ly = -Math.sin(r) * arm, pan = (x: number, y: number, kid: ReactNode) => <g transform={`translate(${x} ${y})`}><Pen d={`M0 0L-104 ${drop}M0 0L104 ${drop}M0 0V${drop}`} w={4} c="#8b9a96" /><G y={drop}>{kid}</G><path d={`M-124 ${drop}H124Q104 ${drop + 46} 0 ${drop + 46}T-124 ${drop}Z`} fill="#b9c6c1" /><path d={`M-124 ${drop}H124V${drop + 9}H-124Z`} fill="#dfe8e4" /></g>;
  return <G s={s}><Pen d="M0 -60V0" w={12} c={C.ink} /><circle cy={-66} r={20} fill="none" stroke={C.ink} strokeWidth={9} /><g transform={`rotate(${a})`}><path d={`M${-arm - 14} -9H${arm + 14}V9H${-arm - 14}Z`} fill={C.ink} /><path d="M-10 0L0 -54L10 0Z" fill={C.red} /></g><circle r={15} fill={C.teal} />{pan(lx, ly, left)}{pan(-lx, -ly, right)}</G>;
}
/** The five kinds of post, as food on one plate. */
export const KIND = { a: "#c98a3c", c: "#4c8f55", h: "#e0a81e", b: "#d6577a", d: "#c4432c" } as const;
export type K = keyof typeof KIND;
export const KNAME: Record<K, string> = { a: "Answers", c: "From class", h: "One idea for home", b: "Big days", d: "Admissions" };
export const Dot = ({ k, x = 0, y = 0, s = 1 }: { k: K; x?: number; y?: number; s?: number }) => <circle cx={x} cy={y} r={10 * s} fill={KIND[k]} />;
export const Roti = ({ s = 1 }: { s?: number }) => <G s={s}><circle r={62} fill="#e9c48d" /><circle r={56} fill="#f3d6a6" />{[[-20, -22, 11], [16, -30, 7], [26, 8, 12], [-12, 18, 9], [-36, 6, 6], [6, 38, 7], [2, -4, 6]].map(([x, y, r]) => <ellipse key={x + "," + y} cx={x} cy={y} rx={r} ry={r * 0.8} fill="#b67a3a" opacity={0.55} />)}</G>;
/** Names of kinds, small, for the foot of a calendar. */
export function Legend({ x, y, o = 1, tall }: { x: number; y: number; o?: number; tall?: boolean }) {
  const list = Object.keys(KIND) as K[], w = tall ? [0, 190, 410, 0, 200] : [0, 136, 290, 526, 660];
  return <G x={x} y={y} o={o}>{list.map((k, i) => <G key={k} x={w[i]} y={tall && i > 2 ? 44 : 0} s={tall ? 1.3 : 1}><Dot k={k} /><Txt x={19} y={7} size={20} w={700} c={C.mid}>{KNAME[k]}</Txt></G>)}</G>;
}
export const Cloud = ({ s = 1, c = "#fff" }: { s?: number; c?: string }) => <G s={s}><path d="M-90 24C-120 24 -122 -14 -88 -16C-86 -52 -34 -60 -20 -34C2 -60 54 -48 50 -14C88 -20 100 24 66 24Z" fill={c} /></G>;
export const wavy = line; export { mix, Hi };
