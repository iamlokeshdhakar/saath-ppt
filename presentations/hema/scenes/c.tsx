import { C, Cut, G, Pen, Words } from "../kit/paper";
import { Adult, Glow, Head, Kid } from "../kit/people";
import type { Look } from "../kit/people";
import { Phone, Play, Say } from "../kit/things";
import { BALOO, H, PlainPost, Sample, samples } from "../kit/posts";
import { blob, box, clamp, cut, disc, go, line, mix, pop, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Note, Title } from "./a";

// The deeper half: how teachers handle children, and why no other school could post it.
const Fill = ({ c }: { c: string }) => <rect x={-2600} y={-2600} width={7000} height={7000} fill={c} />;
const puff = (w: number, h: number) => blob([[-w * 0.5, 0], [-w * 0.46, -h * 0.36], [-w * 0.24, -h * 0.52], [0, -h * 0.46], [w * 0.22, -h * 0.55], [w * 0.45, -h * 0.38], [w * 0.52, 0], [w * 0.44, h * 0.38], [w * 0.2, h * 0.5], [-w * 0.04, h * 0.44], [-w * 0.26, h * 0.52], [-w * 0.45, h * 0.36]], 3);
/** A thought, not a question said aloud. */
const Think = ({ w, h, tail, fill = C.white, children }: { w: number; h: number; tail: P; fill?: string; children: React.ReactNode }) => <g>{[0.62, 0.84, 1].map((k, i) => <circle key={k} cx={tail[0] * k} cy={tail[1] * k} r={14 - i * 4} fill={fill} />)}<Cut d={puff(w, h)} fill={fill} />{children}</g>;

