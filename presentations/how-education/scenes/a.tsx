import type { ReactNode } from "react";
import { Bar, Bubble, C, Card, Fill, G, Get, It, Note, Pen, Pencil, Point, Ribbon, Said, Step, Title, Txt } from "../kit/base";
import { blob, clamp, go, line, mix, pop, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Person, SKIN } from "../kit/people";
import type { Who } from "../kit/people";
import { Book, Slip, Writes } from "../kit/register";
import { pathScene } from "../kit/shared";
import type { Scene } from "../kit/types";
import { Logo } from "../kit/logo";

const NAMES = ["Kabir", "Meher", "Zoya", "Ishaan", "Tara", "Arjun", "Myra", "Rehan"];
const teacher: Who = { hair: "bun", wear: "saree", top: "#8d3b4a", trim: "#e7b7a0", bindi: true };
const first: Scene = { id: "first", bg: C.paper, steps: ["On day one, a good teacher doesn’t teach.", "First, she learns the names."], draw: (n) => {
  const { t, b, bt, tall } = n, x = tall ? 450 : 1130, y = tall ? 1130 : 560, k = b ? go(bt, 0.1, 0.8) : 0, s = tall ? 1.35 : 1.3;
  return <g><Fill c={C.paper} /><Ribbon n={n} />
    <G x={x} y={y + sway(t, 6, 3)} s={s * go(t, 0.1, 0.9)}><Person {...teacher} eyes={b ? "down" : "open"} tilt={b ? 3 : 0} /></G>
    <G x={x} y={y - 6}><rect x={tall ? -1200 : -430} y={0} width={tall ? 2400 : 2400} height={26} rx={tall ? 0 : 13} fill="#b98355" /><rect x={tall ? -1200 : -390} y={26} width={2400} height={1400} fill="#a26f45" /></G>
    {b === 0 && <G x={x} y={y + (tall ? 190 : 150)} s={pop(t, 0.7) * (tall ? 1.15 : 1)}><rect x={-140} y={-100} width={280} height={232} rx={16} fill="#0a2b2a" opacity={0.16} transform="translate(0 12)" /><rect x={-140} y={-100} width={280} height={232} rx={16} fill={C.deep} /><rect x={-140} y={-100} width={34} height={232} rx={10} fill={C.dark} /><rect x={-70} y={-62} width={170} height={92} rx={8} fill={C.white} /><Txt a="middle" x={15} y={-24} size={25} w={800}>Class 3 B</Txt><It a="middle" x={15} y={12} size={30}>names</It></G>}
    {b === 1 && <G x={x} y={y + (tall ? 230 : 170)} s={mix(0.7, tall ? 1.02 : 0.94, k)} o={k}><Book w={tall ? 370 : 350} h={tall ? 440 : 352} rule={tall ? 74 : 60} top={tall ? 104 : 78}
      left={NAMES.slice(0, 4).map((w, i) => <Writes key={w} id={"nl" + i} x={96} y={(tall ? 96 : 70) + i * (tall ? 74 : 60)} size={tall ? 58 : 50} k={clamp((bt - 0.7 - i * 0.35) / 0.4)} w={200}>{w}</Writes>)}
      right={NAMES.slice(4).map((w, i) => <Writes key={w} id={"nr" + i} x={96} y={(tall ? 96 : 70) + i * (tall ? 74 : 60)} size={tall ? 58 : 50} k={clamp((bt - 2.1 - i * 0.35) / 0.4)} w={200}>{w}</Writes>)} />
      <G x={250} y={(tall ? 120 : 110)} r={28} s={0.9} o={go(bt, 0.5)}><Pencil c={C.red} /></G></G>}
    <Title n={n} lines={[["On day one,", "a good teacher", "*doesn’t teach.*"], ["First, she learns", "*the names.*"]][b]} y={330} size={84} ty={360} ts={92} />
    <G o={go(t, 0.2)}><Logo x={tall ? 70 : 110} y={tall ? 118 : 74} w={tall ? 210 : 164} /></G>
    <Txt x={tall ? 70 : 114} y={tall ? 242 : 218} size={tall ? 32 : 25} w={700} c={C.mid} o={go(t, 0.5) * (b ? 0 : 1)}>How we work with a school</Txt>
  </g>;
} };

const same = pathScene({ id: "same", steps: ["We join your school the same way.", "And after every step, your yes."], lines: [["We join your school *the same way.*"], ["And after every step, *your yes.*"]], tall: [["We join your school", "*the same way.*"], ["And after every", "step, *your yes.*"]],
  stops: [["Listen", "learn the names"], ["Your look", "notice what’s special"], ["The plan", "a lesson plan"], ["Make", "the class itself"], ["Your yes", "a signature"], ["Post", "attendance"], ["Look back", "the report"]] });

