import { Bubble, C, Card, Fill, G, It, Note, Pencil, Ribbon, Step, Tick, Title, Txt } from "../kit/base";
import { blob, clamp, go, line, mix, pop, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Person, SKIN } from "../kit/people";
import { Book } from "../kit/register";
import { Camera, Clock, partsScene, weeksScene } from "../kit/shared";
import type { Scene } from "../kit/types";
import { Logo } from "../kit/logo";
import { Hi } from "../kit/base";
import { K, Leaf, Pattern, PostArt } from "./kachnar";
import { saath } from "../saath";

// ---------- Chandigarh: many small birds make a big one
const BIRD: P[] = [[-300, -70], [-190, -128], [-86, -96], [-14, -14], [60, -86], [186, -150], [318, -112], [214, -64], [120, 30], [150, 60], [232, 74], [150, 96], [74, 116], [-10, 170], [-120, 214], [-64, 130], [-70, 60], [-150, -14]];
const inside = (x: number, y: number) => { let r = false; for (let i = 0, j = BIRD.length - 1; i < BIRD.length; j = i++) { const [a, b] = BIRD[i], [c, d] = BIRD[j]; const cut = ((c - a) * (y - b)) / (d - b) + a; if ((b > y) !== (d > y) && cut > x) r = !r; } return r; };
const FLOCK: P[] = []; for (let y = -146; y < 210; y += 20) for (let x = -300 + ((Math.round((y + 146) / 20) % 2) * 14); x < 320; x += 28) if (inside(x, y)) FLOCK.push([x, y]);
const small = "M-19 -7C-11 -13 -4 -8 0 1C4 -8 12 -14 20 -9C11 -7 7 0 4 8C2 13 -4 14 -9 15C-5 11 -5 7 -5 4C-7 -2 -12 -6 -19 -7Z";
const flock: Scene = { id: "flock", bg: "#cfe5e6", steps: ["In Chandigarh, a school began with one idea: small ones, together, make something big.", "Today it runs from KG to Class 12. One clear idea can grow with a school."], draw: (n) => {
  const { t, b, bt, tall } = n, cx = tall ? 450 : b ? mix(1040, 1090, go(bt, 0, 1)) : 1040, cy = tall ? 1000 : 520, s = tall ? 1.22 : 1.42, z = b ? go(bt, 0, 1) : 0;
  return <g><Fill c="#cfe5e6" /><circle cx={cx + 40} cy={cy - 20} r={(tall ? 330 : 350) * mix(1, 1.12, z)} fill="#fff" opacity={0.6} />
    <G x={cx} y={cy + sway(t, 6, 8)} s={s * mix(1, 1.08, z)}>{FLOCK.map(([x, y], i) => { const k = go(t, 0.3 + ((i * 37) % 60) / 34, 1.5), a = (i * 2.4) % 6.28, d = 520 + ((i * 53) % 260), X = mix(Math.cos(a) * d - 120, x, k), Y = mix(Math.sin(a) * d * 0.7, y, k); return <g key={i} transform={`translate(${X.toFixed(1)} ${(Y + sway(t, 2.2, 2.2, i)).toFixed(1)}) rotate(${((i * 31) % 40) - 20}) scale(${(0.68 + ((i * 7) % 5) * 0.035).toFixed(2)})`} opacity={clamp(k * 2.2)}><path d={small} fill={[C.teal, C.deep, C.mid, "#d8513f"][i % 17 === 4 ? 3 : i % 3]} /></g>; })}</G>
    <Title n={n} lines={[["In Chandigarh,", "a school began", "with one idea:", "*small ones, together,*", "*make something big.*"], ["Today it runs from", "KG to Class 12.", "*One clear idea*", "*can grow with a school.*"]][b]} tall={[["In Chandigarh, a school", "began with one idea:", "*small ones, together,*", "*make something big.*"], ["Today it runs from", "KG to Class 12. *One clear*", "*idea can grow with*", "*a school.*"]][b]} y={b ? 300 : 260} ty={190} size={60} ts={66} />
    <Note n={n} y={842} ty={1580} c={C.deep} o={1}>{tall ? ["Strawberry Fields High School. Symbol by Itu Chaudhuri", "Design, not by us. We drew the idea our own way."] : "Strawberry Fields High School. Symbol by Itu Chaudhuri Design, not by us. We drew the idea our own way."}</Note>
  </g>;
} };