// ---------- what parents only wonder
const quilt = blob([[-250, 0], [-240, -74], [-150, -104], [0, -96], [180, -110], [330, -84], [372, 0], [372, 60], [-250, 60]], 2), frame = box(-330, 30, 740, 56, 8, 2);
const wonder: Scene = {
  id: "wonder", bg: C.night, steps: ["Some questions, parents ask.", "The deeper ones, they only wonder."],
  draw: (n) => {
    const { t, b, bt, tall } = n, bed = tall ? { x: 430, y: 1390, s: 1.05 } : { x: 760, y: 740, s: 1.15 };
    const small = ["Bus?", "Fees?", "Timings?", "Class size?"];
    const deep = [["Will they understand", "my shy child?"], ["What happens when", "he makes a mistake?"], ["What do they do", "when he is angry?"], ["Does anyone", "listen to him?"]];
    const sp: P[] = tall ? [[200, 560], [480, 640], [250, 760], [610, 800]] : [[420, 300], [640, 380], [930, 300], [1180, 380]];
    const dp: P[] = tall ? [[265, 500], [635, 610], [265, 790], [650, 880]] : [[270, 318], [640, 270], [1010, 290], [1370, 360]];
    const mother: P = [bed.x + 110 * bed.s, bed.y + 40];
    return (
      <g>
        <Fill c={C.night} /><rect x={-2600} y={bed.y + 60} width={7000} height={4000} fill={C.night2} />
        {!tall && <G x={1420} y={560}><Cut d={box(-10, 0, 20, 270, 4)} fill="#2c6f6b" /><Glow id="lampw" r={250} o={0.7} /><Cut d={cut([[-46, 10], [-30, -62], [30, -62], [46, 10]], 6)} fill={C.lamp} /></G>}
        <G x={mother[0]} y={mother[1] + 30} s={bed.s * 1.12}><Adult top={C.red} low={C.lamp} trim={C.lamp} bindi hair="bun" look={-0.8} eyes={b ? "down" : "open"} mouth="flat" l={[[-60, -170], [-96, -126]]} r={[[50, -176], [30, -130]]} /></G>
        <G {...bed}><Cut d={box(-330, -40, 740, 90, 14, 2)} fill={C.mint} /><Cut d={blob([[-300, -30], [-290, -76], [-200, -92], [-120, -74], [-112, -30], [-200, -18]])} fill={C.white} sh={3} />
          <G x={-214} y={-112 + sway(t, 4, 1.5)} r={-24} s={0.95}><Head hair="crop" skin={C.skin2} eyes="closed" mouth="smile" /></G>
          <Cut d={quilt} fill={C.teal} />{[-150, -40, 70, 180, 290].map((x, i) => <G key={x} x={x} y={-34 + (i % 2) * 34}><path d={disc(0, 0, 15)} fill={i % 2 ? C.lamp : C.sage} /></G>)}
          <Cut d={frame} fill="#a4693f" /><G x={-340}><Cut d={box(-22, -190, 44, 300, 12, 2)} fill="#a4693f" /></G><G x={410}><Cut d={box(-20, -70, 40, 180, 12, 2)} fill="#a4693f" /></G></G>
        {small.map((q, i) => <G key={q} x={sp[i][0]} y={sp[i][1] + sway(t, 4, 5, i)} s={pop(t, 0.5 + i * 0.35) * (b ? 1 - go(bt, i * 0.06, 0.35) : 1)}><Say w={q.length * 23 + 60} h={86} tail={i < 2 ? "right" : "left"}><Words x={0} y={13} size={38} a="middle" w={700} c={C.ink}>{q}</Words></Say></G>)}
        {b === 1 && deep.map((q, i) => { const s = tall ? 1.02 : 1; const tail: P = [(mother[0] - dp[i][0]) * (tall ? 0.22 : 0.34), (mother[1] - 330 - dp[i][1]) * (tall ? 0.3 : 0.62)]; return <G key={i} x={dp[i][0]} y={dp[i][1] + sway(t, 5, 7, i * 1.4)} s={pop(bt, 0.5 + i * 0.75) * s}><Think w={tall ? 390 : 350} h={150} tail={[tail[0], Math.max(tail[1], 104)]} fill={i % 2 ? C.lamp : "#fff6e0"}><Words x={0} y={-8} size={tall ? 32 : 29} a="middle" w={700} c={C.ink} lh={1.2}>{q}</Words></Think></G>; })}
        {b === 0 ? <Title n={n} lines={["Some questions, parents ask."]} tallLines={["Some questions,", "parents ask."]} y={130} size={70} ty={200} /> : <Title n={n} lines={["The deeper ones, they only wonder."]} tallLines={["The deeper ones,", "they only wonder."]} y={130} size={70} ty={200} />}
      </g>
    );
  },
};

