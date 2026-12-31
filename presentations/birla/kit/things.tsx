import { memo } from "react";
import type { ReactNode } from "react";
import { Dot, G, HAND, HEAD, K, Patch, Peg, Pen, Stitch, TAG, Words, rect, roll } from "./cloth";
import { blob, clamp, cut, disc, go, line, mix } from "./draw";
import type { P } from "./draw";

// ---------- mud
const palm = blob([[-34, -6], [-22, -34], [6, -40], [32, -28], [40, 4], [30, 36], [0, 46], [-28, 34]], 2);
const fingers: [number, number, number, number, number][] = [[-30, -52, 10, 27, -16], [-9, -66, 11, 31, -5], [13, -66, 11, 30, 6], [35, -51, 10, 25, 17], [-54, -8, 11, 25, -62]];
/** One small muddy hand. */
export const HandPrint = memo(function HandPrint({ c = K.mud, o = 0.94, s = 1 }: { c?: string; o?: number; s?: number }) {
  return <g transform={`scale(${s})`} opacity={o} fill={c}><path d={palm} />{fingers.map(([x, y, a, b, r], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b} transform={`rotate(${r} ${x} ${y})`} />)}<g fill="none" stroke={K.mud3} strokeWidth={2.6} strokeLinecap="round" opacity={0.75}><path d="M-13 -72Q-9 -78 -4 -73" /><path d="M9 -72Q13 -78 18 -73" /><path d="M-14 4Q4 -10 22 6" /><path d="M-10 18Q4 6 18 20" /></g></g>;
});
const splats = [blob([[-30, 0], [-18, -18], [6, -16], [26, -22], [34, 0], [16, 16], [-6, 24], [-26, 14]], 2), blob([[-14, 0], [-6, -12], [10, -9], [14, 6], [0, 13]], 1), blob([[-46, 4], [-30, -18], [0, -12], [26, -24], [50, -2], [32, 20], [2, 16], [-24, 24]], 2)];
export const Splat = memo(function Splat({ i = 0, c = K.mud, s = 1, r = 0 }: { i?: number; c?: string; s?: number; r?: number }) {
  return <g transform={`rotate(${r}) scale(${s})`}><path d={splats[i % 3]} fill={c} opacity={0.93} /><path d={splats[i % 3]} fill={K.mud2} opacity={0.35} transform="translate(3 3) scale(.6)" /></g>;
});

// ---------- the red check pinafore of the early years. Hangs from y = 0.
const skirt: P[] = [[-112, 176], [112, 176], [158, 418], [80, 432], [0, 438], [-80, 432], [-158, 418]], bib: P[] = [[-78, 40], [78, 40], [98, 168], [-98, 168]], band = rect(-114, 160, 228, 34);
const strapL: P[] = [[-82, -4], [-50, -4], [-42, 54], [-76, 54]], strapR: P[] = [[82, -4], [50, -4], [42, 54], [76, 54]], pocket: P[] = [[34, 246], [104, 240], [108, 312], [72, 324], [40, 314]];
const pleats = "M-62 196L-86 420M-20 196L-28 430M26 196L36 430M68 196L94 420";
export const Pinafore = memo(function Pinafore({ mud = 1, tag = 0, fresh = 0, print = 1 }: { mud?: number; tag?: number; fresh?: number; print?: number }) {
  return (
    <g>
      <Patch p={strapL} fill={roll("check")} st={null} r={6} /><Patch p={strapR} fill={roll("check")} st={null} r={6} />
      <Patch p={skirt} fill={roll("check")} st={null} r={16} sh={9} />
      <path d={pleats} stroke={K.maroon} strokeWidth={4} opacity={0.35} fill="none" />
      <Stitch d="M-146 402Q0 424 146 402" c={K.white} w={4} />
      <Patch p={bib} fill={roll("check")} r={14} sh={5} st={K.white} d={11} />
      <Patch p={band} fill={roll("red")} r={8} sh={4} />
      <Dot x={-62} y={56} rx={12} fill={K.sun} sh={3} /><Dot x={62} y={56} rx={12} fill={K.sun} sh={3} />
      <Pen d="M-66 53l8 6M-58 53l-8 6M58 53l8 6M66 53l-8 6" c={K.maroon} w={2.4} />
      <Patch p={pocket} fill={roll("check-s")} r={10} sh={4} d={8} st={K.white} />
      {mud > 0 && <g opacity={mud}>
        <G x={-60} y={300} r={-14} s={print}><HandPrint s={1.12} /></G>
        <G x={88} y={378} r={20} s={print}><Splat i={2} s={0.8} /></G><G x={-6} y={116} s={print} r={8}><Splat i={0} s={0.62} /></G><G x={56} y={214} s={print}><Splat i={1} s={0.9} /></G><G x={-118} y={398} s={print}><Splat i={1} s={0.8} /></G>
      </g>}
      {fresh > 0 && <g opacity={fresh} stroke={K.white} strokeWidth={5} strokeLinecap="round"><path d="M190 250v-34M173 233h34M-190 330v-24M-202 318h24" /></g>}
      {tag > 0 && <G x={64} y={392} sy={tag}><MiniTag /></G>}
    </g>
  );
});
/** The small label sewn into a seam. */
export const MiniTag = memo(function MiniTag({ s = 1, c = K.white }: { s?: number; c?: string }) {
  return <g transform={`scale(${s})`}><path d={cut(rect(0, 0, 62, 74), 4, 0)} fill="#2a120a" opacity={0.22} transform="translate(4 5)" /><path d={cut(rect(0, 0, 62, 74), 4, 0)} fill={c} /><Stitch d="M5 7H57" c={K.red} w={3} /><path d="M10 24H52M10 38H46M10 52H50M10 64H34" stroke={K.ink} strokeWidth={4} strokeLinecap="round" opacity={0.75} /></g>;
});