// ---------- 7. look back
const review: Scene = { id: "review", bg: C.mint, steps: ["At the month’s end, we sit down together.", "What parents ask this month starts the next one."], draw: (n) => {
  const { t, b, bt, tall } = n, k = b ? go(bt, 0.4, 1.1) : 0;
  const cols: [string, string][] = [["What parents saved", "We make more like this."], ["What nobody opened", "We say so, and change it."], ["What they asked", "We write it down."]];
  const at: P[] = tall ? [[70, 440], [470, 440], [70, 900]] : [[110, 270], [480, 270], [850, 270]], W = tall ? 370 : 340, H = tall ? 420 : 500;
  const q0: P = tall ? [255, 1050] : [1020, 508], q1: P = tall ? [660, 1090] : [1366, 520];
  return <g><Fill c={C.mint} />
    {cols.map(([h, f], i) => <G key={h} x={at[i][0]} y={at[i][1] + (1 - go(t, 0.3 + i * 0.35)) * 50} o={go(t, 0.3 + i * 0.35)}><rect y={8} width={W} height={H} rx={24} fill="#0a2b2a" opacity={0.08} /><rect width={W} height={H} rx={24} fill="#fff" /><Txt x={26} y={52} size={tall ? 30 : 28} w={800}>{h}</Txt><It x={26} y={H - 28} size={tall ? 34 : 33} c={C.mid}>{f}</It>
      {i < 2 && <G x={W / 2} y={tall ? 220 : 256} s={tall ? 0.62 : 0.76} r={i ? 3 : -2}><g opacity={i ? 0.45 : 1}><G x={-150} y={-187}><PostArt i={i ? 11 : 2} id={"rv" + i} /></G></g>{i === 0 && <G x={138} y={-178}><circle r={34} fill={C.teal} /><path d="M-11 -15H11V15L0 6L-11 15Z" fill="#fff" /></G>}</G>}
      {i === 2 && <g><G x={W / 2} y={tall ? 304 : 392} s={0.86}><Bubble w={330} h={62} fill={C.pale}><Txt a="middle" y={9} size={25} c={C.mid}>New uniform kab milegi?</Txt></Bubble></G></g>}
    </G>)}
    {b === 0 && <G x={tall ? 470 : 1210} y={tall ? 900 : 270} o={go(t, 1.5)}><rect width={tall ? 370 : 312} height={H} rx={24} fill="none" stroke={C.sage} strokeWidth={4} strokeDasharray="14 14" /><Txt x={26} y={52} size={tall ? 30 : 28} w={800} c={C.mid}>Next month</Txt></G>}
    <G x={tall ? 470 : 1210} y={tall ? 900 : 270} o={go(bt, 0.1) * (b ? 1 : 0)}><rect y={8} width={tall ? 370 : 312} height={H} rx={24} fill="#0a2b2a" opacity={0.08} /><rect width={tall ? 370 : 312} height={H} rx={24} fill={C.teal} /><Txt x={26} y={52} size={tall ? 30 : 28} w={800} c="#fff">Next month</Txt><Txt x={26} y={tall ? 92 : 90} size={24} c={C.mist}>Monday, the first post</Txt><G x={(tall ? 370 : 312) - 46} y={H - 46}><Tick k={pop(bt, 2)} s={1.3} /></G></G>
    <G x={mix(q0[0], q1[0], k)} y={mix(q0[1], q1[1], k) - Math.sin(k * Math.PI) * 90} s={pop(t, 1.4) * (tall ? 0.94 : mix(0.95, 0.86, k))}><Bubble w={324} h={150} fill={C.white} c={C.sage}><It a="middle" y={-14} size={37} c={C.ink}>“Bukhaar hai.</It><It a="middle" y={28} size={37} c={C.ink}>School bhejein?”</It></Bubble></G>
    <Step n={n} no={7} name="Look back" /><Title n={n} lines={[["At the month’s end, *we sit down together.*"], ["What parents ask now *starts the next month.*"]][b]} tall={[["At the month’s end,", "*we sit down together.*"], ["What parents ask now", "*starts the next month.*"]][b]} y={198} ty={270} size={62} ts={70} />
    <Note n={n} y={850} ty={1500}>{tall ? ["Examples. No promised numbers. You see what people", "saved, shared and asked, and what didn’t work."] : "Examples. We don’t promise numbers. You see what people saved, shared and asked, and what didn’t work."}</Note>
  </g>;
} };

