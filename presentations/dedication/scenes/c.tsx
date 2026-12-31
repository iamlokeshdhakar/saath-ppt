import { C, Cloud, Flower, G, Grass, Paint, Pen, Tree, Wall, Words } from "../kit/paint";
import { Lion, LionHead } from "../kit/lion";
import { Adult, Kid } from "../kit/people";
import { Brush, Phone, Shutter, Tag, Tin, Wagon } from "../kit/things";
import { blob, box, go, mix, oval, pop, smooth, sway } from "../kit/draw";

import { Bridge, Diya } from "./b";
import { blink, Note, Title } from "./parts";
import type { Scene } from "./types";

// ---------- one coat fades
const coat: Scene = {
  id: "coat", bg: C.cream, steps: ["One coat of paint fades.", "A second coat, another day.", "The third time, it stays."],
  draw: (n) => {
    const { b, bt, tall } = n, lv = [0.2, 0.5, 1], from = b ? lv[b - 1] : 0, y = tall ? 1390 : 800, bx = tall ? 60 : 480, by = tall ? 560 : 190, bw = tall ? 780 : 860, bh = tall ? 420 : 380;
    const p = smooth(bt, 0.7, 1.7), fade = smooth(bt, 2.9, 1.6), done = b === 2 ? 1 : mix(1, b ? 0.66 : 0.3, fade), old = mix(from ? (b === 1 ? 0.3 : 0.66) : 0, 0, p), size = tall ? 138 : 158;
    const sum = (o: number) => <Words x={bx + bw / 2} y={by + bh / 2 + size * 0.36} size={size} a="middle" c={C.red} ink={C.ink} o={o}>7 × 8 = 56</Words>;
    const tip = { x: bx + bw * p, y: by + bh / 2 + Math.sin(bt * 12) * 90 * (p < 1 ? 1 : 0) }, days = ["Monday", "Wednesday", "Sunday"];
    return (
      <g>
        <Wall c={C.cream} light="#fff" dark={C.wood} /><Paint d={box(-1500, y - 30, 5000, 1500, 2)} c={C.grey} w={7} />
        <Paint d={box(bx, by, bw, bh, 10)} c={C.sky} w={8} /><clipPath id="coat-l"><rect x={bx} y={by} width={bw * p} height={bh} /></clipPath><clipPath id="coat-r"><rect x={bx + bw * p} y={by} width={bw * (1 - p) + 1} height={bh} /></clipPath>
        {old > 0 && <g clipPath="url(#coat-r)">{sum(old)}</g>}<g clipPath="url(#coat-l)">{sum(done)}</g>
        {days.map((d, i) => <G key={d} x={(tall ? 180 : 660) + i * (tall ? 270 : 250)} y={by + bh + (tall ? 80 : 70)} s={(tall ? 1.25 : 1.15) * (i === b ? mix(0.8, 1, pop(bt, 0.1)) : 1)} o={i <= b ? 1 : 0.35}><Tag x={0} y={0} c={i <= b ? C.sun : C.white}>{d}</Tag></G>)}
        <G x={tall ? 200 : 210} y={y + (tall ? 190 : 34)} s={tall ? 1.35 : 1.3}><Adult wear="overall" top={C.deep} low={C.deep} hair="cap" tash look={0.9} up={0.4} mouth={b === 2 && bt > 2.4 ? "big" : "smile"} r={[[86, -240], [134, -276]]} l={[[-60, -196], [-48, -146]]} /><G x={-48} y={-46} s={0.86}><Tin c={C.red} /></G></G>
        {p > 0 && p < 1 && <G x={tip.x} y={tip.y}><Brush c={C.red} s={1.15} r={35} /></G>}
        <G x={tall ? 660 : 1440} y={y + (tall ? 190 : 34)} s={1.5}><Kid hair="crop" card look={-1} up={0.8} mouth={b === 2 ? "big" : b === 0 && fade > 0.5 ? "flat" : "smile"} l={b === 2 ? [[-62, -160], [-70, -214]] : undefined} r={b === 2 ? [[62, -160], [70, -214 + sway(bt, 0.8, 6)]] : undefined} /></G>
        <Title n={n} lines={[coat.steps[b]]} tall={[["One coat of", "paint fades."], ["A second coat,", "another day."], ["The third time,", "it stays."]][b]} y={128} />
        <Note n={n} lines={["Coming back to a lesson after a day or more helps people remember it. Carnegie Mellon University."]} tall={["Coming back to a lesson after a day or more", "helps people remember it. Carnegie Mellon University."]} y={884} ty={1670} />
      </g>
    );
  },
};

