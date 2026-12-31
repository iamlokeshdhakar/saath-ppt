import type { ReactNode } from "react";
import { C, Fill, G, Hi, It, Note, Pen, Said, Title, Txt } from "../kit/base";
import { clamp, go, mix, pop, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Cart, Chalk, Cloud, Crate, KIND, M, Roti, Slate, Tarazu, Turn } from "../kit/mandi";
import { Logo } from "../kit/logo";
import { Person, SKIN } from "../kit/people";
import type { Who } from "../kit/people";
import type { Scene } from "../kit/types";
import { Heart, Paper, Part } from "./parts";

const bhai: Who = { hair: "grey", wear: "kurta", top: "#e9f0f2", trim: "#ffffff", skin: SKIN.b, tash: true };
const maa: Who = { hair: "bun", wear: "saree", top: "#8d3b5a", trim: "#f0b7a0", skin: SKIN.a, bindi: true };

const first: Scene = { id: "first", bg: "#fdf6e6", steps: ["Every question has a season. A content strategy for schools."], draw: (n) => {
  const { t, tall } = n, gx = tall ? 450 : 1152, gy = tall ? 1580 : 838, s = tall ? 1 : 0.86;
  return <g><Fill c="#fdf6e6" /><circle cx={tall ? 720 : 1330} cy={tall ? 700 : 200} r={tall ? 210 : 170} fill="#fbe3ae" /><rect x={-3000} y={gy - 46} width={9000} height={4000} fill="#e8dcc0" />
    <G x={gx} y={gy} s={s * go(t, 0, 0.8)}><G x={20} y={-196 - 60 + sway(t, 4, 3)} s={1.18}><Person {...bhai} look={-1} mouth="big" /></G><Cart w={tall ? 800 : 860} t={t}>
      {[1, 0, 10, 4].map((m, i) => <G key={m} x={-318 + i * 212 * (tall ? 0.94 : 1) + (tall ? 18 : 0)}><Crate m={m} w={198} k={clamp((t - 0.4 - i * 0.15) / 1.1)} h={62} /></G>)}</Cart></G>
    <Title n={n} lines={["Every question", "*has a season.*"]} y={350} size={88} ty={390} ts={108} />
    <Hi w="line" x={tall ? 72 : 114} y={tall ? 610 : 526} size={tall ? 52 : 42} c={C.teal} o={go(t, 0.8)} />
    <G o={go(t, 0.2)}><Logo x={tall ? 70 : 110} y={tall ? 118 : 74} w={tall ? 210 : 164} /></G>
    <Txt x={tall ? 72 : 114} y={tall ? 700 : 600} size={tall ? 34 : 27} w={700} c={C.mid} o={go(t, 1.1)}>Content strategy for schools</Txt></g>;
} };