// ---------- 1. listen
const five: { who: Who; name: string; says: string[] }[] = [
  { who: { hair: "bob", wear: "kurti", top: "#6f9fb5", trim: "#dceaf0", skin: SKIN.d }, name: "Front office", says: ["The same three", "questions, all day."] },
  { who: { hair: "short", wear: "guard", top: "#c3b083", trim: "#a8946a", cap: "#4c5a4c", skin: SKIN.c, tash: true }, name: "At the gate", says: ["Who cries.", "Who runs in."] },
  { who: { hair: "greybun", wear: "saree", top: "#5c7d6b", trim: "#e9dcc0", glasses: true, skin: SKIN.a }, name: "Principal", says: ["Why we opened", "this school."] },
  { who: { hair: "short", wear: "shirt", top: "#d7a48a", trim: "#fff", skin: SKIN.b }, name: "Teachers", says: ["How I explain", "fractions."] },
  { who: { hair: "scarf", wear: "kurti", top: "#a786a6", trim: "#efe3ee", skin: SKIN.d }, name: "Parents", says: ["What worried me", "before I chose."] },
];
const listen: Scene = { id: "listen", bg: C.mint, steps: ["First, we sit with your people.", "Everyone knows something different."], draw: (n) => {
  const { t, b, bt, tall } = n;
  return <g><Fill c={C.mint} />
    {!tall && <><rect x={-2000} y={716} width={6000} height={2000} fill={C.mist} /><rect x={90} y={700} width={1420} height={30} rx={15} fill="#b98355" /></>}
    {five.map((p, i) => { const z = go(t, 0.35 + i * 0.16, 0.6), x = tall ? 180 : 240 + i * 280, y = tall ? 650 + i * 222 : 702, q = b ? pop(bt, 0.25 + i * 0.3) : 0, l = b ? go(bt, 0) : 0; return <g key={p.name}>
      <G x={x} y={y + (1 - z) * 120} o={z} s={tall ? 0.76 : 1}><Person {...p.who} mouth={q > 0.5 && b ? "talk" : p.who.mouth} tilt={sway(t, 5, 1.6, i)} /></G>
      <Txt x={tall ? mix(330, 330, l) : x} y={tall ? y - 90 + l * 72 : 782} a={tall ? "start" : "middle"} size={tall ? mix(44, 28, l) : 28} w={800} c={C.deep} o={z}>{p.name}</Txt>
      <G x={tall ? 590 : x} y={tall ? y - 118 : 352 + (i % 2) * 14} s={q}><Bubble w={tall ? 480 : 254} h={tall ? 118 : 112} tail="left"><Txt a="middle" y={-8} size={tall ? 33 : 27} c={C.ink}>{p.says}</Txt></Bubble></G>
    </g>; })}
    <Step n={n} no={1} name="Listen" /><Title n={n} lines={[["First, we sit with *your people.*"], ["Everyone knows *something different.*"]][b]} tall={[["First, we sit", "with *your people.*"], ["Everyone knows", "*something different.*"]][b]} y={200} ty={270} />
    {b === 1 && <Get n={n} at={2} y={842} ty={1636}>Your school’s story, on one page</Get>}
  </g>;
} };

