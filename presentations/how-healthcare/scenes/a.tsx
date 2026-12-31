import type { ReactNode } from "react";
import { Bubble, C, Card, Draws, Fill, G, Get, It, Note, Pen, Phone, Ribbon, Step, Tick, Title, Txt } from "../kit/base";
import { clamp, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Person, SKIN } from "../kit/people";
import type { Who } from "../kit/people";
import { Page, Writes } from "../kit/register";
import { pathScene } from "../kit/shared";
import type { Scene } from "../kit/types";
import { Logo } from "../kit/logo";

const doctor: Who = { hair: "bun", wear: "coat", in: "#a9c9d2", skin: SKIN.b, bindi: true };
const Jar = ({ c, h, cap = C.white }: { c: string; h: number; cap?: string }) => <g><rect x={-34} y={-h} width={68} height={h} rx={14} fill={c} /><rect x={-28} y={-h - 24} width={56} height={30} rx={7} fill={cap} /><rect x={-34} y={-h * 0.68} width={68} height={h * 0.38} fill="#fff" opacity={0.9} /><path d={`M0 ${-h * 0.6}V${-h * 0.38}M-11 ${-h * 0.49}H11`} stroke={c} strokeWidth={8} strokeLinecap="round" /><rect x={-26} y={-h + 8} width={8} height={h - 20} rx={4} fill="#fff" opacity={0.3} /></g>;
const first: Scene = { id: "first", bg: C.paper, steps: ["No good doctor starts with the medicine.", "First, the history."], draw: (n) => {
  const { t, b, bt, tall } = n, x = tall ? 450 : 1130, y = tall ? 1080 : 570, k = b ? go(bt, 0.1, 0.9) : 0, s = tall ? 1.5 : 1.36;
  const jars = [["#d8513f", 118], ["#8a7bb0", 92], [C.mid, 136], ["#d99a5b", 100], ["#5f93b8", 124]] as const;
  return <g><Fill c={C.paper} /><Ribbon n={n} />
    <G x={x} y={y + sway(t, 6, 3)} s={s * go(t, 0.1, 0.9)}><Person {...doctor} eyes={b ? "down" : "open"} tilt={b ? 4 : 0} /></G>
    <G x={x} y={y - 6}><rect x={tall ? -1200 : -430} y={0} width={2400} height={26} rx={tall ? 0 : 13} fill="#d9e6df" /><rect x={tall ? -1200 : -390} y={26} width={2400} height={1400} fill={C.white} /></G>
    {jars.map(([c, h], i) => <G key={i} x={x + (i - 2) * (tall ? 150 : 128) + k * (tall ? 900 : 760)} y={y + (tall ? 230 : 190) + (i % 2) * 18} s={pop(t, 0.6 + i * 0.12) * (tall ? 1.25 : 1.1)} r={k * 14}><Jar c={c} h={h} /></G>)}
    {b === 1 && <G x={x - (tall ? 320 : 290)} y={y + (tall ? 70 : 28)} s={mix(0.8, 1, k)} o={k} r={-2}><Page w={tall ? 640 : 560} h={tall ? 400 : 270} rule={tall ? 86 : 64} top={tall ? 118 : 84} margin>{["Since when?", "What makes it worse?", "What worries you most?"].map((w, i) => <Writes key={w} id={"fh" + i} x={96} y={(tall ? 106 : 74) + i * (tall ? 86 : 64)} size={tall ? 56 : 46} k={clamp((bt - 0.6 - i * 0.8) / 0.7)} w={520}>{w}</Writes>)}</Page></G>}
    <Title n={n} lines={[["No good doctor", "starts with", "*the medicine.*"], ["First,", "*the history.*"]][b]} y={330} size={84} ty={360} ts={92} />
    <G o={go(t, 0.2)}><Logo x={tall ? 70 : 110} y={tall ? 118 : 74} w={tall ? 210 : 164} /></G>
    <Txt x={tall ? 70 : 114} y={tall ? 242 : 218} size={tall ? 32 : 25} w={700} c={C.mid} o={go(t, 0.5) * (b ? 0 : 1)}>How we work with a clinic or hospital</Txt>
  </g>;
} };