const december: Scene = { id: "december", bg: "#d9e3e8", steps: ["Nobody asks for mangoes in December.", "Nobody asks about the school bus in October.", "The answer was right. The month was wrong."], draw: (n) => {
  const { t, b, bt, tall } = n, gx = tall ? 400 : 560, gy = tall ? 1500 : 850, s = tall ? 0.86 : 0.8, sky = ["#d9e3e8", "#f6dfc2", "#fbeebd"][b], gr = ["#c2ced4", "#dcbf99", "#e6cf8f"][b], turn = b === 2 ? go(bt, 0.4, 0.7) : 0, near = b === 2 ? go(bt, 1, 0.9) : 0;
  const Post = ({ i }: { i: number }) => <G x={-240 + i * 240} y={-104} r={[-3, 2, -2][i]}><Paper w={196} h={204}><rect x={-98} y={-102} width={196} height={54} rx={14} fill={C.teal} /><Txt a="middle" y={-66} size={25} c="#fff" w={800}>School bus</Txt><G y={8} s={0.9}><rect x={-70} y={-34} width={140} height={62} rx={12} fill="#f0b429" /><path d="M-60 -24H-24V0H-60ZM-16 -24H20V0H-16ZM28 -24H60V0H28Z" fill="#fff" /><circle cx={-38} cy={30} r={13} fill={C.ink} /><circle cx={38} cy={30} r={13} fill={C.ink} /></G><Txt a="middle" y={78} size={21} c={C.mid}>All routes</Txt></Paper></G>;
  return <g><Fill c={sky} />{b === 0 ? [[260, 300, 1.5], [900, 230, 1.9], [1400, 340, 1.4]].map(([x, y, k], i) => <G key={i} x={(tall ? x * 0.56 : x) + sway(t, 16, 26, i)} y={y + (tall ? 380 : 40)} o={0.5}><Cloud s={k} /></G>) : <circle cx={tall ? 700 : 1370} cy={tall ? 560 : 190} r={tall ? 130 : 96} fill="#fff6d8" opacity={0.9} />}
    <rect x={-3000} y={gy - 40} width={9000} height={4000} fill={gr} />
    <G x={gx} y={gy} s={s}><G x={0} y={-256} s={1.2}><Person {...bhai} mouth={b === 2 ? "big" : b ? "flat" : "worry"} look={b === 2 ? 1 : 0} eyes={b === 0 ? "down" : "open"} />{b === 0 && <><path d="M-60 -150C-70 -116 70 -116 60 -150C64 -92 -64 -92 -60 -150Z" fill="#b5453c" /><path d="M20 -122L52 -118L62 -20L28 -16Z" fill="#c9584c" /><path d="M-52 -228C-52 -276 52 -276 52 -228Z" fill="#5d6f86" /><rect x={-56} y={-236} width={112} height={18} rx={8} fill="#7488a1" /></>}</G>
      <Cart w={820} t={t} c={["#6d8b98", "#b86f3a", C.teal][b]}>{b === 0 ? [0, 1, 2].map((i) => <G key={i} x={-250 + i * 250}><Crate m={1} w={226} k={clamp((t - 0.2 - i * 0.15) / 1)} h={62} /></G>) : [0, 1, 2].map((i) => <Post key={i} i={i} />)}</Cart>
      <G x={tall ? -300 : -430} y={-470}><Pen d="M0 -150V-60" w={5} c={C.ink} /><Turn k={turn} front={<Slate w={250} h={112} r={sway(t, 5, 2)}><Chalk size={50} w={210}>{b ? "October" : "December"}</Chalk></Slate>} back={<Slate w={250} h={112} r={sway(t, 5, 2)}><Chalk size={56} w={210} c="#fbdc7c">April</Chalk></Slate>} /></G></G>
    <G x={tall ? mix(960, 690, near) : mix(1390, 1200, near)} y={tall ? 1720 : 930} s={tall ? 1.7 : 1.62}><Person {...maa} look={b === 2 ? -1 : 1} mouth={b === 2 ? "big" : "flat"} tilt={b === 2 ? -4 : 3} top={b === 0 ? "#4d5f86" : maa.top} />{b === 0 && <path d="M-122 0C-122 -70 -100 -104 -60 -112C-20 -84 20 -84 60 -112C100 -104 122 -70 122 0Z" fill="#7d4a68" />}</G>
    {b === 2 && <G x={tall ? 300 : 1050} y={tall ? 1380 : 420} s={pop(bt, 1.6) * (tall ? 1.3 : 1.05)}><Said tail="right">{["Does the bus come", "to Kolar?"]}</Said></G>}
    <Part n={n} no={1} /><Title n={n} lines={[["Nobody asks for mangoes *in December.*"], ["Nobody asks about the bus *in October.*"], ["Right answer. *Wrong month.*"]][b]} tall={[["Nobody asks", "for mangoes", "*in December.*"], ["Nobody asks", "about the bus", "*in October.*"], ["Right answer.", "*Wrong month.*"]][b]} y={204} size={68} ty={280} ts={86} /></g>;
} };

