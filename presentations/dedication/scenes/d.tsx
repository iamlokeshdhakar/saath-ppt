import { saath } from "../saath";
import { C, Cloud, Flower, G, Grass, Hin, Paint, Pen, SANS, Tree, Wall, Words } from "../kit/paint";
import { Lion, LionHead } from "../kit/lion";
import { Adult, Kid } from "../kit/people";
import { Brush, Chalk, Shelf, Tin, Wagon } from "../kit/things";
import { Logo } from "../kit/logo";
import { box, clamp, go, mix, oval, pop, smooth, sway } from "../kit/draw";
import { Bridge, Diya, Teacher } from "./b";
import { blink, Note, Title } from "./parts";
import type { Scene } from "./types";

// ---------- tape first
const rules = ["A parent says yes first", "Only our own songs and pictures", "Proof for every number", "No child is ever put to shame"];
const Strip = ({ x, y, w, k, children }: { x: number; y: number; w: number; k: number; children: string }) => k <= 0 ? null : <g><clipPath id={`t${Math.round(y)}`}><rect x={x - 10} y={y - 60} width={(w + 20) * k} height={120} /></clipPath><g clipPath={`url(#t${Math.round(y)})`}><Paint d={`M${x} ${y - 42}H${x + w}l-10 14 10 14 -10 14 10 14 -10 14 8 14H${x}l10 -14 -10 -14 10 -14 -10 -14 10 -14Z`} c={C.muzzle} w={6} /><Words x={x + 44} y={y + 14} size={w < 800 ? 41 : 46} c={C.ink}>{children}</Words></g>{k < 1 && <G x={x + (w + 10) * k} y={y}><Paint d={oval(0, 0, 50)} c={C.muzzle} w={7} /><Paint d={oval(0, 0, 24)} c={C.wood} w={6} /></G>}</g>;
const tape: Scene = {
  id: "tape", bg: C.sky, steps: ["Good painters put the tape first.", "These are our four tapes.", "From May 2027, the law asks for a parent’s yes."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1440 : 790, x = tall ? 60 : 480, w = tall ? 780 : 860, top = tall ? 520 : 260, gap = tall ? 150 : 122;
    return (
      <g>
        <Wall c={b === 2 ? C.cream : C.sky} light="#fff" dark={b === 2 ? C.wood : "#0b3550"} /><Paint d={box(-1500, y, 5000, 1500, 2)} c={C.grey} w={7} />
        {b < 2 && <>{rules.map((r, i) => <Strip key={r} x={x} y={top + i * gap} w={w} k={b === 0 ? (i === 0 ? smooth(t, 0.8, 1.6) : 0) : i === 0 ? 1 : smooth(bt, 0.2 + (i - 1) * 0.8, 0.9)}>{b === 0 ? "" : r}</Strip>)}
          <G x={tall ? 200 : 220} y={y + (tall ? 190 : 60)} s={tall ? 1.3 : 1.42}><Adult wear="overall" top={C.deep} low={C.deep} hair="cap" tash look={0.9} up={0.5} mouth="smile" r={[[84, -260], [130, -300]]} l={[[-60, -196], [-48, -146]]} /></G>
          <G x={tall ? 480 : 1420} y={y + (tall ? 150 : 50)} s={1.05}><Tin c={C.red} /><G x={110}><Tin c={C.sun} /></G></G></>}
        {b === 2 && <>
          <G x={tall ? 450 : 800} y={tall ? 830 : 470} r={-2}><Paint d={box(-230, -260, 460, 520, 8)} c={C.white} w={7} /><Words y={-186} size={44} a="middle" c={C.red}>{["May we show", "your child’s work?"]}</Words>{[["Artwork", 1], ["Voice", 1], ["Face", 0]].map(([s, v], i) => <G key={s} x={-150} y={-40 + i * 84}><Paint d={box(-26, -30, 54, 54, 6)} c={C.white} w={5} /><Words x={56} y={14} size={44} c={C.navy}>{String(s)}</Words>{v ? <Pen d="M-16 -4L-2 12L30 -34" c={C.leaf} w={12} k={go(bt, 0.8 + i * 0.4, 0.4)} /> : <Words x={200} y={14} size={36} c={C.red} o={go(bt, 1.9)}>not now</Words>}</G>)}</G>
          <G x={tall ? 190 : 330} y={y + (tall ? 120 : 54)} s={tall ? 1.25 : 1.4}><Adult wear="kurti" top={C.pink} trim={C.sun} low={C.plum} hair="plait" bindi look={0.8} mouth="smile" r={[[74, -214], [118, -260]]} /></G>
          <G x={tall ? 700 : 1270} y={y + (tall ? 120 : 54)} s={1.4}><Kid hair="bob" card look={-0.8} mouth="big" /></G></>}
        <Title n={n} lines={[tape.steps[b]]} size={b === 2 ? 62 : 82} tall={[["Good painters put", "the tape first."], ["These are our", "four tapes."], ["From May 2027, the", "law asks for a", "parent’s yes."]][b]} ty={b === 2 ? 150 : 200} ts={b === 2 ? 76 : 84} />
        {b === 2 && <Note n={n} lines={["We will ask from day one. Parents choose, and can change their mind. Digital Personal Data Protection Act and Rules. Not legal advice."]} tall={["We will ask from day one. Parents choose, and can change", "their mind. Digital Personal Data Protection Act", "and Rules. Not legal advice."]} y={880} ty={1685} />}
      </g>
    );
  },
};

