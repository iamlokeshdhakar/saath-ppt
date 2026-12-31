import { C, G, Glow, Ink, Pen, Small, Words } from "./print";
import { Adult, Kid } from "./people";
import { Bag, Bookie, Fish, Play } from "./things";
import { box, disc, sway } from "./draw";

// Samples by Saath. One look for all of them: cream edge, one picture, a strip of waves, one line.
export const posts: { film: boolean; words: string[]; bg: string }[] = [
  { film: true, words: ["“Why is the sea salty?”", "Ask back."], bg: C.aqua },
  { film: false, words: ["Let them pack.", "Then wait."], bg: C.sand },
  { film: true, words: ["Ask nothing.", "Just walk."], bg: "#f7c777" },
  { film: false, words: ["Compare with June,", "not with a brother."], bg: C.pale },
  { film: true, words: ["“Ma’am, how do you", "learn every name?”"], bg: C.coral },
  { film: false, words: ["The night before", "a pre-board: sleep."], bg: C.night },
  { film: true, words: ["One fistful from", "each home."], bg: C.leaf },
  { film: false, words: ["Not “Don’t shout.”", "“Soft voice, please.”"], bg: C.sun },
];
const Art = ({ i, t }: { i: number; t: number }) => [
  <g key={0}><rect x={-140} y={-10} width={280} height={140} fill={C.sea} /><Pen d="M-140 -10q23 -18 47 0t47 0t47 0t47 0t47 0t47 0" c={C.foam} w={7} /><G x={-10} y={52} s={0.95}><Fish t={t} /></G>{[0, 1].map((k) => <path key={k} d="M0 -9Q9 4 0 9Q-9 4 0 -9Z" fill={C.foam} stroke={C.ink} strokeWidth={2.4} transform={`translate(${44 + k * 4} ${62 + ((t * 22 + k * 20) % 40)})`} />)}</g>,
  <g key={1}><rect x={-140} y={62} width={280} height={60} fill={C.amber} /><G x={-52} y={100} s={0.76}><Kid hair="crop" skin={C.skin2} look={1} l={[[30, -110], [62, -124]]} r={[[56, -132], [82, -148 + sway(t, 1.6, 7)]]} /></G><G x={64} y={96} s={0.78}><Bag open={1} /></G></g>,
  <g key={2}><rect x={-140} y={-12} width={280} height={50} fill={C.sea} /><circle cx={78} cy={-42} r={25} fill={C.coral} stroke={C.ink} strokeWidth={4} /><rect x={-140} y={36} width={280} height={90} fill={C.sand} /><G x={-34} y={96} s={0.54}><Adult wear="kurta" top={C.leaf} low={C.cream} back hair="short" walk={sway(t, 1, 0.4)} /></G><G x={42} y={96} s={0.64}><Kid back hair="crop" walk={sway(t, 1, 0.4, 3)} /></G></g>,
  <g key={3}><Ink d={box(34, -92, 34, 220, 3, 1)} fill={C.amber} off={0} />{[-58, -26, 14].map((y, k) => <Pen key={y} d={`M26 ${y}h50`} c={k ? C.ink : C.maroon} w={6} />)}<G x={-34} y={100} s={0.76}><Kid hair="bob" mouth="big" /></G></g>,
  <g key={4}><G x={-40} y={196} s={0.82}><Adult top={C.maroon} low={C.sun} pat="buti" bindi hair="bun" mouth="big" look={0.6} r={[[58, -196], [84, -214 + sway(t, 1.5, 9)]]} /></G>{["Aarav", "Diya"].map((w, k) => <G key={w} x={78} y={-14 + k * 48} r={k ? 4 : -4}><Ink d={box(-40, -18, 80, 36, 8, 1)} fill={C.cream} off={2} w={3.4} /><Words x={0} y={9} size={24} a="middle" c={C.ink}>{w}</Words></G>)}</g>,
  <g key={5}><G x={62} y={-44}><Glow id="moonp" r={80} c={C.cream} o={0.6} /><circle r={24} fill={C.cream} stroke={C.ink} strokeWidth={3} /></G><Ink d={box(-116, 30, 220, 60, 12, 1.5)} fill={C.maroon} /><Ink d={disc(-74, 22, 40, 20)} fill={C.cream} off={0} w={4} /><G x={-70} y={4} r={-78} s={0.72}><g><path d={disc(0, 0, 33, 37)} fill={C.skin1} stroke={C.ink} strokeWidth={5} /><path d="M-35 -4Q-40 -46 0 -46T35 -4Q20 -28 0 -26T-35 -4Z" fill={C.hair} stroke={C.ink} strokeWidth={3} /><Pen d="M-20 6q8 7 16 0M6 6q8 7 16 0" w={3.4} /></g></G><Ink d={box(-46, 22, 150, 58, 14, 1.5)} fill={C.sea} off={0} /><G x={98} y={104} s={0.5}><Bookie c={C.coral} /></G></g>,
  <g key={6}><Ink d={box(-54, 28, 116, 80, 12, 1.5)} fill={C.cream} /><Pen d="M-40 50q11 -9 22 0t22 0t22 0t22 0" c={C.maroon} w={4} /><g transform="translate(0 -26)"><path d="M-120 -30L-22 -22Q18 -20 22 0Q14 20 -22 14L-120 8Z" fill={C.skin2} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" /><path d="M-150 -36H-92V14H-150Z" fill={C.maroon} stroke={C.ink} strokeWidth={5} /></g>{Array.from({ length: 9 }, (_, k) => <ellipse key={k} cx={4 + ((k * 13) % 26) - 10} cy={-6 + ((t * 40 + k * 7) % 40)} rx={4} ry={2.4} fill={C.white} stroke={C.ink} strokeWidth={1.2} />)}</g>,
  <g key={7}><G x={-62} y={146} s={0.74}><Adult top={C.blue} low={C.coral} bindi hair="plait" look={0.6} r={[[40, -200], [10, -262]]} /></G><G x={66} y={112} s={0.8}><Kid hair="crop" mouth="o" look={-0.6} /></G><Pen d="M106 -40l22 -10M110 -20h24M106 0l20 10" c={C.maroon} w={6} /></g>,
][i];
export const Post = ({ i, t, id }: { i: number; t: number; id: string }) => { const p = posts[i]; return (
  <g><Ink d={box(-150, -170, 300, 340, 7, 1.6)} fill={C.cream} w={5} />
    <defs><clipPath id={id}><rect x={-138} y={-158} width={276} height={208} rx={3} /></clipPath></defs><g clipPath={`url(#${id})`}><rect x={-140} y={-160} width={280} height={214} fill={p.bg} /><G y={-56}><Art i={i} t={t} /></G></g>
    <Pen d="M-138 52q11.5 -14 23 0t23 0t23 0t23 0t23 0t23 0t23 0t23 0t23 0t23 0t23 0t23 0" c={C.sea} w={6} />
    <Words x={0} y={94} size={Math.max(...p.words.map((w) => w.length)) > 19 ? 24 : 27} a="middle" c={C.maroon} lh={1.2}>{p.words}</Words><Small x={0} y={154} size={14} w={700} a="middle" c={C.blue}>sample by Saath</Small>
    {p.film && <G x={112} y={-132}><Play r={19} /></G>}
  </g>); };
