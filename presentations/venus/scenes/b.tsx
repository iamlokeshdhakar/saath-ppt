import type { ReactNode } from "react";
import { C, DAWN, Field, G, NIGHT, Pen, SANS, Sky, Star, Tick, Words, blend } from "../kit/base";
import { Adult } from "../kit/people";
import type { Look } from "../kit/people";
import { Building, Label, Phone, Roofs, Switch, Tree } from "../kit/things";
import { cards } from "../kit/cards";
import { STILL, clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import { Dadi, Doc, FACTS, FactStar, Ground, Links, Man, Note, Rings, Title, Us, Woman, seven } from "./a";
import type { Scene } from "./types";
import { Logo } from "../kit/logo";
import { saath } from "../saath";

// ---------- 9. how it is made
const Mini = ({ t, s = 1 }: { t: number; s?: number }) => <G s={s}><Rings t={t} s={0.42} /></G>;
const make: Scene = {
  id: "make", bg: C.night2, steps: ["You give us the fact.", "We light it. The same everywhere.", "The switch stays in your hand."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1540 : 830, on = b < 2 ? 1 : t >= STILL ? 1 : bt < 1.4 ? 0 : 1;
    const spots: [number, number][] = tall ? [[240, 560], [660, 560], [240, 1010], [660, 1010]] : [[590, 430], [850, 430], [1110, 430], [1370, 430]];
    return (
      <g>
        <Sky x={tall ? 450 : 800} y={base} colors={["#0f3049", "#123c5b", "#17496c", "#1c5880"]} r0={tall ? 480 : 420} step={210} /><Field t={t} tall={tall} n={50} h={tall ? 1400 : 700} o={0.7} /><Ground y={base} c={C.night} line="#1d4f72" />
        {b === 0 && <><G x={tall ? 220 : 480} y={base + 26} s={tall ? 1.4 : 1.62}><Doc look={0.8} r={[[66, -206], [tall ? 96 : 128, -240 + sway(t, 2.4, 4)]]} /></G><G x={tall ? 700 : 1130} y={base + 26} s={tall ? 1.4 : 1.62}><Us look={-0.8} mouth="big" l={[[-64, -206], [tall ? -92 : -122, -236 + sway(t, 2.4, 4, 1)]]} r={[[50, -186], [24, -164]]} /></G><G x={tall ? 460 : 806} y={(tall ? 980 : 372) + sway(t, 3, 9)} s={pop(t, 0.4) * 1.55}><FactStar id="phone" on={1} t={t} /></G></>}
        {b === 1 && <>
          <G x={tall ? 450 : 250} y={tall ? 1600 : base + 26} s={tall ? 0.94 : 1.5}><Us look={tall ? 0 : 0.8} mouth="smile" l={tall ? [[-60, -214], [-84, -268]] : [[-50, -186], [-40, -140]]} r={tall ? [[60, -214], [84, -268 + sway(t, 2, 4)]] : [[60, -214], [98, -258 + sway(t, 2, 4)]]} /></G>
          {spots.map(([x, y], i) => { const k = go(bt, 0.5 + i * 0.3, 0.7); return <G key={i} x={x} y={y + (1 - k) * 60} o={k}>
            {i === 0 && <Phone id="mk1" w={170} h={290} bg={C.paper}><rect x={-85} y={-145} width={170} height={100} fill="#cfe6d2" /><Pen d="M-85 -70L20 -145M-40 -45L85 -120" c={C.white} w={10} /><G y={-92} s={0.8}><path d="M0 30C-20 4 -24 -4 -24 -12A24 24 0 1 1 24 -12C24 -4 20 4 0 30Z" fill={C.coral} /></G><G y={40}><Mini t={t} s={0.56} /></G></Phone>}
            {i === 1 && <g><rect x={-112} y={-104} width={224} height={158} rx={10} fill={C.night0} stroke="#33566b" strokeWidth={5} /><rect x={-100} y={-92} width={200} height={134} fill={C.paper} /><rect x={-100} y={-92} width={200} height={22} fill={C.green} /><G y={-14}><Mini t={t} s={0.42} /></G><path d="M-136 60H136L122 76H-122Z" fill="#33566b" /></g>}
            {i === 2 && <g><rect x={-92} y={-130} width={184} height={250} rx={6} fill={C.white} /><rect x={-92} y={-130} width={184} height={40} rx={6} fill={C.glass} /><G y={14}><Mini t={t} s={0.66} /></G></g>}
            {i === 3 && <G r={-5}><rect x={-114} y={-74} width={228} height={148} rx={10} fill={C.star} /><G x={-48}><Mini t={t} s={0.5} /></G><rect x={18} y={-34} width={76} height={9} rx={4} fill={C.ink} opacity={0.7} /><rect x={18} y={-10} width={60} height={9} rx={4} fill={C.ink} opacity={0.4} /><rect x={18} y={14} width={70} height={9} rx={4} fill={C.ink} opacity={0.4} /></G>}
            <Label y={tall ? 204 : 206} size={28}>{["Google", "Your website", "Your wall", "Your visiting card"][i]}</Label></G>; })}</>}
        {b === 2 && <><G x={tall ? 640 : 1130} y={tall ? 640 : 370} o={on ? 1 : 0.35}><FactStar id="hours" on={on} s={2.1} t={t} /></G>
          <Pen d={tall ? "M640 750V930Q640 1010 600 1010H470" : "M1130 480V620Q1130 660 1080 660H870"} c={on ? C.star : "#33566b"} w={7} /><G x={tall ? 420 : 820} y={tall ? 1010 : 600}><Switch on={on} s={tall ? 1.6 : 1.7} /></G>
          <G x={tall ? 200 : 480} y={base + 26} s={tall ? 1.45 : 1.62}><Doc hair="bun" look={0.8} mouth="smile" r={[[66, -206], tall ? [116, -318] : [156, -148 - (on ? 6 : -4)]]} /></G></>}
        <Title n={n} lines={[["You give us the fact."], ["We light it. The same everywhere."], ["The switch stays in your hand."]][b]} tall={[["You give us", "the fact."], ["We light it. The", "same everywhere."], ["The switch stays", "in your hand."]][b]} y={128} />
        {b === 2 && <Note n={n} tall={["Nothing goes out without your yes."]}>Nothing goes out without your yes.</Note>}
      </g>
    );
  },
};

// ---------- 10. the night team
const TEAM: { l: string[]; k: Look; hold?: ReactNode }[] = [
  { l: ["Opens the gate"], k: { wear: "guard", top: "#4d86ad", trim: "#1f6ea6", hair: "cap", tash: true, skin: C.s2 } },
  { l: ["Sits at the desk"], k: { wear: "scrubs", top: C.green, hair: "bun", skin: C.s1, bindi: true } },
  { l: ["Keeps the", "floor clean"], k: { wear: "saree", top: C.star, low: C.coral, trim: C.coral, hair: "plait", skin: C.s2 } },
  { l: ["The doctor", "on duty"], k: { wear: "coat", top: C.glass, hair: "short", glasses: true, skin: C.s3 } },
];
const team: Scene = {
  id: "team", bg: NIGHT[0], steps: ["And who is awake tonight?", "Let families meet them in daylight."],
  draw: (n) => {
    const { t, b, bt, tall } = n, day = b ? smooth(bt, 0, 1.5) : 0, W = tall ? 350 : 310, H = tall ? 460 : 440, wall = blend("#4a6a80", "#f3f6f4", day);
    const at = (i: number): [number, number] => tall ? [240 + (i % 2) * 420, 620 + Math.floor(i / 2) * 592] : [254 + i * 364, 460];
    return (
      <g>
        <rect x={-3000} y={-3000} width={9000} height={9000} fill={blend("#0a2136", "#2f7fa6", day)} />{!b && <Field t={t} tall={tall} n={40} h={tall ? 320 : 170} />}
        <rect x={-3000} y={tall ? 340 : 196} width={9000} height={tall ? 1240 : 600} fill={wall} /><rect x={-3000} y={tall ? 340 : 196} width={9000} height={14} fill={blend("#33566b", "#c9d8dc", day)} /><rect x={-3000} y={tall ? 1566 : 782} width={9000} height={18} fill={C.green} /><rect x={-3000} y={tall ? 1584 : 800} width={9000} height={3000} fill={blend("#0d2a43", "#17496c", day)} />
        {TEAM.map((p, i) => { const [x, y] = at(i), k = b ? 1 : go(t, 0.5 + i * 0.6, 0.5), wv = b === 1; return <G key={i} x={x} y={y}>
          <rect x={-W / 2 - 14} y={-H / 2 - 14} width={W + 28} height={H + 28} fill={blend("#33566b", "#c9d8dc", day)} /><defs><clipPath id={"tw" + i}><rect x={-W / 2} y={-H / 2} width={W} height={H} /></clipPath></defs>
          <g clipPath={`url(#tw${i})`}><rect x={-W / 2} y={-H / 2} width={W} height={H} fill={blend("#0b2740", day > 0.5 ? "#bfe3f2" : "#ffd877", Math.max(k, day))} /><rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#bfe3f2" opacity={day} />
            {!b && <circle cy={-20} r={150 * k} fill={C.star2} opacity={0.6} />}
            <G o={0.12 + 0.88 * k} y={H / 2 + 150} s={1.42}><Adult {...p.k} mouth={wv ? "big" : "smile"} look={wv ? 0 : sway(t, 5, 0.6, i)} r={wv ? [[62, -204], [74, -258 + sway(t, 1.1, 8, i)]] : undefined} /></G></g>
          <Label y={H / 2 + 56} size={31} c={blend(C.paper, C.ink, day)}>{p.l}</Label></G>; })}
        {b === 0 ? <Title n={n} lines={["And who is awake tonight?"]} tall={["And who is", "awake tonight?"]} y={122} ty={170} /> : <Title n={n} lines={["Let families meet them in daylight."]} tall={["Let families meet", "them in daylight."]} y={122} ty={170} />}
        <Note n={n} tall={["Drawn by us. Real people only if they say yes."]}>Drawn by us. Real people appear only if they say yes.</Note>
      </g>
    );
  },
};

// ---------- 11. samples
const week: Scene = {
  id: "cards", bg: C.night2, steps: ["One small card a week."],
  draw: (n) => {
    const { t, tall } = n, p: [number, number, number][] = tall ? [[245, 640, -2], [655, 670, 2], [245, 1220, 2], [655, 1250, -2]] : [[245, 490, -2.5], [615, 510, 2], [985, 490, -1.5], [1355, 510, 2.5]];
    return (
      <g>
        <Sky x={tall ? 450 : 800} y={tall ? 1700 : 1000} colors={["#12395a", "#17496c", "#1c5880", "#22668f", "#2a78a0"]} r0={tall ? 480 : 340} step={tall ? 260 : 190} /><Field t={t} tall={tall} n={50} h={tall ? 1500 : 700} o={0.6} />
        {p.map(([x, y, r], i) => { const k = pop(t, 0.3 + i * 0.3); return <G key={i} x={x} y={y + (1 - k) * 110} r={r + sway(t, 5, 0.6, i)} s={k * (tall ? 1.28 : 1.16)}>{cards[i]("wk" + i, t)}</G>; })}
        <Title n={n} lines={["One small card a week."]} tall={["One small card", "a week."]} y={140} size={80} />
        <Note n={n} tall={["Samples by Saath. The hospital fills the blanks", "and confirms every word."]}>Samples by Saath. The hospital fills the blanks and confirms every word.</Note>
      </g>
    );
  },
};

// ---------- 12. the shooting star
const shoot: Scene = {
  id: "shooting", bg: NIGHT[0], steps: ["A shooting star gets the claps.", "Nobody finds the way by it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1430 : 760, loop = t >= STILL ? 0.62 : clamp(((t - 0.4) % 4) / 1.5), P = tall ? [[-60, 980], [840, 470]] : [[60, 520], [1420, 190]], x = mix(P[0][0], P[1][0], loop), y = mix(P[0][1], P[1][1], loop) - Math.sin(loop * Math.PI) * 90, a = Math.atan2(P[1][1] - P[0][1] - Math.cos(loop * Math.PI) * 280, P[1][0] - P[0][0]) * 57.3;
    const crowd: ReactNode[] = [<Man key="a" top={C.coral} />, <Woman key="b" />, <Us key="c" top={C.mint} hair="bob" />, <Dadi key="d" />, <Man key="e" top={C.glass2} />];
    return (
      <g>
        <Sky x={tall ? 450 : b ? 1180 : 800} y={base} colors={NIGHT} r0={420} step={260} /><Field t={t} tall={tall} n={90} h={tall ? 1200 : 620} /><Roofs c="#0f3049" y={base + 6} seed={2} />
        {b === 0 && <><G x={x} y={y} r={a} o={loop > 0.94 ? (1 - loop) * 16 : clamp(loop * 8)}><path d={`M0 -9L${tall ? -430 : -560} 0L0 9Z`} fill={C.star2} opacity={0.5} /><path d={`M0 -22L${tall ? -260 : -330} 0L0 22Z`} fill={C.coral} opacity={0.35} /><G r={-a + sway(t, 1, 30)}><Star t={t} s={0.6} glow={2} c={C.coral} /></G></G>
          {crowd.map((_, i) => { const px = tall ? 110 + i * 170 : 360 + i * 220, q = t >= STILL ? 0 : Math.abs(Math.sin(t * 7 + i)) * 10; const kk: Partial<Look> = { l: [[-52, -206], [-9 - q, -252]], r: [[52, -206], [9 + q, -252]], mouth: "big", look: 0.4 }; return <G key={i} x={px} y={base + (tall ? 170 : 116) + (i % 2) * 18} s={tall ? 1.05 : 1.08}>{i === 0 ? <Man top={C.coral} {...kk} /> : i === 1 ? <Woman {...kk} /> : i === 2 ? <Us top={C.mint} hair="bob" {...kk} /> : i === 3 ? <Dadi {...kk} /> : <Man top={C.glass2} trim={C.paper} {...kk} />}</G>; })}</>}
        <Ground y={base + (tall ? 170 : 122)} c={C.road} />
        {b === 1 && <><G x={tall ? 610 : 1180} y={base + (tall ? 172 : 124)} s={tall ? 0.62 : 0.72} o={go(bt, 0.1)}><Building lit={1} day={0} /></G><G x={tall ? 610 : 1180} y={tall ? 900 : 268} o={go(bt, 0.3)}><Star t={t} s={tall ? 1.3 : 1} glow={5} /></G>
          <Pen d={tall ? "M250 1570Q430 1590 600 1604" : "M440 846Q800 874 1090 886"} c={C.star} w={7} dash="4 20" o={0.9 * go(bt, 0.8)} />
          <G x={tall ? 200 : 330} y={base + (tall ? 196 : 124)} s={tall ? 0.96 : 1.06}><G x={-60}><Woman look={0.9} step={0.4} /></G><G x={50}><Man look={0.9} top={C.mint} step={0.6} r={[[60, -210], [94, -262 + sway(t, 2, 4)]]} /></G></G></>}
        {b === 0 ? <Title n={n} lines={["A shooting star gets the claps."]} tall={["A shooting star", "gets the claps."]} /> : <Title n={n} lines={["Nobody finds the way by it."]} tall={["Nobody finds", "the way by it."]} />}
      </g>
    );
  },
};

// ---------- 13. what we never hang
const OUT = [["A patient’s", "face"], ["Patient", "praise"], ["“Best", "hospital”"], ["Offers"], ["Promised", "results"]];
const dark: Scene = {
  id: "dark", bg: NIGHT[1], steps: ["Some stars we never hang."],
  draw: (n) => {
    const { t, tall } = n, base = tall ? 1590 : 846, p: [number, number][] = tall ? [[150, 570], [450, 650], [745, 560], [300, 970], [600, 1050]] : [[250, 420], [510, 520], [770, 400], [1030, 520], [1290, 410]];
    return (
      <g>
        <Sky x={tall ? 450 : 800} y={base} colors={["#0a2136", "#0d2a43", "#113550", "#15415f"]} r0={420} step={230} /><Ground y={base} c={C.road} />
        {p.map(([x, y], i) => { const drop = go(t, 0.2 + i * 0.18, 0.8); return <G key={i} x={x} y={-900} r={sway(t, 4.4, 1.1, i)}><Pen d={`M0 0V${900 + (y - 100) * drop}`} c="#4a6a80" w={4} /><G y={900 + y * drop}><path d={"M0 -136C14 -96 32 -80 72 -72C80 -32 96 -14 136 0C96 14 80 32 72 72C32 80 14 96 0 136C-14 96 -32 80 -72 72C-80 32 -96 14 -136 0C-96 -14 -80 -32 -72 -72C-32 -80 -14 -96 0 -136Z"} fill="#4a6a80" /><circle r={80} fill="#5f8096" /><Label y={OUT[i].length > 1 ? -4 : 10} size={28}>{OUT[i]}</Label><G x={76} y={-78} s={pop(t, 1 + i * 0.2)}><circle r={25} fill={C.coral} /><Pen d="M-9 -9L9 9M9 -9L-9 9" c={C.white} w={6} /></G></G></G>; })}
        <G x={tall ? 730 : 1500} y={base + 20} s={tall ? 1.02 : 1.02}><Us look={-0.8} l={[[-54, -190], [-30, -164]]} r={[[54, -190], [30, -164]]} front={<g><rect x={-46} y={-176} width={92} height={64} rx={5} fill="#a8683c" /><rect x={-50} y={-184} width={100} height={16} rx={4} fill="#8f5534" /><Label y={-134} size={17} c={C.paper}>not these</Label></g>} /></G>
        <Title n={n} lines={["Some stars we never hang."]} tall={["Some stars", "we never hang."]} />
        <Note n={n} tall={["Our reading of the NMC guidelines", "of 6 October 2026. Not legal advice."]}>Our reading of the NMC guidelines of 6 October 2026. Not legal advice.</Note>
      </g>
    );
  },
};

// ---------- 14. one month
const month: Scene = {
  id: "month", bg: C.star, steps: ["In one month, you get this.", "From you, three small things."],
  draw: (n) => {
    const { t, b, bt, tall } = n, col = tall ? [[240, 620], [240, 1000], [240, 1380]] : [[320, 420], [800, 420], [1280, 420]], ink = b ? C.paper : C.ink;
    const get: [ReactNode, string, string[]][] = [
      [(() => { const p = seven(0, 0, tall ? 0.4 : 0.52); return <g><Links p={p} c={C.ink} w={4} />{p.map(([x, y], i) => <G key={i} x={x} y={y} s={tall ? 0.34 : 0.4}><circle r={56} fill={C.night2} /><FactStar id={FACTS[i][0]} on={1} s={0.94} /></G>)}</g>; })(), "7 facts", ["the same on every page"]],
      [<g key="r"><Rings t={t} s={tall ? 0.52 : 0.62} /></g>, "1 clock", ["OPD and emergency,", "for screen and wall"]],
      [<g key="c">{[3, 2, 1, 0].map((i, q) => <G key={i} x={(q - 1.5) * (tall ? 34 : 46)} y={(q - 1.5) * 6} r={-9 + q * 6} s={tall ? 0.68 : 0.78}>{cards[i]("mn" + i)}</G>)}</g>, "4 small cards", ["one a week"]]];
    const give: [ReactNode, string, string[]][] = [
      [<G key="a" s={1.3}><FactStar id="hours" on={1} t={t} /></G>, "One hour", ["to give us the seven facts"]],
      [<g key="b">{[0, 1, 2].map((i) => <G key={i} x={(i - 1) * 78} y={i === 1 ? -12 : 10} s={0.98}><circle r={56} fill={[C.green, C.coral, C.glass][i]} /><G y={4} s={1}>{[<HeadA key="1" />, <HeadB key="2" />, <HeadC key="3" />][i]}</G></G>)}</g>, "Three people", ["who like the idea of", "being drawn"]],
      [<Tick key="c" r={92} />, "Your yes", ["on every single piece"]]];
    return (
      <g>
        {b === 0 ? <Sky x={tall ? 450 : 800} y={tall ? 850 : 420} colors={["#f7bf2b", "#ffd23f", "#ffdd6b", "#ffe894"]} r0={tall ? 460 : 400} step={tall ? 260 : 230} /> : <><Sky x={tall ? 450 : 800} y={tall ? 850 : 420} colors={["#0f6b58", "#127563", "#15806c", "#198a75"]} r0={tall ? 460 : 400} step={tall ? 260 : 230} /></>}
        {(b ? give : get).map(([d, h, s], i) => { const k = pop(b ? bt : t, 0.25 + i * 0.35); return <G key={b + "" + i} x={col[i][0]} y={col[i][1]}><G s={k}>{d}</G><G o={go(b ? bt : t, 0.5 + i * 0.35)}><Words x={tall ? 230 : 0} y={tall ? -8 : 262} size={tall ? 54 : 58} a={tall ? "start" : "middle"} c={ink}>{h}</Words><Label x={tall ? 230 : 0} y={tall ? 36 : 308} size={29} w={500} a={tall ? "start" : "middle"} c={ink}>{s}</Label></G></G>; })}
        {b === 0 ? <Title n={n} c={C.ink} lines={["In one month, you get this."]} tall={["In one month,", "you get this."]} y={128} /> : <Title n={n} lines={["From you, three small things."]} tall={["From you, three", "small things."]} y={128} />}
        <Note n={n} c={ink} tall={["A proposal. We change it with you."]}>A proposal. We change it with you.</Note>
      </g>
    );
  },
};
import { Head } from "../kit/people";
const HeadA = () => <Head hair="cap" trim="#1f6ea6" tash skin={C.s2} />, HeadB = () => <Head hair="bun" bindi skin={C.s1} />, HeadC = () => <Head hair="short" glasses skin={C.s3} />;

// ---------- 15. begin
const begin: Scene = {
  id: "begin", bg: DAWN[0], steps: ["Let’s light the first one."],
  draw: (n) => {
    const { t, tall } = n, base = tall ? 1330 : 742, cx = tall ? 450 : 1130;
    return (
      <g>
        <Sky x={cx} y={base} colors={["#17486b", "#1f587d", "#2f6d8f", "#4d8aa5", "#ffd9a6", "#ffc58f", "#fff0cf"]} r0={tall ? 340 : 330} step={tall ? 165 : 158} /><Roofs c="#5c93a6" y={base + 20} />
        <G x={cx} y={base} s={tall ? 0.98 : 0.86}><Building lit={1} day={0.9} /></G><G x={tall ? 40 : 700} y={base + 4} s={0.9}><Tree c="#1b957b" c2="#0f6b58" /></G><G x={tall ? 880 : 1560} y={base + 4} s={1.05}><Tree c="#1b957b" c2="#0f6b58" /></G><Ground y={base} c="#1f5f80" line="#6c9fb0" />
        <G x={tall ? 660 : cx} y={(tall ? 660 : 128) - (1 - go(t, 0.1, 1.6)) * -100}><Star t={t} s={(tall ? 1.15 : 0.98) * Math.max(0.02, go(t, 0.1, 1.2))} glow={4} c="#ffffff" gc="#ffffff" /></G>
        <G x={tall ? 200 : 250} y={tall ? 1570 : 850} s={tall ? 1 : 0.94}><Doc look={0.8} r={[[62, -204], [92, -236 + sway(t, 2.4, 4)]]} /></G><G x={tall ? 470 : 530} y={tall ? 1570 : 850} s={tall ? 1 : 0.94}><Us look={-0.8} mouth="big" l={[[-62, -204], [-92, -236 + sway(t, 2.4, 4, 1)]]} /></G><G x={tall ? 335 : 390} y={(tall ? 1292 : 590) + sway(t, 3, 6)} s={0.86 * pop(t, 0.8)}><FactStar id="phone" on={1} t={t} /></G>
        <Title n={n} lines={["Let’s light", "the first one."]} tall={["Let’s light", "the first one."]} y={170} size={92} ts={96} at={0.4} ty={210} />
        <Label x={tall ? 66 : 114} y={tall ? 420 : 346} size={tall ? 36 : 32} a="start" w={500} o={go(t, 1.3)}>{tall ? ["Which number should", "ring at night?"] : "Which number should ring at night?"}</Label>
        <G o={go(t, 1.8)}><Logo x={tall ? 66 : 1290} y={tall ? 1606 : 806} w={tall ? 140 : 112} light /><Words x={tall ? 836 : 1540} y={tall ? 1648 : 838} size={tall ? 32 : 25} font={SANS} w={700} a="end">{tall ? saath.whatsappShown : ""}</Words>{!tall && <Label x={1270} y={838} size={25} a="end">{saath.whatsappShown}</Label>}</G>
      </g>
    );
  },
};
export const partB: Scene[] = [make, team, week, shoot, dark, month, begin];