// ---------- the question book
const ASK: [string, number, P, P, number][] = [
  ["Van aati hai kya?", 0, [270, 350], [250, 560], -4], ["Agar woh roye toh?", 0, [660, 340], [630, 640], 2], ["What if he is shy?", 0, [1040, 380], [250, 780], -2],
  ["How is reading taught?", 1, [1330, 480], [610, 880], 3], ["Homework roz hota hai?", 1, [370, 520], [270, 1010], 2], ["What do they do there?", 2, [800, 520], [610, 1120], -3],
  ["Tiffin khaati hai?", 2, [1150, 610], [260, 1240], 3], ["Kaunsi ma’am hongi?", 3, [560, 690], [610, 1360], -2], ["Whom do I call?", 3, [940, 700], [250, 1470], 2],
];
const TRAY = ["Is she looked after?", "How do you teach?", "What is a day like?", "Whom do I ask?"], TIN = [C.teal, C.mid, "#5c8f7c", C.sage];
const words: Scene = { id: "words", bg: C.paper, steps: ["One worry comes in many words.", "We write down every one. Then we sort them."], draw: (n) => {
  const { t, b, bt, tall } = n, count = [0, 0, 0, 0];
  return <g><Fill c={C.paper} />
    {b === 1 && TRAY.map((w, i) => { const z = go(bt, 0.1 + i * 0.1), x = tall ? 60 + (i % 2) * 400 : 110 + i * 350, y = tall ? 480 + Math.floor(i / 2) * 520 : 300; return <G key={w} x={x} y={y + (1 - z) * 60} o={z}><rect width={tall ? 380 : 330} height={tall ? 480 : 420} rx={26} fill={C.mint} /><path d={`M0 ${74}V26A26 26 0 0 1 26 0H${(tall ? 380 : 330) - 26}A26 26 0 0 1 ${tall ? 380 : 330} 26V74Z`} fill={TIN[i]} /><Txt a="middle" x={tall ? 190 : 165} y={47} size={tall ? 30 : 27} c={C.white}>{w}</Txt></G>; })}
    {ASK.map(([w, g, a, a2, r], i) => { const j = count[g]++, from = tall ? a2 : a, to: P = tall ? [250 + (g % 2) * 400, 618 + Math.floor(g / 2) * 520 + j * 104] : [275 + g * 350, 430 + j * 88], k = b ? go(bt, 0.45 + i * 0.12, 0.7) : 0, sz = tall ? 36 : 33, W = w.length * sz * 0.55 + 50, s = b ? mix(1, tall ? 0.72 : 0.66, k) : 1;
      return <G key={w} x={mix(from[0], to[0], k)} y={mix(from[1], to[1], k) + (b ? 0 : sway(t, 5, 5, i)) - Math.sin(k * Math.PI) * 50} r={r * (1 - k)} s={(b ? 1 : pop(t, 0.3 + i * 0.17)) * s}><Slip w={W} h={92} fill={C.white}><Txt a="middle" y={11} size={sz} c={C.ink}>{w}</Txt></Slip></G>; })}
    <Step n={n} no={1} name="Listen" /><Title n={n} lines={[["One worry comes in *many words.*"], ["We write down every one. *Then we sort them.*"]][b]} tall={[["One worry comes", "in *many words.*"], ["We write down", "every one. *Then*", "*we sort them.*"]][b]} y={200} ty={270} size={b ? 62 : 72} ts={b ? 66 : 76} />
    {b === 1 ? <Get n={n} at={1.8}>Your parents’ question book</Get> : <Note n={n}>Examples. Yours come from your own front office.</Note>}
  </g>;
} };

