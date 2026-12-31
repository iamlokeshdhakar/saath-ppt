import { C, Corners, Back, Flip, G, Glow, Hindi, Line, Page, Print, Ring, SIGN, Words, Write } from "../kit/ink";
import { Bust, Person, pupil } from "../kit/people";
import type { Look } from "../kit/people";
import { Car, Joystick, Say, Shield, Table } from "../kit/things";
import { box, go, hop, mix, oval, pop, smooth, sway } from "../kit/draw";
import { Logo } from "../kit/logo";
import type { Scene } from "./types";
import { Note, Title } from "./parts";

/** Yellow brush mark with a number, as on a results poster. */
export const Marks = ({ children, s = 1 }: { children: string; s?: number }) => <G s={s}><path d="M-74 -20Q-40 -31 0 -26T78 -24Q66 -8 80 8Q58 26 20 22T-70 25Q-62 8 -82 -2Q-66 -10 -74 -20Z" fill={C.yellow} /><Words y={19} size={52} a="middle" c={C.tie}>{children}</Words></G>;
const first: Look = { hair: "braids", skin: C.skin1, mouth: "flat" };

// ---------- 1. the front and the back
const back: Scene = {
  id: "back", bg: C.maroon, steps: ["Every school has this photo.", "A face, a name, a number.", "What is written on the back?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1000, s: 1.12 } : { x: 1170, y: 452, s: 1 }, W = 480, H = 640;
    const land = pop(t, 0.25, 0.7), k = b === 2 ? smooth(bt, 0.3, 1.1) : 0;
    const front = <g><Print w={W} h={H} edge={24} foot={132} vb="-60 -72 120 134"><Bust look={{ ...first, eyes: t < 900 && t % 4.2 > 4.02 ? "closed" : "open" }} /></Print>
      <Words y={H / 2 - 82} size={34} a="middle" w={700} c={C.ink} o={b >= 1 ? 1 : 0.0}>A NAME</Words><G y={H / 2 - 40} s={0.95 * (b >= 1 ? pop(bt + (b > 1 ? 9 : 0), 0.9) : 0)}><Marks>97%</Marks></G></g>;
    const rear = <Back w={W} h={H}><Write x={0} y={60} size={330} lines={["?"]} a="middle" k={go(bt, 1.5, 0.8)} wide={200} pen={false} /></Back>;
    return (
      <g>
        <Page c={C.maroon} id="m" />
        <G {...at}><Glow id="b1" r={620} c="#ff9d6b" o={0.35} /><G s={mix(1.25, 1, land)} r={mix(-9, 2.5, land) + sway(t, 7, 0.5)} o={go(t, 0.2, 0.3)}>
          {b < 2 && <Corners w={W} h={H} s={70} c={C.deep} />}
          <Flip k={k} front={front} back={rear} />
          {b === 1 && <G x={2} y={-104}><Ring k={go(bt, 0.2, 0.8)} rx={134} ry={164} c={C.yellow} /></G>}
        </G></G>
        <G x={tall ? 370 : 112} y={tall ? 80 : 74} o={go(t, 0.3)}><Logo light w={160} /></G>
        {b === 0 && <Title n={n} y={380} size={104} ts={92} ty={300} lines={["Every school", "has this", "photo."]} tall={["Every school", "has this photo."]} />}
        {b === 1 && <Title n={n} y={380} size={104} ts={92} ty={300} lines={["A face.", "A name.", "A number."]} tall={["A face. A name.", "A number."]} />}
        {b === 2 && <Title n={n} y={380} size={104} ts={92} ty={300} c={C.yellow} at={0.5} lines={["What is", "written on", "the back?"]} tall={["What is written", "on the back?"]} />}
        {b === 0 && <Words x={tall ? 450 : 114} y={tall ? 1560 : 716} size={tall ? 36 : 31} w={500} a={tall ? "middle" : "start"} c="#f1cfc4" o={go(t, 1.2)}>{tall ? ["A short story,", "for Suraj Premier Convent"] : ["A short story, for Suraj Premier Convent"]}</Words>}
      </g>
    );
  },
};

