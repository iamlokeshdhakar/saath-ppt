import { C, G, Ink, Page, Pen, Sheet, Trace, W, Wire } from "../kit/chart";
import { Bulb, Fingers, Heart, Home, Phone, Pin, Rig, Rubber, School } from "../kit/things";
import { At } from "../kit/people";
import { Logo } from "../kit/logo";
import { box, clamp, disc, flick, go, line, mix, pop, shape, smooth, STILL, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Ask, Film, PlayMark, Small, Title, wide } from "./parts";

/** Our own thread: the test their child ran, and what it says about the page. */
const open: Scene = {
  id: "open", bg: C.navy, steps: ["The bulb test. A small experiment for Pooja Convent School."],
  draw: (n) => {
    const { t } = n, slide = go(t, 1.9, 0.9), on = flick(t, 2.8);
    return (
      <Sheet c={C.navy}>
        <G x={wide(n, 1120, 450)} y={wide(n, 470, 1050)} s={wide(n, 1.34, 1.3)} r={sway(t, 9, 0.5)}>
          <Rig on={on} t={t} k={go(t, 0.3, 1.4)} halo={620} tape={false} />
          <G x={(1 - slide) * 700} y={180 + (1 - slide) * 90}><Pin /><Fingers /></G>
        </G>
        <G o={go(t, 0.5)}><W x={wide(n, 100, 450)} y={wide(n, 330, 260)} size={wide(n, 150, 142)} a={wide(n, "start", "middle") as "start"} c={C.yellow} lh={1}>{["The bulb", "test"]}</W></G>
        <Small n={n} y={570} ty={500} size={36} ts={38} lines={["A small experiment,", "for Pooja Convent School."]} c={C.white} o={go(t, 1.1)} />
        <G o={go(t, 3)}><Logo light x={wide(n, 104, 365)} y={wide(n, 740, 1560)} w={170} /></G>
      </Sheet>
    );
  },
};

const film: Scene = {
  id: "film", bg: C.yellow, steps: ["27 February 2026. One of your children ran a test.", "Rubber? No light.", "A pin? Light!"],
  draw: (n) => {
    const { t, b, bt } = n, inn = go(bt, 0.2, 0.7), on = b === 2 ? flick(bt, 0.95) : 0;
    return (
      <Sheet c={C.yellow}>
        <G x={wide(n, 1060, 450)} y={wide(n, 470, 1010)} s={wide(n, 1.22, 1.16)}>
          <G s={pop(b ? 9 : t, 0.2, 0.6)}><Page w={690} h={590} /></G>
          <G o={go(b ? 9 : t, 0.6)}><Rig on={on} t={t} k={b ? 1 : go(t, 0.7, 1.4)} halo={420} /></G>
          {b === 1 && <G x={(1 - inn) * 760} y={180 + (1 - inn) * 80}><Rubber /><Fingers /></G>}
          {b === 2 && <><G x={0} y={180 + smooth(bt, 0, 0.35) * 420} o={1 - go(bt, 0.1, 0.4)}><Rubber /></G><G x={(1 - inn) * 760} y={180 + (1 - inn) * 80}><Pin /><Fingers /></G></>}
          {b === 0 && <G o={go(t, 1.9)}><Pen d={line([[-70, 262], [-20, 250], [0, 214]])} w={5} c={C.red} /><Pen d="M-13 226L1 211L12 230" w={5} c={C.red} /><W x={-98} y={275} size={30} a="end" c={C.red}>What fits here?</W></G>}
        </G>
        {b === 0 && <Title n={n} lines={["27 February.", "One of your", "children", "ran a test."]} tall={["27 February. One of", "your children ran a test."]} y={260} size={76} ts={62} ty={250} o={go(t, 0.3)} />}
        {b === 1 && <Title n={n} lines={["Rubber?", "No light."]} y={360} size={100} ty={210} ts={100} />}
        {b === 2 && <Title n={n} lines={["A pin?", "Light!"]} y={360} size={112} ty={210} ts={112} />}
      </Sheet>
    );
  },
};