// ---------- a plain shirt
const body: P[] = [[-96, 28], [-44, 4], [0, 26], [44, 4], [96, 28], [148, 104], [104, 134], [90, 116], [92, 290], [-92, 290], [-90, 116], [-104, 134], [-148, 104]];
export const Shirt = memo(function Shirt({ fill = roll("orange"), crest = true }: { fill?: string; crest?: boolean }) {
  return <g><Patch p={body} fill={fill} r={10} sh={6} d={10} /><path d="M-44 4L0 60L44 4L0 26Z" fill="#2a120a" opacity={0.16} /><Pen d="M-44 5L-4 54M44 5L4 54" c={K.white} w={8} />{crest && <><Dot x={44} y={104} rx={17} fill={K.white} sh={0} /><Dot x={44} y={104} rx={9} fill={K.sun} sh={0} /></>}</g>;
});

// ---------- the care label, large. Its height follows its lines.
export type Row = { h: string; d: string[] };
export const rowsHeight = (rows: Row[], big = 1) => rows.reduce((s, r) => s + (44 + r.d.length * 40) * big, 96 * big);
export function Label({ w = 420, rows, k = 99, name = "Mud Day", big = 1, foot = "Sample by Saath" }: { w?: number; rows: Row[]; k?: number; name?: string; big?: number; foot?: string }) {
  const h = rowsHeight(rows, big) + 44 * big;
  let y = 104 * big;
  return (
    <g>
      <path d={cut(rect(0, 0, w, h), 5, 0)} fill="#2a120a" opacity={0.24} transform="translate(8 11)" /><path d={cut(rect(0, 0, w, h), 5, 0)} fill={roll("white")} />
      <rect y={0} width={w} height={18 * big} fill="#e6dcc6" /><Stitch d={`M14 ${9 * big}H${w - 14}`} c={K.red} w={5} />
      <Words x={26 * big} y={66 * big} size={48 * big} w={800} c={K.maroon}>{name}</Words>
      <path d={`M${26 * big} ${84 * big}H${w - 26 * big}`} stroke={K.maroon} strokeWidth={3} opacity={0.4} />
      {rows.map((r, i) => {
        const top = y; y += (44 + r.d.length * 40) * big;
        const o = go(k, i * 0.55, 0.45);
        return <G key={r.h} y={(1 - o) * 14} o={o}><Words x={26 * big} y={top + 22 * big} size={25 * big} w={700} font={TAG} c={K.red}>{r.h.toUpperCase()}</Words><Words x={26 * big} y={top + 60 * big} size={35 * big} w={600} font={TAG} lh={1.13}>{r.d}</Words></G>;
      })}
      <Words x={w - 22 * big} y={h - 16 * big} size={21 * big} w={600} font={TAG} a="end" c={K.grey}>{foot}</Words>
    </g>
  );
}