const same = pathScene({ id: "same", steps: ["We come to your clinic the same way.", "And after every step, your yes."], lines: [["We come to your clinic *the same way.*"], ["And after every step, *your yes.*"]], tall: [["We come to your", "clinic *the same way.*"], ["And after every", "step, *your yes.*"]],
  stops: [["Listen", "the history"], ["Examine", "your page today"], ["Your look", "the manner"], ["The plan", "small, regular"], ["Your yes", "consent"], ["Post", "on fixed days"], ["Look back", "the follow-up"]] });

// ---------- the night before
const NQ: [string, P, P][] = [["Kitna time lagega?", [960, 258], [500, 720]], ["Dard hoga?", [1300, 372], [270, 830]], ["Kaun dekhega?", [900, 418], [640, 930]], ["Khaali pet jaana hai?", [1290, 512], [300, 1030]]];
export function Bed({ t, tall, awake = 1, lit = 1, calm, children }: { calm?: boolean; t: number; tall: boolean; awake?: number; lit?: number; children?: ReactNode }) {
  const Y = tall ? 1460 : 760, s = tall ? 1.12 : 1.15;
  return <g>
    {/* window with the moon */}
    <G x={tall ? 700 : 210} y={tall ? 560 : 470} s={tall ? 0.8 : 0.9}><rect x={-120} y={-130} width={240} height={260} rx={14} fill="#25446a" /><circle cx={28} cy={-42} r={40} fill="#f6e7c1" /><circle cx={46} cy={-54} r={36} fill="#25446a" /><path d="M0 -130V130M-120 0H120" stroke="#1b3350" strokeWidth={9} /><rect x={-134} y={126} width={268} height={16} rx={5} fill="#1b3350" /></G>
    <G x={tall ? 430 : 560} y={Y} s={s}>
      <rect x={-330} y={-250} width={26} height={270} rx={12} fill="#7a5544" /><rect x={-320} y={-60} width={760} height={90} rx={18} fill="#8d6550" /><rect x={-306} y={-108} width={744} height={64} rx={26} fill="#e8eef0" />
      <rect x={-292} y={-206} width={150} height={116} rx={34} fill="#fff" transform="rotate(-12 -220 -150)" />
      <G x={-120} y={-66} r={-14} s={0.98}><Person hair="long" wear="kurti" top="#5f8fa3" trim="#bcd6dd" skin={SKIN.a} eyes={awake > 0.5 ? "down" : "closed"} mouth={awake > 0.5 && !calm ? "worry" : "smile"} /></G>
      <path d={`M-212 -40C-190 -106 -70 -124 20 -112C160 -96 300 -100 446 -92V24H-212Z`} fill="#47709b" /><path d="M-212 -40C-190 -106 -70 -124 20 -112C30 -90 -90 -84 -140 -26Z" fill="#6f93b8" />
      <path d="M120 -98C170 -60 160 -20 130 20M280 -96C310 -60 300 -20 290 20" fill="none" stroke="#3c618a" strokeWidth={5} strokeLinecap="round" />
      {lit > 0 && <G x={26} y={-168} r={14}><circle r={130 + sway(t, 3, 5)} fill="#cfe9f2" opacity={0.13 * lit} /><rect x={-38} y={-70} width={76} height={138} rx={14} fill="#0a1a2a" /><rect x={-31} y={-60} width={62} height={118} rx={8} fill="#dff2f6" />{children}</G>}
      <path d="M-20 -110C4 -128 24 -122 34 -104C24 -90 0 -88 -16 -92Z" fill={SKIN.a} opacity={lit > 0 ? 1 : 0} />
    </G>
    <rect x={-3000} y={Y + 28} width={9000} height={3000} fill="#101f36" />
  </g>;
}
const NIGHT = "#17294a";
const worry: Scene = { id: "worry", bg: NIGHT, steps: ["The night before a visit, a patient has small questions.", "In a Jabalpur dental study, one in four patients had put off a visit to the dentist."], draw: (n) => {
  const { t, b, bt, tall } = n;
  if (b === 1) { const x0 = tall ? 150 : 260, dx = tall ? 165 : 220, Y = tall ? 1240 : 730; const w: Who[] = [{ hair: "greybun", wear: "saree", top: "#b9654e", trim: "#f1d3b8", skin: SKIN.a }, { hair: "short", wear: "shirt", top: "#4d86a0", trim: "#fff", skin: SKIN.b, tash: true }, { hair: "scarf", wear: "kurti", top: "#7d8f5a", trim: "#e5e9cf", skin: SKIN.d }, { hair: "bob", wear: "kurti", top: C.red, trim: "#f8d7cd", skin: SKIN.a, mouth: "worry", look: -1 }];
    const back = go(bt, 1.4, 1.4); return <g><Fill c="#dfe9ec" /><rect x={-3000} y={Y} width={9000} height={4000} fill="#c5d6da" />
      <G x={tall ? 740 : 1340} y={Y} s={tall ? 1.06 : 1}><rect x={-140} y={-470} width={280} height={470} rx={14} fill={C.teal} /><rect x={-110} y={-440} width={220} height={440} rx={8} fill="#fff" /><rect x={-110} y={-440} width={108} height={440} fill="#e8f3ee" /><path d="M0 -440V0" stroke={C.line} strokeWidth={5} /><rect x={-120} y={-540} width={240} height={52} rx={12} fill={C.deep} /><path d="M0 -530V-498M-16 -514H16" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></G>
      {w.slice().reverse().map((p, j) => { const i = 3 - j, me = i === 0; const px = x0 + (3 - i) * 0 + [0, 1, 2, 3][i] * dx + (tall ? 0 : 60); const who = me ? { ...w[3], look: back > 0.5 ? -1 : 1 } : p === w[3] ? w[0] : p; return <G key={i} x={px - (me ? back * (tall ? 60 : 130) : 0) + (me ? 0 : go(bt, 0.6, 1.2) * (tall ? 36 : 70))} y={Y + (me ? 0 : 0)} s={(tall ? 0.92 : 1.12) * go(bt, 0.1 + i * 0.1)} o={1}><Person {...who} look={me ? (back > 0.5 ? -1 : 1) : 1} /></G>; })}
      <Title n={n} lines={["One in four had *put off the dentist.*"]} tall={["One in four had", "*put off the dentist.*"]} y={150} ty={210} size={72} ts={84} />
      <Txt x={tall ? 70 : 112} y={tall ? 440 : 226} size={tall ? 36 : 30} w={500} c={C.mid} o={go(bt, 0.5)}>{tall ? ["1,360 patients at a dental college in", "Jabalpur were asked about their fear.", "25.5% had put off a dental visit."] : ["1,360 patients at a dental college in Jabalpur were asked", "about their fear. 25.5% had put off a dental visit."]}</Txt>
      <Note n={n} y={842} ty={1560} c={C.deep} o={1}>{tall ? ["One dental college, in 2015. A clue, not a rule for every", "clinic. Industrial Psychiatry Journal, 2016."] : "One dental college, in 2015. A clue, not a rule for every clinic. Industrial Psychiatry Journal, 2016."}</Note></g>; }
  return <g><Fill c={NIGHT} /><Bed t={t} tall={tall} />
    {NQ.map(([w, p, q], i) => { const [x, y] = tall ? q : p, sz = tall ? 42 : 36, W = w.length * sz * 0.56 + 60; return <G key={w} x={x} y={y + sway(t, 5, 6, i)} s={pop(t, 0.8 + i * 0.55)}><Bubble w={W} h={tall ? 96 : 84} fill={["#fff", "#e4eef0", "#fff", "#e4eef0"][i]} tail={x < (tall ? 450 : 1100) ? "left" : "right"}><Txt a="middle" y={sz * 0.34} size={sz}>{w}</Txt></Bubble></G>; })}
    <Title n={n} dark ic="#a9d2dc" lines={["The night before a visit, *small questions stay awake.*"]} tall={["The night before", "a visit, *small questions*", "*stay awake.*"]} y={150} ty={210} size={62} ts={74} />
  </g>;
} };

