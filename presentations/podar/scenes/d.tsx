import type { ReactNode } from "react";
import { C, G, HAND, Line, Paint, SANS, Wash, Words } from "../kit/paint";
import { Head, Person, Stand } from "../kit/people";
import type { Look } from "../kit/people";
import { Bubble, Butterfly, DoorFrame, HandPlant, Mark, Page, Pencil, Sample, Shoe, Tiffin, Title } from "../kit/props";
import { Logo } from "../kit/logo";
import { box, clamp, curve, go, mix, oval, pop, smooth, soft, straight, sway } from "../kit/pencil";
import type { P } from "../kit/pencil";
import { saath } from "../saath";
import type { Scene } from "./types";
import { Floor, girl, mother } from "./a";

// ---------- 16. their page, one more line on the door
const T = 190, tile = box(0, 0, T, T), strip = straight([[46, 0], [144, 0], [144, T * 3], [46, T * 3]], true), stripT = box(0, 0, T, T * 3), sheetW = soft(-T * 1.5 - 24, -412, T * 3 + 48, 412 + T * 2 + 46, 26);
const tiles: { c: string; el: ReactNode }[] = [
  { c: "#fbe1d6", el: <G x={95} y={90} s={0.62}><Butterfly /></G> },
  { c: "#dcebf0", el: <G x={86} y={118} s={0.6}><Tiffin open /></G> },
  { c: "#fdeec6", el: <><circle cx={95} cy={95} r={70} fill="#fff8e2" stroke={C.coral} strokeWidth={4} /><G x={95} y={108} s={0.76}><Head hair="crop" eyes="closed" /></G></> },
  { c: "#e6efd9", el: <G x={95} y={146} s={0.42}><HandPlant /></G> },
  { c: "#e6dfeb", el: <G x={95} y={100} s={0.86}><Head {...girl.kid} eyes="happy" mouth="grin" /></G> },
  { c: "#f6e3c9", el: <G x={95} y={100} s={0.76}><Shoe /></G> },
];
const page: Scene = {
  id: "page", bg: C.paper, steps: ["Your page could look like this.", "Every post, one more line on the door."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 900, s: 1.34 } : { x: b ? mix(800, 520, go(bt, 0, 1)) : 800, y: 515, s: 0.84 }, k = (i: number) => go(t, 0.6 + i * 0.16, 0.6), climb = b ? clamp((bt - 0.5) / 2.6) * 9 : 0;
    return <g>
      <Page />
      <G {...at} o={go(t, 0.1, 0.7)}><Paint p={sheetW} w={3} />
        <G y={-20}><circle cx={-T * 1.5 + 52} cy={-316} r={46} fill="#ecd9bc" stroke={C.ink} strokeWidth={2.4} /><G x={-T * 1.5 + 16} y={-316}><Mark y={16} /><Mark y={-2} /><Mark y={-20} c={C.coral} /></G>
          <Words x={-T * 1.5 + 118} y={-322} size={32} font={SANS} w={700}>Podar, Bhopal</Words><Words x={-T * 1.5 + 118} y={-282} size={28} font={HAND} c={C.soft}>Ten years of small lines</Words></G>
        <G x={-T * 1.5} y={-236 - 0}><G y={12}>{tiles.map((q, i) => <G key={i} x={(i % 2) * 2 * T} y={Math.floor(i / 2) * T} o={k(i + 1)}><Paint p={tile} under={q.c} w={2.2} />{q.el}</G>)}
          <G x={T} o={k(0)}><Paint p={stripT} under="#fbf3df" w={0} /><Paint p={strip} c={C.wood} a={0.5} w={2.4} off={0} />{Array.from({ length: 9 }, (_, i) => <G key={i} x={59} y={T * 3 - 30 - i * 60}><Mark y={0} k={b ? clamp(climb - i) : i < 5 ? go(t, 1.6 + i * 0.14, 0.4) : 0} c={i === 8 ? C.coral : C.ink} w={5} label={String(i + 1)} /></G>)}{[1, 2].map((r) => <Line key={r} p={straight([[0, r * T], [T, r * T]])} w={5} c={C.page} o={1} />)}<Paint p={stripT} under="none" w={2.2} /></G></G></G>
      </G>
      {b === 1 && !tall && <G x={1170} y={826} o={go(bt, 0.2, 0.9)}><G s={0.78}><DoorFrame />{Array.from({ length: 10 }, (_, i) => <Mark key={i} y={-120 - i * 58} k={clamp(climb * 1.12 - i)} c={i === 9 ? C.coral : C.ink} label={String(i + 1)} w={5} />)}</G><Stand x={-62} y={0} s={1.1} {...girl.small} up={0.8} look={0.5} mouth="grin" /></G>}
      <Title n={n} step={0} lines={["Your page could look like this."]} tallLines={["Your page could", "look like this."]} y={104} ty={170} />
      <Title n={n} step={1} lines={["Every post, one more line on the door."]} tallLines={["Every post, one more", "line on the door."]} y={104} size={62} ty={170} tsize={62} />
      <Sample x={tall ? 450 : at.x} y={tall ? 1540 : 872} o={go(t, 1.6)} />
    </g>;
  },
};