// ---------- the classroom door
const doorW = 330, leaf = box(0, -560, doorW, 560, 4, 2), jamb = box(-26, -590, doorW + 52, 594, 6, 2), pane = box(56, -500, doorW - 112, 170, 5, 1.5);
const spill = (w: number) => cut([[0, 0], [w, 0], [w + 820, 1040], [-945, 1040]], 4, 1);
const door: Scene = {
  id: "door", bg: "#bfd9cb", steps: ["The answers are behind this door.", "Good teachers give them every day."],
  draw: (n) => {
    const { t, b, bt, tall } = n, open = b ? go(bt, 0.15, 1.3) : 0, d = tall ? { x: 450, y: 1270, s: 1.35 } : { x: 960, y: 790, s: 1.08 }, turn = mix(1, 0.2, open);
    return (
      <g>
        <Fill c="#bfd9cb" /><path d={`M-2600 ${d.y - (tall ? 260 : 210)}H4400V4400H-2600Z`} fill="#a9cbb9" /><path d={`M-2600 ${d.y}H4400V4400H-2600Z`} fill="#7ea893" />
        <G {...d}><G x={-doorW / 2}>
          <G o={0.35 + open * 0.65}><path d={spill(doorW)} fill={C.glow} fillOpacity={mix(0.25, 0.85, open)} transform={`scale(1 ${mix(0.08, 1, open)})`} /></G>
          <Cut d={jamb} fill="#a4693f" /><path d={box(0, -560, doorW, 560, 2, 0)} fill="#ffe7ae" />
          <defs><clipPath id="room"><rect x={0} y={-560} width={doorW} height={560} /></clipPath></defs>
          <g clipPath="url(#room)"><rect x={0} y={-150} width={doorW} height={150} fill="#e9c98c" /><Cut d={box(24, -500, 200, 130, 5, 1.5)} fill={C.deep} /><Words x={124} y={-420} size={40} a="middle" font={BALOO}>अ आ इ</Words>
            {/* she comes down to the child's height */}
            <G x={112} y={96} s={1.02}><Adult top={C.red} low={C.lamp} trim={C.lamp} bindi hair="bun" look={1} mouth="smile" r={[[62, -190], [92, -196 + sway(t, 2.4, 3)]]} l={[[-56, -178], [-20, -136]]} /></G>
            <path d={blob([[30, 6], [40, -58], [112, -84], [178, -56], [196, 6]])} fill={C.red} /><path d={blob([[24, 8], [40, -10], [112, -16], [184, -10], [202, 8]])} fill={C.lamp} />
            <G x={252} y={-6} s={1.12}><Kid top={C.lamp} low={C.teal} hair="crop" skin={C.skin2} look={-1} mouth="smile" l={[[-40, -122], [-50, -118]]} /></G></g>
          <G sx={turn} sy={1}><Cut d={leaf} fill={C.teal} sh={3} /><path d={pane} fill={open > 0.6 ? C.sage : C.glow} fillOpacity={0.85} /><Pen d={`M${doorW / 2} -500V-332M56 -416H${doorW - 56}`} c={C.teal} w={9} /><path d={box(56, -280, doorW - 112, 210, 5, 1.5)} fill={C.deep} fillOpacity={0.35} /><circle cx={doorW - 30} cy={-300} r={12} fill={C.lamp} /></G>
        </G></G>
        <G x={tall ? 180 : 420} y={tall ? 1530 : 868} s={tall ? 1.35 : 1.3}><Adult top={C.dusk} low={C.deep} trim={C.white} back hair="plait" /></G>
        {!tall && <G x={1440} y={330}><Cut d={box(-110, -80, 220, 160, 6, 2)} fill="#a4693f" /><path d={box(-98, -68, 196, 136, 3, 1)} fill="#fff6e0" /><path d={disc(-44, 6, 26)} fill={C.red} /><path d={cut([[0, 40], [30, -14], [62, 40]], 4)} fill={C.teal} /><circle cx={60} cy={-36} r={14} fill={C.lamp} /></G>}
        {b === 0 ? <Title n={n} c={C.deep} x={110} y={120} size={66} lines={["The answers are", "behind this door."]} tallLines={["The answers are", "behind this door."]} ty={200} /> : <Title n={n} c={C.deep} x={110} y={120} size={66} lines={["Good teachers", "give them", "every day."]} tallLines={["Good teachers give", "them every day."]} ty={200} />}
      </g>
    );
  },
};