// ---------- what a good doctor is
const HandsUp = ({ c, up, i }: { c: string; up: number; i: number }) => <g><rect x={-28} y={mix(40, -70, up)} width={26} height={150} rx={13} fill={c} transform={`rotate(${-6 + (i % 3) * 5})`} /><path d={`M-30 ${mix(46, -64, up)}q-4 -40 14 -44q20 2 16 44Z`} fill={SKIN[(["a", "b", "c", "d"] as const)[i % 4]]} transform={`rotate(${-6 + (i % 3) * 5})`} /></g>;
const explain: Scene = { id: "explain", bg: C.mint, steps: ["What makes a good doctor? In Mangaluru, 402 people chose.", "Most said: one who explains clearly."], draw: (n) => {
  const { t, b, bt, tall } = n, cols = ["#b9654e", "#4d86a0", C.mid, "#a07aa0", "#c98f4e"];
  const bars: [string, number][] = [["Explains clearly", 67.9], ["Fully honest", 54.2], ["Experienced", 43], ["Listens", 43]];
  return <g><Fill c={C.mint} />
    {b === 0 ? <g>{Array.from({ length: tall ? 15 : 20 }, (_, i) => { const per = tall ? 5 : 10, r = Math.floor(i / per), c = i % per, x = (tall ? 110 : 130) + c * (tall ? 170 : 149) + (r % 2) * (tall ? 0 : 40) - (tall ? 0 : 20), y = (tall ? 1110 : 800) + r * (tall ? 230 : 170); return <G key={i} x={x} y={y + (1 - go(t, 0.2 + i * 0.04)) * 200} s={tall ? 0.98 : 1}><Person hair={(["bun", "short", "grey", "scarf", "bob", "short", "greybun", "long", "crop", "bun"] as const)[(i * 3) % 10]} wear={i % 2 ? "shirt" : "kurti"} top={cols[(i * 2) % 5]} trim="#f4ede2" skin={SKIN[(["a", "b", "c", "d"] as const)[(i * 3) % 4]]} look={i % 3 - 1} tash={(i * 3) % 10 === 5} /></G>; })}<G x={tall ? 450 : 800} y={tall ? 650 : 420} s={pop(t, 0.6)}><Bubble w={tall ? 700 : 760} h={tall ? 210 : 150} tail="left"><It a="middle" y={tall ? -8 : 16} size={tall ? 62 : 56} c={C.ink}>{tall ? "“A good doctor is" : "“A good doctor is someone who…”"}</It>{tall && <It a="middle" y={58} size={62} c={C.ink}>someone who…”</It>}</Bubble></G></g>
      : <g>{bars.map(([w, v], i) => { const k = go(bt, 0.3 + i * 0.25, 1), W = tall ? 760 : 1000, y = tall ? 560 + i * 230 : 330 + i * 122, top = i === 0, x = tall ? 70 : 470; return <g key={w}><Txt x={tall ? 70 : 440} y={tall ? y - 24 : y + 14} a={tall ? "start" : "end"} size={tall ? 40 : top ? 38 : 32} w={top ? 800 : 700} c={top ? C.ink : C.mid} o={k}>{w}</Txt><rect x={x} y={y - (tall ? 0 : 40)} width={W} height={80} rx={18} fill="#fff" opacity={0.65} /><rect x={x} y={y - (tall ? 0 : 40)} width={Math.max(36, W * (v / 100) * k)} height={80} rx={18} fill={top ? C.teal : C.sage} /><Txt x={x + Math.max(36, W * (v / 100) * k) - 22} y={y + (tall ? 52 : 12)} a="end" size={34} w={800} c={top ? "#fff" : C.dark} o={clamp(k * 2 - 1)}>{v + "%"}</Txt></g>; })}</g>}
    <Title n={n} lines={[["What makes *a good doctor?*"], ["Most people chose: *explains clearly.*"]][b]} tall={[["What makes", "*a good doctor?*"], ["Most people chose:", "*explains clearly.*"]][b]} y={170} ty={230} size={72} ts={80} />
    <Note n={n} y={850} ty={b ? 1540 : 460} c={C.deep} o={b || !tall ? 1 : 0}>{b ? (tall ? ["An online survey of 402 adults, Mangaluru. Each could pick", "four of 21 qualities. National Medical Journal of India, 2025."] : "An online survey of 402 adults in Mangaluru. Each could pick four of 21 qualities. National Medical Journal of India, 2025.") : ""}</Note>
  </g>;
} };

