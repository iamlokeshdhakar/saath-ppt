import type { ReactNode } from "react";
import { memo } from "react";
import { Dot, G, K, Patch, Pen, Stitch, roll } from "./cloth";
import { blob, cut, line } from "./draw";
import type { P } from "./draw";

type Pt = [number, number];
export type Mood = "smile" | "grin" | "oh" | "sad" | "calm";
/** One arm: shoulder, elbow, hand. */
const Arm = ({ a, skin, sleeve, w = 24, long = false }: { a: [Pt, Pt, Pt]; skin: string; sleeve: string; w?: number; long?: boolean }) => {
  const [s, e, h] = a, d = `M${s[0]} ${s[1]}Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`;
  const u = 0.42, m = (p: number, q: number, r: number) => (1 - u) * (1 - u) * p + 2 * (1 - u) * u * q + u * u * r, mx = m(s[0], e[0], h[0]), my = m(s[1], e[1], h[1]);
  const c1 = [s[0] + (e[0] - s[0]) * u, s[1] + (e[1] - s[1]) * u];
  return <><path d={d} stroke={long ? sleeve : skin} strokeWidth={w} strokeLinecap="round" fill="none" /><circle cx={h[0]} cy={h[1]} r={w * 0.68} fill={skin} />{!long && <path d={`M${s[0]} ${s[1]}Q${c1[0]} ${c1[1]} ${mx} ${my}`} stroke={sleeve} strokeWidth={w + 11} strokeLinecap="round" fill="none" />}</>;
};
function Face({ mood, look = 0, r, specs }: { mood: Mood; look?: number; r: number; specs?: boolean }) {
  const x = look * r * 0.16;
  return <g>
    <circle cx={x - r * 0.36} cy={0} r={r * 0.095} fill={K.hair} /><circle cx={x + r * 0.36} cy={0} r={r * 0.095} fill={K.hair} />
    <circle cx={x - r * 0.56} cy={r * 0.3} r={r * 0.17} fill="#e0523f" opacity={0.28} /><circle cx={x + r * 0.56} cy={r * 0.3} r={r * 0.17} fill="#e0523f" opacity={0.28} />
    {mood === "smile" && <Pen d={`M${x - r * 0.25} ${r * 0.33}Q${x} ${r * 0.58} ${x + r * 0.25} ${r * 0.33}`} c={K.hair} w={r * 0.085} />}
    {mood === "grin" && <path d={`M${x - r * 0.3} ${r * 0.3}Q${x} ${r * 0.36} ${x + r * 0.3} ${r * 0.3}Q${x + r * 0.22} ${r * 0.7} ${x} ${r * 0.7}Q${x - r * 0.22} ${r * 0.7} ${x - r * 0.3} ${r * 0.3}Z`} fill={K.maroon} />}
    {mood === "oh" && <ellipse cx={x} cy={r * 0.44} rx={r * 0.11} ry={r * 0.14} fill={K.maroon} />}
    {mood === "sad" && <Pen d={`M${x - r * 0.2} ${r * 0.52}Q${x} ${r * 0.34} ${x + r * 0.2} ${r * 0.52}`} c={K.hair} w={r * 0.085} />}
    {mood === "calm" && <Pen d={`M${x - r * 0.17} ${r * 0.42}H${x + r * 0.17}`} c={K.hair} w={r * 0.085} />}
    {specs && <g fill="none" stroke={K.ink} strokeWidth={r * 0.07}><circle cx={x - r * 0.36} cy={0} r={r * 0.25} fill="#fff" fillOpacity={0.35} /><circle cx={x + r * 0.36} cy={0} r={r * 0.25} fill="#fff" fillOpacity={0.35} /><path d={`M${x - r * 0.11} 0H${x + r * 0.11}`} /></g>}
  </g>;
}
const kidHair: Record<string, ReactNode> = {
  plaits: <><path d={blob([[-50, 6], [-52, -28], [-22, -56], [22, -56], [52, -28], [50, 6], [34, -20], [0, -30], [-34, -20]], 0)} /><path d="M-48 4Q-74 24 -66 62M48 4Q74 24 66 62" stroke={K.hair} strokeWidth={17} strokeLinecap="round" fill="none" /><g fill={K.red}><circle cx={-67} cy={56} r={9} /><circle cx={67} cy={56} r={9} /></g></>,
  bob: <path d={blob([[-54, 34], [-58, -14], [-30, -58], [24, -60], [58, -18], [54, 34], [40, 8], [32, -20], [-10, -30], [-38, -10]], 0)} />,
  boy: <path d={blob([[-50, 0], [-54, -30], [-22, -62], [28, -62], [54, -30], [49, 0], [40, -24], [4, -34], [-36, -20]], 0)} />,
  puffs: <><circle cx={-42} cy={-44} r={24} /><circle cx={42} cy={-44} r={24} /><path d={blob([[-49, 0], [-50, -30], [-20, -54], [20, -54], [50, -30], [49, 0], [30, -26], [-30, -26]], 0)} /></>,
};
const dress: P[] = [[-46, -190], [46, -190], [78, -74], [-78, -74]], bibP: P[] = [[-34, -214], [34, -214], [46, -168], [-46, -168]], shirtP: P[] = [[-50, -208], [-20, -218], [20, -218], [50, -208], [48, -118], [-48, -118]], shorts: P[] = [[-46, -124], [46, -124], [50, -62], [6, -62], [0, -84], [-6, -62], [-50, -62]];
export type KidLook = { wear?: "pinafore" | "blue"; hair?: keyof typeof kidHair | string; skin?: string; mood?: Mood; look?: number; l?: [Pt, Pt]; r?: [Pt, Pt]; tilt?: number; mud?: boolean; front?: boolean; hop?: number; tee?: string };
/** A child, about 310 tall, feet at 0, 0. l and r are [elbow, hand]. */
export const Kid = memo(function Kid({ wear = "pinafore", hair = "plaits", skin = K.skin1, mood = "smile", look = 0, l = [[-82, -150], [-74, -108]], r = [[82, -150], [74, -108]], tilt = 0, mud = false, front = true, hop = 0, tee }: KidLook) {
  const pin = wear === "pinafore", sl = pin ? K.white : tee ?? K.shirt;
  const arms = <><Arm a={[[-46, -194], ...l]} skin={skin} sleeve={sl} /><Arm a={[[46, -194], ...r]} skin={skin} sleeve={sl} /></>;
  return (
    <g transform={hop ? `translate(0 ${-hop})` : undefined}>
      <path d="M-24 -84V-12M24 -84V-12" stroke={skin} strokeWidth={22} strokeLinecap="round" /><path d="M-24 -30V-10M24 -30V-10" stroke={K.white} strokeWidth={24} /><path d="M-38 2Q-38 -14 -22 -14Q-8 -14 -8 2ZM8 2Q8 -14 22 -14Q38 -14 38 2Z" fill={K.hair} />
      {!front && arms}
      {pin ? <><Patch p={shirtP} fill={K.white} r={14} st={null} sh={4} /><Patch p={dress} fill={roll("check-s")} r={12} sh={5} st={K.white} d={8} /><Patch p={bibP} fill={roll("check-s")} r={8} sh={0} st={null} /><path d="M-48 -168H48" stroke={K.red} strokeWidth={9} />{mud && <g fill={K.mud}><ellipse cx={-26} cy={-112} rx={15} ry={10} /><ellipse cx={30} cy={-96} rx={10} ry={8} /><ellipse cx={6} cy={-138} rx={8} ry={6} /></g>}</>
        : <><Patch p={shorts} fill={roll("denim")} r={8} sh={4} st={null} /><Patch p={shirtP} fill={tee ?? roll("shirt")} r={14} sh={4} st={K.white} d={8} />{!tee && <><path d="M-8 -210H8L12 -146L0 -132L-12 -146Z" fill={K.navy} /><path d="M-34 -212L0 -150L34 -212" stroke={K.red} strokeWidth={5} fill="none" /></>}</>}
      {front && arms}
      <rect x={-13} y={-228} width={26} height={22} rx={8} fill={skin} />
      <g transform={`translate(0 -262) rotate(${tilt})`}><circle cx={3} cy={5} r={50} fill="#2a120a" opacity={0.15} /><circle r={50} fill={skin} /><circle cx={-50} cy={6} r={9} fill={skin} /><circle cx={50} cy={6} r={9} fill={skin} /><g fill={K.hair}>{kidHair[hair]}</g><Face mood={mood} look={look} r={50} /></g>
    </g>
  );
});