// ---------- "Don't run!"
const foot = blob([[-7, -12], [5, -13], [8, 0], [4, 13], [-5, 13], [-8, 0]], 0.4);
const dont: Scene = {
  id: "dont", bg: C.sage, steps: ["“Don’t run!” So what should he do?", "“Walk, please.” Now he knows.", "One line from a teacher. One small film."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1380 : 760, still = t >= 900;
    const cycle = still ? 0.5 : (t * 0.33) % 1, x = b ? mix(tall ? 300 : 620, tall ? 420 : 820, go(bt, 0, 3)) : still ? (tall ? 470 : 800) : mix(tall ? 250 : 520, tall ? 640 : 1040, 0.5 - Math.cos(cycle * Math.PI * 2) / 2);
    const right = b ? true : still || cycle < 0.5;
    const say = b === 0 ? ["“Don’t", "run!”"] : ["“Walk,", "please.”"];
    const sayAt: P = tall ? [265, 720] : [360, 330], th: P = tall ? [640, 850] : [1230, 330];
    return (
      <g>
        <Fill c={["#f3b9a4", "#cfe4d8", C.deep][b]} />
        {b < 2 && <>
          <path d={`M-2600 ${floor - (tall ? 60 : 40)}H4400V4400H-2600Z`} fill={b ? C.sage : "#e08e72"} />
          {[0, 1, 2, 3, 4, 5].map((i) => <G key={i} x={(tall ? -60 : 40) + i * (tall ? 260 : 300)} y={floor - (tall ? 60 : 40)}><Cut d={box(-13, -560, 26, 560, 4, 1.5)} fill={b ? "#b9d6c7" : "#eda68e"} sh={0} /></G>)}
          <G x={tall ? 190 : 250} y={floor + (tall ? 150 : 100)} s={tall ? 1.4 : 1.36}><Adult top={C.red} low={C.lamp} trim={C.lamp} bindi hair="bun" look={1} mouth={b ? "smile" : "o"} r={b ? [[58, -184], [84, -168 + sway(t, 2.2, 5)]] : [[62, -214], [92, -262 + sway(t, 0.7, 6)]]} /></G>
          {b === 1 && [0, 1, 2, 3, 4].map((i) => <G key={i} x={(tall ? 330 : 660) + i * (tall ? 74 : 92)} y={floor + (tall ? 150 : 108) + (i % 2 ? 14 : -10)} r={90} s={1.4} o={0.55 * go(bt, 0.5 + i * 0.4, 0.4)}><path d={foot} fill={C.deep} /></G>)}
          <G x={x + (tall ? 180 : 260)} y={floor + (tall ? 130 : 90) - (b ? 0 : Math.abs(sway(t, 0.36, 26)))} r={b ? 0 : (right ? 1 : -1) * 10} s={tall ? 1.5 : 1.42}>
            <Kid top={C.lamp} low={C.teal} hair="crop" skin={C.skin2} bag={C.teal} walk={b ? (still ? 0.4 : Math.sin(bt * 5) * 0.5 * (1 - go(bt, 2.2, 0.8))) : still ? 1.1 : Math.sin(t * 17) * 1.2} look={b ? -0.4 : right ? 1 : -1} mouth={b ? "smile" : "o"} l={b ? undefined : [[-44, -126], [-52, -150 + sway(t, 0.36, 12)]]} r={b ? undefined : [[44, -126], [52, -100 + sway(t, 0.36, 12)]]} /></G>
          <G x={sayAt[0] + (tall ? 0 : 40)} y={sayAt[1] + (tall ? 0 : 0)} s={pop(bt, 0.5)}><Say w={tall ? 330 : 300} h={tall ? 200 : 180} tail="left"><Words x={0} y={tall ? -10 : -10} size={tall ? 64 : 58} a="middle" c={b ? C.teal : C.red} lh={1.1}>{say}</Words></Say></G>
          <G x={th[0]} y={th[1] + sway(t, 3.5, 6)} s={pop(bt, 1.3)}><Think w={tall ? 330 : 320} h={tall ? 230 : 210} tail={tall ? [20, 190] : [b ? -90 : -110, 190]}>{b === 0 ? <G r={sway(t, 1.6, 9)}><Words x={0} y={56} size={160} a="middle" c={C.red}>?</Words></G> : <G s={2.6}>{[-1, 1].map((k) => <G key={k} x={k * 16} y={k * 6 + sway(t, 1.4, 3, k)}><path d={foot} fill={C.teal} /></G>)}</G>}</Think></G>
        </>}
        {b === 2 && <>
          <G x={tall ? 450 : 1080} y={(tall ? 1000 : 456) + (1 - go(bt, 0.1)) * 340} r={tall ? 0 : 3} s={tall ? 1.42 : 1.18}><Glow id="dg" r={520} o={0.55} />
            <Phone id="dreel" w={380} h={660} bg={H.red} head={false}><G x={-190} y={-200} s={1.27}>{samples[9].draw("dr", still ? 900 : Math.max(0, bt - 0.4))}</G><rect x={-190} y={-340} width={380} height={142} fill={H.red} /><rect x={-190} y={174} width={380} height={170} fill={H.red} /><Words x={-154} y={-262} size={27} font={BALOO} c={H.cloth}>HEMA SCHOOL</Words><rect x={-154} y={262} width={308} height={8} rx={4} fill="#fff" fillOpacity={0.4} /><rect x={-154} y={262} width={Math.max(8, 308 * (still ? 0.8 : (Math.max(0, bt - 0.4) % 6) / 6))} height={8} rx={4} fill={H.gold} /></Phone></G>
          {!tall && <><G x={250} y={872} s={1.36}><Adult top={C.red} low={C.lamp} trim={C.lamp} bindi hair="bun" look={1} mouth="big" r={[[66, -200], [96, -244 + sway(t, 1.8, 6)]]} /></G><G x={478} y={872} s={1.36}><Adult top={C.white} low={C.night2} trim={C.sage} wear="shirt" hair="short" skin={C.skin2} look={1} tash /></G></>}
        </>}
        {b === 0 && <Title n={n} c={C.ink} x={110} y={140} size={66} lines={["“Don’t run!” So what should he do?"]} tallLines={["“Don’t run!”", "So what should", "he do?"]} ty={190} />}
        {b === 1 && <Title n={n} c={C.deep} x={110} y={140} size={66} lines={["“Walk, please.” Now he knows."]} tallLines={["“Walk, please.”", "Now he knows."]} ty={210} />}
        {b === 2 && <Title n={n} x={110} y={150} size={70} lines={["One line", "from a teacher.", "One small film."]} tallLines={["One line from a teacher.", "One small film."]} ts={64} ty={200} />}
        {b === 2 && <Note n={n} x={114} y={370} o={0.8}>{tall ? "A sample by Saath. Your teachers confirm the words." : "A sample by Saath. Your teachers confirm the words."}</Note>}
      </g>
    );
  },
};

