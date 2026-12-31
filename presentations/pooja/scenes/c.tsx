import { C, G, Ink, Page, Pen, Sheet, Tape, W, Wire } from "../kit/chart";
import { Bulb, Heart, Home, Phone, School, Say, Switch } from "../kit/things";
import { At } from "../kit/people";
import { Logo } from "../kit/logo";
import { posts } from "../kit/samples";
import words from "../kit/words.json";
import { saath } from "../saath";
import { blob, box, clamp, disc, flick, go, line, mix, pop, shape, smooth, STILL, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Film, PlayMark, Small, Tick, Title, wide } from "./parts";

/** Their page, their 30 years, their motto, the rules, and how to begin. */
const page: Scene = {
  id: "page", bg: C.mint, steps: ["This is how your page could look. Samples by Saath.", "One wire runs through every post."],
  draw: (n) => {
    const { t, b, bt } = n, cols = wide(n, 3, 2), s = wide(n, 1.16, 1.24), step = 308 * s, x0 = wide(n, 474, 66), y0 = wide(n, 92, 380), on = b ? 1 : 0, w3 = cols * step;
    const loops: P[][] = Array.from({ length: 6 / cols - 1 }, (_, r) => { const y1 = y0 + r * step + 236 * s, y2 = y1 + step, R = x0 + w3 - 8 * s, q = wide(n, 34, 34); return [[R, y1], [R + q, y1 + 18], [R + q, y1 + step * 0.32], [x0 + w3 * 0.5, y0 + (r + 1) * step - 4 * s], [x0 - q, y2 - step * 0.36], [x0 - q, y2 - 18], [x0, y2]]; });
    return (
      <Sheet c={C.mint}>
        {b > 0 && loops.map((p, i) => <Wire key={i} pts={p} c={C.red} on={1} t={t} w={8} k={go(bt, 0.1 + i * 0.3, 0.8)} />)}
        {posts.map((d, i) => { const k = pop(b ? 9 : t, 0.4 + i * 0.22, 0.6), x = x0 + (i % cols) * step, y = y0 + Math.floor(i / cols) * step; return <G key={i} x={x + 150 * s} y={y + 150 * s} s={s * k}><G x={-150} y={-150}><rect width={300} height={300} x={6} y={8} rx={6} fill={C.ink} opacity={0.16} />{d("pp" + i, on * go(bt, 0.2 + i * 0.12), t)}</G></G>; })}
        {b === 0 ? <Title n={n} lines={["This is", "how your", "page could", "look."]} tall={["This is how your", "page could look."]} y={240} x={90} size={68} ts={78} ty={170} o={go(t, 0.2)} />
          : <Title n={n} lines={["One wire", "runs", "through", "every post."]} tall={["One wire runs", "through every post."]} y={240} x={90} size={66} ts={78} ty={170} />}
        <G x={wide(n, 240, 450)} y={wide(n, 690, 1590)} r={-3}><Ink d={box(-152, -34, 304, 68, 8)} fill={C.yellow} /><W y={10} size={28} a="middle">Samples by Saath</W></G>
      </Sheet>
    );
  },
};

