import type { ReactNode } from "react";
import { C, G, It, Pen, Txt } from "./base";
import { mix } from "./draw";

/** An open school diary or register: cover, two pages, ruled lines, red margins. 0,0 is the middle. w is one page. */
export function Book({ w = 420, h = 520, cover = C.deep, left, right, rule = 46, open = 1, margin = true, top = 84 }: { w?: number; h?: number; cover?: string; left?: ReactNode; right?: ReactNode; rule?: number; open?: number; margin?: boolean; top?: number }) {
  const lines = (x: number) => Array.from({ length: Math.floor((h - top - 20) / rule) + 1 }, (_, i) => <path key={i} d={`M${x} ${-h / 2 + top + i * rule}h${w - 26}`} stroke={C.line} strokeWidth={2} />);
  return <g>
    <rect x={-w - 14} y={-h / 2 - 4} width={w * 2 + 36} height={h + 40} rx={26} fill="#0a2b2a" opacity={0.12} />
    <rect x={-w - 22} y={-h / 2 - 18} width={w * 2 + 44} height={h + 36} rx={24} fill={cover} />
    <g>{[10, 5, 0].map((d) => <rect key={d} x={-w - d} y={-h / 2 - 2 + d / 2} width={w * 2 + d * 2} height={h} rx={12} fill={d ? "#e3ece6" : C.white} stroke={C.line} strokeWidth={1} />)}</g>
    {lines(-w + 13)}{lines(13)}
    {margin && <><path d={`M${-w + 74} ${-h / 2 + 4}V${h / 2 - 6}M${74} ${-h / 2 + 4}V${h / 2 - 6}`} stroke="#e9a79b" strokeWidth={2} /></>}
    <defs><linearGradient id="gut"><stop offset="0" stopColor="#0a2b2a" stopOpacity="0" /><stop offset="0.5" stopColor="#0a2b2a" stopOpacity="0.16" /><stop offset="1" stopColor="#0a2b2a" stopOpacity="0" /></linearGradient></defs>
    <rect x={-46} y={-h / 2} width={92} height={h - 2} fill="url(#gut)" />
    <G x={-w} y={-h / 2} o={open}>{left}</G><G x={0} y={-h / 2} o={open}>{right}</G>
  </g>;
}
/** One page on its own. 0,0 is the top left corner. */
export function Page({ w = 500, h = 640, rule = 0, top = 100, margin, children, fill = C.white, holes }: { w?: number; h?: number; rule?: number; top?: number; margin?: boolean; children?: ReactNode; fill?: string; holes?: boolean }) {
  return <g><rect x={6} y={24} width={w - 12} height={h} rx={16} fill="#0a2b2a" opacity={0.08} /><rect y={8} width={w} height={h} rx={16} fill="#0a2b2a" opacity={0.09} /><rect width={w} height={h} rx={16} fill={fill} />
    {rule > 0 && Array.from({ length: Math.floor((h - top - 16) / rule) + 1 }, (_, i) => <path key={i} d={`M16 ${top + i * rule}H${w - 16}`} stroke={C.line} strokeWidth={2} />)}{margin && <path d={`M72 10V${h - 10}`} stroke="#e9a79b" strokeWidth={2} />}{holes && [0.18, 0.5, 0.82].map((k) => <circle key={k} cx={30} cy={h * k} r={11} fill="#dbe5df" />)}{children}</g>;
}
/** A paper note with a turned corner. 0,0 is its middle. */
export const Slip = ({ w = 260, h = 120, fill = C.white, children, tape }: { w?: number; h?: number; fill?: string; children?: ReactNode; tape?: string }) => <g><rect x={-w / 2 + 3} y={-h / 2 + 9} width={w} height={h} rx={8} fill="#0a2b2a" opacity={0.12} /><path d={`M${-w / 2 + 8} ${-h / 2}H${w / 2 - 8}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 8}V${h / 2 - 26}L${w / 2 - 26} ${h / 2}H${-w / 2 + 8}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 8}V${-h / 2 + 8}Q${-w / 2} ${-h / 2} ${-w / 2 + 8} ${-h / 2}Z`} fill={fill} /><path d={`M${w / 2 - 26} ${h / 2}V${h / 2 - 20}Q${w / 2 - 26} ${h / 2 - 26} ${w / 2 - 20} ${h / 2 - 26}H${w / 2}Z`} fill="#0a2b2a" opacity={0.13} />{tape && <rect x={-34} y={-h / 2 - 13} width={68} height={24} fill={tape} opacity={0.8} transform="rotate(-3)" />}{children}</g>;
/** Handwriting that writes itself: the italic, uncovered from the left. */
export function Writes({ id, children, x, y, size = 40, c = C.ink, k, w }: { id: string; children: string; x: number; y: number; size?: number; c?: string; k: number; w: number }) {
  if (k <= 0.001) return null; if (k >= 1) return <It x={x} y={y} size={size} c={c}>{children}</It>;
  return <g><clipPath id={id}><rect x={x - 10} y={y - size * 1.1} width={mix(0, w + 20, k)} height={size * 1.6} /></clipPath><g clipPath={`url(#${id})`}><It x={x} y={y} size={size} c={c}>{children}</It></g></g>;
}
export const Label = ({ x, y, children, c = C.mid, size = 21, a = "start" }: { x: number; y: number; children: string; c?: string; size?: number; a?: "start" | "middle" | "end" }) => <Txt x={x} y={y} size={size} w={700} c={c} a={a}>{children}</Txt>;
void Pen;