// ---------- three small samples
const Plate = ({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: string }) => <G x={x} y={y} s={s}><Paint d={box(-62, -24, 124, 48, 5)} c={C.sun} w={5} /><Words y={13} size={36} a="middle" c={C.ink}>{children}</Words></G>;
const Auto = ({ s = 1 }: { s?: number }) => <G s={s}><Paint d="M-120 -30V-110Q-110 -190 -40 -196H60Q112 -190 124 -112L136 -30Z" c={C.leaf} w={7} /><Paint d="M-104 -112Q-96 -176 -34 -180H54Q96 -174 106 -112Z" c={C.sun} w={6} /><Paint d="M20 -112V-166H52Q82 -164 92 -112Z" c={C.pale} w={5} /><Paint d={box(-84, -166, 76, 126, 6)} c={C.ink} w={4} /><G x={-46} y={-52} s={0.42}><Kid hair="bob" top={C.red} mouth="big" /></G>{[-78, 90].map((x) => <g key={x}><Paint d={oval(x, -18, 28)} c={C.plum} w={7} /><Paint d={oval(x, -18, 9)} c={C.white} w={4} /></g>)}</G>;
const Bed = ({ look = 0 }: { look?: number }) => <g><Paint d={box(-170, -150, 26, 150, 6)} c={C.wood} /><Paint d={box(140, -110, 26, 110, 6)} c={C.wood} /><Paint d={box(-150, -84, 300, 60, 10)} c={C.white} /><Paint d={blob([[-146, -100], [-100, -128], [-46, -112], [-46, -86], [-140, -82]])} c={C.pale} w={5} /><G x={-88} y={-128} r={-16} s={1.05}><g><Paint d={oval(0, 0, 40, 40)} c={C.skin1} w={5} /><Paint d={blob([[-40, 6], [-42, -24], [0, -48], [42, -24], [40, 2], [16, -20], [-16, -18]])} c={C.hair} w={4} /><Pen d="M-22 6Q-14 12 -7 6M7 6Q14 12 22 6M-9 20Q0 27 9 20" w={4.5} /></g></G><Paint d="M-52 -86Q-20 -116 30 -112T150 -92V-40H-52Z" c={C.red} /><Pen d="M-30 -76H140M-34 -58H142" c={C.sun} w={6} /></g>;
const Picture = ({ i, t }: { i: number; t: number }) => i === 0 ? <g><rect x={-400} y={-400} width={800} height={800} fill={C.sky} /><rect x={-400} y={76} width={800} height={400} fill="#77706a" /><Pen d="M-300 112H300" c={C.white} w={7} dash="34 26" /><G x={sway(t, 3, 14)} y={92}><Auto s={0.72} /></G><Plate x={sway(t, 3, 14) + 8} y={64} s={0.62}>MP 7</Plate><Pen d={oval(sway(t, 3, 14) + 34, 64, 30)} c={C.red} w={7} /><Words y={-96} size={44} a="middle" ink={C.ink}>Find a 7</Words></g>
  : i === 1 ? <g><rect x={-400} y={-400} width={800} height={800} fill={C.plum} />{[["1", "Brush"], ["2", "Story"], ["3", "Sleep"]].map(([a, w], j) => <G key={a} x={-86} y={-88 + j * 74}><Paint d={oval(0, 0, 26)} c={[C.sun, C.orange, C.pink][j]} w={5} /><Words y={12} size={34} a="middle" c={C.ink}>{a}</Words><Words x={44} y={14} size={42} ink={C.ink}>{w}</Words></G>)}</g>
  : <g><rect x={-400} y={-400} width={800} height={800} fill={C.leaf} /><Words y={-74} size={42} a="middle" ink={C.ink}>{["Teach us", "one thing"]}</Words><G y={98} s={0.5}><LionHead mood="big" /></G></g>;