// ---------- chalk, yes, paint
const chalkWagon = [box(-92, -130, 184, 100, 12), box(-104, -152, 208, 26, 10), box(-62, -108, 124, 54, 8), oval(-52, -22, 28), oval(52, -22, 28), "M-118 -34H-92M92 -34H118", "M-24 -222H26L-6 -164"];
const chalk: Scene = {
  id: "chalk", bg: C.slate, steps: ["First, we draw it in chalk.", "You and your teachers say yes.", "Only then, we paint."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1420 : 800, x = tall ? 450 : 800, by = tall ? 990 : 640, s = tall ? 2.3 : 1.8, k = b ? 1 : smooth(t, 0.5, 2.6), p = b === 2 ? smooth(bt, 0.4, 2) : 0, L = x - 125 * s, W = 250 * s;
    return (
      <g>
        <Wall c="#2f5f55" light="#fff" dark="#000" /><Paint d={box(-1500, y, 5000, 1500, 2)} c={C.wood} w={7} />
        <G x={x} y={by} s={s}>{chalkWagon.map((d, i) => <Chalk key={i} d={d} k={clamp(k * 7 - i)} w={4} />)}</G>
        {p > 0 && <><clipPath id="pt"><rect x={L - 20} y={0} width={(W + 40) * p} height={1700} /></clipPath><g clipPath="url(#pt)"><rect x={L - 20} y={by - 262 * s} width={W + 40} height={274 * s} fill={C.sky} /><path d={`M${L - 20} ${by - 6 * s}H${L + W + 20}V${by + 12 * s}H${L - 20}Z`} fill={C.grass} /><G x={x} y={by} s={s}><Wagon n="7" word="SEVEN" c={C.red} /></G></g></>}
        {p > 0 && p < 1 && <G x={L + W * p} y={by - 130 * s + Math.sin(bt * 11) * 130}><Brush c={C.sky} s={1.4} /></G>}
        {b === 0 && <G x={tall ? 720 : 1330} y={y + (tall ? 180 : 54)} s={tall ? 1.25 : 1.35}><Adult wear="shirt" top={C.white} low={C.navy} hair="short" look={-1} up={0.6} l={[[-86, -250], [-134, -284 + sway(t, 0.6, 7)]]} /></G>}
        {b >= 1 && <><G x={tall ? 190 : 300} y={y + (tall ? 180 : 54)} s={tall ? 1.25 : 1.35}><Teacher look={0.7} up={0.4} mouth="big" r={[[74, -240], [96, -296]]} /></G>
          <G x={tall ? 710 : 1330} y={y + (tall ? 180 : 54)} s={tall ? 1.25 : 1.35}><Adult wear="shirt" top={C.sky} low={C.navy} hair="short" look={-0.7} up={0.4} mouth="big" l={[[-74, -240], [-96, -296]]} /></G></>}
        {b === 1 && <G x={x} y={tall ? 700 : 480} s={pop(bt, 0.4)} r={-8}><Paint d={oval(0, 0, 118)} c={C.leaf} w={9} /><Hin h="yes" y={40} size={136} a="middle" ink={C.ink} /></G>}
        <Title n={n} lines={[chalk.steps[b]]} tall={[["First, we draw", "it in chalk."], ["You and your", "teachers say yes."], ["Only then,", "we paint."]][b]} />
      </g>
    );
  },
};

