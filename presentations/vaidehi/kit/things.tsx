import { memo } from "react";
import type { ReactNode } from "react";
import { C, Flower, G, Hindi, L, S, SIGN, TEXT, Words } from "./paint";
import { box, clamp, cut, disc, sway } from "./draw";

/** A front door. Bottom middle at 0,0. open: 0 shut, 1 wide open. */
export function Door({ c = C.teal, frame = C.chalk, w = 190, h = 330, open = 0, no, toran = true, slip, inside = C.brassL, children, plate }: { c?: string; frame?: string; w?: number; h?: number; open?: number; no?: string; toran?: boolean; slip?: number; inside?: string; children?: ReactNode; plate?: ReactNode }) {
  const k = clamp(open), lw = (w / 2) * (1 - k * 0.78), dark = "rgba(45,24,20,.26)";
  const Leaf = ({ m }: { m: number }) => <g transform={`translate(${(m * w) / 2} 0) scale(${(-m * lw) / (w / 2)} 1)`}><rect y={-h} width={w / 2 + 0.5} height={h} fill={c} />{[0.06, 0.36, 0.66].map((q) => <rect key={q} x={w * 0.07} y={-h + h * q} width={w * 0.36} height={h * 0.26} fill="none" stroke={dark} strokeWidth={5} />)}{[0.19, 0.49, 0.79].map((q) => <circle key={q} cx={w * 0.25} cy={-h + h * q} r={w * 0.055} fill={dark} />)}<circle cx={w * 0.45} cy={-h * 0.48} r={7} fill={C.brassL} /></g>;
  return (
    <g>
      <rect x={-w / 2 - 26} y={-h - 26} width={w + 52} height={h + 26} fill={frame} />
      <path d={`M${-w / 2 - 14} 0V${-h - 14}H${w / 2 + 14}V0`} fill="none" stroke={C.geru} strokeWidth={4} strokeDasharray="2 13" strokeLinecap="round" />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={k > 0.02 ? inside : c} />
      {k > 0.02 && children}
      <Leaf m={-1} /><Leaf m={1} />
      {toran && <g>{Array.from({ length: 7 }, (_, i) => { const x = -w / 2 + (w / 6) * i; return <g key={i}><path d={`M${x} ${-h - 4}q-9 20 0 34q9 -14 0 -34`} fill={i % 2 ? C.leaf : C.leafD} /></g>; })}<path d={`M${-w / 2 - 8} ${-h - 4}H${w / 2 + 8}`} stroke={C.ochre} strokeWidth={8} strokeLinecap="round" strokeDasharray="1 14" /></g>}
      {no && <G x={0} y={-h - 62}><circle r={27} fill={C.blue} /><circle r={22} fill="none" stroke={C.chalk} strokeWidth={2.5} /><Words y={12} size={34} a="middle" c={C.chalk}>{no}</Words></G>}
      {slip !== undefined && slip > 0 && <G x={w * 0.22} y={-h * 0.62} s={slip} r={5}><Leaflet s={0.42} /></G>}
      {plate}
      <rect x={-w / 2 - 44} y={-10} width={w + 88} height={18} fill={C.cream} /><rect x={-w / 2 - 44} y={4} width={w + 88} height={6} fill={C.geruD} opacity={0.4} />
    </g>
  );
}
/** The blue leaflet. Middle at 0,0. */
export const Leaflet = memo(function Leaflet({ s = 1, full }: { s?: number; full?: boolean }) { return <g transform={`scale(${s})`}><path d={cut([[-62, -84], [62, -84], [62, 84], [-62, 84]], 3, 1)} fill={C.white} /><path d="M-62 -84H62V-46Q0 -26 -62 -46Z" fill={C.blue} />{full && <Hindi word="name" y={-56} size={19} c={C.white} />}<path d="M-44 -18H44M-44 0H30M-44 18H40M-44 36H22" stroke={C.blueL} strokeWidth={6} strokeLinecap="round" /><rect x={-62} y={56} width={124} height={28} fill={C.blueL} /></g>; });
/** A painted house with its own door. Bottom middle at 0,0. */
export function House({ c, w = 340, h = 520, door, open = 0, no, slip, roof = 0, win = true, children }: { c: string; w?: number; h?: number; door: string; open?: number; no?: string; slip?: number; roof?: number; win?: boolean; children?: ReactNode }) {
  return (
    <g>
      <path d={box(-w / 2, -h, w, h, 4, 1.4)} fill={c} />
      <path d={`M${-w / 2 + 40} ${-h + 90}h90M${w / 2 - 130} ${-h + 130}h70M${-w / 2 + 30} ${-150}h60M${w / 2 - 80} -90h50`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
      <rect x={-w / 2 - 12} y={-h - 16} width={w + 24} height={22} fill={C.chalk} />
      {roof === 1 && <path d={Array.from({ length: Math.floor(w / 34) }, (_, i) => `M${-w / 2 + 6 + i * 34} ${-h - 16}v-34h18v34`).join("")} fill={C.chalk} />}
      {roof === 2 && <><rect x={-w / 2 + 40} y={-h - 76} width={70} height={60} rx={8} fill={C.dusk} /><path d={`M${-w / 2 + 40} ${-h - 56}h70`} stroke={C.duskD} strokeWidth={4} /></>}
      <path d={`M${-w / 2} -46H${w / 2}V0H${-w / 2}Z`} fill={C.geru} /><path d={Array.from({ length: Math.floor(w / 40) }, (_, i) => `M${-w / 2 + 8 + i * 40} -10l16 -24l16 24`).join("")} fill="none" stroke={C.chalk} strokeWidth={3} />
      {win && h > 470 && <g transform={`translate(0 ${-h + 74})`}>{[-1, 1].map((m) => <g key={m} transform={`translate(${m * w * 0.27} 0)`}><rect x={-32} y={-34} width={64} height={62} fill={C.chalk} /><rect x={-24} y={-27} width={48} height={48} fill={C.dusk} /><path d="M-8 -27V21M8 -27V21M-24 -3H24" stroke={C.chalk} strokeWidth={3} /></g>)}</g>}
      <Door c={door} w={148} h={270} open={open} no={no} slip={slip}>{children}</Door>
    </g>
  );
}
export const Plant = ({ s = 1, c = C.blueL, t = 0, k = 0 }: { s?: number; c?: string; t?: number; k?: number }) => <g transform={`scale(${s})`}><g transform={`rotate(${sway(t, 4 + k, 1.6, k)})`}>{[-52, -28, -6, 18, 42].map((r, i) => <path key={r} transform={`translate(0 -44) rotate(${r})`} d="M0 6Q-17 -34 0 -78Q17 -34 0 6" fill={i % 2 ? C.leaf : C.leafD} />)}</g><path d={cut([[-30, -50], [30, -50], [22, 0], [-22, 0]], 4, 0.5)} fill={c} /><path d="M-29 -36H29" stroke={C.chalk} strokeWidth={4} /></g>;
/** The hospital: narrow, four floors, balconies, a row of plants. Bottom middle at 0,0. About 620 high. */
export function Hospital({ t = 900, open = 0, sign = true, lit = 0, children }: { t?: number; open?: number; sign?: boolean; lit?: number; children?: ReactNode }) {
  const win = lit ? C.brassL : C.dusk;
  const Rail = ({ x, y, w }: { x: number; y: number; w: number }) => <g><rect x={x} y={y - 46} width={w} height={6} fill={C.chalk} /><path d={Array.from({ length: Math.floor(w / 15) }, (_, i) => `M${x + 7 + i * 15} ${y - 42}V${y}`).join("")} stroke={C.chalk} strokeWidth={3} /><rect x={x - 8} y={y} width={w + 16} height={14} fill={C.orangeD} /></g>;
  return (
    <g>
      <path d={box(-150, -628, 150, 120, 3, 1)} fill={C.orangeD} /><rect x={-162} y={-640} width={176} height={16} fill={C.chalk} />
      <path d={box(-190, -512, 380, 512, 3, 1)} fill={C.orange} /><rect x={-202} y={-524} width={404} height={16} fill={C.chalk} />
      <path d="M-170 -470h60M100 -330h64M-176 -250h50M120 -96h40M-120 -590h50" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.3} />
      <path d="M-168 -500V-300M-154 -500V-300M-140 -500V-300" stroke={C.geruD} strokeWidth={6} />
      {[[-96, -494, 64], [10, -494, 78], [116, -494, 56]].map(([x, y, w]) => <g key={x}><rect x={x} y={y} width={w} height={92} fill={C.chalk} /><rect x={x + 7} y={y + 7} width={w - 14} height={85} fill={win} /><path d={`M${x + w / 2} ${y + 7}v85`} stroke={C.chalk} strokeWidth={4} /></g>)}
      <Rail x={-120} y={-402} w={306} />
      <Rail x={-184} y={-190} w={140} /><rect x={-150} y={-290} width={64} height={90} fill={C.geruD} />
      {sign && <g><path d={box(-34, -352, 218, 96, 5, 1)} fill={C.ink} /><rect x={-26} y={-344} width={202} height={80} fill="none" stroke={C.brass} strokeWidth={3} /><Hindi word="name" x={75} y={-294} size={32} c={C.chalk} /><Words x={75} y={-273} size={14} a="middle" font={TEXT} w={700} c={C.brassL} ls={1.5}>1, NIKUNJ DHAM COLONY</Words></g>}
      <rect x={-30} y={-236} width={210} height={236} fill={C.chalk} /><rect x={-20} y={-226} width={190} height={226} fill={lit || open > 0.02 ? C.brassL : C.glass} />{open > 0.02 && children}
      <g transform={`translate(-20 0) scale(${1 - clamp(open) * 0.8} 1)`}><rect y={-226} width={95} height={226} fill={C.glass} stroke={C.tealD} strokeWidth={6} /><path d="M20 -190L56 -90M44 -190L70 -120" stroke="#fff" strokeWidth={7} /><circle cx={82} cy={-110} r={6} fill={C.brass} /></g>
      <g transform={`translate(170 0) scale(${-(1 - clamp(open) * 0.8)} 1)`}><rect y={-226} width={95} height={226} fill={C.glass} stroke={C.tealD} strokeWidth={6} /><path d="M20 -190L56 -90M44 -190L70 -120" stroke="#fff" strokeWidth={7} /><circle cx={82} cy={-110} r={6} fill={C.brass} /></g>
      <rect x={-186} y={-150} width={140} height={150} fill={C.orangeD} />
      <G x={-150} s={0.95}><Plant t={t} c={C.blueL} /></G><G x={-92} s={1.1}><Plant t={t} k={1} c={C.chalk} /></G><G x={212} s={1}><Plant t={t} k={2} c={C.blueL} /></G>
      <G x={-110} y={-548}><circle r={30} fill={C.blue} /><circle r={25} fill="none" stroke={C.chalk} strokeWidth={3} /><Words y={14} size={40} a="middle" c={C.chalk}>1</Words></G>
    </g>
  );
}
/** The brass bowl. Rim middle at 0,0. */
export function Bowl({ s = 1, children, cloth = 0 }: { s?: number; children?: ReactNode; cloth?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <ellipse cy={0} rx={104} ry={27} fill={C.brassD} />
      {children}
      <path d="M-104 0Q-100 88 -34 102H34Q100 88 104 0Q104 27 0 27T-104 0Z" fill={C.brass} /><path d="M-92 26Q-84 78 -32 94" fill="none" stroke={C.brassL} strokeWidth={9} strokeLinecap="round" />
      <path d="M-98 30Q0 62 98 30" fill="none" stroke={C.brassD} strokeWidth={4} />{[-66, -33, 0, 33, 66].map((x) => <circle key={x} cx={x} cy={62 - Math.abs(x) * 0.13} r={6} fill={C.brassD} />)}
      <path d={cut([[-36, 100], [36, 100], [46, 116], [-46, 116]], 4, 0.4)} fill={C.brassD} />
      {cloth > 0 && <g transform={`translate(${(1 - cloth) * 90} ${-(1 - cloth) * 130}) rotate(${(1 - cloth) * 30})`} opacity={clamp(cloth * 3)}><path d="M-114 2Q-70 -46 0 -48T114 2Q124 34 96 44Q80 22 60 40Q36 26 14 44Q-10 26 -34 42Q-58 24 -78 42Q-122 38 -114 2Z" fill={C.red} /><path d="M-94 8Q-50 -28 0 -28T94 8" fill="none" stroke={C.chalk} strokeWidth={5} strokeDasharray="2 14" strokeLinecap="round" /></g>}
    </g>
  );
}
export const Laddoo = ({ x = 0, y = 0, r = 27 }: { x?: number; y?: number; r?: number }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#c98b3c" /><path d={`M${-r * 0.5} ${-r * 0.5}a${r * 0.75} ${r * 0.75} 0 0 1 ${r * 0.7} ${-r * 0.2}`} fill="none" stroke="#e9b86a" strokeWidth={5} strokeLinecap="round" />{[[-10, 2], [6, -8], [12, 8], [-2, 14], [-14, -9], [2, 3]].map(([a, b], i) => <ellipse key={i} cx={a * (r / 27)} cy={b * (r / 27)} rx={3.4} ry={2.2} fill={C.chalk} transform={`rotate(${i * 40} ${a} ${b})`} />)}</g>;
export const Laddoos = ({ k = 1 }: { k?: number }) => <>{[[-60, -8], [60, -8], [0, -14], [-31, -44], [31, -44], [0, -76]].map(([x, y], i) => (clamp(k * 6 - i) > 0 ? <g key={i} opacity={clamp((k * 6 - i) * 3)}><Laddoo x={x} y={y - (1 - clamp(k * 6 - i)) * 120} /></g> : null))}</>;
export const Sugar = ({ k = 1 }: { k?: number }) => <g transform={`translate(0 ${(1 - k) * 20}) scale(1 ${k})`}><path d="M-88 4Q-40 -40 0 -44T88 4Q0 26 -88 4Z" fill={C.white} />{[[-40, -10], [-10, -24], [24, -18], [50, -4], [0, -6], [-60, 0]].map(([x, y]) => <rect key={x} x={x} y={y} width={7} height={7} fill={C.skyD} transform={`rotate(30 ${x} ${y})`} />)}</g>;
/** A phone held upright. Middle at 0,0, 300 by 560. */
export const Phone = ({ children, s = 1, c = C.white }: { children?: ReactNode; s?: number; c?: string }) => <g transform={`scale(${s})`}><rect x={-160} y={-290} width={320} height={580} rx={40} fill={C.ink} /><rect x={-144} y={-272} width={288} height={544} rx={26} fill={c} />{children}<rect x={-36} y={-262} width={72} height={12} rx={6} fill={C.ink} /></g>;
/** A framed list on the wall. Middle at 0,0. */
export const RateList = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><path d={box(-120, -170, 240, 340, 4, 1)} fill={C.blueD} /><rect x={-108} y={-158} width={216} height={316} fill={C.white} /><Words y={-112} size={38} a="middle" c={C.red}>Rate list</Words>{Array.from({ length: 9 }, (_, i) => <g key={i}><path d={`M-90 ${-76 + i * 25}h${70 + ((i * 37) % 40)}`} stroke={C.skyD} strokeWidth={9} strokeLinecap="round" /><path d={`M56 ${-76 + i * 25}h${20 + ((i * 13) % 16)}`} stroke={C.blueL} strokeWidth={9} strokeLinecap="round" /></g>)}</g>;
/** The board of doctors: rows left for the hospital to fill. */
export const NameBoard = ({ s = 1, rows = ["Bones", "Children", "Women", "Medicine", "Teeth"] }: { s?: number; rows?: string[] }) => <g transform={`scale(${s})`}><path d="M-120 150V230M120 150V230" stroke={C.geruD} strokeWidth={14} /><path d={box(-200, -170, 400, 330, 5, 1.2)} fill={C.ink} /><rect x={-188} y={-158} width={376} height={306} fill="none" stroke={C.brass} strokeWidth={4} /><Words y={-108} size={40} a="middle" c={C.chalk}>Our doctors</Words>{rows.map((r, i) => <g key={r}><rect x={-166} y={-84 + i * 45} width={332} height={36} fill={i % 2 ? C.blue : C.red} /><Words x={-150} y={-59 + i * 45} size={25} font={TEXT} w={700} c={C.white}>{r}</Words><path d={`M10 ${-66 + i * 45}h136`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.55} /></g>)}</g>;
export const Pot = ({ t = 900 }: { t?: number }) => <g><path d="M-120 0Q-134 120 -70 136H70Q134 120 120 0Z" fill={C.dusk} /><ellipse rx={122} ry={24} fill={C.duskD} /><ellipse cy={2} rx={104} ry={17} fill={C.ochre} /><path d="M-142 22h26M116 22h26" stroke={C.duskD} strokeWidth={15} strokeLinecap="round" />{[-44, 6, 52].map((x, i) => <path key={x} d={`M${x} ${-34 + sway(t, 2.4, 5, i)}q-16 -20 0 -40t0 -40`} fill="none" stroke={C.chalk} strokeWidth={7} strokeLinecap="round" opacity={0.75} />)}</g>;
export const Stove = () => <g><path d={box(-130, 0, 260, 96, 8, 1)} fill={C.geruD} /><path d="M-60 96V60Q-60 30 0 30T60 60V96Z" fill={C.ink} /><path d="M-32 96Q-44 70 -20 50Q-16 66 -4 62Q-8 44 8 36Q12 58 28 64Q38 80 26 96Z" fill={C.ochre} /><path d="M-10 96Q-14 80 2 70Q16 82 10 96Z" fill={C.red} /></g>;
/** A cloth-tied folder of papers. */
export const Folder = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><path d={cut([[-138, -140], [112, -152], [130, 96], [-118, 112]], 4, 1)} fill={C.white} transform="rotate(5)" /><path d={cut([[-128, -128], [118, -128], [118, 110], [-128, 110]], 4, 1)} fill={C.cream} transform="rotate(-3)" /><path d={cut([[-150, -92], [-60, -92], [-36, -116], [60, -116], [84, -92], [150, -92], [150, 124], [-150, 124]], 8, 1)} fill={C.geruL} /><path d="M-150 16H150" stroke={C.geruD} strokeWidth={9} /><path d="M0 16q-40 -44 -48 -8q6 26 48 8q40 -44 48 -8q-6 26 -48 8M0 16l-26 50M0 16l26 50" fill="none" stroke={C.geruD} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /><path d={box(-84, -72, 168, 54, 3, 0.6)} fill={C.chalk} /></g>;
export const Kite = ({ c = C.red, s = 1 }: { c?: string; s?: number }) => <g transform={`scale(${s})`}><path d="M0 -70L54 0L0 70L-54 0Z" fill={c} /><path d="M0 -70V70M-54 0Q0 -44 54 0" fill="none" stroke={C.ink} strokeWidth={3.5} /><path d="M0 70l-15 26h30Z" fill={C.ochre} /></g>;
export const Scooter = ({ c = C.teal }: { c?: string }) => <g><circle cx={-88} cy={-34} r={34} fill={C.ink} /><circle cx={-88} cy={-34} r={14} fill={C.skyD} /><circle cx={98} cy={-34} r={34} fill={C.ink} /><circle cx={98} cy={-34} r={14} fill={C.skyD} /><path d="M-140 -60Q-132 -118 -60 -118H6L18 -62H62L76 -168" fill="none" stroke={c} strokeWidth={34} strokeLinejoin="round" strokeLinecap="round" /><path d="M-130 -136H0" stroke={C.ink} strokeWidth={20} strokeLinecap="round" /><path d="M76 -168L70 -196M44 -200H98" stroke={C.ink} strokeWidth={11} strokeLinecap="round" /><circle cx={92} cy={-164} r={13} fill={C.brassL} /></g>;
export const Horn = () => <g><path d={cut([[-40, -26], [66, -86], [66, 86], [-40, 26]], 8, 0.8)} fill={C.red} /><path d={box(-78, -26, 42, 52, 6, 0.5)} fill={C.ink} /><ellipse cx={66} rx={18} ry={86} fill={C.geruD} /><path d="M-30 26L-18 78H8L-4 14" fill={C.ink} /></g>;
export const Peacock = ({ t = 900 }: { t?: number }) => <g><g transform={`rotate(${sway(t, 3, 2)})`}>{Array.from({ length: 11 }, (_, i) => <g key={i} transform={`rotate(${-80 + i * 16})`}><path d="M0 -20Q-24 -110 0 -168Q24 -110 0 -20" fill={i % 2 ? C.teal : C.leafD} /><circle cy={-138} r={14} fill={C.brass} /><circle cy={-138} r={7} fill={C.blueD} /></g>)}</g><path d="M-34 34Q-44 -20 -10 -44Q-16 -82 4 -96Q28 -92 22 -66Q44 -10 30 34Q0 56 -34 34Z" fill={C.blue} /><path d="M20 -84l26 8l-24 8Z" fill={C.ochre} /><circle cx={11} cy={-80} r={4} fill="#fff" /><path d="M2 -96l-8 -22M6 -97v-24M10 -96l8 -22" stroke={C.blueD} strokeWidth={4} strokeLinecap="round" /><path d="M-10 48V80M14 48V80" stroke={C.ochreD} strokeWidth={6} strokeLinecap="round" /></g>;
export const Moon = () => <g><path d="M-116 26Q0 76 116 26Q92 66 0 70T-116 26Z" fill={C.blueL} /><ellipse cy={24} rx={118} ry={26} fill={C.sky} /><circle cy={-34} r={62} fill={C.brassL} /><path d="M-22 -86A62 62 0 0 0 -22 18A74 74 0 0 1 -22 -86Z" fill={C.brass} /><circle cx={18} cy={-54} r={8} fill={C.brass} /><circle cx={30} cy={-22} r={12} fill={C.brass} /></g>;
export const Bag = () => <g><path d="M-36 -58V-84H36V-58" fill="none" stroke={C.geruD} strokeWidth={13} strokeLinejoin="round" /><path d={box(-104, -60, 208, 136, 10, 1)} fill={C.geruL} /><path d="M-104 -4H104" stroke={C.geruD} strokeWidth={7} /><path d={box(-18, -18, 36, 30, 4, 0.4)} fill={C.brass} /><G x={80} y={-52} r={14}><path d={cut([[-46, -30], [46, -30], [46, 30], [-46, 30]], 6, 0.6)} fill={C.red} /><Words y={12} size={34} a="middle" c={C.chalk}>SALE</Words></G></g>;
export const Whisper = () => <g><path d={disc(-52, 6, 42, 50, 10, 0.01)} fill={C.skin2} /><path d={disc(-58, -26, 46, 32, 10, 0.02)} fill={C.ink} /><path d="M-22 14l20 6l-20 8" fill={C.skin2} /><path d="M-30 26q12 4 18 -2" stroke={C.geruD} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M8 -14q14 14 0 32M26 -26q24 26 0 56M44 -38q34 38 0 80" fill="none" stroke={C.red} strokeWidth={7} strokeLinecap="round" /></g>;
export const Tempo = () => <g><circle cx={-110} cy={-32} r={32} fill={C.ink} /><circle cx={-110} cy={-32} r={13} fill={C.skyD} /><circle cx={120} cy={-32} r={32} fill={C.ink} /><circle cx={120} cy={-32} r={13} fill={C.skyD} /><path d={box(-190, -110, 250, 66, 4, 1)} fill={C.blue} /><path d={cut([[66, -190], [138, -190], [172, -118], [178, -44], [66, -44]], 8, 0.8)} fill={C.ochre} /><path d={cut([[82, -174], [130, -174], [154, -120], [82, -120]], 5, 0.5)} fill={C.glass} /><path d="M-190 -78H60" stroke={C.chalk} strokeWidth={6} strokeDasharray="3 15" strokeLinecap="round" /><path d={box(-176, -190, 84, 80, 4, 1)} fill={C.brassD} /><path d="M-134 -190v80M-176 -150h84" stroke={C.brassL} strokeWidth={5} /><path d={box(-84, -162, 60, 52, 4, 1)} fill={C.geruL} /><path d="M-10 -110V-226M46 -110V-226M-10 -222H46M-10 -168H46" stroke={C.tealD} strokeWidth={9} strokeLinecap="round" /></g>;
/** One finished note, painted like a small wall. 560 square, middle at 0,0. */
export const Card = ({ c = C.limeL, s = 1, children }: { c?: string; s?: number; children?: ReactNode }) => <g transform={`scale(${s})`}><rect x={-292} y={-292} width={584} height={584} fill={C.ink} opacity={0.14} transform="translate(10 14)" /><rect x={-290} y={-290} width={580} height={580} fill={C.chalk} /><rect x={-270} y={-270} width={540} height={540} fill={c} /><path d={Array.from({ length: 27 }, (_, i) => `M${-270 + i * 20} 270l10 -14l10 14`).join("")} fill={C.geru} />{children}</g>;
export { Flower, SIGN };
