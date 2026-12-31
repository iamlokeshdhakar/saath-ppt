import { memo } from "react";
import type { ReactNode } from "react";
import { G, Pen, W, Words, SANS, knit, blend } from "./wool";
import type { Yarn } from "./wool";
import { sway } from "./draw";

export function Glow({ id, r, c = W.honey, o = 1 }: { id: string; r: number; c?: string; o?: number }) {
  return <><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.7} /><stop offset="0.45" stopColor={c} stopOpacity={0.25} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle r={r} fill={`url(#${id})`} opacity={o} /></>;
}
/** A hospital with two names on its board. Drawn by us, not a copy of the real one. day: 0 night, 1 morning. */
export function Hospital({ day = 1, board = true, lit = 1 }: { day?: number; board?: boolean; lit?: number }) {
  const wall = blend("#5a3a2a", "#f3dcb1", day), side = blend("#472c20", "#e4c48b", day), glass = blend("#2b1912", "#9db07e", day), lamp = blend("#f0b445", "#dbe6bd", day);
  return (
    <g>
      <rect x={-330} y={-560} width={660} height={560} rx={8} fill="#000" opacity={0.14} transform="translate(8 10)" />
      <rect x={-330} y={-560} width={660} height={560} rx={8} fill={wall} />
      <rect x={-346} y={-580} width={692} height={32} rx={8} fill={side} />
      {[0, 1].map((f) => [-268, -166, -64, 38, 140, 242].map((x, i) => { const on = ((i * 5 + f * 3) % 7) < 4 ? lit : 0.1; return <g key={`${f}${i}`}><rect x={x - 10} y={-516 + f * 92} width={70} height={64} rx={6} fill={glass} /><rect x={x - 10} y={-516 + f * 92} width={70} height={64} rx={6} fill={lamp} opacity={on} /><path d={`M${x + 25} ${-516 + f * 92}v64`} stroke={wall} strokeWidth={5} /></g>; }))}
      <rect x={-346} y={-222} width={692} height={76} rx={8} fill={W.rustD} />
      <Words x={0} y={-169} size={44} a="middle" c={W.milk} w={800} font={SANS}>MARVEL HOSPITAL</Words>
      <rect x={-300} y={-146} width={600} height={146} fill={side} />
      <rect x={-76} y={-122} width={152} height={122} rx={6} fill={glass} /><rect x={-76} y={-122} width={152} height={122} rx={6} fill={lamp} opacity={lit * 0.85} /><path d="M0 -122V0" stroke={wall} strokeWidth={6} />
      {[-238, 146].map((x) => <g key={x}><rect x={x} y={-112} width={92} height={72} rx={6} fill={glass} /><rect x={x} y={-112} width={92} height={72} rx={6} fill={lamp} opacity={lit * 0.7} /></g>)}
      {board && <NameBoard />}
    </g>
  );
}
export const NameBoard = memo(function NameBoard() {
  return (
    <G y={-300}>
      <rect x={-300} y={-52} width={600} height={104} rx={8} fill="#000" opacity={0.16} transform="translate(4 7)" />
      <rect x={-300} y={-52} width={600} height={104} rx={8} fill={W.white} /><path d="M0 -38V38" stroke={W.sand} strokeWidth={4} />
      <Words x={-150} y={-4} size={29} a="middle" c={W.ink}>Dr. Kriti</Words><Words x={-150} y={28} size={25} a="middle" c={W.ink} w={600}>Shrivastava</Words>
      <Words x={150} y={-4} size={29} a="middle" c={W.ink}>Dr. Vishal</Words><Words x={150} y={28} size={25} a="middle" c={W.ink} w={600}>Shrivastava</Words>
    </G>
  );
});
export function Phone({ id, w = 300, h = 610, bg = W.milk, children }: { id: string; w?: number; h?: number; bg?: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={-w / 2 - 14 + 6} y={-h / 2 - 14 + 12} width={w + 28} height={h + 28} rx={42} fill="#000" opacity={0.22} />
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={42} fill={W.night2} />
      <defs><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />{children}</g>
    </g>
  );
}
/** Something said. The tail points down, at tx. */
export function Say({ w, h, tx = 0, c = W.white, children, think }: { w: number; h: number; tx?: number; c?: string; children?: ReactNode; think?: boolean }) {
  return (
    <g>
      <rect x={-w / 2 + 4} y={-h + 8} width={w} height={h} rx={h * 0.36} fill="#000" opacity={0.15} />
      {think ? <><circle cx={tx} cy={16} r={13} fill={c} /><circle cx={tx - 14} cy={42} r={8} fill={c} /></> : <path d={`M${tx - 16} -8L${tx} 30L${tx + 22} -8Z`} fill={c} />}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={h * 0.36} fill={c} />
      {children}
    </g>
  );
}
/** A woven basket, open at the top. Things inside are drawn before its front. */
export function Basket({ w = 330, h = 170, label, sub, children }: { w?: number; h?: number; label: string; sub: string; children?: ReactNode }) {
  const a = w / 2, rows = [0, 1, 2, 3];
  return (
    <g>
      <ellipse cx={0} cy={h + 4} rx={a * 0.92} ry={16} fill="#000" opacity={0.2} />
      <ellipse cx={0} cy={0} rx={a} ry={30} fill={W.woodD} />
      {children}
      <path d={`M${-a} 0Q${-a * 0.96} ${h} ${-a * 0.78} ${h}H${a * 0.78}Q${a * 0.96} ${h} ${a} 0Q0 58 ${-a} 0Z`} fill={W.wood} />
      {rows.map((i) => <path key={i} d={`M${-a * (0.99 - i * 0.04)} ${22 + i * h * 0.23}Q0 ${78 + i * h * 0.2} ${a * (0.99 - i * 0.04)} ${22 + i * h * 0.23}`} fill="none" stroke={W.woodD} strokeWidth={6} strokeDasharray="22 12" strokeDashoffset={i % 2 ? 17 : 0} opacity={0.55} />)}
      <rect x={-a * 0.8} y={h * 0.38} width={a * 1.6} height={84} rx={10} fill={W.milk} />
      <Words x={0} y={h * 0.38 + 36} size={28} a="middle" c={W.ink}>{label}</Words>
      <Words x={0} y={h * 0.38 + 67} size={23} a="middle" c={W.rustD} w={700} font={SANS}>{sub}</Words>
    </g>
  );
}
/** A small hanging paper tag with a question. */
export function Tag({ w, lines, y = "rust" }: { w: number; lines: string[]; y?: Yarn }) {
  const h = 34 + lines.length * 33;
  return (
    <g>
      <path d="M0 -26V6" stroke={y === "rust" ? W.rustD : W.leafD} strokeWidth={5} strokeLinecap="round" />
      <rect x={-w / 2 + 4} y={8} width={w} height={h} rx={14} fill="#000" opacity={0.15} /><rect x={-w / 2} y={0} width={w} height={h} rx={14} fill={W.white} /><circle cy={12} r={6} fill={W.sand} />
      <Words x={0} y={48} size={27} a="middle" c={W.ink} lh={1.2} w={600}>{lines}</Words>
    </g>
  );
}
export function Clock({ at = 3, r = 70 }: { at?: number; r?: number }) {
  const a = (at / 12) * Math.PI * 2 - Math.PI / 2;
  return <g><circle cx={4} cy={7} r={r + 8} fill="#000" opacity={0.2} /><circle r={r + 8} fill={W.woodD} /><circle r={r} fill={W.milk} />{[0, 3, 6, 9].map((n) => { const b = (n / 12) * Math.PI * 2; return <circle key={n} cx={Math.cos(b) * r * 0.8} cy={Math.sin(b) * r * 0.8} r={r * 0.06} fill={W.cocoa2} />; })}<Pen d={`M0 0L${Math.cos(a) * r * 0.5} ${Math.sin(a) * r * 0.5}`} w={r * 0.12} /><Pen d={`M0 0V${-r * 0.72}`} w={r * 0.08} /><circle r={r * 0.09} fill={W.rust} /></g>;
}
/** The bedroom at night. calm: 0 worried, 1 at ease. */
export function Room({ t, tall }: { t: number; tall: boolean }) {
  const fl = tall ? 1230 : 700;
  return (
    <g>
      <rect x={-3000} y={-3000} width={8000} height={8000} fill={W.night} />
      <rect x={-3000} y={fl} width={8000} height={4000} fill={W.night2} />
      <G x={tall ? 200 : 1330} y={tall ? 760 : 250}>
        <rect x={-122} y={-142} width={244} height={284} rx={10} fill={W.cocoa} /><rect x={-104} y={-124} width={208} height={248} rx={6} fill="#3a2a35" />
        <path d="M18 -74A44 44 0 1 0 56 -14A36 36 0 0 1 18 -74Z" fill={W.honeyL} />{[[-70, -84], [-50, 50], [64, 80], [-78, -10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill={W.milk} opacity={0.55 + sway(t, 3 + i, 0.35, i)} />)}
        <path d="M0 -124V124M-104 0H104" stroke={W.cocoa} strokeWidth={9} />
      </G>
    </g>
  );
}
export const Bed = memo(function Bed({ y = "sand" }: { y?: Yarn }) {
  return (
    <g>
      <rect x={-330} y={-190} width={40} height={210} rx={12} fill={W.woodD} /><rect x={300} y={-120} width={34} height={140} rx={12} fill={W.woodD} />
      <rect x={-300} y={-70} width={610} height={84} rx={16} fill={W.wood} /><rect x={-290} y={-104} width={590} height={56} rx={20} fill={W.milk} />
      <rect x={-280} y={-140} width={128} height={54} rx={24} fill={W.white} />
      <path d="M-160 -100Q-120 -168 -20 -160Q140 -178 250 -140Q300 -128 302 -84V-30H-160Z" fill={knit(y)} />
      <circle cx={-196} cy={-142} r={40} fill={W.skin2} /><path d="M-236 -146Q-238 -190 -196 -190Q-160 -188 -158 -158Q-196 -166 -236 -146Z" fill={W.hair} /><Pen d="M-212 -136q7 6 13 0M-188 -134q7 6 13 0" w={3.4} />
    </g>
  );
});
export const Pin = memo(function Pin({ c = "#b9b1a4" }: { c?: string }) {
  return <g fill="none" stroke={c} strokeLinecap="round"><path d="M-54 8H42" strokeWidth={6} /><path d="M-54 -14Q0 -22 40 -12" strokeWidth={5} /><path d="M-54 8a11 11 0 1 1 0 -22" strokeWidth={6} /><path d="M38 -20H58Q68 -4 58 14H38Z" fill={W.honey} stroke={W.honeyD} strokeWidth={4} /></g>;
});
