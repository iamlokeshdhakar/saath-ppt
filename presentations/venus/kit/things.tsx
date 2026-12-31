import { memo } from "react";
import type { ReactNode } from "react";
import { C, G, Pen, SANS, Words, blend } from "./base";

/** The hospital, drawn from what stands on the bypass: white panels, four bands of blue glass, green letters, plants at the door. Middle of the door is 0,0. 760 wide, 560 high. */
export const Building = memo(function Building({ lit = 1, day = 0, sign = 1, people }: { lit?: number; day?: number; sign?: number; people?: ReactNode }) {
  const wall = blend("#7f9db0", "#f3f6f4", day), wall2 = blend("#5f8096", "#c9d8dc", day), glass = blend("#14466c", "#2b8fd6", day), warm = "#ffd877";
  return (
    <g>
      <rect x={-380} y={-560} width={760} height={560} fill={wall} />
      {[0, 1, 2, 3].map((f) => <g key={f}><rect x={-380} y={-526 + f * 104} width={760} height={56} fill={glass} />
        {Array.from({ length: 16 }, (_, i) => { const on = (i * 7 + f * 5) % 5 !== 0; return <g key={i}><rect x={-377 + i * 47.5} y={-523 + f * 104} width={42} height={50} fill={on ? blend(glass, warm, lit * (1 - day) * (0.72 + ((i + f) % 3) * 0.13)) : glass} />{day > 0.3 && (i + f) % 4 === 0 && <path d={`M${-377 + i * 47.5} ${-473 + f * 104}l22 -50h12l-22 50Z`} fill="#fff" opacity={0.22 * day} />}</g>; })}
        <rect x={-380} y={-470 + f * 104} width={760} height={5} fill={wall2} /></g>)}
      {[-250, -120, 10, 140, 270].map((x) => <rect key={x} x={x} y={-560} width={3} height={416} fill={wall2} opacity={0.5} />)}
      <rect x={-396} y={-146} width={792} height={18} fill={C.green} />
      <rect x={-380} y={-128} width={760} height={128} fill={blend("#0f2c42", "#33566b", day)} />
      {[-300, -190, 190, 300].map((x) => <rect key={x} x={x - 46} y={-112} width={92} height={98} fill={blend("#14466c", warm, lit * (1 - day * 0.75) * 0.8)} />)}
      <rect x={-96} y={-118} width={192} height={118} fill={blend("#ffd877", "#fff0c4", day * 0.5)} /><path d="M0 -118V0M-48 -118V0M48 -118V0" stroke={C.green2} strokeWidth={5} />
      {people}
      {[-126, 126].map((x) => <G key={x} x={x}><path d="M-15 -26H15L11 0H-11Z" fill={C.white} /><path d="M0 -26C-34 -34 -32 -66 -16 -76C-12 -96 12 -96 16 -76C32 -66 34 -34 0 -26Z" fill={C.green2} /></G>)}
      <G o={sign}><rect x={-118} y={-464} width={236} height={42} rx={4} fill={wall} /><Words x={0} y={-425} size={46} a="middle" c={blend("#8ff0cd", C.green, day)}>Venus</Words></G>
    </g>
  );
});
/** A row of flats. lamps: which windows are still lit. */
export function Flats({ c, w = 200, h = 260, lamps = [], seed = 0, off = C.night0 }: { c: string; w?: number; h?: number; lamps?: number[]; seed?: number; off?: string }) {
  const cols = Math.max(2, Math.floor(w / 58)), rows = Math.max(2, Math.floor(h / 66));
  return <g><rect x={-w / 2} y={-h} width={w} height={h} fill={c} />{seed % 2 === 0 ? <rect x={-w / 2 + 20} y={-h - 30} width={44} height={30} rx={5} fill={c} /> : <path d={`M${w / 2 - 50} ${-h}v-50M${w / 2 - 66} ${-h - 40}h32M${w / 2 - 62} ${-h - 28}h24`} stroke={c} strokeWidth={5} />}{Array.from({ length: cols * rows }, (_, i) => <rect key={i} x={-w / 2 + (w - cols * 58) / 2 + 14 + (i % cols) * 58} y={-h + 22 + Math.floor(i / cols) * 66} width={30} height={36} fill={lamps.includes(i) ? "#ffd877" : off} opacity={lamps.includes(i) ? 1 : 0.55} />)}</g>;
}
export const Roofs = ({ c, y = 0, seed = 1, o }: { c: string; y?: number; seed?: number; o?: number }) => <G y={y} o={o}><path d={(() => { let d = "M-1200 700", x = -1200; for (let i = 0; i < 34; i++) { const h = 40 + ((i * 53 * seed + 17) % 96), w = 90 + ((i * 37 * seed) % 80); d += `L${x} ${-h}L${x + w} ${-h}`; if (i % 4 === 1) d += `V${-h - 26}H${x + w + 26}V${-h}`; x += w + (i % 4 === 1 ? 26 : 0); } return d + `L${x} 700Z`; })()} fill={c} /></G>;
export const Tree = ({ c = C.green2, c2 = "#0a4a42", s = 1 }: { c?: string; c2?: string; s?: number }) => <G s={s}><rect x={-7} y={-90} width={14} height={90} fill={c2} /><circle cx={0} cy={-150} r={70} fill={c} /><circle cx={-46} cy={-112} r={42} fill={c} /><circle cx={48} cy={-116} r={44} fill={c2} /></G>;
export const Lamp = ({ on = 1 }: { on?: number }) => <g>{on > 0 && <path d="M52 -262L150 0H-46Z" fill={C.star} opacity={0.13 * on} />}<path d="M0 0V-250Q0 -276 26 -276H56" fill="none" stroke="#33566b" strokeWidth={8} /><rect x={38} y={-280} width={34} height={12} rx={6} fill={on > 0 ? C.star2 : "#33566b"} /></g>;
/** Clock. h and m place the hands; without them it has none. */
export function Clock({ r = 110, h, m = 0, face = C.paper, rim = C.green, c = C.ink, children }: { r?: number; h?: number; m?: number; face?: string; rim?: string; c?: string; children?: ReactNode }) {
  const p = (a: number, q: number) => `${Math.sin(a) * q} ${-Math.cos(a) * q}`;
  return <g><circle r={r + 14} fill={rim} /><circle r={r} fill={face} /><path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.5} ${r * 1.5} 0 0 0 0 ${-r}Z`} fill={C.ink} opacity={0.08} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${p((i * Math.PI) / 6, r * 0.88)}L${p((i * Math.PI) / 6, r * (i % 3 ? 0.8 : 0.7))}`} stroke={c} strokeWidth={i % 3 ? 4 : 7} strokeLinecap="round" />)}{children}{h !== undefined && <><path d={`M0 0L${p(((h + m / 60) * Math.PI) / 6, r * 0.48)}`} stroke={c} strokeWidth={11} strokeLinecap="round" /><path d={`M0 0L${p((m * Math.PI) / 30, r * 0.7)}`} stroke={C.coral} strokeWidth={7} strokeLinecap="round" /><circle r={9} fill={c} /></>}</g>;
}
export function Phone({ w = 300, h = 580, bg = C.paper, children, id }: { w?: number; h?: number; bg?: string; children?: ReactNode; id: string }) {
  return <g><rect x={-w / 2 - 14} y={-h / 2 - 18} width={w + 28} height={h + 36} rx={34} fill={C.night0} stroke="#33566b" strokeWidth={4} /><defs><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} /></clipPath></defs><g clipPath={`url(#${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />{children}</g><rect x={-34} y={-h / 2 - 10} width={68} height={6} rx={3} fill="#33566b" /></g>;
}
/** A wall switch. on moves the rocker. */
export const Switch = ({ on = 1, s = 1 }: { on?: number; s?: number }) => <G s={s}><rect x={-46} y={-64} width={92} height={128} rx={14} fill={C.white} /><rect x={-46} y={52} width={92} height={12} rx={6} fill={C.wall2} /><rect x={-24} y={-40} width={48} height={80} rx={8} fill={C.wall2} /><rect x={-24} y={on > 0.5 ? -40 : 0} width={48} height={40} rx={8} fill={on > 0.5 ? C.star : C.grey} /></G>;
/** The seven pictures for the seven facts, 60 across. */
export const icons: Record<string, ReactNode> = {
  name: <g><path d="M-28 -18H28V18H-28Z" fill="none" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /><Pen d="M-15 -4H15M-15 7H5" w={5} /></g>,
  place: <g><path d="M0 30C-20 4 -24 -4 -24 -12A24 24 0 1 1 24 -12C24 -4 20 4 0 30Z" fill={C.ink} /><circle cy={-12} r={9} fill={C.star} /></g>,
  hours: <g><circle r={26} fill="none" stroke={C.ink} strokeWidth={6} /><Pen d="M0 -14V2L11 9" w={6} /></g>,
  phone: <path d="M-24 -20C-18 -28 -10 -26 -7 -17L-4 -8C-3 -4 -8 -2 -10 0C-8 8 -2 14 6 17C9 15 11 10 15 11L24 14C32 17 31 25 24 29C6 36 -34 0 -24 -20Z" fill={C.ink} />,
  wards: <g><Pen d="M-28 22V-14M-28 10H28V22M28 10V0Q28 -6 20 -6H-10V8" w={6} /><circle cx={-18} cy={-2} r={6} fill={C.ink} /></g>,
  doctors: <g><Pen d="M-16 -28V-12A14 14 0 0 0 12 -12V-28M-2 2V12A12 12 0 0 0 22 12V6" w={6} /><circle cx={22} cy={0} r={7} fill={C.ink} /></g>,
  charges: <Pen d="M-16 -24H16M-16 -11H16M-16 -24H-4Q12 -24 12 -11Q12 1 -4 1H-14L12 26" w={6} />,
};
export const Label = ({ x = 0, y = 0, children, size = 28, c = C.white, a = "middle", o, w = 700 }: { x?: number; y?: number; children: string | string[]; size?: number; c?: string; a?: "start" | "middle" | "end"; o?: number; w?: number }) => <Words x={x} y={y} size={size} font={SANS} w={w} c={c} a={a} o={o} lh={1.22}>{children}</Words>;