// ---------- 2. sixty-eight photos
/** 68 photographs and two badges, set out as on the school's own Class X poster. */
const spots = (tall: boolean) => { const cols = tall ? 8 : 14, full = tall ? 8 : 4, rest = 68 - cols * full, dx = tall ? 104 : 107, dy = tall ? 111 : 118, pad = (cols - rest - 2) / 2; const out: { x: number; y: number; row: number; shield?: boolean }[] = []; for (let r = 0; r <= full; r++) for (let c = 0; c < cols; c++) { const x = (c - (cols - 1) / 2) * dx, y = r * dy; if (r < full) out.push({ x, y, row: r }); else if (c >= pad && c < cols - pad) out.push({ x, y, row: r, shield: c === pad || c === cols - pad - 1 }); } return out; };
const W68 = spots(false), T68 = spots(true);
export const photosMade = [W68, T68].map((s) => s.filter((p) => !p.shield).length);
export const Small = ({ i, w = 84, h = 104 }: { i: number; w?: number; h?: number }) => <Print w={w} h={h} edge={5} vb="-60 -75 120 150" sh={0.7}><Bust {...pupil(i)} /></Print>;
const wall: Scene = {
  id: "wall", bg: C.cream, steps: ["Many schools frame the toppers.", "You framed 68 students.", "And the last row got the gold badges."],
  draw: (n) => {
    const { t, b, bt, tall } = n, all = tall ? T68 : W68, x0 = tall ? 450 : 800, y0 = tall ? 540 : 288, tb = b === 1 ? bt : b > 1 ? 9 : 0;
    let p = -1;
    return (
      <g>
        <Page c={C.cream} dots={C.maroon} o={0.08} id="c" />
        {b === 0 ? <g>
          {[0, 1, 2].map((i) => <G key={i} x={tall ? 450 + (i - 1) * 270 : 800 + (i - 1) * 350} y={(tall ? 900 : 480) + (i === 1 ? -30 : 20)} r={(i - 1) * 3 + sway(t, 6, 0.6, i)} s={pop(t, 0.35 + i * 0.18) * (tall ? 0.86 : 1.06)}><path d={box(-146, -186, 292, 372, 8)} fill={C.amber} /><path d={box(-134, -174, 268, 348, 5)} fill={C.yellow} /><Print w={236} h={316} edge={12} foot={72} vb="-60 -72 120 128" sh={0}><Bust {...pupil([24, 12, 33][i])} /></Print><G y={124}><Marks s={0.72}>{["96%", "97%", "95%"][i]}</Marks></G></G>)}
          <Title n={n} c={C.maroon} a="middle" x={800} y={170} lines={["Many schools frame the toppers."]} tall={["Many schools", "frame the toppers."]} />
        </g> : <g>
          <G x={x0} y={y0}>
            {b === 2 && <G y={(tall ? 8 * 111 : 4 * 118)} o={go(bt, 0.1)}><path d={box(tall ? -330 : -760, -66, tall ? 660 : 1520, 132, 20)} fill={C.yellow} opacity={0.85} /></G>}
            {all.map((q, j) => { if (!q.shield) p++; const at = 0.15 + (j / all.length) * 1.7, k = pop(tb, at, 0.45), dim = b === 2 && q.row < (tall ? 8 : 4) ? mix(1, 0.42, go(bt, 0.1)) : 1; return <G key={j} x={q.x} y={q.y + (b === 2 && q.shield ? hop(bt, 0.7, 0.5, 26) : 0)} s={k} o={dim}>{q.shield ? <Shield s={0.95} /> : <Small i={p} />}</G>; })}
          </G>
          {b === 1 ? <Title n={n} c={C.maroon} a="middle" x={800} y={118} lines={["You framed 68 students."]} tall={["You framed", "68 students."]} /> : <Title n={n} c={C.maroon} a="middle" x={800} y={118} lines={["And the last row got the gold badges."]} tall={["And the last row", "got the gold badges."]} ts={78} />}
          <Hindi name="sansar" x={tall ? 450 : 800} y={tall ? 440 : 196} size={tall ? 76 : 58} c={C.red} o={go(n.t, 0.5)} />
          <Note n={n} c={C.maroon} a="middle" x={800} y={868} lines={["Your Class X results poster, 2023-24: 68 photographs, from 93% to 60%. These faces are drawn, not your students."]} tall={["Your Class X results poster, 2023-24:", "68 photographs, from 93% to 60%.", "These faces are drawn, not your students."]} />
        </g>}
      </g>
    );
  },
};