const home: Scene = {
  id: "home", bg: C.pale, steps: ["Find a 7 on the way home.", "Same three steps, every night.", "Older ones? Teach us one thing."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1430 : 790, px = tall ? 450 : 330, py = tall ? 640 : 470, night = b === 1 ? smooth(bt, 0.1, 0.8) : 0, warm = b === 2 ? smooth(bt, 0.1, 0.8) : 0, X = tall ? 450 : 1060;
    return (
      <g>
        <Wall c={C.pale} light="#fff" />{b === 1 && <rect x={-3000} y={-3000} width={9000} height={9000} fill={C.plum} opacity={night} />}{b === 2 && <rect x={-3000} y={-3000} width={9000} height={9000} fill={C.cream} opacity={warm} />}
        {b === 0 && <><Tree x={tall ? 60 : 640} y={y - 60} s={1.05} /><Tree x={tall ? 850 : 1540} y={y - 60} s={1.2} /><Grass y={y - 80} h={34} /><rect x={-1500} y={y - 40} width={5000} height={1600} fill="#77706a" /><Pen d={`M-1500 ${y - 40}H3500`} w={7} /><Pen d={`M-1500 ${y + (tall ? 110 : 60)}H3500`} c={C.white} w={8} dash="60 44" />
          <G x={X + (t > 900 ? 0 : (1 - go(bt, 0.3, 1.6)) * 900)} y={y + (tall ? 60 : 18) + sway(t, 0.3, 1.5)} s={tall ? 1.25 : 1.35}><Auto /></G><G o={go(bt, 1.6)}><Plate x={X + (tall ? 10 : 12)} y={y - (tall ? 20 : 44)}>MP 7</Plate></G>
          <Pen d={oval(X + (tall ? 58 : 60), y - (tall ? 20 : 44), 40)} c={C.red} w={9} k={go(bt, 2.1, 0.6)} />
          <G x={X + (tall ? 260 : 340)} y={y + (tall ? 200 : 60)} s={1.35} o={go(bt, 1.2)}><Kid hair="crop" bag={C.red} look={-1} mouth="big" up={0.2} l={[[-60, -146], [-98, -166]]} /></G></>}
        {b === 1 && <G o={night}><Paint d={box(-1500, y, 5000, 1600, 2)} c={C.wood} w={7} /><G x={tall ? 720 : 1440} y={tall ? 1060 : 300} s={0.9}><Paint d="M8 -50A50 50 0 1 0 46 22A44 44 0 0 1 8 -50Z" c={C.muzzle} w={6} /></G>
          <G x={tall ? 560 : 1110} y={y + (tall ? 130 : 40)} s={tall ? 1.55 : 1.55}><Bed /></G><G x={tall ? 160 : 700} y={y + (tall ? 170 : 40)} s={tall ? 1.2 : 1.3}><Adult wear="saree" top={C.leaf} low={C.sun} trim={C.leaf} hair="bun" bindi glasses look={0.9} up={-0.6} mouth="big" l={[[-46, -190], [-6, -176]]} r={[[60, -196], [30, -172]]} /><G x={14} y={-188}><Paint d="M0 0Q-26 -14 -50 -4V-52Q-26 -60 0 -46Q26 -60 50 -52V-4Q26 -14 0 0Z" c={C.red} w={5} /><Pen d="M0 -46V0" w={4} /></G></G></G>}
        {b === 2 && <G o={warm}><Paint d={box(-1500, y, 5000, 1600, 2)} c={C.wood} w={7} />
          <G x={tall ? 200 : 800} y={y + (tall ? 170 : 44)} s={tall ? 1.35 : 1.42}><Adult wear="shirt" top={C.sky} low={C.navy} hair="short" glasses tash look={0.8} mouth="o" /></G>
          <G x={tall ? 650 : 1290} y={y + (tall ? 170 : 44)} s={tall ? 1.3 : 1.38}><Adult wear="kurti" top={C.sun} trim={C.red} low={C.red} hair="plait" look={-0.8} mouth="big" l={[[-64, -200], [-104, -232 + sway(t, 1.1, 5)]]} r={[[54, -196], [30, -170]]} /></G>
          <G x={tall ? 425 : 1045} y={y - (tall ? 200 : 250)} s={pop(bt, 0.7)}><Paint d={box(-92, -66, 184, 132, 6)} c={C.slate} w={7} /><Pen d="M-50 34L0 -36L50 34ZM0 -36V34" c={C.white} w={5} k={go(bt, 1.1, 1)} /></G></G>}
        <G x={px} y={py} s={tall ? 1 : 1.12} o={tall ? 1 : 1}><Phone w={tall ? 330 : 310} h={tall ? 400 : 420} bg={C.white}><clipPath id="home-s"><rect x={tall ? -165 : -155} y={tall ? -200 : -210} width={tall ? 330 : 310} height={tall ? 400 : 420} rx={14} /></clipPath><g clipPath="url(#home-s)">{[b - 1, b].map((i) => i < 0 ? null : <G key={i} x={(i === b ? 1 - (b ? smooth(bt, 0, 0.6) : 1) : -smooth(bt, 0, 0.6)) * 340}><Picture i={i} t={t} /></G>)}<G y={tall ? 172 : 180}><Tag x={0} y={0} s={0.82} c={C.white}>Sample by Saath</Tag></G></g></Phone></G>
        <Title n={n} lines={[home.steps[b]]} tall={[["Find a 7 on", "the way home."], ["Same three steps,", "every night."], ["Older ones? Teach", "us one thing."]][b]} x={900} y={118} size={76} ty={170} />
        {b === 1 && <Note n={n} c={C.white} lines={["Small, steady routines help young children know what comes next. CDC."]} tall={["Small, steady routines help young children", "know what comes next. CDC."]} x={900} y={884} ty={1670} />}
        {b !== 1 && <Note n={n} c={C.white} lines={["Your teachers have the last word on every tip."]} x={900} y={884} ty={1670} />}
      </g>
    );
  },
};

