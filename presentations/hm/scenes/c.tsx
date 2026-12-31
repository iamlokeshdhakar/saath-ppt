import type { ReactNode } from "react";
import { Block, C, Floor, G, Hindi, HindiBlock, Words, hindi } from "../kit/wood";
import type { Hin } from "../kit/wood";
import { At } from "../kit/people";
import { Logo } from "../kit/logo";
import { box, cube, drop, go, half, hop, mix, oval, peg, poly, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Curve, Gate, House, Note, Phone, Tick, Title, wide } from "./parts";
import { Cloud, Roti, Tiffin } from "./b";
import { saath } from "../saath";

// ---------- one family of posts. Each wears the school's arch, and each begins with हम
type Post = { bg: string; k: Hin; say: string[]; art: (t: number) => ReactNode };
export const POSTS: Post[] = [
  { bg: "#ffe3a6", k: "s1", say: ["First I do. Then we do.", "Then you do."], art: () => <><G y={56} s={0.62}><Tiffin open={1} /></G></> },
  { bg: "#bfe0f8", k: "s2", say: ["“We speak Hindi", "at home. Is it ok?”"], art: (t) => <><G x={-46} y={62} s={0.72}><At x={0} y={0} hair="bob" wear="saree" top={C.pink} trim={C.red} skin={1} look={0.6} /></G><G x={58} y={-56 + sway(t, 2.6, 4)} s={0.8}><Cloud /></G></> },
  { bg: "#bfe6cb", k: "s3", say: ["We voted. Meet the", "cabinet we chose."], art: (t) => <><G x={-58} y={62} s={0.74}><At x={0} y={0} hair="plaits" skin={2} mouth="big" look={0.6} r={[[40, -84], [70, -112 + sway(t, 1.4, 3)]]} /></G><G x={52} y={62}><Block d={cube(116, 78, 9)} c={C.red} dep={18} /><path d={box(-26, -84, 52, 8, 4)} fill="#7d1d12" transform="translate(6 -1)" /><Words y={-30} a="middle" size={28} c={C.white}>VOTE</Words></G><G x={10} y={-54 + sway(t, 1.4, 3)} r={-14}><Block d={box(-19, -23, 38, 46, 4)} c={C.paper} dep={5} /><path d="M-9 0l6 7 12 -14" stroke={C.green} strokeWidth={5} fill="none" /></G></> },
  { bg: "#ffcdb8", k: "s4", say: ["Tonight: one roti, four", "parts. Eat one. What’s left?"], art: () => <G y={-14} s={0.72}><path d={oval(0, 0, 118, 118)} fill={C.white} /><Roti gone={0.8} /></G> },
];
/** One post: 340 wide, 420 high, centre at 0,0. The arch is the frame. */
export const Card = ({ i, t }: { i: number; t: number }) => {
  const p = POSTS[i];
  return (
    <g>
      <Block d={box(-170, -210, 340, 420, 14)} c={C.blue} dep={12} />
      <path d="M-148 82V-42A148 148 0 0 1 148 -42V82Z" fill={p.bg} />
      <G y={-10}>{p.art(t)}</G>
      <path d={box(-170, 78, 340, 132, 14)} fill={C.navy} />
      <Hindi k={p.k} y={122} size={hindi(p.k, 40) > 240 ? 36 : 42} a="middle" c={C.yellow} />
      <Words y={158} size={24} w={500} a="middle" lh={1.22} c={C.white}>{p.say}</Words>
      <Words x={-150} y={-176} size={22} c={C.white}>HM</Words>
    </g>
  );
};
const series: Scene = {
  id: "series", bg: "#fdf0d8", steps: ["So, four small series. Each one begins with हम.", "Your own arch is the frame. Every time."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? smooth(bt, 0.1, 1.1) : 0, ph = tall ? { x: 450, y: 960, s: 1.72 } : { x: 1130, y: 460, s: 1.42 };
    const big: P[] = [0, 1, 2, 3].map((i) => (tall ? [246 + (i % 2) * 408, 668 + Math.floor(i / 2) * 490] : [236 + i * 376, 516]) as P), bs = tall ? 1 : 0.98;
    const small: P[] = [0, 1, 2, 3].map((i) => [ph.x + (i % 2 ? 72 : -72) * ph.s, ph.y + (-70 + Math.floor(i / 2) * 176) * ph.s] as P), ss = 0.405 * ph.s;
    const mean = ["How we teach", "Ask us", "Our people", "We, at home"];
    return (
      <g>
        <Floor y={wide(n, 800, 1500)} c="#f3dcae" />
        {b > 0 && <G {...ph} o={go(bt, 0.1)}><Phone w={300} h={490}><G y={-196}><circle cx={-112} r={26} fill={C.blue} /><path d="M-126 14V-2A14 14 0 0 1 -98 -2V14" stroke={C.white} strokeWidth={6} fill="none" /><path d={box(-72, -18, 130, 15, 8)} fill="#dfe5f3" /><path d={box(-72, 6, 180, 12, 6)} fill="#eaeef8" /></G></Phone></G>}
        {big.map(([x, y], i) => { const d = b ? 0 : drop(t, 0.3 + i * 0.25, 900); return d >= 900 ? null : <G key={i} x={mix(x, small[i][0], k)} y={mix(y, small[i][1], k) + d} s={mix(bs, ss, k)}><Card i={i} t={b ? 900 : t} />{b === 0 && <Words y={wide(n, 262, 250)} a="middle" size={28} w={500} c={C.navy} o={go(t, 1.4 + i * 0.2)}>{`“${mean[i]}”`}</Words>}</G>; })}
        {b === 0 ? <><Title n={n} lines={["Four small series. Each begins with"]} tall={["Four small series.", "Each begins with"]} y={176} size={72} ts={80} ty={190} /><G x={wide(n, 1440, 450)} y={wide(n, 184, 400)} o={go(bt, 0.9)}><Hindi k="hum" size={wide(n, 112, 130)} c={C.red} a={wide(n, "middle", "middle") as "middle"} /></G></>
          : <><Title n={n} at={0.9} lines={["Your own arch", "is the frame.", "Every time."]} tall={["Your own arch is", "the frame. Every time."]} y={320} size={88} ts={80} ty={230} /></>}
        <Note n={n} lines={["Samples by Saath. Not posted anywhere."]} ty={1640} />
      </g>
    );
  },
};