const thirty: Scene = {
  id: "thirty", bg: C.navy, steps: ["In 2027, your school turns 30.", "One old student wrote this on your page: like a gemstone in my life.", "How many more are out there?"],
  draw: (n) => {
    const { t, b, bt } = n, per = wide(n, 10, 6), rows = 30 / per, gap = wide(n, 152, 138), top = wide(n, 360, 560), rh = wide(n, 170, 210), all = b === 2;
    const at = (i: number): P => { const c = i % per, r = Math.floor(i / per), q = (c - (per - 1) / 2) / (per / 2); return [wide(n, 800, 450) + (c - (per - 1) / 2) * gap, top + r * rh + (1 - q * q) * 34]; };
    return (
      <Sheet c={C.navy}>
        <G o={b === 1 ? 0.28 : 1}>
          {Array.from({ length: rows }, (_, r) => <Wire key={r} pts={[[-900, top + r * rh - 90], ...Array.from({ length: per }, (_, c) => at(r * per + c)).filter((_, c) => c % 3 === 0 || c === per - 1), [wide(n, 2500, 1800), top + r * rh - 90]]} c="#7480c8" w={6} />)}
          {Array.from({ length: 30 }, (_, i) => { const [x, y] = at(i); return <G key={i} x={x} y={y} r={180 + sway(t, 4 + (i % 4), 2, i)}><Bulb s={0.54} on={b ? 1 : flick(t, 0.9 + i * 0.09)} halo={150} /></G>; })}
        </G>
        {b === 1 && <G x={wide(n, 800, 450)} y={wide(n, 510, 1010)} s={pop(bt, 0.15)} r={-1.5}>
          <Page w={wide(n, 1000, 780)} h={wide(n, 380, 560)} fill="#fff6d6" />
          <W y={wide(n, -58, -120)} size={wide(n, 66, 68)} a="middle" lh={1.2}>{wide(n, ["“…like a gemstone", "in my life.”"], ["“…like", "a gemstone", "in my life.”"])}</W>
          <W y={wide(n, 118, 200)} size={wide(n, 30, 32)} w={600} a="middle" lh={1.35}>{wide(n, ["An old student, under your rangoli photo, 2024"], ["An old student, under your", "rangoli photo, 2024"])}</W></G>}
        {b === 0 && <Title n={n} mid lines={["In 2027, your school turns 30."]} tall={["In 2027, your", "school turns 30."]} y={180} size={86} ts={92} ty={220} c={C.yellow} o={go(t, 0.2)} />}
        {b === 1 && <Title n={n} mid lines={["One of them already wrote to you."]} tall={["One of them already", "wrote to you."]} y={180} size={74} ts={74} ty={220} c={C.white} />}
        {b === 2 && <Title n={n} mid lines={["How many more are out there?"]} tall={["How many more", "are out there?"]} y={180} size={84} ts={90} ty={220} c={C.yellow} />}
        {all && !n.tall && <W x={800} y={250} size={32} w={600} a="middle" c={C.white} o={go(bt, 0.5)}>One line from each, one bulb for each year.</W>}{all && n.tall && <W x={450} y={410} size={34} w={600} a="middle" c={C.white} o={go(bt, 0.5)}>One line, one bulb for each year.</W>}
      </Sheet>
    );
  },
};

const Word = ({ w, x, y, size, c }: { w: "satya" | "jayate" | "saath"; x: number; y: number; size: number; c: string }) => <path d={words[w].d} transform={`translate(${x - (words[w].w * size) / 2000} ${y}) scale(${size / 1000})`} fill={c} />;
const honest: Scene = {
  id: "honest", bg: C.red, steps: ["Your emblem says it: Satyamev Jayate. Truth alone triumphs.", "A bulb can’t lie. A post shouldn’t either."],
  draw: (n) => {
    const { t, b, bt } = n, rise = go(b ? 9 : t, 0.5, 1.4), x = wide(n, b ? 430 : 800, 450), y = wide(n, 640, 1000), s = wide(n, b ? 1 : 1.2, 1.12), rows = [["“No. 1 school”,", "without proof."], ["A promise", "of marks."], ["Every number has", "a source and a year."]];
    return (
      <Sheet c={C.red}>
        <G x={x} y={y - (n.tall && b ? 120 : 0)} s={s}>
          <G y={-20 - rise * 110}><circle r={300} fill="url(#pkG)" opacity={rise} />{Array.from({ length: 11 }, (_, i) => { const a = Math.PI + ((i + 0.5) / 11) * Math.PI, r1 = 190 + (i % 2) * 26 + sway(t, 3, 5, i); return <path key={i} d={`M${Math.cos(a) * 132} ${Math.sin(a) * 132}L${Math.cos(a) * r1} ${Math.sin(a) * r1}`} stroke={C.yellow} strokeWidth={14} strokeLinecap="round" />; })}<Ink d={disc(0, 0, 108)} fill={C.yellow} /></G>
          <Ink d={blob([[0, -40], [-130, -84], [-268, -56], [-276, 40], [-270, 128], [-130, 104], [0, 146], [130, 104], [270, 128], [276, 40], [268, -56], [130, -84]], 1)} fill={C.paper} streak={false} /><path d="M0 -38V142" stroke={C.ink} strokeWidth={4.5} />
          <Word w="satya" x={-138} y={56} size={78} c={C.navy} /><Word w="jayate" x={138} y={56} size={84} c={C.navy} />
        </G>
        {b === 0 ? <><Title n={n} mid lines={["Your emblem says it."]} y={170} size={84} ts={76} ty={300} c={C.white} o={go(t, 0.2)} /><Small n={n} x={800} a="middle" y={852} ty={1310} size={36} ts={40} lines={["Truth alone triumphs."]} c={C.white} o={go(t, 1.2)} /></>
          : <><Title n={n} mid lines={["A bulb can’t lie. A post shouldn’t either."]} tall={["A bulb can’t lie.", "A post shouldn’t", "either."]} y={160} size={68} ts={82} ty={170} c={C.white} />
            {rows.map((r, i) => <G key={i} x={wide(n, 1130, 450)} y={wide(n, 330 + i * 170, 1190 + i * 158)} s={pop(bt, 0.5 + i * 0.6)} r={i % 2 ? 1 : -1}><Ink d={box(-330, -66, 660, 132, 10)} fill={C.paper} streak={false} /><G x={-268}>{i < 2 ? <Pen d="M-20 -20L20 20M20 -20L-20 20" c={C.red} w={11} /> : <Tick s={1.2} />}</G><W x={-210} y={-10} size={36} lh={1.2}>{r}</W></G>)}</>}
      </Sheet>
    );
  },
};

