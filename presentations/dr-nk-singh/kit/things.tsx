import { memo } from "react";
import type { ReactNode } from "react";
import { C, Cut, G, HAND, Pen, Words } from "./paper";
import { blob, box, clamp, cut, disc, line, mix, STILL, sway } from "./draw";
import type { P } from "./draw";

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const blend = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], k))).join(" ")})`; };
export const Fill = ({ c }: { c: string }) => <rect x={-3000} y={-3000} width={8000} height={8000} fill={c} />;
/** loops every `every` seconds, and holds the finished picture when still */
export const loop = (t: number, every: number, end: number) => (t >= STILL ? end : t % every);

// ---------- sky, street
const S1 = disc(0, 0, 100, 100, 14, 0.012), S2 = disc(0, 0, 150, 150, 14, 0.012), S3 = disc(0, 0, 210, 210, 14, 0.012);
export const Sun = memo(function Sun({ s = 1, c = C.sun, o = 0.28 }: { s?: number; c?: string; o?: number }) { return <G s={s}><path d={S3} fill={c} opacity={o * 0.7} /><path d={S2} fill={c} opacity={o} /><path d={S1} fill={c} /></G>; });
export const Moon = () => <path d="M6 -46A46 46 0 1 0 44 18A40 40 0 0 1 6 -46Z" fill={C.cream} />;
const cloud = blob([[-90, 10], [-84, -22], [-48, -30], [-26, -54], [18, -52], [40, -28], [78, -26], [92, 8], [60, 20], [-60, 20]]);
export const Cloud = memo(function Cloud({ c = C.white, o = 0.8 }: { c?: string; o?: number }) { return <path d={cloud} fill={c} opacity={o} />; });
const crown = [blob([[-60, -110], [-80, -170], [-40, -230], [10, -250], [60, -216], [78, -160], [56, -112], [0, -98]]), blob([[-30, -170], [-44, -206], [-10, -238], [30, -224], [40, -190], [10, -168]])];
export const Tree = memo(function Tree({ c = C.leaf, c2 = C.leaf2, trunk = C.wood2 }: { c?: string; c2?: string; trunk?: string }) {
  return <><Cut d={cut([[-9, 0], [-6, -130], [8, -130], [11, 0]], 3)} fill={trunk} sh={3} /><Cut d={crown[0]} fill={c} /><path d={crown[1]} fill={c2} opacity={0.55} /></>;
});
/** Low roofs far away. */
const roofs: P[] = [[-2600, 0], [-2600, -60], [-1500, -60]];
{ let x = -1500; const h = [70, 120, 90, 150, 80, 130, 60, 110, 170, 84, 128, 72, 142, 96]; for (let i = 0; x < 3200; i++) { const w = 90 + ((i * 53) % 90), y = -h[i % h.length]; roofs.push([x, y], [x + w, y]); x += w; } roofs.push([3200, 0]); }
const roofD = cut(roofs, 3, 1);
export const Skyline = memo(function Skyline({ c }: { c: string }) { return <path d={roofD} fill={c} />; });

// ---------- the two clinics: plain fronts that Saath drew, not pictures of the real ones
const front = box(-180, -290, 360, 290, 4, 2), board = box(-196, -318, 392, 92, 6, 2), door = box(28, -166, 104, 166, 4, 1.5), glass = box(-146, -176, 146, 110, 4, 1.5), step = box(6, -12, 150, 16, 3), awn = cut([[-160, -206], [12, -206], [28, -172], [-176, -172]], 4);
export function Clinic({ name, time, lit = 0, wall = C.cream, trim = C.brick, sign = C.ink }: { name: string; time: string; lit?: number; wall?: string; trim?: string; sign?: string }) {
  return (
    <g>
      <Cut d={front} fill={wall} sh={7} /><path d={glass} fill={blend("#7fb7cc", C.gold, lit)} /><path d={door} fill={blend("#5f8fae", "#ffcf66", lit)} /><Pen d="M-73 -176V-66M80 -166V0" c={wall} w={6} />
      <Cut d={awn} fill={trim} sh={4} /><path d={step} fill={trim} /><Cut d={board} fill={sign} sh={5} />
      <Words x={0} y={-280} size={36} a="middle" c={C.white}>{name}</Words><Words x={0} y={-244} size={26} w={700} a="middle" c={C.sun}>{time}</Words>
    </g>
  );
}

// ---------- a car and a scooter, going right. The ground is at 0.
const wheel = disc(0, 0, 30, 30, 12, 0.01);
const Tyre = ({ x, r }: { x: number; r: number }) => <G x={x} y={-30}><path d={wheel} fill={C.ink} /><circle r={12} fill={C.grey} /><G r={r}><Pen d="M-10 0H10M0 -10V10" c={C.ink} w={3} /></G></G>;
const carB = cut([[-150, -52], [-146, -108], [-92, -120], [-58, -172], [44, -172], [88, -116], [142, -104], [152, -50]], 14), carW = cut([[-74, -120], [-48, -158], [-8, -158], [-8, -120]], 6), carW2 = cut([[8, -120], [8, -158], [38, -158], [66, -120]], 6);
export const Car = ({ roll = 0, c = C.white }: { roll?: number; c?: string }) => <g><Cut d={carB} fill={c} /><path d={carW} fill={C.sky} /><path d={carW2} fill={C.sky} /><path d={box(-148, -76, 298, 10, 2, 0.6)} fill={C.brick} /><path d={box(134, -98, 14, 18, 4, 0.6)} fill={C.gold} /><Tyre x={-88} r={roll} /><Tyre x={90} r={roll} /></g>;
const sBody = blob([[-108, -58], [-112, -96], [-70, -112], [-14, -104], [-2, -62], [44, -52], [56, -120], [70, -122], [82, -44], [44, -30], [-60, -30]], 0.8), sShield = cut([[52, -44], [58, -150], [78, -156], [92, -44]], 8), sSeat = cut([[-112, -106], [-22, -110], [-16, -92], [-108, -88]], 9);
export const ScooterBack = () => <Pen d="M66 -150L52 -186M38 -190H70" c={C.ink} w={8} />;
export const Scooter = ({ roll = 0, c = C.leaf }: { roll?: number; c?: string }) => <g><Tyre x={-74} r={roll} /><Tyre x={92} r={roll} /><Cut d={sBody} fill={c} /><Cut d={sShield} fill={c} sh={3} /><Cut d={sSeat} fill={C.ink} sh={2} /><circle cx={86} cy={-132} r={9} fill={C.sun} /></g>;

// ---------- small things
const tubeB = cut([[-26, -70], [26, -70], [20, 44], [-20, 44]], 5), tubeCap = box(-15, 44, 30, 26, 4, 0.8), tubeEnd = box(-30, -84, 60, 16, 2, 0.6);
export const Tube = memo(function Tube({ c = C.white, band = C.brick }: { c?: string; band?: string }) { return <><Cut d={tubeEnd} fill={band} sh={2} /><Cut d={tubeB} fill={c} sh={4} /><path d={cut([[-24, -36], [24, -36], [22, 2], [-22, 2]], 1, 0.4)} fill={band} /><Cut d={tubeCap} fill={C.ink} sh={2} /></>; });
export const Glasses = ({ s = 1, w = 9, c = C.ink, tint = 0.4 }: { s?: number; w?: number; c?: string; tint?: number }) => <G s={s}><circle cx={-46} r={36} fill={C.white} fillOpacity={tint} stroke={c} strokeWidth={w} /><circle cx={46} r={36} fill={C.white} fillOpacity={tint} stroke={c} strokeWidth={w} /><Pen d="M-11 -6Q0 -16 11 -6M-82 -8L-104 -16M82 -8L104 -16" c={c} w={w} /></G>;
const pages = box(-46, -44, 92, 92, 7, 1.2);
export const Calendar = memo(function Calendar({ n = "14", c = C.brick }: { n?: string; c?: string }) { return <><Cut d={pages} fill={C.white} sh={4} /><path d={box(-46, -44, 92, 26, 6, 1)} fill={c} /><Words x={0} y={32} size={42} a="middle" c={C.ink}>{n}</Words></>; });
export const NightTag = memo(function NightTag() { return <><Cut d={disc(0, 0, 50, 50, 12, 0.012)} fill={C.night} sh={4} /><G s={0.62} x={-4} y={2}><Moon /></G><circle cx={20} cy={-18} r={3.5} fill={C.sun} /></>; });
export const Pea = memo(function Pea() { // a fingertip of cream
  return <><Cut d={blob([[-30, 60], [-32, -14], [-20, -46], [0, -54], [20, -46], [32, -14], [30, 60]])} fill={C.skin3} sh={4} /><path d={blob([[-13, -28], [0, -42], [13, -28], [11, -14], [-11, -14]])} fill="#f1cfae" /><path d={blob([[-17, 16], [-10, 0], [6, -2], [16, 8], [10, 22], [-8, 24]])} fill={C.white} /></>; });
export const Seed = ({ grow = 1, t = STILL }: { grow?: number; t?: number }) => {
  const h = mix(6, 120, grow), leafD = blob([[0, 0], [24, -26], [58, -30], [50, -4], [26, 8]]);
  return <g>{grow > 0.04 && <G r={sway(t, 3.4, 2)}><Pen d={line([[0, 0], [4, -h * 0.5], [0, -h]])} c={C.leaf} w={9} />{[[0.98, 1, 1], [0.92, -1, 0.92], [0.55, 1, 0.78], [0.48, -1, 0.72]].map(([k, sx, s], i) => <G key={i} x={2} y={-h * k} sx={sx} s={s * clamp(grow * 2.4 - (i > 1 ? 0.2 : 0.7))}><path d={leafD} fill={i % 2 ? C.leaf2 : C.leaf} /></G>)}</G>}</g>;
};
const potD = cut([[-54, -58], [54, -58], [42, 26], [-42, 26]], 6), rim = box(-62, -74, 124, 26, 5, 1);
export const Pot = memo(function Pot({ c = C.brick }: { c?: string }) { return <><Cut d={potD} fill={c} sh={4} /><Cut d={rim} fill={c} sh={2} /><path d={box(-52, -76, 104, 8, 3, 0.6)} fill={C.wood2} /></>; });
export const Umbrella = ({ open = 1, c = C.brick, c2 = C.cream }: { open?: number; c?: string; c2?: string }) => {
  const w = mix(20, 122, open), h = mix(120, 74, open);
  return <g><Pen d="M0 -60V96Q0 118 18 118Q34 118 34 100" c={C.ink} w={8} /><path d={`M${-w} 0Q${-w} ${-h * 1.25} 0 ${-h * 1.3}Q${w} ${-h * 1.25} ${w} 0Q${w * 0.67} ${-16 * open} ${w * 0.34} 0Q0 ${-16 * open} ${-w * 0.34} 0Q${-w * 0.67} ${-16 * open} ${-w} 0Z`} fill={c} /><path d={`M${-w * 0.34} 0Q${-w * 0.3} ${-h} 0 ${-h * 1.3}Q${w * 0.3} ${-h} ${w * 0.34} 0Q0 ${-16 * open} ${-w * 0.34} 0Z`} fill={c2} /><Pen d={`M0 ${-h * 1.3}V${-h * 1.3 - 14}`} c={C.ink} w={7} /></g>;
};

// ---------- phone, speech
export function Phone({ id, w = 300, h = 600, bg = C.white, children, notch = true }: { id: string; w?: number; h?: number; bg?: string; children?: ReactNode; notch?: boolean }) {
  return (
    <g>
      <defs><clipPath id={id}><rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={26} /></clipPath></defs>
      <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={38} fill="#1a1440" opacity={0.22} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} fill={C.ink} />
      <g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />{children}</g>
      {notch && <rect x={-34} y={-h / 2 + 20} width={68} height={14} rx={7} fill={C.ink} />}
    </g>
  );
}
/** A speech bubble. tip: where its point lands, from the bubble's middle. */
export function Say({ w, h, fill = C.white, tip, children }: { w: number; h: number; fill?: string; tip?: P; children?: ReactNode }) {
  const pts: P[] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  let tail = "";
  if (tip && Math.abs(tip[0]) > w / 2 + 10) { const sd = Math.sign(tip[0]), y = clamp(tip[1], -h / 2 + 44, h / 2 - 44); tail = cut([[sd * (w / 2 - 8), y - 22], [sd * (w / 2 - 8), y + 22], tip], 4, 0.8); }
  else if (tip) { const down = tip[1] > 0 ? 1 : -1, x = clamp(tip[0] * 0.55, -w / 2 + 44, w / 2 - 44); tail = cut([[x - 20, down * (h / 2 - 8)], [x + 20, down * (h / 2 - 8)], [tip[0], tip[1]]], 4, 0.8); }
  return <g>{tail && <Cut d={tail} fill={fill} />}<Cut d={cut(pts, 26, 2.5)} fill={fill} />{tail && <path d={tail} fill={fill} />}{children}</g>;
}
/** A voice, as bars. */
export const Voice = ({ t, n = 17, w = 12, h = 90, c = C.brick, on = 1 }: { t: number; n?: number; w?: number; h?: number; c?: string; on?: number }) => <g>{Array.from({ length: n }, (_, i) => { const base = 0.3 + 0.7 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.cos(i * 0.53)), k = Math.max(0.1, base + (t >= STILL ? 0 : Math.sin(t * 7 + i * 1.3) * 0.2)) * on, x = (i - (n - 1) / 2) * w * 1.75; return <rect key={i} x={x - w / 2} y={(-h * k) / 2} width={w} height={h * k} rx={w / 2} fill={c} />; })}</g>;

// ---------- the parcha. 420 wide, 560 high, drawn from its middle
const slip = cut([[-210, -280], [210, -280], [210, 280], [-210, 280]], 6, 2), fold = cut([[150, -280], [210, -280], [210, -220]], 2, 0.4);
const scrawl = (y: number, w: number, k: number) => line(Array.from({ length: Math.round(w / 17) }, (_, i): P => [-150 + i * 17, y + ((i * 37 + k * 11) % 26) - 13 - (i % 5 === 0 ? 12 : 0)]));
const rows = [[-86, 250, 1], [-16, 200, 2], [54, 270, 3], [124, 170, 5]].map(([y, w, k]) => ({ y, d: scrawl(y, w, k) }));
export const SlipFront = memo(function SlipFront() {
  return <g><Cut d={slip} fill={C.white} sh={9} /><Words x={-170} y={-214} size={34} c={C.ink}>Clinic</Words><Pen d="M-170 -190H170" c={C.brick} w={4} /><Words x={-172} y={-120} size={64} font={HAND} w={700} c={C.ink}>Rx</Words>
    {rows.map((r, i) => <g key={i}><Pen d={r.d} c="#2b3a8f" w={4.5} /><Words x={176} y={r.y + 10} size={28} a="end" w={400} font={HAND} c="#2b3a8f">{["1-0-1", "0-0-1", "1-1-1", "0-0-1"][i]}</Words></g>)}
    <Pen d={line([[60, 214], [74, 184], [92, 218], [112, 186], [122, 214], [150, 200], [172, 206]])} c="#2b3a8f" w={5} /></g>;
});
export const SlipBack = memo(function SlipBack({ children }: { children?: ReactNode }) { return <g><Cut d={slip} fill={C.cream} sh={9} />{children}</g>; });
void fold;
export const Tick = ({ k = 1, c = C.leaf, r = 46 }: { k?: number; c?: string; r?: number }) => k <= 0 ? null : <G s={k}><Cut d={disc(0, 0, r, r, 12, 0.015)} fill={c} sh={4} /><Pen d={`M${-r * 0.42} ${r * 0.04}L${-r * 0.1} ${r * 0.36}L${r * 0.46} ${-r * 0.32}`} c={C.white} w={r * 0.2} /></G>;
export const Cross = ({ r = 30, c = C.brick }: { r?: number; c?: string }) => <><path d={disc(0, 0, r, r, 12, 0.015)} fill={c} /><Pen d={`M${-r * 0.34} ${-r * 0.34}L${r * 0.34} ${r * 0.34}M${r * 0.34} ${-r * 0.34}L${-r * 0.34} ${r * 0.34}`} c={C.white} w={r * 0.22} /></>;
export const Play = ({ r = 22 }: { r?: number }) => <g><circle r={r} fill={C.ink} stroke={C.white} strokeWidth={r * 0.16} /><path d={`M${-r * 0.28} ${-r * 0.46}L${r * 0.5} 0L${-r * 0.28} ${r * 0.46}Z`} fill={C.gold} /></g>;