// ---------- 17. you say yes first
const sheetP = soft(-92, -118, 184, 236, 6), okP = curve([[-34, 2], [-10, 30], [44, -40]]), longT = soft(60, 690, 1480, 44, 12), shortT = soft(-330, 0, 660, 36, 12);
const desk: [string, Look][] = [["You", { hair: "crop", wear: "coat", top: C.night, specs: true }], ["Head office", { hair: "long", wear: "coat", top: C.plum, skin: C.skin3 }], ["Parents", { ...mother }]];
const yes: Scene = {
  id: "yes", bg: C.paper, steps: ["You see everything first.", "Where head office has a rule, we follow it.", "Only then does it go out."],
  draw: (n) => {
    const { t, b, bt, tall } = n, spots: P[] = tall ? [[610, 590], [610, 1010], [610, 1430]] : [[420, 570], [910, 570], [1390, 570]];
    const pos = b === 0 ? smooth(t, 0.3, 1.2) - 1 : b === 1 ? smooth(bt, 0.1, 1.1) : 1 + smooth(bt, 0.1, 1.1), i0 = Math.max(0, Math.floor(pos)), u = pos - i0, A = spots[Math.min(2, i0)], B = spots[Math.min(2, i0 + 1)];
    const px = (pos < 0 ? spots[0][0] + pos * -500 : mix(A[0], B[0], u)) + (tall ? Math.sin(clamp(u) * Math.PI) * 60 : 0), py = (pos < 0 ? spots[0][1] + pos * 60 : mix(A[1], B[1], u)) - Math.sin(clamp(u) * Math.PI) * (tall ? 0 : 120);
    const tick = b === 0 ? smooth(t, 1.7, 0.6) : 1, stamp = b === 1 ? pop(bt, 1.4, 0.5) : b === 2 ? 1 : 0;
    return <g>
      <Page />
      {desk.map(([label, q], i) => { const [x, y] = spots[i], on = b >= i, glad = b > i || (i === 0 ? tick > 0.9 : i === 1 ? stamp > 0.5 : bt > 1.2), sx = tall ? 260 : x - 190; return <G key={label} o={go(t, 0.1 + i * 0.2, 0.8) * (on ? 1 : 0.38)}>
        <G x={sx} y={y - (tall ? 40 : 60)} s={tall ? 0.98 : 1.14}><Person kind="adult" {...q} legs={false} look={0.6} eyes={!on ? "open" : glad ? "happy" : "down"} mouth={on && glad ? "grin" : "small"} l={[[-54, 74], [-34, 150]]} r={[[64, 72], [82, 146]]} /></G>
        {tall && <G x={450} y={y + 118}><Paint p={shortT} c={C.wood} /></G>}<Words x={tall ? 450 : x - 90} y={tall ? y + 200 : 796} size={42} a="middle" font={HAND} w={700}>{label}</Words></G>; })}
      {!tall && <Paint p={longT} c={C.wood} k={go(t, 0.1, 1)} />}
      <G x={px} y={py} r={sway(t, 5, 0.8)}><Paint p={sheetP} w={2.6} /><G y={-46} s={0.6}><Shoe /></G><Line p={straight([[-64, 18], [64, 18]])} w={2} o={0.4} /><Line p={straight([[-64, 38], [36, 38]])} w={2} o={0.4} />
        <G x={42} y={74} s={0.8}><Line p={okP} k={tick} w={12} c={C.moss} o={1} /></G>{stamp > 0 && <G x={-38} y={78} r={-14} s={stamp}><Line p={oval(0, 0, 46, 24)} w={5} c={C.plum} /><Words x={0} y={6} size={18} a="middle" font={SANS} w={700} c={C.plum}>Mumbai</Words></G>}</G>
      <Title n={n} step={0} lines={["You see everything first."]} tallLines={["You see", "everything first."]} y={150} ty={190} />
      <Title n={n} step={1} lines={["Where head office has a rule, we follow it."]} tallLines={["Where head office has", "a rule, we follow it."]} y={150} size={62} ty={190} tsize={66} />
      <Title n={n} step={2} lines={["Only then does it go out."]} tallLines={["Only then", "does it go out."]} y={150} ty={190} />
    </g>;
  },
};