// ---------- ten shutters
const hand = (c: string, x: number, y: number, r: number) => <G key={x} x={x} y={y} r={r}><path d={blob([[-20, 10], [-24, -14], [-30, -44], [-20, -46], [-14, -20], [-10, -58], [0, -58], [0, -22], [10, -54], [18, -50], [14, -16], [30, -26], [34, -16], [20, 14], [2, 26]])} fill={c} /></G>;
const Thing = ({ i, t }: { i: number; t: number }) => {
  const bg = [C.plum, C.sky, C.cream, C.white, C.grass, C.pink, C.slate, C.pale, C.orange, C.pale][i];
  return <g><rect width={210} height={230} fill={bg} /><G x={105} y={120}>{[
    <Diya key={0} f={sway(t, 0.5, 0.1)} />,
    <g key={1}><Pen d={oval(0, 6, 62, 76)} c={C.ink} w={20} /><Pen d={oval(0, 6, 62, 76)} c={C.red} w={10} /><G y={96} s={0.62}><Kid hair="crop" walk={t < 900 ? t * 5 : 1} mouth="big" /></G></g>,
    <g key={2}>{[-40, 0, 40].map((r) => <G key={r} r={r} y={40}><Paint d="M0 0Q-30 -44 0 -104Q30 -44 0 0Z" c={r ? C.leaf : C.orange} w={5} /><Pen d="M0 0V-80" w={4} /></G>)}<Pen d="M0 40V78" w={9} c={C.bark} /></g>,
    <g key={3}>{hand(C.red, -40, 20, -14)}{hand(C.deep, 44, -16, 12)}{hand(C.sun, 10, 74, 4)}</g>,
    <g key={4}><Paint d={box(-66, -76, 132, 158, 4)} c={C.white} w={6} /><path d="M-50 -58H50V-40H-50Z" fill={C.ink} /><path d={box(-50, -26, 46, 46, 2)} fill={C.grey} /><Pen d="M10 -20H50M10 -2H50M10 16H50M-50 40H50M-50 58H30" w={5} /></g>,
    <g key={5}><G y={82} s={0.86}><Pen d="M-50 -10Q0 -34 50 -10" w={30} /><Pen d="M-50 -10Q0 -34 50 -10" w={20} c={C.navy} /><Paint d={blob([[-34, -100], [0, -108], [34, -100], [30, -30], [-30, -30]])} c={C.white} w={5} /><Pen d="M-30 -94L-62 -54L-46 -22M30 -94L62 -54L46 -22" w={20} /><Pen d="M-30 -94L-62 -54L-46 -22M30 -94L62 -54L46 -22" w={11} c={C.skin1} /><G y={-140}><Paint d={oval(0, 0, 36, 38)} c={C.skin1} w={5} /><Paint d={blob([[-37, 0], [-38, -26], [0, -46], [38, -26], [37, 0], [14, -20], [-14, -20]])} c={C.hair} w={4} /><Pen d="M-20 4Q-13 10 -7 4M7 4Q13 10 20 4M-8 18Q0 24 8 18" w={4} /></G></G></g>,
    <g key={6}><Words y={-20} size={52} a="middle">9 × 6</Words><Words y={52} size={66} a="middle" c={C.sun}>= 54</Words></g>,
    <g key={7}><Paint d="M-78 84L-26 -24H26L78 84Z" c={C.wood} w={6} /><Paint d={blob([[-26, -24], [0, -14], [26, -24], [40, 16], [14, 4], [-4, 30], [-20, 2], [-40, 14]])} c={C.red} w={5} />{[0, 1, 2].map((k) => { const q = t > 900 ? 0.5 : (t * 0.6 + k / 3) % 1; return <path key={k} d={oval((k - 1) * 28 * q, -30 - q * 64, 9)} fill={k % 2 ? C.sun : C.red} opacity={1 - q * 0.6} />; })}</g>,
    <g key={8}><Paint d={box(-70, -70, 140, 100, 8)} c={C.navy} w={6} /><rect x={-56} y={-56} width={112} height={72} fill={C.sky} /><Words y={-4} size={40} a="middle" ink={C.ink}>Hello</Words><Paint d="M-22 30H22L30 60H-30Z" c={C.grey} w={5} /><Paint d={box(-64, 64, 128, 22, 5)} c={C.white} w={5} /></g>,
    <G key={9} s={0.82}><Bridge w={250} h={280} /></G>,
  ][i]}</G></g>;
};
const word = "DEDICATION";
const days: Scene = {
  id: "days", bg: C.sun, steps: ["Dedication is a big word.", "Small moments show it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cols = tall ? 3 : 5, w = 210, h = 230, gx = tall ? 58 : 52, gy = tall ? 78 : 66, s = tall ? 1.02 : 1;
    return (
      <g>
        <Wall c={C.sun} dark={C.orange} /><Paint d={box(-1500, tall ? 1600 : 806, 5000, 1500, 2)} c={C.grey} w={7} />
        {[...word].map((L, i) => { const last = tall && i === 9, x = last ? 1 : i % cols, y = Math.floor(i / cols), k = b ? smooth(bt, 0.3 + i * 0.22, 0.8) : 0, W = cols * w + (cols - 1) * gx, X = (tall ? 900 : 1600) / 2 - (W * s) / 2 + x * (w + gx) * s, Y = (tall ? 390 : 222) + y * (h + gy) * s; return <G key={i} x={X} y={Y} s={s}><Shutter id={`d${i}`} w={w} h={h} up={k} c={[C.sky, C.red, C.leaf, C.deep, C.orange][i % 5]} inside={<Thing i={i} t={t} />}><Words x={w / 2} y={172} size={150} a="middle" ink={C.ink} o={b ? 1 : go(t, 0.3 + i * 0.07)}>{L}</Words></Shutter></G>; })}
        <Title n={n} lines={[days.steps[b]]} tall={[["Dedication is", "a big word."], ["Small moments", "show it."]][b]} ty={150} />
        {b === 1 && <Note n={n} lines={["Ten true moments from your own films and posts. The drawings are ours."]} tall={["Ten true moments from your own films and posts.", "The drawings are ours."]} y={866} ty={1670} />}
      </g>
    );
  },
};