// ---------- the series
const team: (Look & { x: number })[] = [{ x: -330, top: C.red, low: C.lamp, trim: C.lamp, hair: "bun", bindi: true }, { x: -110, top: C.white, low: C.night, trim: C.mint, wear: "shirt", hair: "short", skin: C.skin2, tash: true }, { x: 110, top: C.lamp, low: C.red, trim: C.red, wear: "kurti", hair: "plait", skin: C.skin3 }, { x: 330, top: C.dusk, low: C.deep, trim: C.white, hair: "greybun", glasses: true }];
const series: Scene = {
  id: "series", bg: C.teal, steps: ["Every week, one thing to try tonight.", "A design can be copied. Your teachers can’t."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 0.9) : 0, still = t >= 900;
    const at0: P[] = tall ? [[245, 640], [655, 640], [245, 1060], [655, 1060]] : [[258, 480], [620, 480], [982, 480], [1344, 480]], at1: P[] = tall ? [[165, 700], [355, 620], [545, 620], [735, 700]] : [[330, 330], [640, 282], [960, 282], [1270, 330]];
    return (
      <g>
        <Fill c={C.teal} />{b > 0 && <G x={tall ? 450 : 800} y={tall ? 1000 : 700} o={k}><Glow id="sg" r={tall ? 620 : 720} o={0.8} /></G>}
        {b > 0 && <path d={`M-2600 ${tall ? 1420 : 846}H4400V4400H-2600Z`} fill={C.deep} />}
        {b > 0 && team.map((p, i) => <G key={i} x={(tall ? 450 : 800) + p.x * (tall ? 0.6 : 1)} y={(tall ? 1440 + (i % 2) * 60 : 872) + (1 - go(bt, 0.3 + i * 0.12)) * 520} s={tall ? 1.35 : 1.36}><Adult {...p} look={0} mouth={i % 2 ? "smile" : "big"} l={i === 0 ? [[-60, -206], [-86, -256 + sway(t, 1.7, 7)]] : undefined} r={i === 3 ? [[60, -206], [86, -256 + sway(t, 1.9, 7)]] : undefined} /></G>)}
        {[9, 10, 11, 12].map((s, i) => { const z = mix(tall ? 1.28 : 1.12, tall ? 0.68 : 0.86, k); return <G key={s} x={mix(at0[i][0], at1[i][0], k)} y={mix(at0[i][1], at1[i][1], k) + (b ? sway(t, 4, 6, i) : 0)} r={mix([-1.5, 1, -1, 1.5][i], [-8, -3, 3, 8][i], k)} s={pop(t, 0.3 + i * 0.35) * z}><G x={-150} y={-150}>{samples[s].draw("se" + i, still ? 900 : Math.max(0, t - 0.8 - i * 0.6))}</G></G>; })}
        {b === 0 ? <Title n={n} a="middle" x={800} y={150} size={68} lines={["Every week, one thing to try tonight."]} tallLines={["Every week,", "one thing to", "try tonight."]} ty={170} ts={74} /> : <Title n={n} a="middle" x={800} y={104} size={60} lines={["A design can be copied. Your teachers can’t."]} tallLines={["A design can", "be copied. Your", "teachers can’t."]} ty={150} ts={70} />}
        <Note n={n} a="middle" x={800} y={b ? 884 : 790}>Samples by Saath. Your teachers choose and confirm each one.</Note>
      </g>
    );
  },
};