// ---------- the page, some months later
const page: Scene = { id: "page", bg: K.navy, steps: ["Month by month, the questions get answered.", "A new parent opens your page. And already knows you."], draw: (n) => {
  const { t, b, bt, tall } = n, cols = tall ? 5 : 9, rows = tall ? 8 : 4, w = tall ? 208 : 200, h = tall ? 256 : 246, k = b ? go(bt, 0, 0.9) : 0;
  const seq = [0, 3, 2, 8, 12, 6, 5, 4, 10, 7, 9, 1, 13, 11];
  return <g><Fill c={K.navy} />
    <G x={tall ? -70 : -92} y={tall ? 400 : 250} o={mix(1, 0.34, k)}>{Array.from({ length: cols * rows }, (_, i) => { const c = i % cols, r = Math.floor(i / cols), p = seq[(c * 5 + r * 3) % 14], z = pop(t, 0.3 + (c + r * 2) * 0.16, 0.5); return <G key={i} x={c * w + w / 2} y={r * h + h / 2} s={z * (w - 14) / 300}><G x={-150} y={-187}>{p === 12 ? <g><rect width={300} height={375} rx={14} fill={K.pink} /><Pattern w={300} h={375} id={"pg" + i} c="#fff" o={0.22} step={74} /></g> : p === 13 ? <g><rect width={300} height={375} rx={14} fill={K.cream} /><G x={150} y={190} s={1.25}><Leaf /></G></g> : <PostArt i={p} id={"pw" + i} />}</G></G>; })}</G>
    {b === 1 && <g><G x={tall ? 450 : 1130} y={tall ? 1720 : 920} s={go(bt, 0.1) * (tall ? 2.5 : 2.2)}><Person hair="long" wear="kurti" top="#e6b04a" trim="#fbe8c4" skin={SKIN.a} eyes="down" tilt={-3} mouth="smile" /></G><G x={tall ? 640 : 1296} y={tall ? 1560 : 772} r={9} s={pop(bt, 0.5) * 1.1}><rect x={-78} y={-140} width={156} height={290} rx={24} fill={C.ink} /><circle cy={-112} r={9} fill="#3b5554" /><G y={20} s={0.5}><Leaf l="#3b5554" r="#54706e" vein={C.ink} /></G></G></g>}
    <rect x={-3000} y={-3000} width={9000} height={tall ? 3380 : 3226} fill={K.navy} /><Title n={n} dark ic={K.rose} lines={[["Month by month, *the questions get answered.*"], ["A new parent opens your page.", "*And already knows you.*"]][b]} tall={[["Month by month, *the*", "*questions get answered.*"], ["A new parent opens", "your page. *And already*", "*knows you.*"]][b]} y={b ? 120 : 160} ty={170} size={62} ts={70} />
    <rect x={-3000} y={tall ? 1622 : 852} width={9000} height={3000} fill={K.navy} opacity={b ? 0.6 : 1} /><Note n={n} c="#c9d5ee" y={884} ty={1666}>Samples by Saath, for a made-up school.</Note>
  </g>;
} };