// season, chosen place in the first jumble
const Q: [string[], number, number][] = [
  [["Will she cry", "at the gate?"], 0, 6], [["Does the bus", "come to our area?"], 0, 9], [["What is", "the full fee?"], 0, 3],
  [["Should I", "force homework?"], 1, 0], [["What happens", "in class all day?"], 1, 10], [["He doesn’t mix.", "Is that all right?"], 1, 5],
  [["When do", "the forms open?"], 2, 8], [["What will you", "ask my child?"], 2, 1], [["How many", "in one class?"], 2, 11],
  [["76% in pre-boards.", "What now?"], 3, 2], [["Which papers", "do I need?"], 3, 7], [["How do I handle", "my own fear?"], 3, 4],
];
const SE: [string, string, "garmi" | "barish" | "tyohar" | "sardi"][] = [["Apr to Jun", "#d98a12", "garmi"], ["Jul to Sep", "#2f7f8f", "barish"], ["Oct to Dec", "#b8456a", "tyohar"], ["Jan to Mar", "#5a6fa8", "sardi"]];
const asks: Scene = { id: "asks", bg: C.mint, steps: ["We collected the questions parents ask schools.", "Then we asked: when do they ask it?"], draw: (n) => {
  const { t, b, bt, tall } = n, W = tall ? 366 : 318, H = tall ? 142 : 122;
  const cell = (i: number): P => tall ? [262 + (i % 2) * 384, 500 + Math.floor(i / 2) * 178] : [282 + (i % 4) * 346, 356 + Math.floor(i / 4) * 164];
  const home = (s: number, j: number): P => tall ? [262 + (s % 2) * 384, 560 + Math.floor(s / 2) * 560 + j * 156] : [282 + s * 346, 402 + j * 142];
  return <g><Fill c={C.mint} />
    {b === 1 && SE.map(([w, c, h], s) => { const k = go(bt, 0.7 + s * 0.12), [x, y] = home(s, 0); return <G key={w} x={x - W / 2} y={y - H / 2 - (tall ? 22 : 18)} o={k}><rect x={0} y={-36} width={W} height={42} rx={12} fill={c} /><Txt x={16} y={-8} size={tall ? 25 : 22} c="#fff">{w}</Txt><Hi w={h} x={W - (tall ? 82 : 76)} y={-7} size={tall ? 28 : 25} c="#fff" /></G>; })}
    {Q.map(([q, s, p], i) => { const from = cell(p), to = home(s, Q.slice(0, i).filter((r) => r[1] === s).length), k = b ? go(bt, 0.1 + (i % 5) * 0.09, 0.8) : 0, z = b ? 1 : pop(t, 0.3 + p * 0.11); return <G key={i} x={mix(from[0], to[0], k)} y={mix(from[1], to[1], k) + (b ? 0 : sway(t, 5, 3, i))} s={z} r={(1 - k) * (((i * 53) % 9) - 4)}><Slate w={W} h={H}><Chalk size={tall ? 42 : 36} w={W - 44}>{q}</Chalk></Slate></G>; })}
    <Part n={n} no={1} /><Title n={n} lines={[["We collected the questions *parents ask.*"], ["Then we asked: *when do they ask it?*"]][b]} tall={[["We collected the", "questions *parents ask.*"], ["Then we asked:", "*when do they ask it?*"]][b]} y={204} size={66} ty={270} ts={72} />
    <Note n={n} y={872} ty={1622}>{tall ? ["52 questions, from schools’ FAQ pages, parents’ forums,", "CBSE and one news report. The months are our reading."] : "52 questions, from schools’ own FAQ pages, parents’ forums, CBSE and one news report. The months are our reading."}</Note></g>;
} };