const PLANES: P[] = [[250, -300], [360, -250], [430, -160], [470, -50], [480, 60], [460, 170], [410, 270], [330, 340], [240, 390], [180, -370]];
const plane = shape([[-26, 4], [30, -20], [6, 24], [0, 8]], 2, 0.4);
const watched: Scene = {
  id: "watched", bg: C.pink, steps: ["It went up without a single word.", "Still, it was watched 2,128 times. And sent on 10 times."],
  draw: (n) => {
    const { t, b, bt } = n, count = b ? Math.round(2128 * go(bt, 0.2, 1.8)) : 0;
    return (
      <Sheet c={C.pink}>
        <G x={wide(n, 1010, 450)} y={wide(n, 450, 1030)} s={wide(n, 1, 1.25)}>
          {b === 1 && PLANES.map(([x, y], i) => { const k = go(bt, 0.8 + i * 0.13, 0.9), q = n.tall ? 0.62 : 1; return <G key={i} x={mix(0, x * q + sway(t, 3 + (i % 3), 5, i), k)} y={mix(0, y, k)} r={-10 + i * 8} s={1.35 * k}><Ink d={plane} fill={i % 2 ? C.yellow : C.white} off={2} /></G>; })}
          <Phone id="wph" w={330} h={600}>
            <circle cx={-126} cy={-262} r={20} fill={C.red} /><path d={box(-94, -276, 150, 12, 5)} fill={C.grey} /><path d={box(-94, -256, 90, 10, 5)} fill="#dfe3f0" />
            <G y={-60} s={1.1}><Film on={1} t={t} /></G><G y={-60}><PlayMark s={0.9} /></G>
            <G x={-132} y={142} s={0.72}><Heart /></G><path d={shape([[-94, 128], [-62, 128], [-62, 152], [-78, 152], [-88, 164], [-86, 152], [-94, 152]], 5)} fill="none" stroke={C.ink} strokeWidth={4} /><path d={plane} transform="translate(-34 142) scale(.62)" fill="none" stroke={C.ink} strokeWidth={6} />
            <path d={box(-142, 188, 284, 74, 8)} fill="#f3f5fb" stroke={C.grey} strokeWidth={3} strokeDasharray="10 9" />{(b === 0) && <path d="M-122 206V244" stroke={C.red} strokeWidth={5} opacity={t >= STILL || Math.sin(t * 5) > -0.2 ? 1 : 0} />}
          </Phone>
          {b === 0 && <G o={go(t, 1.1)}><Trace pts={[[330, 250], [260, 268], [190, 226]]} k={go(t, 1.2, 0.6)} c={C.red} w={6} /><path d="M208 214L186 224L198 246" stroke={C.red} strokeWidth={6} fill="none" strokeLinecap="round" /></G>}
        </G>
        {b === 0 ? <><Title n={n} lines={["It went up", "without a", "single word."]} tall={["It went up without", "a single word."]} y={310} size={88} ts={78} ty={230} o={go(t, 0.3)} /></>
          : <><G><W x={wide(n, 96, 450)} y={wide(n, 350, 250)} size={wide(n, 176, 170)} a={wide(n, "start", "middle") as "start"}>{count.toLocaleString("en-IN")}</W></G>
            <Title n={n} lines={["times watched.", "Sent on 10 times."]} y={450} size={60} ts={58} ty={336} o={go(bt, 0.7)} />
            <Small n={n} y={620} ty={1600} size={27} ts={29} lines={["The most watched film of", "your school life. Seen 31 Dec 2026."]} o={go(bt, 1.8)} /></>}
      </Sheet>
    );
  },
};