// ---------- 3. the same name, two years apart
const Nobody = () => <g><rect x={-90} y={-110} width={180} height={220} fill="#a8c9dd" /><path d={oval(0, -14, 27, 33)} fill="#6f93ab" /><path d="M-74 112C-70 50 -40 36 0 36S70 50 74 112Z" fill="#6f93ab" /></g>;
const two: Scene = {
  id: "two", bg: C.album, steps: ["One name is on two of your walls.", "What happened in those two years?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, A = tall ? { x: 250, y: 860 } : { x: 470, y: 520 }, B = tall ? { x: 650, y: 860 } : { x: 1130, y: 520 }, S = tall ? 0.94 : 1.1, k = b ? smooth(bt, 0.25, 0.9) : 0, k2 = b ? smooth(bt, 0.55, 0.9) : 0;
    const card = (cls: string, m: string) => <g><Print w={300} h={420} edge={16} foot={112} vb="-60 -72 120 134"><Nobody /></Print><Words y={138} size={27} a="middle" c={C.ink} w={700}>{cls}</Words><G y={176}><Marks s={0.78}>{m}</Marks></G></g>;
    const line = tall ? "M330 1130C360 1240 540 1240 570 1130" : "M668 560C740 640 860 640 932 560";
    return (
      <g>
        <Page c={C.album} id="a" o={0.04} />
        <G {...A} s={S * pop(t, 0.3)} r={-3}><Corners w={300} h={420} c="#120d0f" /><Flip k={k} front={card("Class 10", "68.4%")} back={<Back w={300} h={420} />} /></G>
        <G {...B} s={S * pop(t, 0.9)} r={2.5}><Corners w={300} h={420} c="#120d0f" /><Flip k={k2} front={card("Class 12", "83.4%")} back={<Back w={300} h={420} />} /></G>
        {b === 0 ? <><Line d={line} c={C.yellow} w={7} dash="2 20" o={go(t, 1.4)} /><G x={tall ? 450 : 800} y={tall ? 1300 : 690} s={pop(t, 1.7)}><Words size={tall ? 92 : 84} a="middle" c={C.yellow} font={SIGN}>+15</Words></G></>
          : <G x={tall ? 450 : 800} y={tall ? 960 : 640} s={pop(bt, 1.1)}><Words size={380} a="middle" c={C.yellow} font={SIGN}>?</Words></G>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={150} lines={["One name is on two of your walls."]} tall={["One name is on", "two of your walls."]} /> : <Title n={n} a="middle" x={800} y={150} lines={["What happened in those two years?"]} tall={["What happened in", "those two years?"]} />}
        <Note n={n} a="middle" x={800} lines={["Your Class X poster of 2023-24 and your Class XII poster of 2025-26. We show no name and no face here, on purpose."]} tall={["Your Class X poster of 2023-24 and", "Class XII poster of 2025-26. We show", "no name and no face here, on purpose."]} />
      </g>
    );
  },
};

// ---------- 4. the car
const car: Scene = {
  id: "car", bg: "#1d6a70", steps: ["Your students built a car.", "And this is its back."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1240 : 720, run = smooth(t, 0.5, 2.6) + sway(t, 5, 0.03), k = b ? smooth(bt, 0.9, 1) : 0, into = b ? go(bt, 0.1, 0.8) : 0;
    const cx = mix(tall ? -260 : -300, tall ? 340 : 620, run), W = tall ? 760 : 900, H = tall ? 640 : 520;
    return (
      <g>
        <Page c="#1d6a70" id="t" />
        {b === 0 ? <g>
          <Table y={floor} /><Line d={`M-2700 ${floor + 80}H4700M-2700 ${floor + 170}H4700`} c={C.wood2} w={3} o={0.5} />
          <G x={cx} y={floor + 34} s={tall ? 1.3 : 1.7}><Car spin={(cx + 300) * 1.4} lights bump={t < 900 && run < 1 ? Math.abs(Math.sin(t * 17)) * 2 : 0} /></G>
          <G x={tall ? 710 : 1300} y={floor + 120} s={tall ? 1.45 : 1.6}><Person kid half hair="crop" wear="polo" skin={C.skin2} mouth="big" eyes={tall ? "down" : "side"} l={[[-46, -130], [-28, -92]]} r={[[46, -130], [16, -96]]} tilt={-5 + sway(t, 3, 2)} /></G>
          <G x={tall ? 700 : 1290} y={floor + 40} s={tall ? 1 : 1.1}><Joystick lean={-18 + sway(t, 1.7, 14)} /></G>
          <Title n={n} a="middle" x={800} lines={["Your students built a car."]} tall={["Your students", "built a car."]} />
        </g> : <g>
          <G x={tall ? 450 : 800} y={tall ? 900 : 500} s={mix(0.8, 1, into)} o={into} r={-1.2}>
            <Flip k={k} front={<Print w={W} h={H} edge={20}><rect x={-600} y={-500} width={1200} height={1000} fill="#1d6a70" /><path d="M-600 130H600V500H-600Z" fill={C.wood} /><G y={150} s={tall ? 1.7 : 1.9}><Car lights /></G></Print>}
              back={<Back w={W} h={H} lines={false}><Words y={tall ? -30 : -14} size={tall ? 50 : 54} w={500} a="middle" c="#7d6a52" lh={1.2}>{tall ? ["“No description", "has been added", "to this video.”"] : ["“No description has been", "added to this video.”"]}</Words></Back>} />
          </G>
          <Title n={n} a="middle" x={800} lines={["And this is its back."]} tall={["And this", "is its back."]} />
        </g>}
        <Note n={n} a="middle" x={800} lines={["Your YouTube Short “Joystick controlled car made by Suraj school students”: about 2,700 views, read on 31 December 2026. Our drawing."]} tall={["Your YouTube Short “Joystick controlled car", "made by Suraj school students”: about 2,700", "views, read 31 December 2026. Our drawing."]} />
      </g>
    );
  },
};