// ---------- 18. one day she holds the pencil
const taller: Scene = {
  id: "taller", bg: C.paper, steps: ["One day, she will hold the pencil.", "And you will ask her again. “How was school?”", "“Come, sit. Let me tell you.” That is what a school is for."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = smooth(t, 0.1, 1.4), at = tall ? { x: 430, y: 1540, s: 1.06 } : { x: 1150, y: 838, s: 0.94 }, drawn = go(t, 2, 0.8), mum = -458 * 1.16 - 6;
    return <g>
      <Page /><Floor y={at.y} k={go(t, 0, 1.4)} />
      <G {...at}>
        <DoorFrame k={k} />
        {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((a, i) => <Mark key={a} y={-215 - i * 24} k={go(t, 0.8 + i * 0.07, 0.4)} label={i % 2 ? "" : String(a)} o={0.6} w={3.4} />)}
        <Mark y={mum} k={drawn} c={C.coral} w={6} label="Maa" />
        <G o={go(t, 0.5, 0.9)}>
          <Stand x={-66} y={0} s={1.16} {...mother} look={b ? -0.7 : 0.1} up={b ? 0.2 : 0.6} eyes={b === 2 ? "happy" : "open"} mouth={b === 2 ? "grin" : "smile"} />
          <Stand x={-262} y={0} s={1.3} {...girl.teen} look={0.8} up={0.2} eyes={b === 2 ? "happy" : "open"} mouth={b === 0 ? "smile" : "grin"} tilt={3} r={[[88, -14], [106, mix(-118, -112, drawn)]]} l={b === 2 ? [[-58, 66], [-74, 108 + sway(t, 2.4, 5)]] : [[-50, 60], [-46, 120]]} />
          <G x={mix(6, 66, drawn)} y={mum + 2} r={180}><Pencil /></G>
        </G>
        {b >= 1 && <G x={tall ? 200 : 238} y={-(tall ? 960 : 690)} s={(b === 1 ? pop(bt, 0.4) : 0.8) * 0.98} o={b === 2 ? 0.55 : 1}><Bubble w={450} h={124} tail={[tall ? -200 : -210, tall ? 330 : 128]}><Words x={0} y={16} size={50} a="middle" font={HAND} w={700}>How was school?</Words></Bubble></G>}
        {b === 2 && <G x={tall ? -60 : -560} y={tall ? -790 : -470} s={pop(bt, 0.6)}><Bubble w={tall ? 640 : 400} h={tall ? 150 : 190} tail={tall ? [-180, 150] : [186, 128]}><Words x={0} y={tall ? 18 : -12} size={46} a="middle" font={HAND} w={700} c={C.coral} lh={1.2}>{tall ? "Come, sit. Let me tell you." : ["Come, sit.", "Let me tell you."]}</Words></Bubble></G>}
      </G>
      <Title n={n} step={0} lines={["One day, she will", "hold the pencil."]} x={120} y={270} a="start" size={74} ty={210} tsize={74} />
      {b > 0 && <Title n={n} step={b} lines={b === 1 ? ["And you will", "ask her again."] : ["That is what a", "school is for."]} x={120} y={b === 1 ? 270 : 170} a="start" size={74} ty={210} tsize={74} />}
    </g>;
  },
};

// ---------- 19. one story, one teacher, one morning
const under = curve([[0, 0], [160, -8], [360, 6], [560, -4]]);
const begin: Scene = {
  id: "begin", bg: C.paper, steps: ["Give us one teacher and one morning.", "We will bring you one story."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = smooth(t, 0.2, 1.4), X = tall ? 450 : 1160;
    return <g>
      <Page />
      <G x={X - 90} y={tall ? 1360 : 800} s={tall ? 0.86 : 0.8}><DoorFrame k={k} /><Wash p={straight([[78, -2], [352, -2], [620, 90], [-60, 90]], true)} c={C.sun} a={0.22} o={go(t, 1.2)} />
        {Array.from({ length: 10 }, (_, i) => <Mark key={i} y={-90 - i * 52} k={go(t, 1 + i * 0.08, 0.4)} label={String(i + 1)} o={0.7} />)}<Mark y={-90 - 10 * 52} k={b ? smooth(bt, 0.6, 0.8) : 0} c={C.coral} w={7} label="11" />
        <G o={go(t, 0.9, 0.9)}><Stand x={215} y={-4} s={1.1} kind="adult" hair="bun" wear="saree" top={C.sky} low={C.plum} bindi eyes="happy" mouth="smile" r={[[62, 60], [84, 112]]} /><Stand x={318} y={16} s={0.92} {...girl.small} bag={C.coral} eyes="happy" mouth="grin" l={[[-50, 34], [-30, -30]]} r={[[56, 24], [68, -36 + sway(t, 1.8, 6)]]} /></G>
        {b === 1 && <G x={mix(6, 70, smooth(bt, 0.6, 0.8))} y={-90 - 520} r={180}><Pencil /></G>}
      </G>
      {b === 0 ? <Title n={n} step={0} lines={["Give us one teacher", "and one morning."]} x={120} y={300} a="start" size={74} ty={210} tsize={72} /> : <><Title n={n} step={1} lines={["We will bring you", "one story."]} x={120} y={300} a="start" size={74} ty={210} tsize={72} /><G x={tall ? 270 : 124} y={tall ? 346 : 424}><Line p={under} k={smooth(bt, 0.9, 0.9) * 0.62} w={7} c={C.coral} /></G></>}
      <G o={b ? go(bt, 1.4) : 0}>{tall ? <><Logo x={360} y={1466} w={180} /><Words x={450} y={1590} size={30} a="middle" font={SANS} w={500}>{`WhatsApp ${saath.whatsappShown}`}</Words></> : <><Logo x={122} y={610} w={210} /><Words x={122} y={740} size={29} font={SANS} w={500}>{`WhatsApp ${saath.whatsappShown}`}</Words></>}</G>
    </g>;
  },
};
export const partD = { page, yes, taller, begin };
