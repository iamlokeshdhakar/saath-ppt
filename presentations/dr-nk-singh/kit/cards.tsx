import { memo } from "react";
import type { ReactNode } from "react";
import { C, Cut, G, HAND, Pen, Words } from "./paper";
import { STILL, box, clamp, cut, disc, go, pop, sway } from "./draw";
import { Glasses, Pot, Seed, Sun, Tube, Umbrella, loop } from "./things";
import { Head } from "./people";

// Every sample is the back of a prescription slip, 300 wide and 400 high, drawn from its top left corner.
// The medical words are placeholders. The doctor gives, checks and signs the real ones.
const paper = box(0, 0, 300, 400, 6, 1.4), strip = box(-4, 346, 308, 60, 2, 1);
function Back({ id, bg, ink = C.ink, title, children, size = 37 }: { id: string; bg: string; ink?: string; title: string[]; children: ReactNode; size?: number }) {
  return (
    <g>
      <defs><clipPath id={id}><path d={paper} /></clipPath></defs>
      <path d={paper} fill="#1a1440" opacity={0.18} transform="translate(4 7)" />
      <g clipPath={`url(#${id})`}>
        <rect x={-4} y={-4} width={310} height={410} fill={bg} />
        {children}
        <Words x={20} y={50} size={size} font={HAND} w={700} c={ink} lh={1.0}>{title}</Words>
        <path d={strip} fill={C.cream} /><rect x={-4} y={344} width={310} height={5} fill={C.brick} />
        <Words x={18} y={369} size={17} c={C.ink}>Dr. N. K. Singh</Words><Words x={18} y={388} size={11.5} w={500} c={C.ink}>Qualification · Registration no.</Words>
        <path d={box(224, 361, 64, 24, 12, 0.4)} fill={C.brick} /><Words x={256} y={378} size={12.5} w={700} a="middle" c={C.white}>Sample</Words>
      </g>
    </g>
  );
}
const screen = box(38, 128, 224, 116, 6, 1.4), curtain = cut([[-6, 112], [44, 112], [34, 180], [48, 268], [-6, 268]], 8);
export const cards: { name: string; draw: (id: string, t?: number) => ReactNode }[] = [
  { name: "cream", draw: (id, t = STILL) => { const q = loop(t, 6, 5), k = pop(q, 1.7, 0.5); return <Back id={id} bg={C.gold} title={["Someone else’s", "glasses?"]}>
      <G x={96} y={178 + sway(t, 3, 3)} s={0.8}><Glasses w={10} tint={0.75} /></G>
      <G o={clamp(k * 2)}><Words x={20} y={274} size={37} font={HAND} w={700} c={C.brick} lh={1}>{["Someone else’s", "cream?"]}</Words></G><G x={246} y={172} r={18 + sway(t, 2.6, 4)} s={0.8 * Math.max(0.01, k)}><Tube /></G>
      <G o={go(q, 2.6)}><Words x={20} y={335} size={16} w={700} c={C.ink}>Same itch isn’t the same illness.</Words></G></Back>; } },
  { name: "seed", draw: (id, t = STILL) => { const q = loop(t, 7, 6), grow = clamp((q - 0.8) / 3.4); return <Back id={id} bg={C.sky} title={["Don’t dig up", "the seed."]}>
      <G x={244} y={128} s={0.3}><Sun /></G><path d={cut([[-8, 262], [140, 252], [310, 264], [310, 420], [-8, 420]], 3)} fill={C.wood2} />
      <G x={150} y={256} s={0.98}><Seed grow={grow} t={t} /></G>
      {[0, 1, 2, 3].map((i) => <G key={i} x={48 + i * 68} y={286}><path d={disc(0, 0, 13)} fill={q > 0.8 + i * 0.95 ? C.gold : "#5f3820"} /></G>)}<Words x={150} y={330} size={16.5} w={700} a="middle" c={C.cream}>Treatment needs its weeks too.</Words></Back>; } },
  { name: "umbrella", draw: (id, t = STILL) => { const q = loop(t, 6, 5), open = go(q, 1.2, 0.7); return <Back id={id} bg={C.brick} ink={C.cream} title={["An umbrella works", "while it’s open."]} size={31}>
      <G x={60} y={142} s={0.36}><Sun o={0.4} /></G><G x={176} y={232} r={-6 + sway(t, 3.6, 2)} s={0.92}><Umbrella open={open} c={C.gold} c2={C.cream} /></G>
      <Words x={20} y={296} size={16.5} w={700} c={C.sun} lh={1.24}>{["Sunscreen", "needs a repeat."]}</Words></Back>; } },
  { name: "interval", draw: (id, t = STILL) => { const q = loop(t, 6, 5), blink = t >= STILL || q % 1.2 < 0.85 ? 1 : 0.35; return <Back id={id} bg={C.night} ink={C.sun} title={["Interval is not", "the end."]}>
      <path d={curtain} fill={C.brick} /><G x={300} sx={-1}><path d={curtain} fill={C.brick} /></G><path d={screen} fill={C.cream} /><G o={blink}><Words x={150} y={200} size={40} a="middle" c={C.brick}>INTERVAL</Words></G>
      {[56, 118, 182, 244].map((x, i) => <G key={x} x={x} y={296 + (i % 2) * 3} s={0.62}><Head back hair={(["bun", "crop", "plait", "short"] as const)[i]} skin={[C.skin1, C.skin2, C.skin3, C.skin1][i]} /></G>)}
      <rect x={-4} y={312} width={310} height={36} fill={C.night2} /><Words x={150} y={336} size={16} w={700} a="middle" c={C.cream}>The itch stopped. Finish the course.</Words></Back>; } },
];
export const Card = memo(function Card({ i, id }: { i: number; id: string }) { return <>{cards[i].draw(id)}</>; });
/** A card placed by its middle. */
export const Mid = ({ i, id, s = 1, t }: { i: number; id: string; s?: number; t?: number }) => <G s={s}><G x={-150} y={-200}>{t === undefined ? <Card i={i} id={id} /> : cards[i].draw(id, t)}</G></G>;
void Cut;