// ---------- phone. The screen is 330 by 660.
export function Phone({ children, s = 1, bar = "Saath sample" }: { children?: ReactNode; s?: number; bar?: string }) {
  return (
    <g transform={`scale(${s})`}>
      <path d={cut(rect(-20, -26, 370, 712), 46, 0)} fill="#2a120a" opacity={0.25} transform="translate(9 13)" /><path d={cut(rect(-20, -26, 370, 712), 46, 0)} fill={K.night} /><Stitch d={cut(rect(-9, -15, 348, 690), 38, 0)} c="#7f93b8" w={3} o={0.7} />
      <path d={cut(rect(0, 0, 330, 660), 28, 0)} fill={K.white} />
      <Dot x={34} y={36} rx={18} fill={K.red} sh={0} /><Words x={62} y={44} size={22} w={700}>{bar}</Words>
      <clipPath id="bb-screen"><rect y={66} width={330} height={594} rx={24} /></clipPath>
      <g clipPath="url(#bb-screen)">{children}</g>
    </g>
  );
}

// ---------- washing machine, 420 by 520 from its top left
const spark = [[-50, -30, 26], [30, -52, 18], [58, 6, 24], [-16, 40, 30], [-62, 30, 18], [20, 20, 20], [0, -20, 16]];
export function Washer({ t, spin = 1, clean = 0, load = true }: { t: number; spin?: number; clean?: number; load?: boolean }) {
  const a = t >= 900 ? 20 : t * 220 * spin;
  return (
    <g>
      <Patch p={rect(0, 0, 420, 520)} fill={roll("white")} r={26} st="#b9ab8d" sh={12} d={14} w={4} />
      <Patch p={rect(26, 26, 368, 74)} fill={roll("blue")} r={12} sh={0} /><Dot x={330} y={63} rx={22} fill={K.white} sh={3} /><Pen d="M330 63V47" c={K.ink} w={5} /><rect x={54} y={50} width={90} height={26} rx={8} fill={K.white} />
      <Dot x={210} y={312} rx={168} fill={K.grey} sh={8} /><Dot x={210} y={312} rx={140} fill="#dcecf3" sh={0} />
      <clipPath id="bb-drum"><circle cx={210} cy={312} r={136} /></clipPath>
      <g clipPath="url(#bb-drum)">
        {load && <><rect x={60} y={mix(400, 330, spin)} width={300} height={260} fill="#a9d2e4" opacity={0.9} />
        <G x={210} y={318} r={a}><G x={0} y={-150} s={0.62}><Pinafore mud={1 - clean} /></G></G>
        <g fill={mix(0, 1, clean) > 0.5 ? K.white : "#fff"} opacity={0.93}>{spark.map(([x, y, r], i) => <circle key={i} cx={210 + x * 1.5 + (t >= 900 ? 0 : Math.sin(t * 2 + i) * 12)} cy={392 + y * 0.7 + (t >= 900 ? 0 : Math.cos(t * 2.4 + i * 2) * 10)} r={r} />)}</g>
        {clean < 1 && <g fill={K.mud} opacity={0.35 * (1 - clean)}>{[0, 1, 2].map((i) => <ellipse key={i} cx={150 + i * 60} cy={420} rx={46} ry={16} />)}</g>}</>}
      </g>
      <path d="M118 232Q150 196 196 190" stroke={K.white} strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.75} />
    </g>
  );
}

// ---------- the portfolio: a spiral book. Opens from its spine at x = 0. Pages are 380 by 460.
export function Portfolio({ open = 1, left, right }: { open?: number; left?: ReactNode; right?: ReactNode }) {
  const k = clamp(open), sx = Math.cos((1 - k) * Math.PI);
  return (
    <g>
      <Patch p={rect(-6, -12, 400, 486)} fill={roll("check")} r={18} st={null} sh={12} />
      <path d={cut(rect(4, 0, 376, 460), 8, 0)} fill={K.white} />{k > 0.02 && right}
      {sx < 0 ? <G sx={sx}><Patch p={rect(-400, -12, 406, 486)} fill={roll("check")} r={18} sh={6} st={null} /><Patch p={rect(-320, 150, 240, 120)} fill={K.white} r={10} sh={4} st={K.red} /><g transform="translate(-200 224) scale(-1 1)"><Words x={0} y={0} a="middle" size={44} font={HAND} w={700}>My work</Words></g></G>
        : <G sx={sx}><Patch p={rect(-400, -12, 406, 486)} fill={roll("check")} r={18} sh={6} st={null} /><path d={cut(rect(-380, 0, 376, 460), 8, 0)} fill={K.white} />{k > 0.7 && <g opacity={clamp((k - 0.7) / 0.3)}>{left}</g>}</G>}
      {Array.from({ length: 11 }, (_, i) => <g key={i}><circle cx={14} cy={30 + i * 40} r={5} fill={K.ink} opacity={0.35} /><circle cx={-14} cy={30 + i * 40} r={5} fill={K.ink} opacity={0.35 * k} /><path d={`M-14 ${30 + i * 40}Q0 ${12 + i * 40} 14 ${30 + i * 40}`} fill="none" stroke="#8c8f94" strokeWidth={5} strokeLinecap="round" /></g>)}
    </g>
  );
}