// ---------- who does what, the first weeks, the beginning
const Talk = () => <g><G x={-34} y={-20} s={0.62}><Bubble w={190} h={110} fill={C.teal} /></G><G x={34} y={40} s={0.62}><Bubble w={190} h={110} fill={C.sage} tail="right" /></G></g>;
const Thumb = () => <g><rect x={-52} y={-86} width={104} height={176} rx={20} fill={C.ink} /><rect x={-43} y={-74} width={86} height={152} rx={12} fill="#fff" /><rect x={-30} y={-58} width={60} height={68} rx={8} fill={C.mint} /><rect x={-30} y={28} width={60} height={30} rx={15} fill={C.yes} /><path d="M-10 43L-3 50L11 36" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>;
const parts = partsScene({ id: "parts", steps: ["Your part is small.", "Ours is everything else."], lines: [["Your part *is small.*"], ["Ours is *everything else.*"]], tall: [["Your part", "*is small.*"], ["Ours is", "*everything else.*"]],
  yours: [{ name: ["One talk"], when: "an hour, to begin", art: <Talk /> }, { name: ["One filming visit"], when: "a morning you choose", art: <G y={-6} s={0.92}><Camera c="#8d3b4a" /></G> }, { name: ["Your yes"], when: "on your phone", art: <Thumb /> }],
  ours: ["Listening", "Brand look", "The month’s plan", "Scripts", "Filming", "Editing", "Design", "Hindi and English", "Captions", "Rule checks", "Posting", "Month-end review"], note: "Our suggestion. We agree it with you, in writing, before we start." });
const mini = { a: <Talk />, b: <G s={1.05}><Leaf /></G>, c: <g><rect x={-70} y={-66} width={140} height={132} rx={14} fill={C.mint} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-56 + (i % 4) * 29} y={-50 + Math.floor(i / 3) * 0 + Math.floor(i / 4) * 38} width={23} height={30} rx={4} fill={[K.pink, C.white, K.leaf, K.blue, K.sky, K.cream, K.pink, K.leaf, K.blush, K.blue, C.white, K.cream][i]} />)}</g>, d: <G s={0.42}><G x={-150} y={-187}><PostArt i={0} id="wk" /></G></G> };
const weeks = weeksScene({ id: "weeks", steps: ["The first four weeks. One step at a time."], lines: ["The first four weeks. *One step at a time.*"], tall: ["The first four weeks.", "*One step at a time.*"], weeks: [["Week 1", "We listen", mini.a], ["Week 2", "Your look", mini.b], ["Week 3", "Your plan", mini.c], ["Week 4", "First posts", mini.d]], note: ["Our suggestion. Nothing moves on until", "you say yes to the step before it."] });

const begin: Scene = { id: "begin", bg: C.deep, steps: ["Shall we start with the names?"], draw: (n) => {
  const { t, tall } = n, x = tall ? 450 : 1090, y = tall ? 1060 : 520;
  return <g><Fill c={C.deep} /><Ribbon n={n} a={C.teal} b={C.sage} />
    <G x={x} y={y} s={go(t, 0.2, 0.9) * (tall ? 1.04 : 1.02)} r={-2}><Book w={340} h={440} cover={C.dark} rule={64} top={92} right={<g><Hi w="saath" x={96} y={150} size={92} c={C.teal} o={go(t, 1.4)} /><It x={98} y={208} size={42} c={C.mid} o={go(t, 1.8)}>means with.</It></g>} left={<g><Txt x={92} y={58} size={26} c={C.mid}>First, who should we meet?</Txt>{[0, 1, 2, 3, 4].map((i) => <It key={i} x={34} y={146 + i * 64} size={36} c={C.grey}>{String(i + 1)}</It>)}</g>} /><G x={-236} y={-18} r={66} s={1.05}><G y={sway(t, 1.6, 5)}><Pencil c={C.yes} /></G></G></G>
    <Title n={n} dark lines={["Shall we start", "*with the names?*"]} y={330} ty={330} size={84} ts={96} />
    <G o={go(t, 1.6)}><Logo light x={tall ? 70 : 110} y={tall ? 130 : 690} w={tall ? 220 : 190} /><Txt x={tall ? 70 : 112} y={tall ? 1480 : 824} size={tall ? 40 : 28} w={700} c="#fff">{saath.whatsappShown}</Txt></G>
  </g>;
} };
export const D = { flock, review, page, parts, weeks, begin };
void [blob, line, Card, Clock];
