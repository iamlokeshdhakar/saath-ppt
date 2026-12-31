// Everything of the made-up Kachnar School: its tree, gate, leaf mark and sample posts.
import { memo } from "react";
import type { ReactNode } from "react";
import { C, G, Pen } from "../kit/base";
import { blob, line, sway } from "../kit/draw";
import { Person, SKIN } from "../kit/people";

export const K = { blue: "#2a4a94", navy: "#1c3268", pink: "#d6487f", blush: "#f8d5e1", rose: "#ee9dbb", cream: "#fff5ea", leaf: "#4a8a5a", leafPale: "#d5e8d3", sky: "#d9e4f7", wood: "#8a5a3c" };
export const SERIF = "Young Serif, Georgia, serif";
export const Se = ({ x = 0, y = 0, size = 30, c = K.navy, children, a = "start", lh = 1.12, o }: { x?: number; y?: number; size?: number; c?: string; children: string | string[]; a?: "start" | "middle" | "end"; lh?: number; o?: number }) => { const l = Array.isArray(children) ? children : [children]; return <text x={x} y={y} fontSize={size} fontFamily={SERIF} fill={c} textAnchor={a} opacity={o}>{l.map((s, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{s}</tspan>)}</text>; };

const petal = blob([[0, 0], [-17, -26], [-20, -58], [-4, -78], [12, -70], [22, -44], [14, -18]]);
export const Flower = memo(function Flower({ s = 1, c = K.pink, c2 = K.rose }: { s?: number; c?: string; c2?: string }) {
  return <g transform={`scale(${s})`}>{[0, 72, 144, 216, 288].map((r) => <g key={r} transform={`rotate(${r})`}><path d={petal} fill={r === 0 ? c : c2} /><Pen d={line([[0, -10], [1, -34], [0, -58]])} w={2} c={c} o={r === 0 ? 0 : 0.55} /></g>)}{[-26, -10, 8, 24].map((r) => <g key={r} transform={`rotate(${r})`}><Pen d="M0 0V-34" w={2.2} c="#fff" /><circle cy={-36} r={3.6} fill={K.cream} /></g>)}<circle r={6} fill={c} /></g>;
});
const lobe = "M0 58C-10 40 -62 46 -66 -4C-68 -44 -34 -62 -14 -46C-4 -38 0 -24 0 -8Z";
/** The kachnar leaf has two halves, like an open book. */
export const Leaf = memo(function Leaf({ l = K.blue, r = K.pink, vein = "#ffffff", s = 1, stem = true }: { l?: string; r?: string; vein?: string; s?: number; stem?: boolean }) {
  return <g transform={`scale(${s})`}>{stem && <Pen d="M0 50V78" w={7} c={l} />}<path d={lobe} fill={l} /><path d={lobe} fill={r} transform="scale(-1 1)" /><Pen d="M0 -8V56" w={4.5} c={vein} /><Pen d="M-13 -20C-20 4 -16 26 -6 42M-34 -26C-44 0 -36 22 -14 40M13 -20C20 4 16 26 6 42M34 -26C44 0 36 22 14 40" w={2.6} c={vein} o={0.6} /></g>;
});
export const School = ({ x = 0, y = 0, s = 1, c = K.navy, one }: { x?: number; y?: number; s?: number; c?: string; one?: boolean }) => <G x={x} y={y} s={s}><Leaf s={0.62} l={c === "#ffffff" ? "#ffffff" : K.blue} r={c === "#ffffff" ? K.rose : K.pink} vein={c === "#ffffff" ? K.blue : "#fff"} /><Se x={54} y={one ? 14 : -6} size={34} c={c}>{one ? "Kachnar School" : ["Kachnar", "School"]}</Se></G>;
export const Tree = ({ t = 900, s = 1, bloom = 1 }: { t?: number; s?: number; bloom?: number }) => <g transform={`scale(${s})`}>
  <path d="M-16 0C-10 -70 -14 -130 -34 -190L-18 -196C-6 -166 0 -150 4 -150C10 -170 26 -196 44 -214L56 -204C30 -166 20 -110 24 0Z" fill={K.wood} />
  {[[-70, -230, 78], [10, -290, 96], [90, -236, 80], [-20, -210, 66], [50, -200, 60]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#5b9a68" : K.leaf} />)}
  {[[-104, -248], [-62, -286], [-86, -196], [-26, -338], [30, -352], [70, -302], [122, -262], [92, -196], [20, -262], [-30, -240], [52, -238], [-8, -190]].map(([x, y], i) => <G key={i} x={x} y={y} r={i * 47 + sway(t, 5, 5, i)} s={0.34 * bloom}><Flower /></G>)}
</g>;
export const Gate = ({ open = 0, s = 1 }: { open?: number; s?: number }) => <g transform={`scale(${s})`}>
  {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><rect x={150} y={-210} width={54} height={210} rx={4} fill="#f3e3cf" /><rect x={142} y={-226} width={70} height={22} rx={5} fill={K.blue} /><rect x={150} y={-40} width={54} height={40} fill="#0a2b2a" opacity={0.07} />
    <g transform={`translate(150 0) scale(${-(1 - open * 0.72)} 1)`}><rect x={0} y={-168} width={146} height={12} rx={4} fill={K.blue} /><rect x={0} y={-24} width={146} height={12} rx={4} fill={K.blue} />{[6, 34, 62, 90, 118].map((x) => <rect key={x} x={x} y={-176} width={11} height={170} rx={4} fill={K.blue} />)}<circle cx={73} cy={-92} r={30} fill="none" stroke={K.blue} strokeWidth={10} /></g></g>)}
</g>;
/** The school's pattern: leaves in rows. */
export const Pattern = memo(function Pattern({ w, h, id, c = K.blue, o = 0.12, step = 62 }: { w: number; h: number; id: string; c?: string; o?: number; step?: number }) {
  const l = []; for (let y = 0, j = 0; y < h + step; y += step * 0.86, j++) for (let x = (j % 2) * step * 0.5; x < w + step; x += step) l.push(<g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(.3)${j % 2 ? " rotate(180)" : ""}`}><path d={lobe} /><path d={lobe} transform="scale(-1 1)" /></g>);
  return <g><clipPath id={id}><rect width={w} height={h} /></clipPath><g clipPath={`url(#${id})`} fill={c} opacity={o}>{l}</g></g>;
});
export const Play = ({ r = 20, c = K.pink }: { r?: number; c?: string }) => <g><circle r={r} fill="#fff" /><path d={`M${-r * 0.28} ${-r * 0.45}L${r * 0.5} 0L${-r * 0.28} ${r * 0.45}Z`} fill={c} stroke={c} strokeWidth={3} strokeLinejoin="round" /></g>;

// ---------- small drawings for the posts; each stands on 0,0
const Bag = ({ c = K.pink, d = K.blue }) => <g><path d="M-26 -118Q0 -152 26 -118" fill="none" stroke={d} strokeWidth={10} strokeLinecap="round" /><rect x={-58} y={-124} width={116} height={124} rx={26} fill={c} /><path d="M-58 -86C-30 -66 30 -66 58 -86V-98A26 26 0 0 0 32 -124H-32A26 26 0 0 0 -58 -98Z" fill="#fff" opacity={0.25} /><rect x={-38} y={-54} width={76} height={42} rx={10} fill={d} /><rect x={-7} y={-82} width={14} height={20} rx={4} fill={K.cream} /></g>;
const Bottle = () => <g><rect x={-17} y={-84} width={34} height={84} rx={10} fill="#8fb6e8" /><rect x={-13} y={-102} width={26} height={20} rx={5} fill={K.navy} /><rect x={-17} y={-52} width={34} height={14} fill="#fff" opacity={0.5} /></g>;
const Tiffin = () => <g>{[0, 1].map((i) => <g key={i}><rect x={-62} y={-44 - i * 44} width={124} height={40} rx={9} fill={i ? "#c5d2e4" : "#aebfd6"} /><rect x={-62} y={-44 - i * 44} width={124} height={9} rx={4} fill="#fff" opacity={0.5} /></g>)}<path d="M-50 -88Q0 -132 50 -88Z" fill="#dbe4f0" /><circle cy={-114} r={8} fill={K.pink} /><path d="M-68 -20V-84M68 -20V-84" stroke={K.navy} strokeWidth={7} strokeLinecap="round" /></g>;
export const Van = () => <g><path d="M-98 -20V-92Q-98 -110 -80 -110H34Q48 -110 58 -96L82 -62Q98 -58 98 -42V-20Z" fill="#f7c64f" /><path d="M-86 -96H-46V-66H-86ZM-36 -96H4V-66H-36ZM14 -96H34Q42 -96 48 -88L64 -66H14Z" fill={K.sky} /><rect x={-98} y={-48} width={196} height={9} fill={K.navy} /><circle cx={-54} cy={-16} r={20} fill={C.ink} /><circle cx={56} cy={-16} r={20} fill={C.ink} /><circle cx={-54} cy={-16} r={8} fill="#cfd8d4" /><circle cx={56} cy={-16} r={8} fill="#cfd8d4" /></g>;
export const Shut = ({ c = K.blue, s = 1 }) => <g transform={`scale(${s})`}><path d="M-70 -14L-54 -108L62 -92L76 0Z" fill="#fff" stroke="#c7d3e6" strokeWidth={3} /><path d="M-76 -24L-58 -122L60 -106L78 -8Z" fill={c} /><path d="M-76 -24L-58 -122L-46 -120L-63 -22Z" fill="#fff" opacity={0.25} /><g transform="translate(6 -66) rotate(8) scale(.42)"><Leaf l="#fff" r={K.rose} vein={c} stem={false} /></g></g>;
const Copy = () => <g><rect x={-52} y={-112} width={104} height={112} rx={6} fill="#fff" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-34} y={-90 + i * 22} width={i === 3 ? 38 : 68} height={6} rx={3} fill="#c7d3e6" />)}<g transform="translate(66 -4) rotate(16)"><path d="M0 0L-7 -20H7Z" fill="#f0d3a4" /><rect x={-7} y={-96} width={14} height={77} fill={K.pink} /></g></g>;
const Moon = () => <g><circle cx={34} cy={-104} r={34} fill="#ffe7a3" /><circle cx={48} cy={-114} r={30} fill={K.navy} /><path d="M-72 -8Q-36 -34 0 -8Q36 -34 72 -8V-58Q36 -84 0 -58Q-36 -84 -72 -58Z" fill="#fff" /><path d="M0 -58V-8" stroke={K.rose} strokeWidth={4} /></g>;
const Cal = () => <g><rect x={-58} y={-112} width={116} height={112} rx={10} fill="#fff" /><path d="M-58 -82V-102A10 10 0 0 1 -48 -112H48A10 10 0 0 1 58 -102V-82Z" fill={K.pink} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-46 + (i % 4) * 25} y={-70 + Math.floor(i / 4) * 22} width={16} height={14} rx={3} fill={i === 6 ? K.blue : "#d9e4f7"} />)}</g>;
const Day = () => <g><path d="M-96 -20A96 96 0 0 1 96 -20" fill="none" stroke={K.sky} strokeWidth={16} strokeLinecap="round" />{[-160, -125, -90, -55, -20].map((a, i) => { const r = (a * Math.PI) / 180, x = Math.cos(r) * 96, y = -20 + Math.sin(r) * 96; return <g key={a} transform={`translate(${x} ${y})`}><circle r={19} fill={[K.pink, K.blue, "#f7c64f", K.leaf, K.pink][i]} /></g>; })}<g transform="translate(0 -6) scale(.36)"><Bag /></g></g>;
const Call = () => <g><rect x={-38} y={-128} width={76} height={128} rx={16} fill={K.navy} /><rect x={-31} y={-118} width={62} height={106} rx={9} fill={K.cream} /><circle cx={0} cy={-74} r={21} fill={K.leaf} /><path d="M-9 -82c0 14 8 22 20 20" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" /><path d="M54 -98q12 10 0 28M68 -108q20 20 0 48" fill="none" stroke={K.leaf} strokeWidth={5} strokeLinecap="round" /></g>;
const Teach = (p: { tone?: number }) => <g transform="scale(.6)"><Person hair="bun" wear="saree" top={K.blue} trim={K.rose} bindi skin={p.tone ? SKIN.c : SKIN.b} mouth="big" /></g>;
const Quiet = () => <g><g transform="translate(-22 0) scale(.72)"><Person wear="kid" hair="plaits" top="#fff" trim={K.blue} skin={SKIN.b} eyes="down" mouth="flat" /></g><g transform="translate(76 0)"><path d="M-22 0L-28 -34H28L22 0Z" fill={K.pink} /><Pen d="M0 -34V-62" w={5} c={K.leaf} /><g transform="translate(0 -84) scale(.34)"><Leaf l={K.leaf} r="#7db887" stem={false} /></g></g></g>;

