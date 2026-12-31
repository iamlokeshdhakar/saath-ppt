import { memo } from "react";
import type { ReactNode } from "react";
import { C, G, HAND, Line, SANS, Words } from "./ink";
import { box, oval, star } from "./draw";

/** The car pupils built, as we imagine it: a wooden board, four yellow wheels, a battery and wires. Wheels on the floor at 0,0. spin in degrees. */
export function Car({ spin = 0, loose = 0, bump = 0, lights = false }: { spin?: number; loose?: number; bump?: number; lights?: boolean }) {
  const wheel = (x: number, y: number, r: number) => <G x={x} y={y}><circle r={r} fill="#2b2326" /><circle r={r * 0.62} fill={C.yellow} /><G r={spin}>{[0, 60, 120].map((a) => <path key={a} d={`M${-r * 0.54} 0H${r * 0.54}`} transform={`rotate(${a})`} stroke={C.amber} strokeWidth={r * 0.16} />)}</G><circle r={r * 0.16} fill="#fff" /></G>;
  return (
    <g>
      <ellipse cx={0} cy={2} rx={170} ry={11} fill="#000" opacity={0.18} />
      {loose < 0.02 && wheel(-88, -44, 34)}{wheel(88, -44, 34)}
      <G y={-bump} r={loose * -4}>
        <path d={box(-150, -92, 300, 24, 8)} fill={C.wood} /><path d="M-140 -82H140M-120 -75H90" stroke={C.wood2} strokeWidth={2} opacity={0.7} />
        <path d={box(-134, -134, 92, 42, 6)} fill="#30303a" />{[0, 1].map((i) => <g key={i}><path d={box(-128, -129 + i * 17, 76, 14, 7)} fill={i ? "#d9d9df" : C.red} /><path d={box(-56, -126 + i * 17, 6, 8, 2)} fill="#c8c8cf" /></g>)}
        <path d={box(-22, -128, 96, 36, 4)} fill={C.green} /><path d={box(-4, -121, 32, 20, 2)} fill="#1d1d22" /><path d="M-14 -99H64M-14 -122H-8M40 -122H64" stroke="#e9f5e9" strokeWidth={3} strokeDasharray="3 4" /><path d={box(42, -118, 18, 14, 2)} fill="#c9ced6" />
        <path d="M-50 -118C-40 -138 -26 -138 -14 -122" fill="none" stroke={C.red} strokeWidth={5} strokeLinecap="round" /><path d="M66 -110H114" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
        <path d={box(112, -124, 40, 32, 6)} fill="#e8ecf2" />{[0, 1].map((i) => <circle key={i} cx={123 + i * 18} cy={-108} r={7.5} fill={lights ? C.yellow : "#5a6a80"} />)}
      </G>
      <G x={-88 - loose * 34} y={-34 + loose * 4} r={loose * -24}>{wheel(0, 0, 34)}</G>{loose > 0.02 && <circle cx={-88} cy={-44} r={8} fill={C.grey} />}{wheel(88, -34, 34)}
    </g>
  );
}
export const Joystick = ({ lean = 0 }: { lean?: number }) => <g><path d={box(-62, -34, 124, 40, 12)} fill="#30303a" /><path d={oval(0, -34, 34, 9)} fill="#1d1a20" /><G y={-34} r={lean}><path d="M0 0V-62" stroke="#c9ced6" strokeWidth={11} strokeLinecap="round" /><circle cy={-72} r={21} fill={C.red} /><circle cx={-6} cy={-79} r={6} fill="#fff" opacity={0.55} /></G><circle cx={42} cy={-14} r={6} fill={C.green} /></g>;
/** The trophy in their road safety photo has the shape of a traffic light. */
export const Lights = ({ on = 2 }: { on?: number }) => <g><path d={box(-46, 78, 92, 20, 6)} fill={C.wood} /><path d="M-6 50H6V80H-6Z" fill="#c8a24a" /><path d={box(-32, -84, 64, 138, 16)} fill="#2b2326" /><path d={box(-32, -84, 64, 138, 16)} fill="none" stroke="#e2bb57" strokeWidth={5} />{[C.red, C.yellow, "#39b56b"].map((c, i) => <circle key={i} cy={-58 + i * 43} r={16} fill={c} opacity={on === 3 || on === i ? 1 : 0.42} />)}</g>;
export const Shield = ({ s = 1 }: { s?: number }) => <G s={s}><path d="M-42 -44Q-24 -34 0 -44Q24 -34 42 -44Q36 -20 40 2Q38 36 0 50Q-38 36 -40 2Q-36 -20 -42 -44Z" fill={C.yellow} stroke={C.amber} strokeWidth={5} strokeLinejoin="round" /><path d={star(23)} transform="translate(0 2)" fill="#fff3b8" stroke={C.amber} strokeWidth={2} /></G>;