// ---------- 1. the doctor's own history, and the team's
const team: { who: Who; name: string; says: string[] }[] = [
  { who: { hair: "bun", wear: "scrubs", top: "#6b8f5a", trim: "#a9c49a", skin: SKIN.c }, name: "Nurse", says: ["Who is afraid", "of the needle."] },
  { who: { hair: "short", wear: "shirt", top: "#4d86a0", trim: "#fff", skin: SKIN.b, tash: true }, name: "Pharmacist", says: ["What people", "take wrongly."] },
  { who: { hair: "bob", wear: "kurti", top: C.mid, trim: "#dcebe3", skin: SKIN.d }, name: "Reception", says: ["Who comes", "without a file."] },
  { who: { hair: "grey", wear: "shirt", top: "#c3b083", trim: "#e8dcba", skin: SKIN.a }, name: "Ward helper", says: ["Who comes", "all alone."] },
];
const story: Scene = { id: "story", bg: C.mint, steps: ["You have a history too, doctor.", "And your team knows what no one asks them."], draw: (n) => {
  const { t, b, bt, tall } = n, Q = ["Where did you learn?", "Why this city?", "What do you tell every patient?"];
  return <g><Fill c={C.mint} />
    {b === 0 ? <g>{!tall && <rect x={-3000} y={760} width={9000} height={3000} fill={C.mist} />}<G x={tall ? 450 : 420} y={tall ? 1700 : 900} s={(tall ? 2.5 : 2.2) * go(t, 0.1)}><Person {...doctor} hair="greybun" glasses eyes="open" look={tall ? 0 : 1} mouth="big" /></G>
      {Q.map((q, i) => { const w = tall ? 640 : 700, x = tall ? [400, 500, 420][i] : 1090 + [0, 50, -20][i], y = tall ? 520 + i * 170 : 330 + i * 150; return <G key={q} x={x} y={y + sway(t, 5, 5, i)} r={[-1.5, 1, -1][i]} s={pop(t, 0.6 + i * 0.6)}><Card w={w} h={118} r={18} /><It x={-w / 2 + 38} y={16} size={tall ? 49 : 50} c={C.ink}>{q}</It></G>; })}</g>
      : <g>{!tall && <><rect x={-2000} y={716} width={6000} height={2000} fill={C.mist} /><rect x={90} y={700} width={1420} height={30} rx={15} fill="#d9e6df" /></>}{team.map((p, i) => { const z = go(bt, 0.1 + i * 0.14, 0.6), x = tall ? 190 : 290 + i * 340, y = tall ? 700 + i * 256 : 702, q = pop(bt, 0.6 + i * 0.4); return <g key={p.name}><G x={x} y={y + (1 - z) * 120} o={z} s={tall ? 0.86 : 1.12}><Person {...p.who} tilt={sway(t, 5, 1.6, i)} mouth={q > 0.5 ? "talk" : "smile"} /></G><Txt x={tall ? 350 : x} y={tall ? y - 16 : 782} a={tall ? "start" : "middle"} size={28} w={800} c={C.deep} o={z}>{p.name}</Txt><G x={tall ? 590 : x} y={tall ? y - 124 : 330 + (i % 2) * 14} s={q}><Bubble w={tall ? 480 : 300} h={tall ? 122 : 120} tail="left"><Txt a="middle" y={-8} size={tall ? 34 : 31}>{p.says}</Txt></Bubble></G></g>; })}</g>}
    <Step n={n} no={1} name="Listen" /><Title n={n} lines={[["You have *a history too,* doctor."], ["And your team knows *what no one asks them.*"]][b]} tall={[["You have *a history*", "*too,* doctor."], ["And your team knows", "*what no one asks them.*"]][b]} y={200} ty={270} size={b ? 60 : 72} ts={b ? 66 : 80} />
    {b === 1 && <Get n={n} at={2.4} y={846} ty={1640}>Your clinic’s story, on one page</Get>}
  </g>;
} };

