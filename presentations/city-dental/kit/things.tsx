import { memo } from "react";
import type { ReactNode } from "react";
import { C, Dot, Dots, G, I, LINE, R, T, Tube, rr, wide } from "./ink";
import { STILL, clamp, go, pop, sway } from "./draw";
import type { Now } from "../scenes/types";

/** The words of a scene, in a caption box like the ones in a comic. x, y: top left on a laptop. On a phone it sits in the middle at the top. */
export function Cap({ n, lines, tallLines, x = 70, y = 56, size = 58, ts = 66, ty = 100, f = C.white, c = C.ink, at = 0.1, a = "start", out }: { n: Now; lines: string[]; tallLines?: string[]; x?: number; y?: number; size?: number; ts?: number; ty?: number; f?: string; c?: string; at?: number; a?: "start" | "middle"; out?: boolean }) {
  const L = n.tall ? tallLines ?? lines : lines, s = n.tall ? ts : size, w = Math.max(...L.map((l) => wide(l, s))) + s * 1.1, h = L.length * s * 1.06 + s * 0.62;
  const k = out ? 1 - go(n.bt, 0, 0.3) : go(n.bt, at, 0.55), px = n.tall ? 450 - w / 2 : a === "middle" ? x - w / 2 : x, py = n.tall ? ty : y;
  return <G x={px} y={py + (1 - k) * -40} o={k}><path d={rr(9, 11, w, h, 12)} fill={C.ink} /><I d={rr(0, 0, w, h, 12)} f={f} w={LINE} /><T x={w / 2} y={s * 1.11} size={s} c={c} lh={1.06}>{L}</T></G>;
}
/** The small line that says where a fact is from. */
export const Note = ({ n, children, x = 800, y = 858, c = C.ink, a = "middle", f, at = 0.8, ty = 1600 }: { n: Now; children: string | string[]; x?: number; y?: number; c?: string; a?: "start" | "middle"; f?: string; at?: number; ty?: number }) => {
  const L = Array.isArray(children) ? children : [children], lines = n.tall ? L : [L.join(" ")], s = n.tall ? 29 : 23, w = Math.max(...lines.map((l) => wide(l, s, 600))) + 44, h = lines.length * s * 1.2 + 18, px = n.tall ? 450 : a === "middle" ? x : x + w / 2;
  return <G x={px} y={n.tall ? ty : y} o={go(n.t, at)}>{f && <path d={rr(-w / 2, -s - 9, w, h, 18)} fill={f} />}<T size={s} w={600} c={c} lh={1.2}>{lines}</T></G>;
};