export function Phone({ w = 260, h = 520, children, bg = C.white }: { w?: number; h?: number; children?: ReactNode; bg?: string }) {
  return <g><path d={box(-w / 2 + 8, -h / 2 + 16, w, h, 34)} fill="#1a0a0e" opacity={0.25} /><path d={box(-w / 2, -h / 2, w, h, 34)} fill="#1f191c" /><svg x={-w / 2 + 10} y={-h / 2 + 12} width={w - 20} height={h - 24} viewBox={`${-w / 2 + 10} ${-h / 2 + 12} ${w - 20} ${h - 24}`} overflow="hidden"><path d={box(-w / 2 + 10, -h / 2 + 12, w - 20, h - 24, 24)} fill={bg} />{children}</svg><path d={box(-30, -h / 2 + 18, 60, 11, 6)} fill="#1f191c" /></g>;
}
/** A speech bubble around 0,0 with its tail at x = tail. */
export const Say = ({ w, h, tail = 0, c = C.white, children, up = false }: { w: number; h: number; tail?: number; c?: string; children?: ReactNode; up?: boolean }) => <g><path d={up ? `M${tail - 20} ${-h / 2 + 10}L${tail + 6} ${-h / 2 - 34}L${tail + 24} ${-h / 2 + 10}Z` : `M${tail - 20} ${h / 2 - 10}L${tail - 6} ${h / 2 + 34}L${tail + 24} ${h / 2 - 10}Z`} fill={c} /><path d={box(-w / 2, -h / 2, w, h, 26)} fill={c} />{children}</g>;
export const Envelope = memo(function Envelope({ w = 420, h = 270, label, c = "#d9a865" }: { w?: number; h?: number; label?: ReactNode; c?: string }) {
  return <g><path d={box(-w / 2 + 6, -h / 2 + 14, w, h, 8)} fill="#1a0a0e" opacity={0.22} /><path d={box(-w / 2, -h / 2, w, h, 8)} fill={c} /><path d={`M${-w / 2} ${-h / 2 + 6}L0 ${-h / 2 + h * 0.34}L${w / 2} ${-h / 2 + 6}`} fill="none" stroke="#b98645" strokeWidth={4} />{label}</g>;
});
export const Label = ({ w, h = 80, children, size = 50, c = C.white, ink = C.pen, font = HAND }: { w: number; h?: number; children: string; size?: number; c?: string; ink?: string; font?: string }) => <g><path d={box(-w / 2, -h / 2, w, h, 8)} fill={c} /><path d={box(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 5)} fill="none" stroke={C.maroon} strokeWidth={2.5} /><Words y={size * 0.3} size={size} a="middle" c={ink} font={font}>{children}</Words></g>;
/** A drawn school front. Three floors, as a sign on a street. */
export const School = memo(function School({ c = "#d9d2c4", d = "#b8ae9c", sign = C.white, h = 250, w = 230, floors = 3 }: { c?: string; d?: string; sign?: string; h?: number; w?: number; floors?: number }) {
  const f = (h - 40) / floors;
  return <g><path d={box(-w / 2, -h, w, h, 5)} fill={c} />{Array.from({ length: floors }, (_, i) => <g key={i}><path d={`M${-w / 2} ${-h + 40 + f * (i + 1) - 12}H${w / 2}V${-h + 40 + f * (i + 1) - 4}H${-w / 2}Z`} fill={d} />{[-1, 0, 1].map((x) => i === floors - 1 && x === 0 ? <path key={x} d={box(-19, -h + 40 + f * i + 8, 38, f - 8, 3)} fill={d} /> : <path key={x} d={box(x * w * 0.3 - 17, -h + 40 + f * i + 10, 34, f - 32, 3)} fill="#6f8fa8" />)}</g>)}<path d={box(-w * 0.4, -h + 8, w * 0.8, 30, 4)} fill={sign} /></g>;
});
export const Table = ({ y, c = C.wood, edge = C.wood2 }: { y: number; c?: string; edge?: string }) => <g><path d={`M-2700 ${y}H4700V${y + 3200}H-2700Z`} fill={c} /><path d={`M-2700 ${y}H4700V${y + 20}H-2700Z`} fill={edge} opacity={0.65} /></g>;
export const Clock = ({ t = 20, c = C.white }: { t?: number; c?: string }) => <g><circle r={46} fill={c} stroke={C.ink} strokeWidth={6} /><path d={`M0 0L${Math.sin((t / 12) * Math.PI * 2) * 22} ${-Math.cos((t / 12) * Math.PI * 2) * 22}`} stroke={C.ink} strokeWidth={7} strokeLinecap="round" /><path d="M0 0V-32" stroke={C.ink} strokeWidth={5} strokeLinecap="round" /></g>;
export const Heart = ({ c = C.red }: { c?: string }) => <path d="M0 16C-26 -4 -20 -24 -7 -22C-2 -21 0 -17 0 -14C0 -17 2 -21 7 -22C20 -24 26 -4 0 16Z" fill={c} />;
/** A small child's drawing of a bus, in crayon. */
export const Scribble = ({ k = 1 }: { k?: number }) => { const s = (n: number) => Math.max(0, Math.min(1, k * 5 - n)); const L = ({ d, c, i, len = 700, w = 11 }: { d: string; c: string; i: number; len?: number; w?: number }) => s(i) <= 0 ? null : <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={s(i) >= 1 ? undefined : `${len * s(i)} ${len * 2}`} opacity={0.92} />; return <g><L i={0} c={C.amber} d="M-150 62C-162 -10 -150 -70 -136 -74C-40 -92 90 -84 128 -72C152 -60 158 20 146 64C60 76 -90 72 -152 58" /><L i={1} c={C.amber} w={7} len={1500} d="M-138 -50L-120 50L-96 -62L-80 52L-52 -66L-40 56L-8 -66L4 54L34 -68L46 54L78 -64L90 54L118 -56L130 46" /><L i={2} c={C.red} d="M-92 70C-130 64 -126 116 -92 114C-60 112 -56 68 -94 68M88 70C52 66 54 118 90 114C122 110 122 66 86 70" /><L i={3} c={C.pen} w={8} d="M66 -50C48 -48 50 -12 68 -12C90 -12 90 -50 66 -50M60 -34V-32M74 -34V-32M60 -24Q68 -16 76 -24" /><L i={4} c={C.green} w={9} d="M-190 122C-120 114 -60 128 0 120S120 126 190 116" /></g>; };
export const Mini = ({ children, x = 0, y = 0, size = 24, c = C.ink, a = "middle" as const, w = 700, o }: { children: string | string[]; x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle"; w?: number; o?: number }) => <Words x={x} y={y} size={size} c={c} a={a} w={w} font={SANS} o={o}>{children}</Words>;
export { Line };