export const School = ({ s = 1 }: { s?: number }) => <G s={s}><rect x={-150} y={-120} width={300} height={120} fill="#f2dfc4" /><path d="M-60 -196L0 -236L60 -196V0H-60Z" fill="#fbeeda" /><path d="M-72 -190L0 -244L72 -190L62 -178L0 -224L-62 -178Z" fill={C.teal} /><circle cy={-168} r={16} fill="#fff" stroke={C.teal} strokeWidth={5} /><path d="M-22 0V-60A22 22 0 0 1 22 -60V0Z" fill={C.deep} />{[-126, -88, 88, 126].map((x) => [-100, -52].map((y) => <rect key={x + "," + y} x={x - 13} y={y} width={26} height={30} rx={3} fill="#8fc0c4" />))}<rect x={-158} y={-130} width={96} height={12} fill={C.teal} /><rect x={62} y={-130} width={96} height={12} fill={C.teal} /><Pen d="M0 -244V-286" w={5} /><path d="M2 -286H40L30 -274L40 -262H2Z" fill={C.red} /></G>;
const scale: Scene = { id: "scale", bg: C.paper, steps: ["What do parents weigh first?", "The teacher. Then the building."], draw: (n) => {
  const { t, b, bt, tall } = n, w = b ? go(bt, 0.2, 0.5) : 0, tip = b ? -0.95 * (t >= 900 ? 1 : go(bt, 0.5, 0.5) + Math.sin(clamp((bt - 0.8) / 1.8) * Math.PI * 4) * 0.12 * (1 - clamp((bt - 0.8) / 1.8))) : sway(t, 3.4, 0.12), x = tall ? 450 : 960, y = tall ? 640 : 330, s = tall ? 0.94 : 1.0, a = (tip * 13 * Math.PI) / 180, arm = tall ? 262 : 330;
  return <g><Fill c={C.paper} /><rect x={-3000} y={tall ? 1390 : 860} width={9000} height={3000} fill={C.mint} />
    <G x={x} y={y}><Tarazu s={s} arm={arm} drop={tall ? 420 : 300} tip={tip} left={<G y={(1 - w) * -300} o={b ? w : 0} s={tall ? 0.92 : 0.84}><Person {...maa} top={C.teal} trim={C.sage} mouth="big" /></G>} right={<G y={(1 - w) * -300} o={b ? w : 0} s={tall ? 0.64 : 0.62}><School /></G>} />
      {b === 1 && ([[-1, "Over half", "put the teacher first"], [1, "1 in 4", "put the building first"]] as const).map(([q, big, sm], i) => { const px = q * Math.cos(a) * arm * s, py = (q * Math.sin(a) * arm + (tall ? 420 : 300) + 92) * s; return <G key={big} x={px} y={py} o={go(bt, 1.3 + i * 0.4)}><Txt a="middle" size={tall ? 48 : 40} w={800} c={C.teal} y={8}>{big}</Txt><Txt a="middle" size={tall ? 27 : 22} c={C.mid} y={tall ? 48 : 40}>{sm}</Txt></G>; })}</G>
    <Part n={n} no={1} /><Title n={n} lines={[["What do parents", "*weigh first?*"], ["The teacher.", "*Then the building.*"]][b]} y={214} size={66} ty={280} ts={84} />
    <Note n={n} c={C.deep} o={0.9} y={886} ty={1500} at={b ? 1.2 : 99}>{tall ? ["Artha Global, January 2025: 4,957 people across India.", "“Teacher” means a teacher who comes to class regularly.", "Not only private-school parents."] : "Artha Global, January 2025: 4,957 people across India. “Teacher” means one who comes to class regularly. Not only private-school parents."}</Note></g>;
} };