// ---------- the potter's wheel. m: 0 a lump, 1 a pot, 2 a taller pot. The wheel's top is y = 0.
const shapes = [[0.98, 1.05, 1, 0.86, 0.6, 0.26], [0.72, 0.98, 1.08, 0.98, 0.76, 0.86], [0.6, 0.94, 1.02, 0.76, 0.56, 0.78]], tall = [96, 150, 205];
export function Wheel({ t, m = 1, pot = true }: { t: number; m?: number; pot?: boolean }) {
  const a = clamp(Math.floor(m), 0, 1), u = m - a, H = mix(tall[a], tall[a + 1], u), R = 92;
  const prof = shapes[a].map((q, i) => mix(q, shapes[a + 1][i], u) * R * (t >= 900 ? 1 : 1 + Math.sin(t * 5 + i) * 0.012));
  const ys = prof.map((_, i) => -(H * i) / 5), left = prof.map((r, i): P => [-r, ys[i]]), right = prof.map((r, i): P => [r, ys[i]]).reverse();
  const turn = t >= 900 ? 0.6 : t * 5;
  return (
    <g>
      <Patch p={[[-34, 26], [34, 26], [52, 170], [-52, 170]]} fill={roll("blue")} r={8} sh={6} />
      <ellipse cx={5} cy={14} rx={196} ry={44} fill="#2a120a" opacity={0.2} /><ellipse cx={0} cy={6} rx={196} ry={42} fill={K.wood2} /><ellipse cx={0} cy={-2} rx={196} ry={42} fill={K.wood} />
      <ellipse cx={0} cy={-2} rx={168} ry={34} fill="none" stroke={K.wood2} strokeWidth={4} strokeDasharray="40 22" strokeDashoffset={-turn * 60} /><ellipse cx={0} cy={-2} rx={132} ry={26} fill="none" stroke={K.mud3} strokeWidth={7} strokeDasharray="24 60" strokeDashoffset={-turn * 50} opacity={0.6} />
      {pot && <><path d={`${line([...left])}L${right[0][0]} ${right[0][1]}${line(right).slice(1).replace(/^[^C]*/, "")}Q0 26 ${left[0][0]} ${left[0][1]}Z`} fill={K.mud} />
        <path d={`M${-prof[2] * 0.55} ${ys[1]}Q${-prof[2] * 0.75} ${ys[3]} ${-prof[4] * 0.6} ${ys[4]}`} stroke={K.mud3} strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} />
        {[1, 2, 3, 4].map((i) => <path key={i} d={`M${-prof[i] * 0.94} ${ys[i]}Q0 ${ys[i] + 18} ${prof[i] * 0.94} ${ys[i]}`} stroke={K.mud2} strokeWidth={3.5} fill="none" opacity={0.6} strokeDasharray="34 16" strokeDashoffset={-turn * 34 - i * 20} />)}
        <ellipse cx={0} cy={ys[5]} rx={prof[5]} ry={prof[5] * 0.2} fill={m < 0.5 ? K.mud3 : K.mud2} /></>}
    </g>
  );
}