const Greeting = () => <g><Ink d={box(-120, -120, 240, 240, 8)} fill={C.pink} /><path d={disc(0, 28, 44)} fill={C.yellow} /><W y={-52} size={38} a="middle">{"Happy"}</W><W y={-14} size={30} a="middle" w={600}>any day</W><Pen d="M-20 34q20 20 40 0" w={5} /></g>;
const ring = (n: number, r: number, k: number) => Array.from({ length: n }, (_, i) => <circle key={i} cx={Math.cos((i / n) * 6.283) * r} cy={Math.sin((i / n) * 6.283) * r} r={k} fill={[C.red, C.yellow, C.green, C.white][(i + n) % 4]} stroke={C.ink} strokeWidth={2.4} />);
const Rangoli = () => <g><Ink d={box(-120, -120, 240, 240, 8)} fill="#8a93d6" /><g>{ring(16, 82, 13)}{ring(10, 50, 13)}{ring(5, 20, 11)}</g><g strokeLinecap="round" fill="none"><path d={line([[112, 112], [84, 86], [62, 62]])} stroke={C.ink} strokeWidth={40} /><path d={line([[112, 112], [84, 86], [62, 62]])} stroke="#a66a3f" strokeWidth={31} /></g></g>;
const same: Scene = {
  id: "same", bg: C.navy, steps: ["So we ran the same test on your page.", "A greeting for the day. A little light.", "Your own children, making something. Seven times the light."],
  draw: (n) => {
    const { t, b, bt } = n, inn = go(bt, 0.1, 0.7), on = b === 1 ? flick(bt, 0.8) * 0.2 : b === 2 ? flick(bt, 0.8) : 0;
    return (
      <Sheet c={C.navy}>
        <G x={wide(n, 1090, 450)} y={wide(n, 400, 960)} s={wide(n, 1.18, 1.22)}>
          <Rig on={on} t={t} halo={b === 2 ? 640 : 240} tape={false} k={b ? 1 : go(t, 0.2, 1.2)} />
          {b === 0 && <G y={186} o={go(t, 1)}><path d={box(-74, -74, 148, 148, 8)} fill="none" stroke={C.yellow} strokeWidth={5} strokeDasharray="14 12" /><W y={20} size={64} a="middle" c={C.yellow}>?</W></G>}
          {b === 1 && <G x={(1 - inn) * 800} y={190} s={0.86}><Greeting /></G>}
          {b === 2 && <><G x={-inn * 30} y={190 + inn * 60} s={0.86 * (1 - inn)} o={1 - inn}><Greeting /></G><G x={(1 - inn) * 800} y={190} s={0.86}><Rangoli /></G></>}
        </G>
        {b === 0 && <Title n={n} lines={["So we ran", "the same test", "on your page."]} tall={["So we ran the same", "test on your page."]} y={300} size={86} ts={78} ty={250} c={C.white} o={go(t, 0.2)} />}
        {b > 0 && <>
          <Title n={n} lines={b === 1 ? ["A greeting", "for the day.", "A little light."] : ["Your own", "children, making", "something."]} tall={b === 1 ? ["A greeting for the day.", "A little light."] : ["Your own children,", "making something."]} y={220} size={76} ts={68} ty={210} c={C.white} />
          <G x={wide(n, 104, 220)} y={wide(n, 580, 1440)}>
            {[[4, 1], [27, 2]].map(([v, k]) => { const w = v * 15 * (b === k ? go(bt, 1, 1) : b > k ? 1 : 0); return b >= k && <G key={v} y={(k - 1) * 84}><G x={18} y={-2} s={0.8}><Heart c={k === 2 ? C.yellow : "#8f9ad8"} /></G><path d={box(56, -22, Math.max(8, w), 42, 8, 0.8)} fill={k === 2 ? C.yellow : "#8f9ad8"} /><W x={72 + w} y={17} size={48} c={C.white}>{String(v)}</W></G>; })}
          </G>
          <Small n={n} y={755} ty={1610} size={24} ts={27} lines={["Likes on the middle post. Day posts, Nov and Dec 2026.", ...(b === 2 ? ["School-life films, Jan to Apr 2026."] : [])]} tall={["Likes on the middle post. Day posts, Nov and", b === 2 ? "Dec 2026. School-life films, Jan to Apr 2026." : "Dec 2026."]} c="#c5cdf5" o={go(bt, 1.2)} /></>}
      </Sheet>
    );
  },
};