const saree: P[] = [[-56, -330], [56, -330], [70, -196], [96, 0], [-96, 0], [-70, -196]], kurta: P[] = [[-62, -330], [62, -330], [72, -200], [84, -80], [-84, -80], [-72, -200]];
export type Look = { wear?: "saree" | "kurta" | "saath"; cloth?: string; trim?: string; hair?: "bun" | "short" | "long"; hairC?: string; skin?: string; mood?: Mood; look?: number; specs?: boolean; l?: [Pt, Pt]; r?: [Pt, Pt]; tilt?: number };
/** A grown-up, about 460 tall, feet at 0, 0. */
export const Adult = memo(function Adult({ wear = "saree", cloth = roll("phool"), trim = K.sun, hair = "bun", hairC = K.hair, skin = K.skin1, mood = "smile", look = 0, specs = false, l = [[-104, -250], [-88, -178]], r = [[104, -250], [88, -178]], tilt = 0 }: Look) {
  const s = wear === "saree", sleeve = s ? K.red : wear === "saath" ? K.teal : trim;
  return (
    <g>
      {hair === "long" && <path d={blob([[-64, -300], [-66, -400], [-26, -450], [26, -450], [66, -400], [64, -300], [30, -276], [-30, -276]], 0)} fill={hairC} />}
      {!s && <><path d="M-34 -90V-14M34 -90V-14" stroke={K.white} strokeWidth={42} /><path d="M-60 2Q-60 -16 -36 -16Q-12 -16 -12 2ZM12 2Q12 -16 36 -16Q60 -16 60 2Z" fill={K.hair} /></>}
      <Patch p={s ? saree : kurta} fill={wear === "saath" ? K.teal : cloth} r={20} sh={7} st={s ? null : K.thread} d={11} />
      {s && <><path d="M-94 -14H94" stroke={trim} strokeWidth={18} /><path d="M-56 -318L62 -196L74 -120" stroke={trim} strokeWidth={14} fill="none" strokeLinejoin="round" /><path d="M-20 -190L-34 -22M14 -190L10 -22M42 -170L52 -22" stroke="#2a120a" strokeWidth={4} opacity={0.22} /></>}
      <Arm a={[[-54, -308], ...l]} skin={skin} sleeve={sleeve} w={27} long={!s} /><Arm a={[[54, -308], ...r]} skin={skin} sleeve={sleeve} w={27} long={!s} />
      <rect x={-16} y={-350} width={32} height={32} rx={10} fill={skin} />
      <g transform={`translate(0 -388) rotate(${tilt})`}>
        {hair === "bun" && <circle cx={-look * 20} cy={-60} r={25} fill={hairC} />}
        <circle cx={3} cy={6} r={54} fill="#2a120a" opacity={0.15} /><circle r={54} fill={skin} /><circle cx={-54} cy={6} r={9} fill={skin} /><circle cx={54} cy={6} r={9} fill={skin} />
        <path d={hair === "short" ? blob([[-55, 2], [-58, -30], [-24, -64], [28, -64], [58, -30], [55, 2], [44, -28], [0, -36], [-44, -26]], 0) : blob([[-55, 6], [-58, -28], [-24, -62], [24, -62], [58, -28], [55, 6], [40, -26], [0, -46], [-40, -26]], 0)} fill={hairC} />
        <Face mood={mood} look={look} r={54} specs={specs} />{s && <circle cx={look * 8} cy={-18} r={5} fill={K.red} />}
      </g>
    </g>
  );
});