// ---------- 1. the history, at reception
const CALLS: [string, number][] = [["Timing kya hai?", 14], ["Doctor kab milenge?", 11], ["Khaali pet aana hai?", 9], ["Report kab milegi?", 7], ["Kitna time lagega?", 6]];
const Tally = ({ x, y, c, k, s = 1 }: { x: number; y: number; c: number; k: number; s?: number }) => { const on = Math.round(c * k); return <G x={x} y={y} s={s}>{Array.from({ length: on }, (_, i) => { const g = Math.floor(i / 5), j = i % 5; return j < 4 ? <Pen key={i} d={`M${g * 76 + j * 13} -20L${g * 76 + j * 13 - 2} 18`} w={5} c={C.teal} /> : <Pen key={i} d={`M${g * 76 - 9} 12L${g * 76 + 48} -14`} w={5} c={C.teal} />; })}</G>; };
const Ring = ({ t }: { t: number }) => <g><rect x={-66} y={-46} width={132} height={64} rx={16} fill={C.dark} /><G y={sway(t, 0.18, 3) - 52} r={sway(t, 0.18, 4)}><path d="M-80 0C-80 -44 80 -44 80 0L72 20H38L30 -6H-30L-38 20H-72Z" fill={C.red} /></G><circle cy={-14} r={17} fill="#fff" opacity={0.85} /><circle cy={-14} r={7} fill={C.dark} /></g>;
const history: Scene = { id: "history", bg: C.paper, steps: ["Your reception already knows what patients want to ask.", "For one week, we count."], draw: (n) => {
  const { t, b, bt, tall } = n, Y = tall ? 1500 : 740, k = b ? go(bt, 0, 0.8) : 0;
  return <g><Fill c={b ? C.mint : C.paper} />
    <G x={tall ? 450 : mix(800, 360, k)} o={b && tall ? 0 : 1}><G x={0} y={Y - (tall ? 160 : 120)} s={tall ? 1.7 : mix(1.45, 1.3, k)}><Person hair="bob" wear="kurti" top={C.mid} trim="#dcebe3" skin={SKIN.d} mouth="talk" tilt={sway(t, 3, 2)} /></G>
      <rect x={tall ? -1200 : mix(-600, -300, k)} y={Y - 124} width={tall ? 2400 : mix(1200, 600, k)} height={30} rx={15} fill="#b98355" /><rect x={tall ? -1200 : mix(-570, -280, k)} y={Y - 96} width={tall ? 2400 : mix(1140, 560, k)} height={2000} fill="#dfeae4" /><G x={tall ? 290 : 210} y={Y - 124} s={tall ? 1.25 : 1}><Ring t={t} /></G></G>
    {b === 0 && CALLS.map(([w], i) => { const p: P = tall ? ([[250, 590], [650, 650], [230, 750], [680, 810], [230, 910]] as P[])[i] : ([[330, 330], [1270, 320], [250, 470], [1340, 470], [330, 600]] as P[])[i], sz = tall ? 34 : 33; return <G key={w} x={p[0]} y={p[1] + sway(t, 5, 5, i)} s={pop(t, 0.5 + i * 0.4)}><Bubble w={w.length * sz * 0.57 + 50} h={78} fill={C.mint} tail={p[0] < (tall ? 450 : 800) ? "right" : "left"}><Txt a="middle" y={sz * 0.35} size={sz}>{w}</Txt></Bubble></G>; })}
    {b === 1 && <G x={tall ? 70 : 690} y={tall ? 460 : 250} o={k}><Page w={tall ? 760 : 800} h={tall ? 1030 : 530} rule={tall ? 168 : 86} top={tall ? 150 : 104} margin><Txt x={98} y={tall ? 92 : 66} size={tall ? 36 : 28} w={800}>Asked at the desk, this week</Txt>{CALLS.map(([w, c], i) => { const y = tall ? 220 + i * 168 : 160 + i * 86; return <g key={w}><Txt x={98} y={tall ? y : y + 6} size={tall ? 40 : 31} c={C.ink} o={go(bt, 0.4 + i * 0.3)}>{w}</Txt><Tally x={tall ? 104 : 470} y={tall ? y + 58 : y} c={c} k={go(bt, 0.6 + i * 0.35, 1)} s={tall ? 1.1 : 1} /></g>; })}</Page></G>}
    <Step n={n} no={1} name="Listen" /><Title n={n} lines={[["Your reception already knows *what patients ask.*"], ["For one week, *we count.*"]][b]} tall={[["Your reception", "already knows *what*", "*patients ask.*"], ["For one week,", "*we count.*"]][b]} y={200} ty={270} size={b ? 72 : 62} />
    {b === 1 ? <><Get n={n} at={2} y={846} ty={1600}>Your patients’ question book</Get>{!tall && <Note n={n} y={856} a="end">Drawn example. No patient’s name is ever written.</Note>}</> : <Note n={n} y={862}>{tall ? ["A clinic in London starts here too: its reception and", "medical staff collect the questions first. Not our work."] : "A clinic in London starts here too: its reception and medical staff collect the questions first. Their work, not ours."}</Note>}
  </g>;
} };