// ---------- kite. Its centre is 0, 0. tail 0 to 1.
const tailPts = (t: number): P[] => Array.from({ length: 8 }, (_, i): P => [Math.sin(i * 1.1 + (t >= 900 ? 0 : t * 3)) * (6 + i * 5), 104 + i * 32]);
export function Kite({ t, tail = 1, s = 1 }: { t: number; tail?: number; s?: number }) {
  const p = tailPts(t), n = Math.max(2, Math.round(tail * 8));
  return (
    <g transform={`scale(${s})`}>
      {tail > 0.05 && <><Pen d={line(p.slice(0, n))} c={K.navy} w={5} />{p.slice(1, n).filter((_, i) => i % 2 === 0).map(([x, y], i) => <G key={i} x={x} y={y} r={Math.sin(t + i) * 12}><path d="M0 0L-26 -13V13ZM0 0L26 -13V13Z" fill={i % 2 ? K.sun : K.red} /></G>)}</>}
      <Patch p={[[0, -120], [104, 0], [0, 104], [-104, 0]]} fill={roll("orange")} r={8} sh={8} d={11} w={4} />
      <path d="M0 -120L0 104L-104 0Z" fill={roll("check")} /><Pen d="M0 -114V98M-98 0Q0 -44 98 0" c={K.wood2} w={6} /><Patch p={[[-30, 82], [30, 82], [0, 130]]} fill={roll("sun")} r={5} sh={3} st={null} />
    </g>
  );
}

// ---------- the plate of dough
export const Atta = memo(function Atta({ squash = 0 }: { squash?: number }) {
  return <g><ellipse cx={6} cy={16} rx={196} ry={52} fill="#2a120a" opacity={0.2} /><ellipse rx={196} ry={52} cy={6} fill="#8f98a3" /><ellipse rx={196} ry={50} fill="#d5dbe1" /><ellipse rx={158} ry={36} cy={4} fill="#bcc5ce" /><g transform={`translate(0 6) scale(${1 + squash * 0.14} ${1 - squash * 0.2})`}><path d={blob([[-92, 0], [-80, -46], [-30, -72], [32, -70], [82, -42], [94, 2], [50, 20], [-50, 20]], 1)} fill="#f1dcae" /><path d="M-50 -30Q-10 -50 30 -34M-20 -12Q14 -26 50 -12" stroke="#d3b67c" strokeWidth={6} strokeLinecap="round" fill="none" /></g></g>;
});

/** Speech, cut from cloth, with a small tail at (tx, ty). */
export const Say = memo(function Say({ w, h, tx, ty, fill = K.white, st = K.red, children }: { w: number; h: number; tx: number; ty: number; fill?: string; st?: string; children?: ReactNode }) {
  const base = clamp(tx, -w / 2 + 50, w / 2 - 50), up = ty < 0;
  const e = up ? -h / 2 + 6 : h / 2 - 6;
  return <g><path d={`M${base - 24} ${e}L${tx} ${ty}L${base + 24} ${e}Z`} fill="#2a120a" opacity={0.18} transform="translate(5 7)" /><Patch p={rect(-w / 2, -h / 2, w, h)} fill={fill} r={30} st={st} sh={7} d={11} /><path d={`M${base - 24} ${e}L${tx} ${ty}L${base + 24} ${e}Z`} fill={fill} />{children}</g>;
});
export const Pencil = memo(function Pencil({ s = 1 }: { s?: number }) {
  return <g transform={`scale(${s})`}><path d="M0 0L16 -40H-16Z" fill="#f1dcae" /><path d="M0 0L5 -13H-5Z" fill={K.ink} /><rect x={-16} y={-190} width={32} height={150} fill={K.sun} /><rect x={-5} y={-190} width={10} height={150} fill={K.orange} /><rect x={-16} y={-204} width={32} height={16} fill="#b8bfc7" /><rect x={-16} y={-226} width={32} height={24} rx={7} fill={K.pink} /></g>;
});
export const Button = memo(function Button({ fill = K.red, r = 66, hole = K.white }: { fill?: string; r?: number; hole?: string }) {
  return <g><Dot rx={r} fill={fill} sh={7} /><circle r={r * 0.78} fill="none" stroke="#fff" strokeWidth={r * 0.07} opacity={0.45} />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <circle key={`${a}${b}`} cx={a * r * 0.24} cy={b * r * 0.24} r={r * 0.1} fill="#2a120a" opacity={0.55} />)}<path d={`M${-r * 0.24} ${-r * 0.24}L${r * 0.24} ${r * 0.24}M${r * 0.24} ${-r * 0.24}L${-r * 0.24} ${r * 0.24}`} stroke={hole} strokeWidth={r * 0.1} strokeLinecap="round" /></g>;
});
export const Hanger = Peg;
export { HAND, HEAD, disc };