// ---------- what already works on their page
const Wave = ({ t }: { t: number }) => <g stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round">{[0, 1, 2].map((q) => <path key={q} d={`M${q * 20} ${-14 - q * 11}Q${16 + q * 24} 0 ${q * 20} ${14 + q * 11}`} opacity={t >= 900 ? 1 : 0.35 + 0.65 * Math.max(0, Math.sin(t * 5 - q))} />)}</g>;
const spoke: Scene = {
  id: "spoke", bg: "#d4e6ff", steps: ["In September, your drawn teacher spoke. People answered.", "Under most films, only hashtags. Let हम say one line."],
  draw: (n) => {
    const { t, b, bt, tall } = n, px = wide(n, 1120, 450), py = wide(n, 450, 900), ps = wide(n, 1.06, 1.24), swap = b ? smooth(bt, 1.5, 0.5) : 0;
    return (
      <g>
        <Floor y={wide(n, 800, 1450)} c="#a9c8f3" />
        <G x={px} y={py} s={ps}>
          <Phone w={330} h={540} screen={b ? "#ffe3a6" : "#cdebd6"}>
            {b === 0 ? <><G y={150} s={1.3}><At x={-14} y={0} hair="bun" wear="saree" top={C.red} trim={C.yellow} skin={1} glasses mouth={t >= 900 || Math.sin(t * 9) > -0.2 ? "big" : "smile"} look={0.3} r={[[40, -110], [66, -150 + sway(t, 0.9, 7)]]} /></G><G x={92} y={-114} s={1.1}><Wave t={t} /></G></>
              : <><G y={110} s={0.98}><At x={-92} y={0} hair="plaits" skin={2} mouth="big" look={0.6} r={[[40, -84], [62, -100]]} /><At x={96} y={0} hair="crop" skin={1} mouth="big" look={-0.6} l={[[-40, -84], [-62, -100]]} /><Block d={half(44)} c={C.red} dep={14} /><G y={-46}><Block d={poly([[-34, 0], [34, 0], [0, -48]], 5)} c={C.blue} dep={14} /></G></G></>}
            <path d={box(-165, 170, 330, 100, 14)} fill={C.navy} />
            {b === 0 ? <Words y={230} a="middle" size={27} w={500} c={C.white}>Rules for exam days</Words> : <>{swap < 1 && <Words y={234} a="middle" size={42} c={C.sky} o={1 - swap}>#  #  #  #  #</Words>}<G o={swap} y={0}><Hindi k="hum" x={-146} y={236} size={52} c={C.yellow} /><Words x={-74} y={216} size={24} w={500} c={C.white} lh={1.25}>{["built a house from", "scrap. It fell twice."]}</Words></G></>}
          </Phone>
        </G>
        {b === 0 && [[["“Sahi baat.”"], wide(n, [760, 420], [190, 520]), 1.6, 250], [["“Yes! Discipline", "is important.”"], wide(n, [720, 590], [700, 470]), 2.3, 330], [["“Very nice, ma’am.”"], wide(n, [1440, 640], [640, 1300]), 3, 320]].map(([l, p, at, w], i) => <G key={i} x={(p as P)[0]} y={(p as P)[1]} s={pop(bt, at as number) * wide(n, 1, 1.05)}><Block d={box(-(w as number) / 2, (l as string[]).length > 1 ? -52 : -36, w as number, (l as string[]).length > 1 ? 104 : 72, 18)} c={C.paper} dep={12} /><Words y={(l as string[]).length > 1 ? -8 : 11} a="middle" size={32} lh={1.15}>{l as string[]}</Words></G>)}
        {b === 0 ? <Title n={n} lines={["Your drawn", "teacher spoke.", "People", "answered."]} tall={["Your drawn teacher spoke.", "People answered."]} y={220} size={84} ts={70} ty={210} /> : <><Title n={n} lines={["Under most", "films, only", "hashtags."]} tall={["Under most films,", "only hashtags."]} y={240} size={86} ts={84} ty={200} /><G x={wide(n, 112, 180)} y={wide(n, 610, 420)} o={go(bt, 1.5)}><Words size={50} y={0} w={500} c={C.blue}>Let</Words><Hindi k="hum" x={92} y={0} size={62} c={C.red} /><Words x={184} size={50} w={500} c={C.blue}>say one line.</Words></G></>}
        <Note n={n} lines={b === 0 ? ["Instagram, 28 September 2026. Our sketch. The words are from your comments."] : ["A sample line by Saath."]} tall={b === 0 ? ["Instagram, 28 September 2026.", "Our sketch. The words are from your comments."] : ["A sample line by Saath."]} />
      </g>
    );
  },
};

// ---------- the shape sorter: what a post must pass
const HOLES: { d: string; c: string; a: string[] }[] = [
  { d: oval(0, 0, 44, 44), c: C.red, a: ["A parent’s", "written yes"] },
  { d: box(-42, -42, 84, 84, 6), c: C.yellow, a: ["A teacher", "checked it"] },
  { d: poly([[-50, 42], [50, 42], [0, -46]], 6), c: C.green, a: ["Every number", "has a source"] },
  { d: "M-44 42V-2A44 44 0 0 1 44 -2V42Z", c: C.blue, a: ["Our own picture,", "our own music"] },
];
const Star = ({ c = "#8d95ad" }: { c?: string }) => <Block d={poly(Array.from({ length: 10 }, (_, i): P => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? 58 : 88; return [Math.cos(a) * q, Math.sin(a) * q]; }), 5)} c={c} dep={16} />;
const sorter: Scene = {
  id: "sorter", bg: "#d8f0e0", steps: ["Every post must fit four shapes.", "Some things never fit. So they never go out.", "From May 2027, the data law asks for a parent’s yes. We begin now."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cx = wide(n, 1040, 450), fy = wide(n, 770, 1320), s = wide(n, 1.1, 1.04), gap = 212;
    const at = (i: number): P => (tall ? [(i % 2 ? 1 : -1) * 190, -416 + Math.floor(i / 2) * 230] : [(i - 1.5) * gap, -170]), W = tall ? 740 : 880, H = tall ? 560 : 330;
    return (
      <g>
        <Floor y={fy - 30} c="#a5d8b6" />
        <G x={cx} y={fy} s={s}>
          <path d={oval(10, 4, W * 0.56, 18)} fill={C.navy} opacity={0.15} />
          <Block d={cube(W, H, 26)} c={C.wood} dep={56} />
          {HOLES.map((q, i) => { const [x, y] = at(i), inn = b === 0 ? smooth(bt, 0.8 + i * 0.7, 0.5) : 1, f = b === 0 ? 1 - inn : 0; return <G key={i} x={x} y={y - 40}><path d={q.d} transform="scale(1.1)" fill="#7d5226" />{inn > 0 || bt > 0.6 + i * 0.7 ? <G y={-f * 420} s={1 + f * 0.25}><path d={q.d} fill={q.c} stroke={C.white} strokeOpacity={0.4} strokeWidth={3} /></G> : null}<Words y={88} a="middle" size={26} lh={1.16} c="#4b2d0e">{q.a}</Words></G>; })}
          {b === 1 && [["A crying", "child"], ["A low", "mark"], ["A borrowed", "song"]].map((w, i) => { const x = (i - 1) * wide(n, 240, 236) + wide(n, 150, 0), k = bt - 0.4 - i * 0.6, y = k < 0 ? -900 : k < 0.45 ? mix(-900, -H - 60, (k / 0.45) ** 2) : -H - 124 + hop(k, 0.45, 0.5, 80) + (k < 0.95 ? 0 : 0); return <G key={i} x={x} y={y} r={k > 0.45 ? mix(0, [-12, 8, 14][i], go(k, 0.45, 0.5)) : 0} o={k < 0 ? 0 : 1}><Star /><Words y={-4} a="middle" size={25} lh={1.05} c={C.white}>{w}</Words></G>; })}
          {b === 2 && <G x={wide(n, 0, 0)} y={-H - 110 - drop(bt, 0.4, 800)}><Block d={box(-150, -70, 300, 140, 16)} c={C.paper} dep={24} /><path d={box(-150, -70, 300, 46, 14)} fill={C.red} /><Words y={-36} a="middle" size={30} c={C.white}>May 2027</Words><Words y={44} a="middle" size={66} c={C.navy}>13</Words><G x={150} y={62} o={pop(bt, 1.4)} s={1.1}><Tick /></G></G>}
        </G>
        {b === 0 && <Title n={n} lines={["Every post must fit", "four shapes."]} tall={["Every post must", "fit four shapes."]} y={150} size={80} ts={90} />}
        {b === 1 && <Title n={n} lines={["Some never fit.", "So they never go out."]} tall={["Some never fit.", "So they never go out."]} y={130} size={78} ts={80} />}
        {b === 2 && <Title n={n} lines={["The data law will ask", "for a parent’s yes.", "We begin now."]} tall={["The data law will ask", "for a parent’s yes.", "We begin now."]} y={118} size={66} ts={80} />}
        <Note n={n} lines={b === 2 ? ["DPDP Act and Rules: children’s part starts 13 May 2027. We aren’t lawyers."] : ["Saath’s own checklist."]} tall={b === 2 ? ["DPDP Act and Rules: children’s part starts", "13 May 2027. We aren’t lawyers."] : ["Saath’s own checklist."]} />
      </g>
    );
  },
};

const Car = ({ c, kind = "car", s = 1 }: { c: string; kind?: "car" | "bus" | "auto"; s?: number }) => <G s={s}>{kind === "bus" ? <><Block d={cube(190, 92, 14)} c={c} dep={16} />{[-62, -20, 22, 64].map((x) => <path key={x} d={box(x - 16, -76, 32, 30, 5)} fill={C.cream} />)}</> : kind === "auto" ? <><Block d="M-46 0V-30Q-44 -72 -4 -74H34V0Z" c={c} dep={12} /><path d={box(-28, -60, 40, 28, 6)} fill={C.cream} /></> : <><Block d="M-72 0V-28Q-70 -36 -44 -38Q-34 -66 -14 -66H20Q38 -64 46 -38Q72 -36 72 -26V0Z" c={c} dep={12} /><path d="M-30 -40Q-24 -56 -12 -56H16Q26 -54 32 -40Z" fill={C.cream} /></>}{(kind === "bus" ? [-58, 58] : kind === "auto" ? [-28, 22] : [-42, 42]).map((x) => <g key={x}><circle cx={x} r={17} fill={C.navy} /><circle cx={x} r={7} fill={C.wood} /></g>)}</G>;
const road: Scene = {
  id: "road", bg: "#ffe1b3", steps: ["The road outside is getting wider.", "New families will come. What will they see?"],
  draw: (n) => {
    const { t, b, tall, bt } = n, y0 = wide(n, 640, 1180), wideR = mix(96, wide(n, 214, 300), b ? 1 : smooth(t, 0.7, 1.4)), L = tall ? 1100 : 1900, mv = (i: number, sp: number) => { const T = t >= 900 ? 4 + i : t; return ((i * 431 + T * sp) % L) - 120; };
    const cars: [string, "car" | "bus" | "auto", number, number][] = [[C.red, "car", 0.16, 150], [C.green, "auto", 0.16, 150], [C.yellow, "bus", 0.5, 120], [C.blue, "car", 0.5, 120], [C.paper, "car", 0.9, 180], [C.yellow, "auto", 0.9, 180]];
    return (
      <g>
        <Floor y={y0 - 60} c="#d9b87c" />
        <G x={wide(n, 1210, 450)} y={y0 - 34} s={wide(n, 0.96, 1.02)}><G x={-310}><House c={C.pink} roof={C.red} /></G><Gate />{b > 0 && <G y={-6} s={0.72} o={go(bt, 0.6)}><At x={-70} y={0} s={1.2} hair="bun" wear="saree" skin={1} mouth="big" look={0.4} /><At x={40} y={0} s={1.15} hair="plaits" skin={2} mouth="big" /></G>}<G x={320}><House c={C.mint} roof={C.navy} kind="flat" h={150} /></G></G>
        <Block d={`M-900 ${y0 - 4}H2600V${y0 + wideR}H-900Z`} c="#5b6488" dep={10} lit={false} />
        {[0.34, 0.68].map((q) => <path key={q} d={`M-900 ${y0 + wideR * q}H2600`} stroke={C.cream} strokeWidth={5} strokeDasharray="46 34" opacity={0.75} />)}
        {cars.map(([c, k, q, sp], i) => (q > 0.4 && !b && t < 1.6 ? null : <G key={i} x={mv(i, sp)} y={y0 + wideR * q + wide(n, 30, 44)} s={wide(n, 0.66, 0.92)} o={b || t > 2.2 ? 1 : q < 0.4 ? 1 : go(t, 1.6)}><Car c={c} kind={k} /></G>))}
        {b === 0 ? <Title n={n} lines={["The road outside", "is getting wider."]} y={200} size={88} ts={92} ty={250} /> : <Title n={n} lines={["New families", "will come.", "What will", "they see?"]} tall={["New families will come.", "What will they see?"]} y={180} size={84} ts={78} ty={250} />}
        <Note n={n} lines={["Ayodhya Bypass: six lanes and service roads, target August 2027.", "ITDC India, December 2026."]} tall={["Ayodhya Bypass: six lanes and service roads,", "target August 2027. ITDC India, December 2026."]} ty={1640} y={544} />
      </g>
    );
  },
};

const PLAN = ["film", "post", "film", "post", "", "post", "film", "post", "film"];
const month: Scene = {
  id: "month", bg: C.blue, steps: ["You already make about eight a month. Keep the number.", "The last stone is your yes.", "From you, three small things."],
  draw: (n) => {
    const { t, b, bt } = n, cx = wide(n, 1080, 450), fy = wide(n, 800, 1330), s = wide(n, 1.24, 1.36), order = [0, 8, 1, 7, 2, 6, 3, 5], r0 = 170, r1 = 264, step = 20;
    return (
      <g>
        <Floor y={fy - 26} c="#1b3f90" />
        {b < 2 && <G x={cx} y={fy} s={s}>
          <path d={oval(0, 2, 310, 14)} fill="#0d1f52" opacity={0.4} />
          {[-1, 1].map((q) => <G key={q} x={q * 217} y={-drop(t, 0.2)}><Block d={cube(94, 96)} c={C.navy} /></G>)}
          <G y={-98}><Curve n={9} r0={r0} r1={r1} cs={PLAN.map((p) => (p === "film" ? C.red : p === "post" ? C.yellow : C.cream))} dep={24}
            place={(i) => { if (i === 4) return b ? { y: -drop(bt, 0.5, 600) } : null; const d = b ? 0 : drop(t, 0.5 + order.indexOf(i) * 0.2); return d >= 700 ? null : { y: -d, r: b ? 0 : (i < 4 ? 1 : -1) * sway(t, 0.7, i === 3 || i === 5 ? 1.4 : 0) }; }}
            inside={(i) => <G r={90 - (180 - (i + 0.5) * step)}><Words y={i === 4 ? -6 : 9} a="middle" size={i === 4 ? 25 : 25} lh={1.02} c={PLAN[i] === "film" ? C.white : C.navy}>{i === 4 ? ["your", "yes"] : PLAN[i]}</Words></G>} /></G>
          {b > 0 && <G o={go(bt, 1.3)}><At x={-60} y={2} hair="crop" skin={2} mouth="big" /><At x={50} y={2} hair="plaits" skin={1} mouth="big" /></G>}
        </G>}
        {b === 0 && <Title n={n} c={C.white} lines={["You already", "make eight", "a month."]} tall={["You already make", "eight a month."]} y={250} size={92} ts={86} ty={240} />}
        {b === 0 && <Words x={wide(n, 112, 450)} y={wide(n, 590, 450)} a={wide(n, "start", "middle") as "start"} size={44} w={500} c={C.sky} o={go(bt, 1.4)}>{wide(n, ["Keep the number.", "We add the words."], ["Keep the number. We add the words."])}</Words>}
        {b === 1 && <Title n={n} c={C.white} lines={["The last", "stone is", "your yes."]} tall={["The last stone", "is your yes."]} y={280} size={96} ts={92} ty={250} />}
        {b === 1 && <Words x={wide(n, 112, 450)} y={wide(n, 640, 460)} a={wide(n, "start", "middle") as "start"} size={44} w={500} c={C.sky} o={go(bt, 1.4)}>{wide(n, ["Without it,", "nothing goes out."], ["Without it, nothing goes out."])}</Words>}
        {b === 2 && <>
          <Title n={n} c={C.white} lines={["From you, three small things."]} tall={["From you,", "three small things."]} y={180} size={84} ts={88} ty={250} />
          {[{ a: ["One voice note", "a week"], c: C.yellow, art: <><Block d={peg(64, 104, 32)} c={C.red} dep={16} /><path d="M-52 -58V-44A52 52 0 0 0 52 -44V-58M0 8V34M-30 36H30" stroke={C.white} strokeWidth={9} fill="none" strokeLinecap="round" /></> }, { a: ["Your films,", "as now"], c: C.sky, art: <G y={36}><Block d={cube(140, 92, 14)} c={C.navy} dep={20} /><circle cy={-46} r={32} fill={C.sky} /><circle cy={-46} r={17} fill={C.navy} /><path d={box(34, -80, 22, 14, 4)} fill={C.yellow} /></G> }, { a: ["Your yes", "to each one"], c: C.pink, art: <G y={-8} s={2.3}><Tick /></G> }].map((q, i) => { const d = drop(bt, 0.4 + i * 0.35, 900), x = wide(n, 330 + i * 470, 450), y = wide(n, 520, 560 + i * 350); return d >= 900 ? null : <G key={i} x={x} y={y - d}><Block d={box(wide(n, -196, -370), wide(n, -200, -150), wide(n, 392, 740), wide(n, 400, 300), 24)} c={q.c} dep={26} /><G x={wide(n, 0, -210)} y={wide(n, -50, 10)}>{q.art}</G><Words x={wide(n, 0, -70)} y={wide(n, 100, -10)} a={wide(n, "middle", "start") as "middle"} size={wide(n, 44, 56)} c={C.navy}>{q.a}</Words></G>; })}
        </>}
        <Note n={n} c={C.white} lines={["Our proposal: four films, four posts. Your count: Instagram, July to December 2026."]} tall={["Our proposal: four films, four posts.", "Your count: Instagram, July to December 2026."]} />
      </g>
    );
  },
};

const together: Scene = {
  id: "saath", bg: C.yellow, steps: ["हम needs one more word.", "साथ. Together. It is also our name.", "Let’s begin with one true story."],
  draw: (n) => {
    const { t, b, bt, tall } = n, S = wide(n, 400, 330), wH = hindi("hum", S), wS = hindi("saath", S), gap = wide(n, 80, 0), all = wH + gap + wS, k = b ? 1 : 0, sl = b === 1 ? smooth(bt, 0, 0.7) : k;
    const xh = tall ? 450 : mix(800, 800 - all / 2 + wH / 2, sl), yh = wide(n, 560, 700), xs = tall ? 450 : 800 + all / 2 - wS / 2, ys = wide(n, 560, 1130);
    return (
      <g>
        <Floor y={wide(n, 540, 1180)} c="#eeaa20" />
        <G x={xh} y={yh}><HindiBlock k="hum" size={S} c={C.red} dep={36} /></G>
        {b > 0 && <G x={xs} y={ys - (b === 1 ? drop(bt, 0.6, 900) : 0)}><HindiBlock k="saath" size={S} c="#157a70" dep={36} /></G>}
        {b === 0 && <Title n={n} x={800} a="middle" lines={["needs one more word."]} tall={["needs one", "more word."]} y={740} size={80} ty={900} ts={92} at={0.7} />}
        {b === 1 && <><Title n={n} x={800} a="middle" at={1.2} lines={["Together."]} y={150} size={100} ty={250} ts={110} /><G o={go(bt, 2)}><Words x={wide(n, 700, 450)} y={wide(n, 770, 1390)} a={wide(n, "end", "middle") as "end"} size={wide(n, 44, 50)} w={500} c={C.navy}>It’s also our name.</Words><Logo x={wide(n, 760, 320)} y={wide(n, 716, 1440)} w={wide(n, 210, 260)} /></G></>}
        {b === 2 && <><Title n={n} x={800} a="middle" lines={["Let’s begin with one true story."]} tall={["Let’s begin with", "one true story."]} y={150} size={80} ty={240} ts={94} />
          <G x={wide(n, 1330, 403)} y={wide(n, 860, 1440)} s={wide(n, 0.92, 1.2)} o={go(bt, 0.3)}><At x={-60} y={0} hair="plaits" skin={2} mouth="big" look={0.5} /><At x={40} y={hop(bt, 0.8, 0.5, 26)} hair="crop" skin={1} mouth="big" look={-0.5} /><At x={138} y={0} hair="bun" wear="saree" skin={0} mouth="big" look={-0.7} l={[[-42, -108], [-72, -146]]} /></G>
          <G x={wide(n, 112, 450)} y={wide(n, 730, 1490)} o={go(bt, 0.8)}><Logo x={wide(n, 0, -105)} w={wide(n, 190, 210)} /><Words a={wide(n, "start", "middle") as "start"} y={wide(n, 124, 140)} size={wide(n, 32, 38)} w={500} c={C.navy}>{`WhatsApp ${saath.whatsappShown}`}</Words></G></>}
      </g>
    );
  },
};
export const partC = { spoke, series, sorter, road, month, together };