const HOMES: [string, boolean][] = [[C.pink, true], [C.mint, false], [C.orange, true], [C.white, false], [C.yellow, true]];
const gate: Scene = {
  id: "gate", bg: C.sky, steps: ["1:20 PM. The bell rings, and 900 children go home.", "But the wire stops at the gate."],
  draw: (n) => {
    const { t, b, bt } = n, kids = 6;
    const sp: P = wide(n, [290, 800] as P, [280, 960] as P), hp = (i: number): P => wide(n, [830 + i * 168, 800] as P, [120 + i * 168, 1500] as P);
    const wire: P[] = wide(n, [[500, 770], [580, 806], [640, 742], [690, 792]] as P[], [[450, 1010], [520, 1070], [430, 1130], [500, 1200]] as P[]);
    return (
      <Sheet c={C.sky}>
        <path d={wide(n, "M-2000 798H4000V3000H-2000Z", "M-2000 958H4000V3000H-2000Z")} fill="#8ed39a" /><path d={wide(n, "M-2000 798H4000V3000H-2000Z", "M-2000 958H4000V3000H-2000Z")} fill="url(#pkS)" /><Pen d={wide(n, "M-2000 798H4000", "M-2000 958H4000")} w={5} />
        {n.tall && <Pen d="M-2000 1500H4000" w={5} />}
        <G x={sp[0]} y={sp[1]} s={wide(n, 0.98, 1.05)}><School /></G>
        {HOMES.map(([c, tank], i) => { const [x, y] = hp(i); return <G key={i} x={x} y={y} s={wide(n, 0.86, 0.84)}><Home c={c} tank={tank} /><Bulb x={-6} y={-184} s={0.62} on={0} /></G>; })}
        {Array.from({ length: kids }, (_, i) => { const k = b ? 1 : clamp((t - 0.8 - i * 0.35) / 5), [hx, hy] = hp(i % 5), x0 = sp[0] + 30, x = n.tall ? mix(x0 + 40, hx + 40, k) : mix(x0 + 60, hx - 10 + (i === 5 ? 60 : 0), k), y = n.tall ? mix(1000, hy + 20, k) : 850 + (i % 2) * 14; return <At key={i} x={x} y={y} s={0.62} back bag={[C.red, C.yellow, C.green, C.pink, C.orange, C.blue][i]} skin={i % 4} hair={i % 2 ? "plaits" : "crop"} wear={i % 2 ? "skirt" : "school"} step={k < 1 && t < STILL ? Math.sin(t * 9 + i) : 0} o={go(t, 0.5 + i * 0.35, 0.3)} />; })}
        {b === 1 && <><Wire pts={wire} k={go(bt, 0.2, 1)} c={C.red} w={12} /><G o={go(bt, 1.1, 0.3)} x={wire[3][0]} y={wire[3][1]}><Pen d={wide(n, "M2 2l26 8M2 4l24 22M0 6l12 30", "M2 2l24 14M0 4l14 28M-2 6l-4 32")} c={C.copper} w={6} /></G></>}
        {b === 0 ? <Title n={n} mid lines={["1:20 PM. 900 children go home."]} tall={["1:20 PM.", "900 children", "go home."]} y={170} size={78} ts={84} ty={170} o={go(t, 0.2)} />
          : <Title n={n} mid lines={["But the wire stops at the gate."]} tall={["But the wire", "stops at", "the gate."]} y={170} size={82} ts={84} ty={170} />}
        {b === 1 && <Small n={n} x={800} a="middle" y={240} ty={440} size={32} ts={34} lines={["What did they do, make, find out today? Home can’t see it yet."]} tall={["What did they find out today?", "Home can’t see it yet."]} o={go(bt, 1.2)} />}
      </Sheet>
    );
  },
};

const QS: { l: string[]; w: number; x: number; tx: number; ty: number; d: number }[] = [
  { l: ["“Is she scared", "to be wrong?”"], w: 280, x: 215, tx: 240, ty: 560, d: 60 },
  { l: ["“Her answer is wrong.", "What happens then?”"], w: 380, x: 595, tx: 660, ty: 560, d: 130 },
  { l: ["“He’s only in nursery.", "What is he learning?”"], w: 380, x: 1010, tx: 240, ty: 1070, d: 60 },
  { l: ["“He read it all night.", "Why did he forget?”"], w: 370, x: 1390, tx: 660, ty: 1070, d: 130 },
];
const wonder: Scene = {
  id: "wonder", bg: C.navy, steps: ["Some questions a parent never asks at the gate.", "Each one is a bulb, waiting for its wire. Let’s light four."],
  draw: (n) => {
    const { t, b, bt } = n, all = b ? flick(bt, 0.3) : 0, k0 = go(b ? 9 : t, 0.2, 1);
    const rows: P[][] = n.tall ? [[[-300, 520], [240, 562], [660, 562], [1200, 520]], [[-300, 1030], [240, 1072], [660, 1072], [1200, 1030]]] : [[[-600, 290], [215, 332], [800, 346], [1390, 332], [2200, 290]]];
    return (
      <Sheet c={C.navy}>
        {rows.map((r, i) => <Wire key={i} pts={r} c={b ? C.orange : "#5b67ab"} on={all} t={t} k={k0} w={8} />)}
        {QS.map((q, i) => {
          const x = wide(n, q.x, q.tx), y0 = wide(n, 338, q.ty), k = go(b ? 9 : t, 0.7 + i * 0.4, 0.8), on = b ? flick(bt, 0.6 + i * 0.4) : 0;
          return <G key={i} x={x} y={y0} r={sway(t, 5 + i, 1.2, i)} o={k}><path d={`M0 0V${q.d}`} stroke={on > 0.5 ? C.orange : "#5b67ab"} strokeWidth={8} /><G y={q.d - 10} r={180}><Bulb on={on} s={0.86} halo={250} /></G>
            <G y={q.d + 196} r={i % 2 ? 1.5 : -1.5}><Ask lines={q.l} w={q.w} size={31} on={on} /></G></G>;
        })}
        {b === 0 ? <Title n={n} lines={["Some questions a parent", "never asks at the gate."]} tall={["Some questions", "a parent never asks", "at the gate."]} mid y={130} size={76} ts={74} ty={190} c={C.white} o={go(t, 0.2)} />
          : <Title n={n} lines={["Each one is a bulb,", "waiting for its wire."]} mid y={130} size={76} ts={74} ty={210} c={C.yellow} />}
      </Sheet>
    );
  },
};