// ---------- a month
const month: Scene = {
  id: "month", bg: C.cream, steps: ["Two pictures a week.", "Four true days. Four to try at home."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cols = tall ? 2 : 4, cw = tall ? 300 : 290, ch = tall ? 236 : 236, gx = tall ? 60 : 44, gy = 34;
    const pics = [<g key={0}><Diya f={sway(t, 0.5, 0.08)} /></g>, <G key={1} y={70} s={0.62}><Wagon n="7" word="SEVEN" c={C.deep} /></G>, <G key={2} s={1}><Bridge w={250} h={190} /></G>, <G key={3} y={12} s={0.62}><LionHead mood="sleep" /></G>, <G key={4} y={78} s={0.62}><Kid hair="crop" card mouth="big" l={[[-60, -160], [-80, -210]]} r={[[60, -160], [80, -210]]} /></G>, <Words key={5} y={26} size={78} a="middle" ink={C.ink}>7 × 8</Words>, <G key={6} y={84} s={0.52}><Teacher mouth="big" /></G>, <G key={7} y={12} s={0.62}><LionHead mood="big" look={sway(t, 3, 1)} /></G>], bgs = [C.plum, C.sky, C.pale, C.navy, C.orange, C.leaf, C.sun, C.pink];
    const W = cols * cw + (cols - 1) * gx;
    return (
      <g>
        <Wall c={C.cream} light="#fff" dark={C.wood} />
        {pics.map((p, i) => { const row = Math.floor(i / cols), col = i % cols, x = (tall ? 900 : 1600) / 2 - W / 2 + cw / 2 + col * (cw + gx), y = (tall ? 480 : 316) + row * (ch + gy) + (tall && b ? 0 : 0), real = i % 2 === 0, k = pop(t, 0.3 + i * 0.22), lift = b ? go(bt, 0.3 + i * 0.05) : 0; return <G key={i} x={x} y={y} s={k}><Paint d={box(-cw / 2, -ch / 2, cw, ch, 10)} c={b ? (real ? C.red : C.leaf) : C.wood} w={7} /><clipPath id={`m${i}`}><rect x={-cw / 2 + 14} y={-ch / 2 + 14} width={cw - 28} height={ch - 28} /></clipPath><g clipPath={`url(#m${i})`}><rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} fill={bgs[i]} />{p}</g>{lift > 0 && <G x={cw / 2 - 26} y={-ch / 2 + 26} s={lift}><Paint d={oval(0, 0, 30)} c={real ? C.red : C.leaf} w={5} />{real ? <Pen d="M-12 2L-3 12L14 -10" c={C.white} w={8} /> : <Paint d="M-15 0L0 -15L15 0V14H-15Z" c={C.white} w={3} />}</G>}</G>; })}
        {b === 0 ? <Title n={n} lines={[month.steps[0]]} tall={["Two pictures", "a week."]} c={C.white} ty={150} /> : <Title n={n} lines={[month.steps[1]]} size={76} tall={["Four true days.", "Four to try at home."]} ts={76} ty={150} />}
        <Words x={tall ? 450 : 800} y={tall ? 1510 : 800} size={tall ? 44 : 44} a="middle" c={C.red} ink={C.white} lh={1.25} o={go(t, 2.2)}>{tall ? ["And one visit a month,", "about two hours."] : "And one visit a month, about two hours."}</Words>
        <Note n={n} lines={["Our suggestion. We can change it together."]} y={856} ty={1650} />
      </g>
    );
  },
};

// ---------- start with one wall
const begin: Scene = {
  id: "begin", bg: C.sky, steps: ["Let’s start with one wall.", "Show us around. We’ll bring the paint."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1300 : 760, k = b ? smooth(bt, 0.1, 1.3) : 0, x = tall ? 450 : 640;
    return (
      <g>
        <Wall /><Cloud x={tall ? 720 : 1340} y={tall ? 480 : 280} /><Tree x={tall ? 20 : 90} y={y + 10} s={1.25} /><Tree x={tall ? 890 : 1520} y={y + 10} s={1.35} /><Grass y={y - 10} h={52} />
        <G x={x} y={y + (tall ? 120 : 44)} s={tall ? 1.6 : 1.42}><Lion mood={b ? "big" : "smile"} blink={blink(t)} look={b ? 0.4 : 0.8} tilt={sway(t, 2.6, 3)} wag={sway(t, 1.2, 14)} l={[[-78, -172], [-60, -120]]} r={[[112, -196], [166 + (b ? sway(t, 0.9, 8) : 0), -262]]} /></G>
        <G x={(tall ? 250 : 420) + k * (tall ? 1100 : 1500)} y={tall ? 860 : 250}><Shelf w={tall ? 400 : 440} h={tall ? 470 : 480} rows={4} cols={4} /></G>
        <G x={tall ? 250 : 260} y={y + (tall ? 200 : 74)} s={tall ? 1.05 : 1.1} o={go(t, 0.6)}><Tin c={C.red} /><G x={-110}><Tin c={C.sun} /></G><G x={-52} y={24}><Tin c={C.grass} /></G></G>
        {!tall && b === 0 && <Flower x={960} y={y + 20} s={1.3} c={C.orange} />}
        {b === 1 && <G x={tall ? 450 : 1200} y={tall ? 1540 : 560} o={go(bt, 0.8)} s={mix(0.9, 1, go(bt, 0.8))}><Paint d={box(-260, -130, 520, tall ? 230 : 250, 18)} c={C.white} w={7} /><Logo w={230} x={-115} y={-98} /><Words y={54} size={34} font={SANS} w={700} a="middle" c={C.navy}>{saath.whatsappShown}</Words>{!tall && <Words y={94} size={22} font={SANS} w={500} a="middle" c={C.navy}>WhatsApp us, any day</Words>}</G>}
        {b === 0 ? <Title n={n} lines={[begin.steps[0]]} tall={["Let’s start with", "one wall."]} /> : <Title n={n} lines={[begin.steps[1]]} size={74} tall={["Show us around.", "We’ll bring", "the paint."]} />}
      </g>
    );
  },
};
export const partD = { tape, chalk, month, begin };