type Post = { q: string[]; bg: string; c: string; art: ReactNode; film?: boolean; theme: 0 | 1 | 2 | 3; ask: string; who: string };
export const THEMES = ["Will she be looked after?", "How do you teach?", "What is a day like?", "Whom do I ask?"];
export const TC = [K.pink, K.blue, K.leaf, "#c98a2e"];
export const POSTS: Post[] = [
  { q: ["If she cries", "at the gate"], bg: K.blush, c: K.navy, film: true, theme: 0, art: <><G s={0.62}><Gate open={0.8} /></G><G s={0.42} y={2}><Bag /></G></>, ask: "“Will someone sit with her if she cries?”", who: "The Nursery teacher answers" },
  { q: ["A Class 1", "day"], bg: "#ffffff", c: K.navy, theme: 2, art: <Day />, ask: "“What happens there all day?”", who: "The Class 1 teacher answers" },
  { q: ["What to pack", "on Monday"], bg: K.leafPale, c: K.navy, theme: 2, art: <><G x={-26}><Bag /></G><G x={66}><Bottle /></G></>, ask: "“What does she need on Monday?”", who: "The front office answers" },
  { q: ["Close the book.", "Now tell me."], bg: K.blue, c: "#ffffff", film: true, theme: 1, art: <Shut c={K.pink} />, ask: "“How do you teach?”", who: "The Class 4 teacher answers" },
  { q: ["Who is in", "the van?"], bg: K.sky, c: K.navy, theme: 0, art: <Van />, ask: "“Is the van safe?”", who: "The transport in-charge answers" },
  { q: ["Whom to call,", "and when"], bg: K.cream, c: K.navy, theme: 3, art: <Call />, ask: "“Whom do I call?”", who: "The front office answers" },
  { q: ["What tiffin", "teaches"], bg: K.pink, c: "#ffffff", film: true, theme: 2, art: <Tiffin />, ask: "“Does she finish her tiffin?”", who: "The Class 2 teacher answers" },
  { q: ["Homework:", "how much?"], bg: K.leaf, c: "#ffffff", theme: 1, art: <Copy />, ask: "“How much homework is enough?”", who: "The coordinator answers" },
  { q: ["Meet the one", "at the door"], bg: K.blush, c: K.navy, theme: 3, art: <Teach />, ask: "“Who will teach him?”", who: "The teacher says it herself" },
  { q: ["The quiet", "child"], bg: K.sky, c: K.navy, film: true, theme: 0, art: <Quiet />, ask: "“He is quiet. Will you notice?”", who: "The counsellor answers" },
  { q: ["The night", "before exams"], bg: K.navy, c: "#ffffff", theme: 1, art: <Moon />, ask: "“How do I help before exams?”", who: "The exam in-charge answers" },
  { q: ["Dates you", "need"], bg: K.cream, c: K.navy, theme: 3, art: <Cal />, ask: "“When is the holiday?”", who: "The front office answers" },
];
/** A post in the school's look, 300 by 375. 0,0 is the top left corner. */
export const PostArt = memo(function PostArt({ i, id }: { i: number; id: string }) {
  const p = POSTS[i], light = p.c === "#ffffff";
  return <g><clipPath id={id}><rect width={300} height={375} rx={14} /></clipPath><g clipPath={`url(#${id})`}><rect width={300} height={375} fill={p.bg} /><rect y={318} width={300} height={57} fill={light ? "#000" : K.blue} opacity={0.07} /><Se x={24} y={58} size={34} c={p.c}>{p.q}</Se><G x={150} y={332} s={1.18}>{p.art}</G></g>{p.film && <G x={262} y={336}><Play /></G>}<G x={34} y={34} s={0}><Leaf /></G></g>;
});
/** Its frame with the mark, used when a post stands alone. */
export const Framed = ({ i, id }: { i: number; id: string }) => <g><rect x={-12} y={-12} width={324} height={455} rx={22} fill="#0a2b2a" opacity={0.1} transform="translate(0 10)" /><rect x={-12} y={-12} width={324} height={455} rx={22} fill="#fff" /><PostArt i={i} id={id} /><G x={28} y={405} s={0.36}><Leaf /></G><Se x={62} y={415} size={24}>Kachnar School</Se></g>;