const COVER: [string[], string][] = [[["A parent", "says yes first"], C.red], [["Hands,", "not faces"], C.blue], [["Never a", "crying child"], C.green], [["No borrowed", "songs"], "#7a4fc9"]];
const cover: Scene = {
  id: "cover", bg: C.sky, steps: ["A good wire wears a cover. So does every post.", "From May 2027, the data law asks for a parent’s consent. We begin now."],
  draw: (n) => {
    const { t, b, bt } = n, up = b === 1 ? go(bt, 0, 0.7) : 0;
    const strand = (x0: number, x1: number, y: number) => <g>{[-26, -9, 9, 26].map((q, i) => <g key={q}><path d={line([[x0, y + q], [mix(x0, x1, 0.33), y + q + 5], [mix(x0, x1, 0.66), y + q - 5], [x1, y + q]])} stroke="#8c4318" strokeWidth={21} fill="none" /><path d={line([[x0, y + q], [mix(x0, x1, 0.33), y + q + 5], [mix(x0, x1, 0.66), y + q - 5], [x1, y + q]])} stroke={i % 2 ? "#f0a163" : C.copper} strokeWidth={15} fill="none" /></g>)}</g>;
    const Coat = ({ i, w, h }: { i: number; w: number; h: number }) => <g><path d={box(-w / 2, -h / 2, w, h, 26)} fill={C.ink} opacity={0.16} transform="translate(6 11)" /><Ink d={box(-w / 2, -h / 2, w, h, 26)} fill={COVER[i][1]} off={0} w={5} /><path d={`M${-w / 2 + 28} ${-h / 2 + 20}H${w / 2 - 34}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /><W y={-2} size={wide(n, 38, 42)} a="middle" lh={1.15} c={C.white}>{COVER[i][0]}</W></g>;
    return (
      <Sheet c={C.sky}>
        {n.tall ? COVER.map((_, i) => { const y = mix(520, 400, up) + i * mix(255, 168, up), k = go(b ? 9 : t, 0.9 + i * 0.6, 0.7); return <G key={i}>{strand(-40, 940, y)}<G x={mix(1300, 450, k)} y={y} s={mix(1, 0.86, up)}><Coat i={i} w={560} h={150} /></G></G>; })
          : <G y={mix(540, 370, up)} x={0}>{strand(-60, 1660, 0)}{COVER.map((_, i) => { const k = go(b ? 9 : t, 0.9 + i * 0.6, 0.7); return <G key={i} x={mix(2000 + i * 200, 233 + i * 378, k)}><Coat i={i} w={350} h={156} /></G>; })}</G>}
        {b === 1 && <>
          <G x={wide(n, 470, 250)} y={wide(n, 665, 1340)} s={pop(bt, 0.6) * wide(n, 1, 1)} r={-3}><Page w={280} h={260} tape={false} /><path d={box(-140, -130, 280, 66, 6)} fill={C.red} /><W y={-84} size={36} a="middle" c={C.white}>May 2027</W><W y={64} size={118} a="middle">13</W></G>
          <G x={wide(n, 1040, 640)} y={wide(n, 665, 1350)} s={pop(bt, 1) * wide(n, 1, 0.86)} r={2}><Page w={wide(n, 600, 460)} h={wide(n, 250, 300)} /><W x={wide(n, -260, -195)} y={wide(n, -46, -70)} size={wide(n, 34, 36)}>{wide(n, ["Yes, for this one post."], ["Yes, for this", "one post."])}</W><W x={wide(n, -260, -195)} y={wide(n, 8, 34)} size={wide(n, 28, 30)} w={600} lh={1.3}>{wide(n, ["I can take it back any day."], ["I can take it", "back any day."])}</W><path d={line([[wide(n, -254, -190), 88 + wide(n, 0, 28)], [-180, 66 + wide(n, 0, 28)], [-130, 98 + wide(n, 0, 28)], [-60, 70 + wide(n, 0, 28)], [10, 84 + wide(n, 0, 28)]])} stroke={C.blue} strokeWidth={5} fill="none" strokeLinecap="round" /><G x={wide(n, 220, 160)} y={62}><Tick s={1.7} k={pop(bt, 1.7)} /></G></G></>}
        {b === 0 ? <Title n={n} mid lines={["A good wire wears a cover.", "So does every post."]} tall={["A good wire", "wears a cover.", "So does every post."]} y={170} size={78} ts={78} ty={170} o={go(t, 0.2)} />
          : <Title n={n} mid lines={["From May 2027, the data law asks", "for a parent’s consent. We begin now."]} tall={["From May 2027, the data", "law asks for a parent’s", "consent. We begin now."]} y={120} size={58} ts={62} ty={120} />}
      </Sheet>
    );
  },
};

const how: Scene = {
  id: "how", bg: C.yellow, steps: ["You notice something. One line to us is enough.", "We check it. Then we draw it.", "The switch stays in your hand."],
  draw: (n) => {
    const { t, b, bt } = n, A: P = wide(n, [300, 540] as P, [235, 620] as P), B: P = wide(n, [800, 540] as P, [620, 1000] as P), k0 = b ? go(bt + (b > 1 ? 9 : 0), 0, 0.6) : 0, D: P = wide(n, [1290, 560] as P, [280, 1390] as P), press = b === 2 ? (bt > 1.3 ? 1 : 0) : 0, on = b === 2 ? flick(bt, 1.4) : 0;
    const w1: P[] = wide(n, [[440, 620], [520, 700], [590, 660]] as P[], [[380, 700], [470, 740], [520, 790]] as P[]), w2: P[] = wide(n, [[1000, 620], [1090, 700], [1190, 610]] as P[], [[560, 1210], [480, 1280], [380, 1330]] as P[]), w3: P[] = wide(n, [[1390, 560], [1470, 540], [1482, 440]] as P[], [[380, 1400], [560, 1450], [680, 1390]] as P[]);
    const list = ["Is it true?", "Can a parent use it?", "Has the parent said yes?", "Does your teacher agree?"];
    return (
      <Sheet c={C.yellow}>
        {b > 0 && <Wire pts={w1} c={C.red} on={1} t={t} k={b > 1 ? 1 : go(bt, 0.1)} />}{b > 1 && <><Wire pts={w2} c={C.red} on={1} t={t} k={go(bt, 0.1)} /><Wire pts={w3} c={C.red} on={on} t={t} k={go(bt, 0.5)} /><G x={w3[2][0]} y={w3[2][1]}><Bulb s={1.05} on={on} halo={300} /></G></>}
        <G x={mix(wide(n, 800, 450), A[0], k0)} y={mix(wide(n, 560, 900), A[1], k0)} s={pop(b ? 9 : t, 0.3) * mix(wide(n, 1.12, 1.5), wide(n, 1, 0.94), k0)} r={-3 * k0}><Phone id="hph" w={260} h={390} bg="#e9f4ea"><path d="M-130 -195H130V-140H-130Z" fill={C.navy} /><W x={-108} y={-158} size={24} c={C.white}>From a teacher</W>
          <G y={-40} s={pop(b ? 9 : t, 1.1)}><path d={box(-112, -58, 216, 132, 14)} fill={C.white} /><W x={-94} y={-20} size={27} lh={1.24}>{["Class 5 made", "paper lamps", "today."]}</W></G><G y={104} x={40} s={pop(b ? 9 : t, 2)}><path d={box(-76, -28, 140, 56, 14)} fill="#c5ecc9" /><W x={-6} y={10} size={26} a="middle">Lovely!</W></G></Phone></G>
        {b > 0 && <G x={B[0]} y={B[1]} s={pop(b > 1 ? 9 : bt, 0.3)} r={1.5}><Page w={456} h={400} /><W x={-180} y={-126} size={34} c={C.red}>Before we draw</W>{list.map((l, i) => <g key={l}><path d={box(-182, -90 + i * 66, 38, 38, 6)} fill="none" stroke={C.ink} strokeWidth={4} /><G x={-161} y={-72 + i * 66}><Tick s={0.95} k={pop(b > 1 ? 9 : bt, 0.9 + i * 0.35)} /></G><W x={-128} y={-60 + i * 66} size={26} w={600}>{l}</W></g>)}</G>}
        {b > 1 && <G x={D[0]} y={D[1]} s={pop(bt, 0.5)}><Switch up={press} /><W y={166} size={36} a="middle">{"you"}</W></G>}
        {b === 0 && <Title n={n} mid lines={["You notice. One line is enough."]} tall={["You notice.", "One line is enough."]} y={180} size={80} ts={82} ty={190} o={go(t, 0.2)} />}
        {b === 1 && <Title n={n} mid lines={["We check it. Then we draw it."]} tall={["We check it.", "Then we draw it."]} y={180} size={80} ts={82} ty={190} />}
        {b === 2 && <Title n={n} mid lines={["The switch stays in your hand."]} tall={["The switch stays", "in your hand."]} y={180} size={80} ts={82} ty={190} />}
      </Sheet>
    );
  },
};

const Clap = () => <g><Ink d={box(-62, -34, 124, 82, 8)} fill={C.navy} /><Ink d={shape([[-64, -62], [58, -82], [62, -56], [-60, -36]], 4)} fill={C.white} streak={false} off={0} />{[-40, -6, 28].map((x) => <path key={x} d={`M${x} ${-62 - x * 0.16}l14 -4l-10 26l-14 4Z`} fill={C.ink} />)}<path d="M-12 -8L20 8L-12 26Z" fill={C.yellow} /></g>;
const Card = () => <g><Ink d={box(-52, -62, 104, 116, 8)} fill={C.white} streak={false} /><path d={shape([[-54, -48], [10, -48], [4, -38], [10, -28], [-54, -28]], 1, 0.3)} fill={C.blue} /><path d="M-34 -4H34M-34 18H16" stroke={C.ink} strokeWidth={5} strokeLinecap="round" /></g>;
const month: Scene = {
  id: "month", bg: C.pink, steps: ["Each week: one small film, and one card for home.", "From you: one teacher, ten minutes a week."],
  draw: (n) => {
    const { t, b, bt } = n;
    return (
      <Sheet c={C.pink}>
        {b === 0 ? [0, 1, 2, 3].map((i) => { const x = wide(n, 215 + i * 390, i % 2 ? 660 : 240), y = wide(n, 520, i < 2 ? 680 : 1160), k = pop(t, 0.5 + i * 0.35); return <G key={i} x={x} y={y} s={k * wide(n, 1, 1.05)} r={i % 2 ? 1.5 : -1.5}><Page w={340} h={370} /><W y={-108} size={34} a="middle">{`Week ${i + 1}`}</W><G x={-78} y={24}><Clap /></G><G x={92} y={24}><Card /></G><W x={-78} y={132} size={26} a="middle" w={600}>film</W><W x={92} y={132} size={26} a="middle" w={600}>card</W></G>; })
          : <><G x={wide(n, 560, 290)} y={wide(n, 850, 1430)} s={wide(n, 1.75, 2)}><At x={0} y={0} wear="saree" hair="bun" look={1} mouth="smile" top={C.sky} low={C.navy} r={[[30, -118], [66, -128], [92, -166]]} /><G x={96} y={-262} r={8}><Ink d={box(-22, -38, 44, 76, 8)} fill={C.ink} streak={false} off={0} /><path d={box(-17, -30, 34, 56, 4, 0.5)} fill={C.lamp} /></G></G>
            <G x={wide(n, 1060, 655)} y={wide(n, 540, 690)} s={wide(n, 1.1, 0.96)}><Ink d={disc(0, 0, 170, 170, 14, 0.008)} fill={C.white} streak={false} w={8} />{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; return <path key={i} d={`M${Math.sin(a) * 138} ${-Math.cos(a) * 138}L${Math.sin(a) * 154} ${-Math.cos(a) * 154}`} stroke={C.ink} strokeWidth={7} strokeLinecap="round" />; })}
              {(() => { const k = go(bt, 0.6, 1.6), a = (k * 10) / 60 * 6.2831; return <><path d={`M0 0V-126A126 126 0 0 1 ${Math.sin(a) * 126} ${-Math.cos(a) * 126}Z`} fill={C.red} opacity={0.85} /><path d={`M0 0L${Math.sin(a) * 118} ${-Math.cos(a) * 118}M0 0L-52 44`} stroke={C.ink} strokeWidth={11} strokeLinecap="round" /></>; })()}<circle r={12} fill={C.ink} /></G></>}
        {b === 0 ? <><Title n={n} mid lines={["Each week: one small film,", "and one card for home."]} tall={["Each week:", "one small film, and", "one card for home."]} y={140} size={72} ts={78} ty={170} o={go(t, 0.2)} /><Small n={n} x={800} a="middle" y={800} ty={1480} size={30} ts={34} lines={["Our proposal for one month: 4 films, 4 cards. Hands, not faces."]} tall={["Our proposal for one month:", "4 films, 4 cards. Hands, not faces."]} o={go(t, 2.2)} /></>
          : <Title n={n} mid lines={["From you: one teacher,", "ten minutes a week."]} tall={["From you:", "one teacher,", "ten minutes a week."]} y={140} size={76} ts={82} ty={200} />}
      </Sheet>
    );
  },
};

const begin: Scene = {
  id: "begin", bg: C.navy, steps: ["Your first film is already made.", "It only needs two lines. Here they are, with or without us.", "Shall we switch it on?"],
  draw: (n) => {
    const { t, b, bt } = n, pressed = bt > 1, on = b === 2 ? flick(bt, 1.1) : 0, write = (at: number, s: string) => s.slice(0, Math.round(s.length * clamp((bt - at) / 1.1)));
    const HX: [number, number, string, boolean][] = wide(n, [[760, 800, C.pink, true], [930, 800, C.mint, false], [1100, 800, C.orange, true], [1270, 800, C.white, false], [1440, 800, C.sky, true]], [[130, 1370, C.pink, true], [300, 1370, C.mint, false], [470, 1370, C.orange, true], [640, 1370, C.white, false], [790, 1370, C.sky, true]]) as [number, number, string, boolean][];
    if (b < 2) return (
      <Sheet c={C.navy}>
        <G x={wide(n, 1070, 450)} y={wide(n, 450, 1010)} s={wide(n, 1, 1.12) * pop(b ? 9 : t, 0.3)} r={2}>
          <circle r={520} fill="url(#pkG)" opacity={0.35} />
          <Phone id="bph" w={410} h={640}><circle cx={-164} cy={-282} r={20} fill={C.red} /><path d={box(-132, -296, 170, 12, 5)} fill={C.grey} /><path d={box(-132, -276, 100, 10, 5)} fill="#dfe3f0" />
            <G y={-60} s={1.3}><Film on={1} t={t} /></G>{b === 0 && <G y={-60}><PlayMark /></G>}
            <G x={-172} y={166} s={0.7}><Heart /></G>
            {b === 0 ? <path d={box(-188, 200, 376, 104, 8)} fill="#f3f5fb" stroke={C.grey} strokeWidth={3} strokeDasharray="10 9" /> : <><W x={-184} y={222} size={23} w={600}>{write(0.4, "Metal lets the light through.")}</W><W x={-184} y={250} size={23} w={600}>{write(1.2, "Rubber stops it.")}</W><W x={-184} y={284} size={23} c={C.blue}>{write(2.2, "Tonight: spoon or comb? Guess!")}</W></>}</Phone></G>
        {b === 0 ? <Title n={n} lines={["Your first", "film is", "already", "made."]} tall={["Your first film is", "already made."]} y={290} size={100} ts={84} ty={210} c={C.yellow} o={go(t, 0.2)} />
          : <><Title n={n} lines={["It only needs", "two lines."]} tall={["It only needs", "two lines."]} y={300} size={86} ts={88} ty={190} c={C.yellow} /><Small n={n} y={490} ty={400} size={36} ts={38} lines={["Here they are.", "With us, or without us."]} tall={["Here they are. With us, or without us."]} c={C.white} o={go(bt, 0.6)} /><Small n={n} y={690} ty={1560} size={25} ts={29} lines={["At home, use only a small cell.", "Never the wall socket."]} tall={["At home, use only a small cell.", "Never the wall socket."]} c="#c5cdf5" o={go(bt, 3)} /></>}
      </Sheet>
    );
    return (
      <Sheet c={C.navy}>
        <G o={on}><rect x={-2600} y={-2600} width={7000} height={7000} fill="#2b3a94" opacity={0.75} /></G>
        <path d={`M-2000 ${wide(n, 800, 1370)}H4000V3000H-2000Z`} fill="#26306f" /><path d={`M-2000 ${wide(n, 800, 1370)}H4000`} stroke="#5663b3" strokeWidth={5} />
        <Wire pts={wide(n, [[534, 690], [610, 610], [755, 650], [925, 646], [1095, 650], [1265, 646], [1435, 650]] as P[], [[125, 1222], [295, 1218], [465, 1222], [635, 1218], [785, 1222]] as P[])} c={C.orange} on={on} t={t} w={8} />
        {n.tall && <Wire pts={[[450, 962], [480, 1040], [466, 1218]]} c={C.orange} on={on} t={t} w={8} />}
        {HX.map(([x, y, c, tank], i) => { const o = flick(bt, 1.15 + i * 0.14); return <G key={i} x={x} y={y} s={wide(n, 0.84, 0.82)}><circle cx={-6} cy={-250} r={210 * o} fill="url(#pkG)" /><Home c={c} tank={tank} lit={o} /><Bulb x={-6} y={-184} s={0.72} on={o} halo={0} /></G>; })}
        <G x={wide(n, 310, 450)} y={wide(n, 800, 960)} s={wide(n, 0.98, 1)}>{<circle cy={-220} r={420 * on} fill="url(#pkG)" opacity={0.5} />}<School lit={on} /></G>
        {n.tall && <path d="M190 960H710" stroke="#5663b3" strokeWidth={5} />}
        <G x={wide(n, 1440, 200)} y={wide(n, 250, 1540)} s={wide(n, 0.92, 0.9) * pop(bt, 0.1)}><Switch up={pressed ? 1 : 0} /></G>
        <Title n={n} lines={["Shall we", "switch it on?"]} tall={["Shall we", "switch it on?"]} x={560} y={200} size={104} ts={112} ty={220} c={on > 0.5 ? C.yellow : C.white} />
        <G o={go(bt, 2)}><Logo light x={wide(n, 562, 370)} y={wide(n, 374, 1470)} w={wide(n, 170, 200)} /><W x={wide(n, 760, 372)} y={wide(n, 412, 1590)} size={wide(n, 32, 36)} w={600} c={C.white}>{saath.whatsappShown}</W></G>
      </Sheet>
    );
  },
};
export const partC = { page, thirty, honest, cover, how, month, begin };