// ---------- London
const crayon = (d: string, c: string, w = 9) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
export const DOOD: ((c: string, solid?: boolean) => ReactNode)[] = [
  (c, s) => <g>{[0, 60, 120, 180, 240, 300].map((r) => <g key={r} transform={`rotate(${r})`}><ellipse cy={-24} rx={11} ry={17} fill={s ? c : "none"} stroke={c} strokeWidth={s ? 0 : 7} /></g>)}<circle r={9} fill={s ? C.white : c} /></g>,
  (c, s) => <g>{crayon("M-14 26V-26L22 -34V18", c, s ? 11 : 8)}<ellipse cx={-23} cy={27} rx={12} ry={9} fill={c} /><ellipse cx={13} cy={19} rx={12} ry={9} fill={c} /></g>,
  (c, s) => <g>{s ? <circle r={32} fill={c} /> : crayon("M32 0A32 32 0 1 1 31 -6", c, 8)}{crayon("M-30 -8Q0 8 30 -8M0 -32V32", s ? C.white : c, 5)}</g>,
  (c, s) => <g>{s ? <path d="M-34 -22Q-16 -34 0 -20Q16 -34 34 -22V24Q16 12 0 26Q-16 12 -34 24Z" fill={c} /> : crayon("M-34 -22Q-16 -34 0 -20Q16 -34 34 -22V24Q16 12 0 26Q-16 12 -34 24ZM0 -20V26", c, 7)}{s && crayon("M0 -20V26", C.white, 4)}</g>,
  (c, s) => <g>{s ? <circle r={17} fill={c} /> : crayon("M17 0A17 17 0 1 1 16 -5", c, 8)}{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <g key={r} transform={`rotate(${r})`}>{crayon("M0 -26V-37", c, 8)}</g>)}</g>,
  (c, s) => <g>{s ? <path d={blob([[0, 30], [-34, -2], [-22, -30], [0, -16], [22, -30], [34, -2]])} fill={c} /> : crayon(blob([[0, 30], [-34, -2], [-22, -30], [0, -16], [22, -30], [34, -2]]), c, 8)}</g>,
];
const CRAY = ["#d8513f", "#2f7a6d", "#3c6fb0", "#c0693a", "#c9962e", "#b0527f"];
const london: Scene = { id: "london", bg: C.sage, steps: ["In London, a school asked its children: what do you love here?", "Their answers became the school’s new look."], draw: (n) => {
  const { t, b, bt, tall } = n, k = b ? go(bt, 0.1, 0.9) : 0, floor = tall ? 1380 : 740;
  const at: P[] = tall ? [[200, 620], [470, 590], [715, 640], [190, 900], [455, 880], [715, 920]] : [[330, 450], [590, 420], [850, 455], [1110, 420], [1350, 465], [200, 640]];
  const kids: Who[] = [{ wear: "kid", hair: "bob", skin: SKIN.d, top: "#fff", trim: C.red }, { wear: "kid", hair: "crop", skin: SKIN.c, top: "#fff", trim: C.red }, { wear: "kid", hair: "plaits", skin: SKIN.a, top: "#fff", trim: C.red }];
  return <g><Fill c={C.sage} />
    {b === 0 && <><g>{kids.map((p, i) => <G key={i} x={(tall ? 190 : 520) + i * (tall ? 260 : 280)} y={floor + (1 - go(t, 0.2 + i * 0.15)) * 240} s={tall ? 1.25 : 1.05}><Person {...p} eyes="down" mouth={i === 1 ? "big" : "smile"} tilt={sway(t, 4, 3, i)} /></G>)}</g>
      {at.slice(0, tall ? 6 : 5).map(([x, y], i) => <G key={i} x={x} y={y} r={[-6, 4, -3, 5, -4, 3][i] + sway(t, 6, 1, i)} s={pop(t, 0.7 + i * 0.25) * (tall ? 1.1 : 1)}><Slip w={190} h={170} fill="#fffdf6" tape="#f4e3b5"><G s={1.35}>{DOOD[i](CRAY[i])}</G></Slip></G>)}</>}
    <rect x={-3000} y={floor} width={9000} height={4000} fill={b ? C.mid : "#b98355"} opacity={b ? 0.35 : 1} />
    {b === 1 && <g>
      {/* a flag, a bottle, a bag, a badge */}
      <G x={tall ? 220 : 330} y={floor} s={pop(bt, 0.1) * (tall ? 1.15 : 1)}><rect x={-8} y={-420} width={16} height={420} rx={8} fill={C.dark} /><path d="M8 -404H196L166 -314L196 -224H8Z" fill={C.red} /><G x={84} y={-314} s={1.35}>{DOOD[5](C.white, true)}</G></G>
      <G x={tall ? 640 : 690} y={floor} s={pop(bt, 0.35) * (tall ? 1.15 : 1)}><path d="M-60 -210Q-60 -300 0 -300T60 -210" fill="none" stroke={C.dark} strokeWidth={14} /><path d="M-124 -220H124L138 0H-138Z" fill={C.white} />{[0, 1, 2, 3, 4, 5].map((i) => <G key={i} x={-74 + (i % 3) * 74} y={-154 + Math.floor(i / 3) * 86} s={0.92 * pop(bt, 0.7 + i * 0.1)}>{DOOD[i](C.dark, true)}</G>)}</G>
      <G x={tall ? 250 : 990} y={floor + (tall ? -520 : 0)} s={pop(bt, 0.55) * (tall ? 1.1 : 1)}>{tall && <rect x={-300} y={0} width={760} height={14} rx={7} fill={C.mid} opacity={0.5} />}<rect x={-34} y={-262} width={68} height={42} rx={9} fill={C.dark} /><rect x={-54} y={-226} width={108} height={226} rx={24} fill={C.dark} />{[0, 2, 4].map((q, i) => <G key={q} y={-176 + i * 64} s={0.8}>{DOOD[q](C.mint, true)}</G>)}</G>
      <G x={tall ? 610 : 1270} y={floor - (tall ? 660 : 200)} s={pop(bt, 0.75) * (tall ? 1.1 : 1)}><circle r={118} cy={10} fill="#0a2b2a" opacity={0.12} /><circle r={116} fill={C.white} /><circle r={100} fill={C.teal} />{[0, 1, 2, 3, 4].map((q) => { const a = (q / 5) * Math.PI * 2 - Math.PI / 2; return <G key={q} x={Math.cos(a) * 60} y={Math.sin(a) * 60} s={0.62}>{DOOD[q + 1](C.white, true)}</G>; })}</G>
    </g>}
    <Title n={n} c={C.ink} ic={C.white} lines={[["In London, a school asked its children:", "*what do you love here?*"], ["Their answers became *the school’s new look.*"]][b]} tall={[["In London, a school", "asked its children:", "*what do you love*", "*here?*"], ["Their answers", "became *the school’s*", "*new look.*"]][b]} y={150} ty={190} size={66} ts={72} />
    <Note n={n} y={842} ty={1590} o={1} c={b ? C.ink : C.white}>{tall ? ["Soho Parish Primary School, London, 2025.", "By the studio Wonderhood, not by us. Drawn in our own way."] : "Soho Parish Primary School, London, 2025. By the studio Wonderhood, not by us. Drawn here in our own way."}</Note>
  </g>;
} };
export const A = { first, same, listen, words, london };
void [Bar, Card, Pen, Point, Said, line];