// ---------- 6. a parent, at night
const asks = ["Who will teach her?", "What will she make?", "What if she gets 60%?"];
const parent: Scene = {
  id: "parent", bg: "#1c2350", steps: ["At night, a parent asks about the back.", "The hardest answer is already on your wall."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1330 : 740, m = tall ? { x: 450, y: floor + 280, s: 1.6 } : { x: 420, y: floor + 300, s: 1.72 };
    const spot = tall ? [[270, 520], [620, 660], [330, 800]] : [[980, 300], [1190, 460], [980, 620]];
    return (
      <g>
        <Page c="#1c2350" id="n" />
        <G x={m.x} y={tall ? 1180 : 560}><Glow id="ph" r={420} c="#8fd0ff" o={0.38} /></G>
        <G x={tall ? 740 : 150} y={tall ? 480 : 330}><circle r={48} fill="#f8eec0" /><circle cx={18} cy={-10} r={42} fill="#1c2350" /></G>
        <G {...m}><Person half wear="kurti" hair="long" top={C.amber} eyes="down" mouth={b ? "smile" : "flat"} l={[[-66, -206], [-20, -176]]} r={[[66, -206], [22, -172]]} tilt={3 + sway(t, 5, 1)} /><G x={2} y={-190} r={-4}><path d={box(-25, -42, 50, 84, 8)} fill="#14121a" /><path d={box(-21, -37, 42, 74, 5)} fill="#bfe6ff" /></G></G>
        <Table y={floor + 60} c="#3a2f58" edge="#2a2145" />
        {asks.map((a, i) => { const hit = i === 2, dim = b && !hit ? mix(1, 0.25, go(bt, 0.1)) : 1, k = pop(t, 0.6 + i * 0.7); return <G key={a} x={spot[i][0] + sway(t, 5, 5, i)} y={spot[i][1]} s={k * (tall ? 0.92 : 1)} o={dim}><Say w={i === 2 ? 540 : 480} h={104} tail={tall ? 40 : -150} c={b && hit ? C.yellow : C.white}><Words y={17} size={50} a="middle" c={C.ink}>{a}</Words></Say></G>; })}
        {b === 1 && <G x={tall ? 450 : 1060} y={tall ? 1500 : 790} o={go(bt, 0.5)} s={tall ? 1.02 : 1}>{[-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((c, i) => <G key={i} x={c * 100} y={hop(bt, 0.7 + i * 0.07, 0.4, 16)} s={pop(bt, 0.5 + i * 0.07)}>{i === 0 || i === 7 ? <Shield /> : <Small i={i + 56} w={88} h={108} />}</G>)}</G>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={130} lines={["At night, a parent asks about the back."]} tall={["At night, a parent", "asks about the back."]} ts={80} size={80} /> : <Title n={n} a="middle" x={800} y={130} size={76} lines={["The hardest answer is already on your wall."]} tall={["The hardest answer is", "already on your wall."]} ts={76} />}
      </g>
    );
  },
};
export const partA = { back, wall, two, car, parent };