const Poster = () => <Paper w={250} h={290} r={12}><rect x={-125} y={-145} width={250} height={290} rx={12} fill="#7a5bb0" /><circle cx={0} cy={-20} r={74} fill="#f2c14b" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-5} y={-124} width={10} height={24} rx={4} fill="#f2c14b" transform={`rotate(${i * 30} 0 -20)`} />)}<It a="middle" y={-26} size={46} c="#3b2566">Happy</It><Txt a="middle" y={14} size={31} w={800} c="#3b2566">DAY</Txt><Txt a="middle" y={112} size={18} c="#fff">from all of us</Txt></Paper>;
const Moment = () => <Paper w={270} h={310} r={12}><clipPath id="mom"><rect x={-121} y={-141} width={242} height={226} rx={6} /></clipPath><g clipPath="url(#mom)"><rect x={-121} y={-141} width={242} height={226} fill="#bfe0d2" /><rect x={-121} y={20} width={242} height={70} fill="#8a5a3a" /><path d="M-50 24C-40 -4 40 -4 50 24Z" fill="#6b4329" /><Pen d="M0 10V-52" w={7} c={M.leafD} /><path d="M0 -44C-10 -84 -52 -88 -64 -72C-54 -48 -22 -38 0 -44Z" fill={M.leaf} /><path d="M0 -52C12 -90 50 -92 62 -78C52 -54 24 -44 0 -52Z" fill="#6fae63" /><G x={-70} y={64} r={38} s={0.62}><path d="M-34 104C-40 70 -36 40 -28 18C-24 0 -8 -6 0 6C6 -4 20 0 18 14C26 10 34 20 30 34C36 60 38 84 36 104Z" fill={SKIN.a} transform="translate(0 -60)" /></G><G x={70} y={64} r={-38} s={0.62}><path d="M-34 104C-40 70 -36 40 -28 18C-24 0 -8 -6 0 6C6 -4 20 0 18 14C26 10 34 20 30 34C36 60 38 84 36 104Z" fill={SKIN.c} transform="translate(0 -60)" /></G></g><It a="middle" y={128} size={31}>“It has two ears!”</It></Paper>;
const likes: Scene = { id: "likes", bg: "#fdeef0", steps: ["Two kinds of post. Which one gets the love?", "Real moments. On six Bhopal pages, four to nine times the likes."], draw: (n) => {
  const { t, b, bt, tall } = n, L: P = tall ? [240, 700] : [480, 500], R: P = tall ? [640, 700] : [1060, 500], s = tall ? 1.22 : 1.42;
  const hs: P[] = Array.from({ length: 9 }, (_, i) => tall ? [560 + (i % 3) * 82, 1040 + Math.floor(i / 3) * 82] : [1312 + (i % 2) * 74, 690 - Math.floor(i / 2) * 82]);
  return <g><Fill c="#fdeef0" /><G x={L[0]} y={L[1]} r={-3} s={s * pop(t, 0.2)}><Poster /></G><G x={R[0]} y={R[1]} r={2} s={s * pop(t, 0.5)}><Moment /></G>
    {b === 1 && <><Heart x={tall ? 240 : 716} y={tall ? 1040 : 690} s={(tall ? 1.05 : 1) * pop(bt, 0.3)} />{hs.map(([x, y], i) => <Heart key={i} x={x} y={y + (1 - go(bt, 0.6 + i * 0.16)) * 60} s={(tall ? 1.05 : 1) * pop(bt, 0.6 + i * 0.16)} c={i > 3 ? "#f3a3b1" : undefined} />)}</>}
    {([[L, "A designed poster"], [R, "A real moment"]] as [P, string][]).map(([p, w]) => <Txt key={w} a="middle" x={p[0]} y={p[1] + (tall ? 250 : 268)} size={tall ? 32 : 26} c={C.mid} o={go(t, 0.8)}>{w}</Txt>)}
    <Part n={n} no={1} /><Title n={n} ic="#b8405a" lines={[["Two kinds of post. *Which gets the love?*"], ["Real moments. *4 to 9 times the likes.*"]][b]} tall={[["Two kinds of post.", "*Which gets the love?*"], ["Real moments.", "*4 to 9 times the likes.*"]][b]} y={204} size={66} ty={280} ts={80} />
    {b === 1 && <Note n={n} c="#7c3a48" o={1} y={862} ty={1500}>{tall ? ["Six Bhopal schools’ Instagram pages, 162 posts, read on", "30 and 31 December 2026. The middle post of each kind.", "Likes show warmth. They don’t show admissions."] : "Six Bhopal schools’ Instagram pages, 162 posts, read 30 and 31 Dec 2026, the middle post of each kind. Likes show warmth, not admissions."}</Note>}</g>;
} };