const joinS: Scene = {
  id: "join", bg: C.mint, steps: ["Your website says: Science is learned by doing.", "Your Instagram shows a child doing it.", "Join the two, and a parent believes both."],
  draw: (n) => {
    const { t, b, bt } = n, on = b === 2 ? flick(bt, 1) : 0, A: P = wide(n, [430, 500] as P, [450, 640] as P), B: P = wide(n, [1200, 500] as P, [450, 1290] as P);
    const l: P[] = wide(n, [[680, 560], [720, 620], [770, 640]] as P[], [[230, 850], [210, 900], [250, 960]] as P[]), r: P[] = wide(n, [[1046, 580], [960, 652], [880, 640]] as P[], [[306, 1230], [170, 1160], [240, 1040]] as P[]);
    const k = b === 2 ? go(bt, 0.3, 0.6) : 0, mid = wide(n, [[770, 640], [mix(790, 825, k), mix(660, 640, k)], [mix(800, 880, k), mix(690, 640, k)]] as P[], [[250, 960], [mix(290, 258, k), mix(985, 1000, k)], [mix(330, 240, k), mix(990, 1040, k)]] as P[]);
    return (
      <Sheet c={C.mint}>
        {b === 2 && <circle cx={wide(n, 825, 640)} cy={wide(n, 440, 970)} r={420 * on} fill="url(#pkG)" />}
        <Wire pts={l} on={on} t={t} c={C.red} /><Wire pts={mid} on={on} t={t} c={C.red} />{b > 0 && <Wire pts={r} on={on} t={t} rev c={C.red} k={b > 1 ? 1 : go(bt, 0.6)} />}
        <G x={A[0]} y={A[1]} o={go(t, 0.2)} s={wide(n, 1, 1.05)}>
          <Ink d={box(-290, -170, 580, 350, 14)} fill={C.ink} streak={false} off={0} /><path d={box(-272, -152, 544, 314, 8)} fill="#0d0d12" /><path d="M-272 -112H272" stroke="#34343f" strokeWidth={3} />{[0, 1, 2].map((q) => <circle key={q} cx={-250 + q * 22} cy={-132} r={6} fill={[C.red, C.yellow, C.green][q]} />)}<W x={250} y={-124} size={20} w={600} a="end" c="#b7b7c4">your website</W>
          <W y={-10} size={48} a="middle" c={C.white}>{["“Science is learned", "by doing.”"]}</W><path d={box(-70, 92, 140, 40, 8)} fill="#d4a63c" /><Ink d={shape([[-350, 184], [350, 184], [320, 212], [-320, 212]], 8)} fill={C.grey} />
        </G>
        {b > 0 && <G x={B[0]} y={B[1]} s={pop(b > 1 ? 9 : bt, 0.1) * wide(n, 1, 0.98)} r={2}><Phone id="jph" w={290} h={430}><W x={0} y={-178} size={22} w={600} a="middle">your Instagram</W><G y={-4} s={0.98}><Film on={1} t={t} /></G><path d={box(-130, 166, 200, 14, 5)} fill="#e1e5f2" /></Phone></G>}
        <G x={wide(n, 825, 640)} y={wide(n, 547, 1077)} s={wide(n, 1.1, 1.1)}>{b === 2 && <Bulb on={on} halo={0} />}</G>
        {b === 2 && <Wire pts={wide(n, [[825, 640], [828, 600], [825, 556]] as P[], [[258, 1000], [440, 1030], [600, 1075], [636, 1076]] as P[])} on={on} t={t} c={C.red} k={go(bt, 0.6, 0.4)} />}
        {b === 0 && <Title n={n} lines={["You already said it."]} mid y={180} size={88} ts={84} ty={300} o={go(t, 0.2)} />}
        {b === 1 && <Title n={n} lines={["And a child already did it."]} tall={["And a child", "already did it."]} mid y={180} size={84} ts={84} ty={220} />}
        {b === 2 && <Title n={n} lines={["Join the two,", "and a parent believes both."]} tall={["Join the two, and a", "parent believes both."]} mid y={130} size={74} ts={70} ty={220} />}
      </Sheet>
    );
  },
};
export const partA = { open, film, watched, same, gate, wonder, join: joinS };