// ---------- a lion that speaks
const Card = ({ x, y, c, s = 1, r = 0, k = 1, children, words }: { x: number; y: number; c: string; s?: number; r?: number; k?: number; children?: React.ReactNode; words: string }) => <G x={x} y={y} s={s * k} r={r}><Paint d={box(-130, -160, 260, 320, 12)} c={C.white} w={7} /><path d={box(-114, -144, 228, 226, 6)} fill={c} /><clipPath id={`c${words.length}${x}`}><rect x={-114} y={-144} width={228} height={226} /></clipPath><g clipPath={`url(#c${words.length}${x})`}>{children}</g><Words y={130} size={36} a="middle" c={C.red}>{words}</Words></G>;
const lion: Scene = {
  id: "lion", bg: C.sky, steps: ["What if your lion said hello?", "One lion, one style. Parents know it’s you."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1380 : 780, out = smooth(t, 0.6, 1.1), wave = sway(t, 0.9, 14), up = b === 0;
    const cards = [<Card key={0} x={0} y={0} c={C.sky} words="Find a 7"><G y={84} s={0.8} x={-20}><Wagon n="7" c={C.red} /></G><G x={70} y={66} s={0.5}><LionHead mood="big" look={-1} /></G></Card>, <Card key={1} x={0} y={1} c={C.plum} words="Story time"><G y={48} s={0.7} x={-14}><LionHead mood="sleep" /></G><G x={76} y={-96} s={0.5}><Paint d="M8 -50A50 50 0 1 0 46 22A44 44 0 0 1 8 -50Z" c={C.muzzle} w={6} /></G></Card>, <Card key={2} x={0} y={2} c={C.slate} words="Teach us"><Words x={-34} y={-72} size={50} a="middle">7 × 8</Words><G y={62} s={0.6} x={34}><LionHead mood="o" look={-1} up={1} /></G></Card>, <Card key={3} x={0} y={3} c={C.orange} words="We’re open"><G y={30} s={0.62}><LionHead mood="big" /></G><G x={-78} y={86} s={0.6}><Flower c={C.pink} /></G><G x={80} y={86} s={0.6}><Flower c={C.white} /></G></Card>];
    return (
      <g>
        <Wall /><Tree x={tall ? 40 : 120} y={y + 10} s={1.35} /><Tree x={tall ? 880 : 1500} y={y + 10} s={1.25} /><Cloud x={tall ? 160 : 420} y={tall ? 520 : 290} s={0.9} /><Grass y={y - 10} h={50} />
        {up ? <><G x={tall ? 450 : 800} y={mix(y - 60, y + (tall ? 190 : 80), out)} s={mix(1, tall ? 1.7 : 1.42, out)}><Lion mood="big" blink={blink(t)} tilt={sway(t, 2.2, 3)} wag={sway(t, 1.1, 14)} r={[[112, -196], [166 + wave * 0.6, -262 + Math.abs(wave) * 0.4]]} l={[[-78, -172], [-58, -120]]} /></G>
          {[[-1, "plaits"], [1, "crop"]].map(([s, h]) => <G key={s} x={(tall ? 450 : 800) + Number(s) * (tall ? 310 : 430)} y={y + (tall ? 230 : 84)} s={1.35} o={go(t, 1.2)}><Kid hair={h as "crop"} card look={-Number(s)} up={0.8} mouth="big" l={s === 1 ? [[-60, -160], [-88, -204]] : undefined} r={s === -1 ? [[60, -160], [88, -204]] : undefined} /></G>)}</> :
          <>{cards.map((c, i) => <G key={i} x={tall ? 250 + (i % 2) * 400 : 250 + i * 366} y={tall ? 640 + Math.floor(i / 2) * 430 : 490} s={(tall ? 1.18 : 1.16) * pop(bt, 0.4 + i * 0.25)} r={[-3, 2, -2, 3][i] + sway(t, 3.4, 0.8, i)}>{c}</G>)}</>}
        <Title n={n} lines={[lion.steps[b]]} size={b ? 72 : 82} tall={[["What if your", "lion said hello?"], ["One lion, one style.", "Parents know it’s you."]][b]} ts={b ? 74 : 84} />
        {b === 1 && <Note n={n} lines={["Samples by Saath."]} y={860} ty={1620} />}
      </g>
    );
  },
};
export const partC = { coat, home, days, lion };
