import type { ReactNode } from "react";
import { C, G, HAND, Ink, Pen, TYPE, Words } from "./ink";
import { Child, Grown, Head } from "./folk";
import { Horse } from "./horse";
import { Ball, Carrot, Moon, Plate, Tick } from "./things";
import { blob, box, cut, disc, perf, sway } from "./draw";

// The look Saath suggests: every post is a stamp. Same edge, same navy frame, same gold line. Only the picture changes.
const W = 300, HH = 360;
const edge = perf(W, HH, 13), pane = box(-126, -156, 252, 262, 5, 1.2);
const Wreath = ({ s = 1, c = C.gold }: { s?: number; c?: string }) => <G s={s}>{[-1, 1].map((k) => <G key={k} sx={k}><Pen d="M4 20Q30 14 28 -18" c={c} w={3} />{[[14, 15, 30], [24, 6, 5], [29, -6, -15], [27, -18, -40]].map(([x, y, r], i) => <G key={i} x={x} y={y} r={r}><path d={blob([[0, 0], [7, -8], [6, -17], [-1, -9]], 0.2)} fill={c} /></G>)}</G>)}<path d={cut([[-11, -8], [0, -4], [11, -8], [11, 6], [0, 10], [-11, 6]], 2, 0.2)} fill={c} /><Pen d="M0 -4V9" c={C.navy} w={2} /></G>;
export function Stamp({ id, bg, words, small, children }: { id: string; bg: string; words?: string | string[]; small?: string; children?: ReactNode }) {
  const lines = words === undefined ? [] : Array.isArray(words) ? words : [words];
  return (
    <g>
      <path d={edge} fill={C.ink} opacity={0.22} transform="translate(5 7)" /><path d={edge} fill={C.white} />
      <path d={box(-134, -164, 268, 328, 6, 1.2)} fill={C.navy} />
      <defs><clipPath id={id}><path d={pane} /></clipPath></defs><g clipPath={`url(#${id})`}><rect x={-130} y={-160} width={260} height={270} fill={bg} />{children}</g><path d={pane} fill="none" stroke={C.gold} strokeWidth={4} />
      <G x={-102} y={136}><Wreath s={0.62} /></G>
      {lines.length > 0 && <Words x={-72} y={lines.length > 1 ? 130 : 142} size={lines.length > 1 ? 20 : 22} font={HAND} c={C.white} lh={1.08}>{lines}</Words>}
      {small && <G x={96} y={-134}><rect x={-27} y={-15} width={54} height={26} rx={4} fill={C.navy} /><Words x={0} y={4} size={15} a="middle" font={TYPE} c={C.gold}>{small}</Words></G>}
    </g>
  );
}
type Art = { words: string | string[]; bg: string; small?: string; d: (t: number) => ReactNode };
const Floor = ({ y = 70, c }: { y?: number; c: string }) => <rect x={-140} y={y} width={280} height={120} fill={c} />;
const rakhi = (x: number, c: string) => <g><Pen d={`M${x - 26} 0H${x + 26}`} c={C.red} w={6} /><circle cx={x} cy={0} r={13} fill={c} stroke={C.ink} strokeWidth={2.4} /><circle cx={x} cy={0} r={5} fill={C.white} /></g>;
/** The sample posts. Every line is Saath's own sample, for the school's people to confirm. */
export const art: Record<string, Art> = {
  feed: { words: ["She feeds him", "before breakfast."], bg: "#f6c27a", d: (t) => <><circle cx={86} cy={-96} r={34} fill={C.white} opacity={0.7} /><Floor c={C.grass} /><G x={-62} y={112} s={0.62}><Horse nod={0.42 + sway(t, 2.6, 0.05)} tail={sway(t, 2, 8)} tack={false} /></G><G x={98} y={112} s={0.66}><Child hair="plaits" skin={C.skin3} look={-1} l={[[-52, -140], [-86, -146]]} /></G><G x={36} y={14} r={180}><Carrot s={0.55} /></G></> },
  dinner: { words: "Second helping.", bg: "#f3dcae", d: (t) => <><G x={-40} y={112} s={0.62}><Grown wear="apron" top={C.red} hat="chef" hair="short" tash look={1} r={[[70, -200], [112, -176 + sway(t, 2, 5)]]} /></G><G x={86} y={122} s={0.68}><Child mouth="big" look={-1} eyes="closed" /></G><rect x={-140} y={66} width={280} height={60} fill={C.brown} /><G x={56} y={58} s={0.72}><Plate /></G></> },
  night: { words: ["Someone looks in.", "Every night."], bg: C.night, d: (t) => <><G x={78} y={-94}><Moon s={0.62} /></G><rect x={-140} y={40} width={280} height={90} fill={C.night2} /><G x={-64} y={112} s={0.62}><Grown wear="kurta" top={C.mauve} low={C.white} trim={C.gold} hair="short" hairC={C.grey} glasses tash look={1} r={[[58, -200], [90, -176]]} /></G><path d="M-6 0L130 44V96L4 12Z" fill={C.gold} opacity={0.35 + sway(t, 1.8, 0.06)} /><Ink d={box(16, 52, 130, 34, 8, 1)} fill={C.white} w={2.4} /><G x={48} y={38} r={-70} s={0.55}><Head eyes="closed" hair="crop" skin={C.skin2} /></G><Ink d={blob([[58, 36], [140, 26], [150, 70], [60, 72]], 0.6)} fill={C.blue} w={2.4} /></> },
  ball: { words: ["Missed.", "Again. Again."], bg: C.grass, d: (t) => <><rect x={-140} y={-170} width={280} height={120} fill={C.sky} /><Pen d="M-20 -52V-122H112V-52M4 -52V-122M28 -52V-122M52 -52V-122M76 -52V-122M-20 -98H112M-20 -76H112" c={C.white} w={3} /><Pen d="M-22 -50V-124H114V-50" w={5} /><G x={-54} y={104} s={0.72}><Child walk={0.9} look={1} l={[[-52, -150], [-66, -178]]} r={[[50, -150], [70, -168]]} /></G><G x={44} y={64 - Math.abs(sway(t, 1.6, 40))}><Ball r={t * 60} /></G></> },
  touch: { words: ["Day 8.", "He touched his nose."], bg: "#bfe0c6", d: (t) => <><Floor c={C.grassD} /><G x={-108} y={124} s={0.72}><Horse nod={0.3 + sway(t, 3, 0.03)} tail={0} /></G><G x={96} y={124} s={0.72}><Child look={-1} mouth="smile" l={[[-50, -156], [-72, -190]]} /></G></> },
  look: { words: ["Day 1.", "He only looked."], bg: "#bfe0c6", d: (t) => <><Floor c={C.grassD} /><G x={-120} y={104} s={0.5}><Horse nod={sway(t, 3, 0.05)} /></G><Pen d="M36 104V20M96 104V20M36 40H140M36 72H140" w={9} c={C.brownD} /><G x={92} y={150} s={0.72}><Child look={-1} eyes="wide" mouth="flat" /></G></> },
  carrot: { words: ["Day 3.", "He gave a carrot."], bg: "#bfe0c6", d: (t) => <><Floor c={C.grassD} /><G x={-112} y={114} s={0.62}><Horse nod={0.38 + sway(t, 2.4, 0.04)} tail={sway(t, 2, 6)} /></G><G x={104} y={122} s={0.7}><Child look={-1} eyes="closed" l={[[-54, -138], [-88, -140]]} /></G><G x={30} y={24} r={180}><Carrot s={0.6} /></G></> },
  ride: { words: ["Day 20.", "Look who is riding."], bg: "#bfe0c6", d: (t) => <><Floor c={C.grassD} /><G x={-34} y={122} s={0.54}><Horse step={(t * 0.5) % 1} tail={sway(t, 1.6, 8)}><G x={0} y={-198}><Child hat="helmet" sit mouth="big" look={1} r={[[44, -120], [68, -104]]} l={[[-32, -118], [40, -100]]} /><Pen d="M4 -78Q26 -40 14 6" w={29} /><Pen d="M4 -78Q26 -40 14 6" w={22} c={C.khaki} /></G></Horse></G></> },
  count: { words: "He can count these.", bg: C.gold, d: () => <><Words x={0} y={-78} size={92} a="middle">7</Words><Words x={0} y={-18} size={30} font={HAND} w={400} a="middle">nights to go</Words>{Array.from({ length: 7 }, (_, i) => <G key={i} x={-99 + i * 33} y={34}><path d={box(-14, -18, 28, 36, 4, 0.5)} fill={i === 6 ? C.red : C.white} stroke={C.ink} strokeWidth={2.4} />{i === 6 && <path d={cut([[-9, 1], [0, -9], [9, 1], [6, 1], [6, 10], [-6, 10], [-6, 1]], 1, 0.2)} fill={C.white} />}</G>)}</> },
  rakhi: { words: ["The rakhis that", "came by post."], bg: "#f4d3c4", d: () => <><G r={-12} y={-70}><Ink d={box(-96, -52, 150, 96, 5, 1)} fill={C.paper} w={2.6} /><Pen d="M-94 -50L-20 6L52 -50" w={2.6} /></G>{[[-52, C.gold], [12, C.grassD], [76, C.blue]].map(([y, c], i) => <G key={i} y={(y as number)} r={i % 2 ? 4 : -4}><path d={`M-160 -24H70q36 0 36 24t-36 24H-160Z`} fill={[C.skin2, C.skin3, C.skin1][i]} stroke={C.ink} strokeWidth={3} /><G x={-10} s={1}>{rakhi(0, c as string)}</G></G>)}</> },
  study: { words: ["8 sums. 3 friends.", "1 packet of chana."], bg: "#cfd8ee", d: () => <><rect x={-140} y={56} width={280} height={70} fill={C.brown} />{[[-78, "crop", C.skin2, 1], [4, "crop", C.skin3, 0], [84, "crop", C.skin1, -1]].map(([x, h, s, l], i) => <G key={i} x={x as number} y={112} s={0.62}><Child skin={s as string} look={l as number} eyes="down" hair={h as "crop"} /></G>)}<rect x={-140} y={50} width={280} height={70} fill={C.brown} /><Pen d="M-140 50H140" />{[-78, 4, 84].map((x) => <Ink key={x} d={cut([[x - 26, 62], [x, 68], [x + 26, 62], [x + 28, 84], [x, 90], [x - 28, 84]], 2, 0.4)} fill={C.white} w={2.4} />)}</> },
  nurse: { words: ["Fever at 11 PM.", "Here is what we do."], bg: C.sky, d: () => <><G x={-66} y={126} s={0.74}><Grown wear="coat" low={C.navy} hair="wavy" skin={C.skin3} look={1} r={[[58, -210], [92, -190]]} /></G><G x={82} y={132} s={0.74}><Child wear="night" eyes="closed" mouth="flat" look={-1} /></G><Pen d="M30 -14L62 -30" c={C.white} w={8} /><Pen d="M44 -20L62 -30" c={C.red} w={4} /></> },
};
export type Pic = keyof typeof art;
export const Post = ({ p, id, t = 900 }: { p: Pic; id: string; t?: number }) => <Stamp id={id} bg={art[p].bg} words={art[p].words} small={art[p].small}>{art[p].d(t)}</Stamp>;
export { Tick, Wreath, disc };