const Bowl = ({ x, y, r = 78, children, o = 1 }: { x: number; y: number; r?: number; children?: ReactNode; o?: number }) => <G x={x} y={y}><circle r={r} fill="#aebcb7" /><circle r={r - 6} fill="#dfe8e4" /><circle r={r - 14} fill="#c5d1cc" /><g opacity={o}>{children}</g></G>;
const Laddoo = ({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) => <G x={x} y={y} s={s}><circle r={27} fill="#e9962e" />{[[-10, -8], [6, -14], [12, 4], [-4, 8], [-16, 6], [2, -2]].map(([a, c]) => <circle key={a} cx={a} cy={c} r={3.6} fill="#f8c66b" />)}</G>;
const Sweets = () => <><Laddoo x={-24} y={12} /><Laddoo x={26} y={14} /><Laddoo x={2} y={-22} /></>;
const thali: Scene = { id: "thali", bg: "#f7efe0", steps: ["Only festivals and toppers? That’s a plate of mithai.", "A good page is a full thali.", "And admissions? Just the achaar."], draw: (n) => {
  const { t, b, bt, tall } = n, x = tall ? 450 : 1010, y = tall ? 1010 : 558, s = tall ? 1.16 : 0.93, f = (i: number) => (b === 0 ? 0 : b === 1 ? go(bt, 0.3 + i * 0.35, 0.5) : 1), hot = b === 2 ? 1 + 0.22 * go(bt, 0.2, 0.5) : 1;
  const B: P[] = [[-168, -128], [6, -204], [172, -120], [206, 66]];
  const lab: [P, P, string, string, string, "start" | "end"][] = [[[-120, 150], [-470, 214], "Roti", "Answers to parents", KIND.a, "start"], [[-230, -160], [-470, -120], "Sabzi", "Moments from class", KIND.c, "start"], [[60, -258], [350, -250], "Dal", "One idea for home", KIND.h, "start"], [[240, -146], [350, -100], "Mithai", "Big days", KIND.b, "start"], [[250, 90], [350, 110], "Achaar", "Admissions", KIND.d, "start"]];
  return <g><Fill c="#f7efe0" /><G x={x} y={y} s={s * go(t, 0, 0.8)} ><ellipse cx={0} cy={20} rx={318} ry={314} fill="#0a2b2a" opacity={0.12} /><circle r={312} fill="#9fb0aa" /><circle r={302} fill="#e6eeea" /><circle r={272} fill="#d3ded9" /><path d="M-190 -200A272 272 0 0 1 60 -266" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.8} />
      <Bowl x={B[0][0]} y={B[0][1]}><g opacity={1 - f(1)}><Sweets /></g><g opacity={f(1)}><circle r={62} fill="#7a9a3a" />{[[-22, -16, 20], [20, -22, 17], [26, 18, 19], [-18, 24, 21], [2, 0, 14]].map(([a, c, r], i) => <circle key={i} cx={a} cy={c} r={r} fill={i % 2 ? "#e6d28e" : "#4c8f55"} />)}</g></Bowl>
      <Bowl x={B[1][0]} y={B[1][1]} r={72}><g opacity={1 - f(2)}><Sweets /></g><g opacity={f(2)}><circle r={56} fill="#e6b02c" /><circle cx={-12} cy={-8} r={22} fill="#f0c95c" opacity={0.7} /><Pen d="M-24 14q10 -12 22 0t22 -4" w={5} c="#4c8f55" /><circle cx={24} cy={-22} r={5} fill="#c4432c" /></g></Bowl>
      <Bowl x={B[2][0]} y={B[2][1]} r={66}><g transform="scale(.88)"><Sweets /></g></Bowl>
      <G x={B[3][0]} y={B[3][1]} s={hot}><Bowl x={0} y={0} r={44}><g opacity={1 - f(4)}><Laddoo /></g><g opacity={f(4)}><circle r={29} fill="#b53a1f" /><path d="M-18 6C-10 -18 14 -20 20 -4C10 12 -6 18 -18 6Z" fill="#d9a22b" /><circle cx={8} cy={-3} r={4} fill="#7c2412" /></g></Bowl></G>
      <G x={-70} y={96}><g opacity={1 - f(0)}><Laddoo x={-60} y={-20} s={1.5} /><Laddoo x={30} y={-44} s={1.5} /><Laddoo x={-10} y={50} s={1.6} /><Laddoo x={88} y={36} s={1.5} /></g><g opacity={f(0)}><Roti s={1.72} /><G x={70} y={22}><Roti s={1.62} /></G></g></G>
      {b > 0 && !tall && lab.map(([a, p, w, sub, c, al], i) => { const k = f(i) * (b === 2 && i < 4 ? 0.35 : 1), lx = i < 2; return <g key={w} opacity={k}><Pen d={`M${a}L${lx ? p[0] + 128 : p[0] - 14} ${p[1] - 8}`} w={3} c={c} /><circle cx={a[0]} cy={a[1]} r={7} fill={c} /><Txt x={lx ? p[0] + 112 : p[0]} y={p[1]} a={lx ? "end" : al} size={38} w={800} c={c}>{w}</Txt><Txt x={lx ? p[0] + 112 : p[0]} y={p[1] + 34} a={lx ? "end" : al} size={25} c={C.ink}>{sub}</Txt></g>; })}</G>
    {b > 0 && tall && lab.map(([, , w, sub, c], i) => <G key={w} x={90 + (i % 2) * 400} y={1448 + Math.floor(i / 2) * 78} o={f(i) * (b === 2 && i < 4 ? 0.35 : 1)}><circle cx={0} cy={-10} r={13} fill={c} /><Txt x={28} y={0} size={34} w={800} c={c}>{w}</Txt><Txt x={28} y={33} size={26} c={C.ink}>{sub}</Txt></G>)}
    <Part n={n} no={1} /><Title n={n} ic={b === 2 ? KIND.d : undefined} lines={[["Only festivals and toppers? *All mithai.*"], ["A good page is *a full thali.*"], ["And admissions? *Just the achaar.*"]][b]} tall={[["Only festivals", "and toppers?", "*All mithai.*"], ["A good page is", "*a full thali.*"], ["And admissions?", "*Just the achaar.*"]][b]} y={204} size={62} ty={270} ts={84} /></g>;
} };