// ---------- the lane
const win = (x: number, y: number, lit: string, k: string) => <g key={k}><R x={x} y={y} w={52} h={66} r={5} f={lit} l={5} /><path d={`M${x + 26} ${y}V${y + 66}M${x} ${y + 26}H${x + 52}`} stroke={C.ink} strokeWidth={4} /></g>;
type H = { x: number; w: number; h: number; f: string; k: number };
const House = memo(function House({ x, w, h, f, k, lit }: H & { lit: string }) {
  const rows = Math.floor((h - 150) / 118), cols = w > 250 ? 3 : 2, gap = (w - cols * 52) / (cols + 1), awn = k % 3 === 0;
  return (
    <G x={x}>
      {k % 4 === 1 && <g><R x={w * 0.6} y={-h - 62} w={74} h={62} r={12} f={C.ink} /><path d={`M${w * 0.6 + 6} ${-h - 40}h62M${w * 0.6 + 6} ${-h - 22}h62`} stroke={C.navyL} strokeWidth={4} /></g>}
      {k % 4 === 2 && <g><I d={`M${w * 0.3} ${-h}v-44`} /><I d={`M${w * 0.3 - 34} ${-h - 74}q6 48 54 44Z`} f={C.white} /></g>}
      <R x={0} y={-h} w={w} h={h + 10} r={4} f={f} />
      <R x={-10} y={-h - 16} w={w + 20} h={26} r={5} f={C.white} />
      {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => win(gap + c * (52 + gap), -h + 38 + r * 118, (r + c + k) % 3 ? lit : C.navyL, `${r}-${c}`)))}
      {k % 2 === 0 && rows > 0 && <g><path d={rr(gap - 16, -h + 38 + (rows - 1) * 118 + 58, w - gap * 2 + 32, 36, 4)} fill={C.white} stroke={C.ink} strokeWidth={5} /><path d={Array.from({ length: Math.floor((w - gap * 2 + 20) / 18) }, (_, i) => `M${gap - 4 + i * 18} ${-h + 38 + (rows - 1) * 118 + 58}v36`).join("")} stroke={C.ink} strokeWidth={4} /></g>}
      {awn ? <g><R x={24} y={-104} w={w - 48} h={106} r={4} f={C.navy} /><I d={`M10 -112H${w - 10}L${w + 6} -76H-6Z`} f={C.white} />{Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${10 + (i * (w - 20)) / 4 + 4} -109h${(w - 20) / 8}l${i < 2 ? -3 : 5} 30h${-(w - 20) / 8}Z`} fill={C.pink} />)}</g>
        : <g><R x={w / 2 - 34} y={-104} w={68} h={108} r={6} f={C.brick} /><circle cx={w / 2 + 20} cy={-50} r={5} fill={C.ink} /></g>}
    </G>
  );
});
const F = [C.sky2, C.yellow, C.pinkL, C.wood, C.dusk, C.lilacD, C.sky2, C.wood, C.pinkL, C.yellow, C.lilacD, C.dusk, C.sky2];
let at = -1500;
const HOUSES: H[] = Array.from({ length: 17 }, (_, i) => { const w = [262, 214, 286, 230, 274][i % 5], h = [330, 440, 300, 470, 360, 410, 290][i % 7], x = at; at += w + (i % 4 === 3 ? 90 : 12); return { x, w, h, f: F[i % F.length], k: i }; });
const Pole = memo(function Pole() { return <g><R x={-8} y={-520} w={16} h={524} r={4} f={C.woodD} /><R x={-56} y={-500} w={112} h={14} r={4} f={C.woodD} /><I d="M-46 -486C-300 -420 -600 -430 -900 -486M46 -486C300 -410 620 -420 960 -486M-20 -470C-260 -390 -640 -400 -900 -470M20 -470q26 40 4 60q-30 20 -36 -14q0 -34 34 -26" w={4} /></g>; });
export const Tree = memo(function Tree() { return <g><Tube d="M0 0V-150M0 -100L36 -150" c={C.woodD} w={18} /><I d="M-90 -170C-120 -240 -60 -300 0 -290C60 -310 130 -250 100 -180C110 -130 40 -120 0 -136C-40 -120 -90 -130 -90 -170Z" f={C.leaf} /><I d="M-50 -210q14 -18 34 -10M20 -240q18 -10 32 6M-10 -170q16 -14 34 -4" w={4.5} c={C.leafD} /></g>; });
/** The lane outside. feet: where people stand. */
export function Lane({ n, evening = 0, feet, id, move = 0, road = C.road }: { n: Now; evening?: number; feet: number; id: string; move?: number; road?: string }) {
  const lit = evening ? C.yellow : C.white, y = feet - 74;
  return (
    <g>
      <rect x={-3000} y={-3000} width={8000} height={8000} fill={evening ? "#ffd3bd" : C.sky} />
      <Dots id={id} x={-3000} y={y - 900} w={8000} h={900} c={evening ? "#ff9d9a" : C.sky2} r={6} gap={30} o={0.55} />
      <Dot x={n.tall ? 690 : 1290} y={y - (n.tall ? 640 : 480)} r={92} f={evening ? "#fff0b8" : C.white} />
      <G x={((move % 700) + 700) % 700 - 350} y={y}>{HOUSES.map((h) => <House key={h.k} {...h} lit={lit} />)}<G x={620}><Pole /></G><G x={-640}><Tree /></G><G x={1610}><Tree /></G></G>
      <rect x={-3000} y={y} width={8000} height={3000} fill={road} /><path d={`M-3000 ${y}H5000`} stroke={C.ink} strokeWidth={LINE} /><path d={`M-3000 ${y + 26}H5000`} stroke={C.ink} strokeWidth={3} opacity={0.35} />
    </g>
  );
}

// ---------- the clinic
export const Slats = memo(function Slats({ x, y, w, h, f = C.wood, l = C.woodD }: { x: number; y: number; w: number; h: number; f?: string; l?: string }) { return <g><rect x={x} y={y} width={w} height={h} fill={f} /><path d={Array.from({ length: Math.ceil(w / 34) }, (_, i) => `M${x + i * 34} ${y}V${y + h}`).join("")} stroke={l} strokeWidth={7} /></g>; });
/** The yellow dental chair, side on. Floor at 0. The patient lies with the head on the right. */
export function Chair({ f = C.yellow, base = C.white, lamp = 1, lampC = C.white, children }: { f?: string; base?: string; lamp?: number; lampC?: string; children?: ReactNode }) {
  return (
    <g>
      <I d="M-110 0Q-104 -26 -60 -28H70Q108 -26 116 0Z" f={base} /><I d="M-34 -28L-22 -112H44L34 -28Z" f={base} />
      {lamp > 0 && <g><Tube d="M150 -8V-430L40 -500" c={base} w={12} /><I d="M-10 -520Q10 -556 58 -540Q74 -500 44 -470Q0 -470 -10 -520Z" f={lampC} /><Dot x={14} y={-500} r={12} f={f} w={4} /></g>}
      <I d="M-250 -96Q-262 -128 -226 -134L-90 -146Q-50 -150 -20 -150H40Q66 -150 82 -176L156 -314Q170 -338 194 -326Q218 -312 206 -286L122 -124Q104 -92 60 -92L-60 -94L-214 -78Q-242 -74 -250 -96Z" f={f} />
      <I d="M-20 -122H52" w={4} o={0.4} />
      <I d="M186 -352Q190 -384 222 -376Q246 -366 238 -336L226 -312Q214 -296 198 -304Q180 -314 186 -352Z" f={f} />
      {children}
      <I d="M-6 -186H84Q100 -186 98 -172Q96 -160 82 -160H-6Q-20 -162 -20 -174Q-18 -186 -6 -186Z" f={base} /><I d="M26 -160V-140" w={10} />
    </g>
  );
}
export const Tooth = memo(function Tooth({ f = C.white, w = LINE }: { f?: string; w?: number }) { return <I d="M-40 -34C-42 -62 -18 -66 0 -56C18 -66 42 -62 40 -34C40 -10 30 0 28 26C26 52 10 54 8 30C6 12 -6 12 -8 30C-10 54 -26 52 -28 26C-30 0 -40 -10 -40 -34Z" f={f} w={w} />; });
export function Phone({ id, w = 300, h = 560, f = C.white, children }: { id: string; w?: number; h?: number; f?: string; children?: ReactNode }) {
  return <g><path d={rr(-w / 2 + 10, -h / 2 + 13, w, h, 34)} fill={C.ink} /><defs><clipPath id={id}><path d={rr(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 24)} /></clipPath></defs><path d={rr(-w / 2, -h / 2, w, h, 34)} fill={C.ink} /><g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={f} />{children}</g></g>;
}
/** A phone on a stand, seen from behind. Floor at 0. */
export const Stand = ({ h = 300, on = 1 }: { h?: number; on?: number }) => <g><Tube d={`M0 ${-h}L-60 0M0 ${-h}L60 0M0 ${-h}V-10`} c={C.navyL} w={6} l={4} /><R x={-44} y={-h - 128} w={88} h={150} r={14} f={C.ink} /><Dot x={-20} y={-h - 102} r={10} f={C.sky2} w={3} /><circle cx={24} cy={-h - 104} r={7} fill={C.red} opacity={on} /></g>;
export const Shoe = memo(function Shoe({ f = C.pink }: { f?: string }) { return <g><I d="M-46 -52H4Q14 -52 18 -42Q26 -26 58 -20Q82 -14 80 10H-50Q-54 -20 -46 -52Z" f={f} /><path d="M-52 14H82" stroke={C.ink} strokeWidth={22} strokeLinecap="round" /><path d="M-50 14H80" stroke="#fff" strokeWidth={10} strokeLinecap="round" /><I d="M10 -40l18 -6M20 -28l18 -7M34 -20l16 -7" c="#fff" w={6} /><path d="M-38 -34q20 10 34 -2" stroke={C.yellow} strokeWidth={7} fill="none" strokeLinecap="round" /></g>; });
export function Watch({ s, t }: { s: string; t: number }) { return <g><I d="M-14 -104h28v-22h-28Z" f={C.yellow} /><I d="M62 -76l18 -18" w={14} /><Dot r={92} f={C.white} /><Dot r={76} f={C.yellowL} w={4} />{[0, 1, 2, 3, 9, 10, 11].map((i) => <path key={i} d="M0 -68v10" stroke={C.ink} strokeWidth={5} transform={`rotate(${i * 30})`} />)}<T y={22} size={62}>{s}</T><T y={52} size={23} w={600}>seconds</T><g transform={`rotate(${t >= STILL ? 162 : Math.min(162, t * 110)})`}><path d="M0 -84V-92" stroke={C.pink} strokeWidth={9} strokeLinecap="round" /></g></g>; }
/** A white tag with a string. */
export const Tag = ({ w = 220, h = 96, f = C.white, children }: { w?: number; h?: number; f?: string; children?: ReactNode }) => <g><I d={`M0 -70Q10 -30 0 0`} w={4.5} /><I d={`M0 0L24 24H${w / 2}V${h}H${-w / 2}V24H-24Z`} f={f} /><Dot y={22} r={6} f={C.yellow} w={4} />{children}</g>;
/** A card held up on a stick; 0,0 is the foot of the stick. */
export const Placard = ({ w = 220, h = 96, f = C.white, children }: { w?: number; h?: number; f?: string; children?: ReactNode }) => <g><R x={-8} y={-64} w={16} h={74} r={4} f={C.woodD} l={5} /><G y={-60 - h}><I d={rr(-w / 2, 0, w, h, 14)} f={f} />{children}</G></g>;
export const Star = ({ r = 30, f = C.yellow }: { r?: number; f?: string }) => <I d={Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, q = i % 2 ? r * 0.62 : r; return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join("") + "Z"} f={f} />;
export { clamp, go, pop, sway };