// ---------- 2. examine: your page on the light box
const FIND: [string, boolean][] = [["Doctor’s name and degree", true], ["Address", true], ["Today’s timings", false], ["What to bring", false], ["What happens inside", false]];
const Film = ({ t, b }: { t: number; b: number }) => <g><rect x={-150} y={-262} width={300} height={524} rx={16} fill="#0d2a38" /><circle cx={0} cy={-186} r={42} fill="#7fb6c9" opacity={0.75} /><rect x={-84} y={-128} width={168} height={14} rx={7} fill="#9fd0df" opacity={0.8} /><rect x={-56} y={-102} width={112} height={10} rx={5} fill="#7fb6c9" opacity={0.55} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-126 + (i % 3) * 86} y={-66 + Math.floor(i / 3) * 92} width={80} height={84} rx={6} fill="#9fd0df" opacity={[0.5, 0.34, 0.2, 0.42, 0.12, 0.08, 0.1, 0.06, 0.05][i]} />)}<Pen d="M-108 -30q26 -24 52 0M-16 -40v40M4 -40v40" w={5} c="#d5eef5" o={0.7} /><Txt a="middle" y={238} size={17} w={500} c="#7fb6c9">Last post: 7 months ago</Txt>{b === 0 && t < 900 && <rect x={-150} y={-262 + ((t * 130) % 524)} width={300} height={5} fill="#e9fbff" />}</g>;
const exam: Scene = { id: "exam", bg: C.dark, steps: ["Then we examine your page. As a new patient would.", "We tell you plainly. What is fine, and what is missing."], draw: (n) => {
  const { t, b, bt, tall } = n, x = tall ? 450 : b ? mix(800, 430, go(bt, 0, 0.8)) : 800, y = tall ? (b ? mix(1000, 800, go(bt, 0, 0.8)) : 1000) : 556, s = tall ? (b ? mix(1.6, 1.02, go(bt, 0, 0.8)) : 1.6) : 0.96, f = t < 1.1 && t > 0.2 ? (Math.floor(t * 9) % 2 ? 0.4 : 1) : 1;
  return <g><Fill c={C.dark} /><circle cx={x} cy={y} r={520 * s} fill="#cfeaf2" opacity={0.07 * f} />
    <G x={x} y={y} s={s}><rect x={-206} y={-312} width={412} height={624} rx={26} fill="#e8edef" /><rect x={-184} y={-290} width={368} height={574} rx={12} fill={f < 1 ? "#a9c5ce" : "#eefaff"} /><Film t={bt} b={b} />{[-1, 1].map((q) => <rect key={q} x={q * 90 - 22} y={-306} width={44} height={34} rx={6} fill="#aab7bb" />)}</G>
    {b === 1 && FIND.map(([w, ok], i) => { const Y = tall ? 1190 + i * 78 : 320 + i * 98, X = tall ? 110 : 740, z = go(bt, 0.5 + i * 0.4); return <G key={w} x={X + (1 - z) * 40} y={Y} o={z}><circle r={26} fill={ok ? C.sage : "none"} stroke={ok ? C.sage : "#e88f7f"} strokeWidth={5} strokeDasharray={ok ? undefined : "9 9"} />{ok && <Pen d="M-10 1L-3 8L11 -7" w={6} c={C.dark} />}<Txt x={50} y={13} size={tall ? 40 : 38} w={700} c={ok ? "#fff" : "#f7cfc6"}>{w}</Txt>{!ok && i === 2 && <It x={tall ? 480 : 480} y={13} size={tall ? 40 : 40} c="#e88f7f">missing</It>}{!ok && i > 2 && <It x={480} y={13} size={40} c="#e88f7f">missing</It>}</G>; })}
    <Step n={n} no={2} name="Examine" dark /><Title n={n} dark lines={[["Then we examine your page. *As a new patient would.*"], ["We tell you plainly *what is fine, and what is missing.*"]][b]} tall={[["Then we examine", "your page. *As a new*", "*patient would.*"], ["We tell you plainly", "*what is fine, and*", "*what is missing.*"]][b]} y={194} ty={270} size={56} ts={66} />
    {b === 1 ? <Get n={n} at={2.6} x={tall ? 70 : 720} y={846} ty={1640} dark>A written page check-up</Get> : <Note n={n} dark>A drawn example.</Note>}{b === 1 && !tall && <Note n={n} dark y={856} a="end">A drawn example.</Note>}
  </g>;
} };
export const A = { first, same, worry, explain, story, history, exam };
void [Card, Draws, Phone, Tick, line, smooth, HandsUp];