const KIDS: [string, string[], number, Who][] = [
  ["3 to 5", ["“Come back", "soon?”"], 196, { hair: "bob", wear: "kid", top: "#f0b429", trim: "#fff", skin: SKIN.a, mouth: "worry" }],
  ["6 to 8", ["“Do they", "like me?”"], 250, { hair: "crop", wear: "kid", top: "#fff", trim: C.teal, skin: SKIN.b, mouth: "smile", look: 1 }],
  ["9 to 11", ["“My friends", "say...”"], 304, { hair: "plaits", wear: "kid", top: "#fff", trim: C.teal, skin: SKIN.a, mouth: "talk" }],
  ["12 to 14", ["“I’m fine.”", "(not fine)"], 358, { hair: "crop", wear: "kid", top: "#fff", trim: "#b8456a", skin: SKIN.d, mouth: "flat", look: -1 }],
  ["15 to 18", ["“Let me", "decide too.”"], 412, { hair: "long", wear: "kurti", top: "#fff", trim: C.teal, skin: SKIN.b, mouth: "smile" }],
];
const ages: Scene = { id: "ages", bg: "#e7f0f4", steps: ["What helps at 4 annoys at 14.", "So every idea carries an age."], draw: (n) => {
  const { t, b, bt, tall } = n, cw = tall ? 164 : 262, x0 = tall ? 122 : 276, floor = tall ? 1590 : 836, hs = tall ? 1.4 : 0.98;
  return <g><Fill c="#e7f0f4" />{KIDS.map(([a, say, h, who], i) => { const x = x0 + i * cw, H = h * hs * (0.4 + 0.6 * go(t, 0.1 + i * 0.12)), z = i === 4 ? (tall ? 0.62 : 0.72) : (tall ? 0.72 : 0.84) + i * 0.02; return <g key={a}><G x={x} y={floor - H + 3 + sway(t, 4, 2, i)} s={z}><Person {...who} /></G><rect x={x - cw / 2 + 3} y={floor - H} width={cw - 6} height={H + 2000} fill={["#f3cf73", "#a8d0a0", "#8cc3c6", "#c9a3cf", "#9fb0d8"][i]} /><path d={`M${x - cw / 2 + 3} ${floor - H}h${cw - 6}v14h${-(cw - 6)}Z`} fill="#fff" opacity={0.35} />
      <G x={x} y={floor - H + (tall ? 88 : 62)}>{say.map((w, j) => <It key={w} a="middle" y={j * (tall ? 36 : 38)} size={tall ? 32 : 37} c={C.ink}>{w}</It>)}</G>
      {b === 1 && <G x={x} y={floor - (tall ? 52 : 34)} s={pop(bt, 0.2 + i * 0.16)}><rect x={-(tall ? 70 : 80)} y={-28} width={tall ? 140 : 160} height={56} rx={28} fill={C.teal} /><Txt a="middle" y={10} size={tall ? 27 : 29} w={800} c="#fff">{a}</Txt></G>}</g>; })}
    <rect x={-3000} y={floor} width={9000} height={3000} fill="#e7f0f4" />
    <Part n={n} no={2} /><Title n={n} lines={[["What helps at 4", "*annoys at 14.*"], ["So every idea", "*carries an age.*"]][b]} y={224} size={76} ty={290} ts={94} />
    <Note n={n} y={874} ty={1642} c={C.ink} o={0.75}>{tall ? "From CDC and CBSE pages, by age. Your teachers know best." : "Drawn from what the CDC and CBSE say about each age. These are averages: your teachers know the real child."}</Note></g>;
} };
export const A = { first, december, asks, scale, likes, thali, ages };