// ---------- the same festival
const festival: Scene = {
  id: "festival", bg: "#3a1a63", steps: ["On Diwali, this is everywhere.", "Same Diwali. Now it is yours."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 0.8) : 0, cx = tall ? 450 : 800, cy = tall ? 900 : 500, z = tall ? 1.7 : 1.5;
    const fan: [number, number, number][] = tall ? [[-190, -210, -9], [190, -190, 8], [-200, 220, 6], [195, 240, -7], [0, 10, 0]] : [[-540, 20, -9], [540, 10, 9], [-275, -14, -4], [275, -8, 5], [0, 0, 0]];
    return (
      <g>
        <Fill c={b ? C.night2 : "#3a1a63"} />
        {fan.map(([x, y, r], i) => <G key={i} x={cx + x * mix(1, 1.9, k)} y={cy + y + k * 60} r={r + sway(t, 4, 1.2, i)} s={pop(t, 0.2 + i * 0.22) * z * (tall ? 0.66 : 0.9) * mix(1, 0.72, k)} o={mix(1, i === 4 ? 0 : 0.28, k)}><G x={-150} y={-150}><PlainPost i={0} id={"fe" + i} /></G></G>)}
        {b > 0 && <G x={cx} y={cy}><G o={go(bt, 0.5)}><Glow id="fg" r={tall ? 620 : 620} /></G><G r={(1 - go(bt, 0.5)) * -14} s={pop(bt, 0.5, 0.8) * (tall ? 2.35 : 1.95)}><G x={-150} y={-150}>{samples[13].draw("fd", t >= 900 ? 900 : Math.max(0, bt - 0.9))}</G></G></G>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={130} size={70} lines={["On Diwali, this is everywhere."]} tallLines={["On Diwali, this", "is everywhere."]} ty={190} /> : <Title n={n} a="middle" x={800} y={130} size={70} lines={["Same Diwali. Now it is yours."]} tallLines={["Same Diwali.", "Now it is yours."]} ty={210} />}
        {b === 0 ? <Note n={n} a="middle" x={800} y={846}>Drawn by us as an example.</Note> : <Note n={n} a="middle" x={800} y={858}>A sample by Saath. Your teachers confirm the words.</Note>}
      </g>
    );
  },
};