/** A big hand coming in from the side, palm towards the clay. Mirrored with sx = -1. */
export const BigHand = memo(function BigHand({ skin = K.skin1, sleeve = K.white, dirty = true, len = 260 }: { skin?: string; sleeve?: string; dirty?: boolean; len?: number }) {
  return (
    <g strokeLinecap="round" fill="none">
      <path d={`M-${len} 96Q-120 64 -52 14`} stroke="#2a120a" strokeWidth={76} opacity={0.14} transform="translate(5 10)" />
      <path d={`M-${len} 96Q-120 64 -52 14`} stroke={skin} strokeWidth={72} />
      <path d={`M-${len + 60} 112Q-${len - 30} 106 -${len - 70} 86`} stroke={sleeve} strokeWidth={104} /><path d={`M-${len - 84} 44L-${len - 66} 132`} stroke={K.red} strokeWidth={7} strokeDasharray="13 10" />
      <ellipse cx={-40} cy={2} rx={46} ry={40} fill={skin} />
      <path d="M-34 -18Q-18 -48 -4 -58" stroke={skin} strokeWidth={24} /><path d="M-26 -4Q2 -30 12 -34" stroke={skin} strokeWidth={24} /><path d="M-22 12Q6 0 18 -4" stroke={skin} strokeWidth={24} /><path d="M-26 26Q0 26 12 24" stroke={skin} strokeWidth={22} /><path d="M-52 -24Q-52 -58 -34 -76" stroke={skin} strokeWidth={26} />
      <path d="M-20 -8Q0 -22 8 -24M-18 8Q2 0 10 0" stroke="#2a120a" strokeWidth={3} opacity={0.3} />
      {dirty && <g fill={K.mud} stroke="none"><circle cx={-4} cy={-58} r={11} /><circle cx={13} cy={-34} r={11} /><circle cx={19} cy={-4} r={11} /><circle cx={12} cy={24} r={10} /><circle cx={-34} cy={-76} r={12} /><ellipse cx={-52} cy={14} rx={16} ry={9} /></g>}
    </g>
  );
});
export const Lump = memo(function Lump({ s = 1 }: { s?: number }) {
  return <g transform={`scale(${s})`}><path d={blob([[-46, 0], [-42, -30], [-12, -46], [24, -40], [48, -16], [44, 4], [10, 10], [-26, 9]], 1)} fill={K.mud} /><Pen d="M-22 -26Q-4 -38 14 -30" c={K.mud3} w={6} /></g>;
});
/** The same clay, once somebody asked. Feet at 0. */
export const Elephant = memo(function Elephant({ s = 1, t = 900 }: { s?: number; t?: number }) {
  const w = t >= 900 ? 0 : Math.sin(t * 3) * 6;
  return <g transform={`scale(${s})`}><path d="M-46 -40V0M-16 -40V0M18 -40V0M46 -40V0" stroke={K.mud2} strokeWidth={22} strokeLinecap="round" /><path d={blob([[-72, -52], [-52, -98], [-4, -108], [48, -96], [68, -56], [48, -26], [-40, -26]], 0)} fill={K.mud} /><circle cx={74} cy={-94} r={38} fill={K.mud} /><path d={line([[104, -88], [122, -56 + w], [118, -26 + w], [136, -18 + w]])} stroke={K.mud} strokeWidth={20} strokeLinecap="round" fill="none" /><path d={blob([[44, -124], [22, -118], [16, -82], [36, -58], [58, -76]], 0)} fill={K.mud3} /><circle cx={86} cy={-100} r={5} fill={K.ink} /><path d="M-70 -66Q-92 -56 -88 -36" stroke={K.mud} strokeWidth={7} strokeLinecap="round" fill="none" /><Pen d="M88 -74Q98 -66 106 -72" c={K.ink} w={3.5} /></g>;
});
export { Dot, G, Stitch, cut };