// ---------- the school bag
const bagBody = blob([[-190, 0], [-206, -150], [-170, -270], [0, -300], [170, -270], [206, -150], [190, 0], [0, 14]], 2), pocket = cut([[-140, -20], [-146, -150], [146, -150], [140, -20]], 18, 2), flap = cut([[-150, -262], [150, -262], [172, -180], [0, -150], [-172, -180]], 14, 2);
const Card = ({ children }: { children: React.ReactNode }) => <g><Cut d={box(-100, -120, 200, 240, 8, 2)} fill={C.white} />{children}</g>;
const offer: Scene = {
  id: "offer", bg: "#fff3d6", steps: ["In one month, you get this.", "From you, three small things."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1380 : 780;
    const got = [
      { name: ["The month’s", "plan"], d: <Card><rect x={-80} y={-98} width={160} height={30} fill={C.teal} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={box(-80 + (i % 3) * 56, -56 + Math.floor(i / 3) * 42, 46, 34, 3, 0.6)} fill={[H.gold, H.navy, H.red, H.gold][[0, 4, 8, 9].indexOf(i)] ?? C.mint} />)}</Card> },
      { name: ["4 films", "and 8 posts"], d: <g transform="scale(.88)"><G r={-10} x={-34}><G x={-105} y={-105} s={0.7}><Sample i={10} id="of1" /></G></G><G r={8} x={20} y={26}><G x={-105} y={-105} s={0.7}><Sample i={9} id="of2" /></G><G x={84} y={-88}><Play r={26} /></G></G></g> },
      { name: ["Photo", "permission form"], d: <Card><path d={disc(-44, -66, 24)} fill={C.sage} /><path d={box(-10, -80, 84, 12, 5, 0.5)} fill={C.mint} /><path d={box(-10, -58, 60, 12, 5, 0.5)} fill={C.mint} />{[0, 1, 2].map((i) => <g key={i}><path d={box(-74, -16 + i * 40, 26, 26, 4, 0.6)} fill={C.white} stroke={C.teal} strokeWidth={4} />{i !== 1 && <Pen d={`M-68 ${-2 + i * 40}l6 7l14 -17`} c={C.red} w={5} />}<path d={box(-34, -10 + i * 40, 106 - i * 16, 13, 5, 0.5)} fill={C.mint} /></g>)}</Card> },
      { name: ["Our", "report card"], d: <Card><Words x={0} y={-78} size={25} a="middle" c={C.deep}>Report card</Words>{[0, 1, 2].map((i) => <g key={i}><path d={box(-78, -42 + i * 46, 100, 13, 5, 0.5)} fill={C.mint} /><path d={box(50, -50 + i * 46, 28, 28, 4, 0.6)} fill={C.white} stroke={C.teal} strokeWidth={4} /></g>)}</Card> },
    ];
    const gx: P[] = tall ? [[240, 560], [660, 560], [240, 930], [660, 930]] : [[600, 400], [860, 400], [1120, 400], [1380, 400]];
    const need = [
      { name: ["One hour with", "your front office"], d: <g><Cut d={disc(0, 0, 92, 92, 14, 0.01)} fill={C.white} /><circle r={80} fill="none" stroke={C.teal} strokeWidth={10} /><path d="M0 0L0 -58A58 58 0 1 1 -1 -58Z" fill={C.lamp} opacity={0.6} /><Pen d="M0 0V-54" c={C.ink} w={9} /><G r={t >= 900 ? 60 : bt * 60}><Pen d="M0 0V-40" c={C.red} w={9} /></G><circle r={8} fill={C.ink} /></g> },
      { name: ["One morning", "to film"], d: <g><G r={-90}><g><rect x={-54} y={-92} width={108} height={184} rx={16} fill={C.ink} /><rect x={-46} y={-84} width={92} height={168} rx={9} fill={C.glow} /></g></G><circle cx={0} cy={8} r={30} fill={C.dusk} /><path d="M-84 30Q0 6 84 30V46H-84Z" fill={C.teal} /><path d="M0 62L-46 150M0 62L46 150" stroke={C.ink} strokeWidth={10} strokeLinecap="round" /></g> },
      { name: ["Your", "signature"], d: <g><Cut d={box(-104, -70, 208, 150, 8, 2)} fill={C.white} /><Pen d="M-78 48H78" c={C.sage} w={4} /><path d={line([[-66, 36], [-46, -6], [-32, -14], [-38, 34], [-14, 8], [2, 34], [22, 10], [36, 32], [70, 14]])} fill="none" stroke="#1c4fa0" strokeWidth={6} strokeLinecap="round" /><G x={74} y={12} r={34}><Cut d={cut([[-8, -140], [8, -140], [8, -22], [0, 0], [-8, -22]], 3, 0.6)} fill={C.red} /></G></g> },
    ];
    const nx: P[] = tall ? [[250, 620], [250, 900], [250, 1190]] : [[380, 450], [800, 450], [1220, 450]];
    return (
      <g>
        <Fill c={b ? C.lamp : "#fff3d6"} />
        {b === 0 && <><path d={`M-2600 ${floor}H4400V4400H-2600Z`} fill="#f2d79a" />
          <G x={tall ? 450 : 270} y={floor + (tall ? 130 : 40)} s={tall ? 0.95 : 1.12}><path d="M-60 -290Q0 -380 60 -290" fill="none" stroke={C.red} strokeWidth={20} strokeLinecap="round" /><Cut d={bagBody} fill={C.red} sh={8} /><Cut d={pocket} fill="#c23a2c" sh={3} /><Pen d="M-110 -112H110" c={C.lamp} w={7} /><G y={-262} sy={mix(1, -0.55, go(t, 0.35, 0.5))} sx={1}><G y={262}><Cut d={flap} fill="#e85a48" sh={3} /></G></G></G>
          {got.map((g, i) => { const p = go(t, 0.7 + i * 0.4, 0.8), from: P = tall ? [450, floor - 60] : [270, floor - 260]; return <G key={i} x={mix(from[0], gx[i][0], p)} y={mix(from[1], gx[i][1], p) - Math.sin(p * Math.PI) * 120 + sway(t, 4, 4, i)} r={(1 - p) * -40 + [-3, 2, -2, 3][i]} s={(0.2 + p * 0.8) * (tall ? 1 : 1.04)} o={clamp(p * 3)}>{g.d}</G>; })}
          {got.map((g, i) => <Words key={i} x={gx[i][0]} y={gx[i][1] + (tall ? 172 : 190)} size={tall ? 34 : 31} w={700} a="middle" c={C.ink} o={go(t, 1.2 + i * 0.4)} lh={1.15}>{g.name}</Words>)}
        </>}
        {b === 1 && need.map((g, i) => <g key={i}><G x={nx[i][0]} y={nx[i][1] + (i === 1 ? -20 : 0) + sway(t, 4, 4, i)} s={pop(bt, 0.3 + i * 0.5) * (tall ? 1.05 : 1.5)}>{g.d}</G><Words x={tall ? 430 : nx[i][0]} y={nx[i][1] + (tall ? -8 : 262)} size={tall ? 44 : 38} w={700} a={tall ? "start" : "middle"} c={C.ink} lh={1.15} o={go(bt, 0.6 + i * 0.5)}>{g.name}</Words></g>)}
        {b === 0 ? <Title n={n} c={C.deep} x={110} y={140} lines={["In one month, you get this."]} tallLines={["In one month,", "you get this."]} ty={200} /> : <Title n={n} c={C.ink} x={110} y={140} lines={["From you, three small things."]} tallLines={["From you,", "three small things."]} ty={210} ts={74} />}
      </g>
    );
  },
};
export const partC = { wonder, door, dont, series, festival, offer };
