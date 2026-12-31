import type { ReactNode } from "react";
import { Bubble, C, Card, Fill, G, Hi, It, Note, Pen, Pencil, Phone, Ribbon, Step, Tick, Title, Txt } from "../kit/base";
import { clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Page } from "../kit/register";
import { Clock, partsScene, weeksScene } from "../kit/shared";
import type { Scene } from "../kit/types";
import { Logo } from "../kit/logo";
import { Bed } from "./a";
import { Br, J, Mark, PostArt } from "./jharokha";
import { saath } from "../saath";

// ---------- 6. the board outside every clinic: in or out
const days: Scene = { id: "days", bg: "#eee6d8", steps: ["A page with no news for months says: the doctor is out.", "So we keep days, the way an OPD does."], draw: (n) => {
  const { t, b, bt, tall } = n, W = tall ? 780 : 740, H = tall ? 700 : 510, X = tall ? 60 : 110, Y = tall ? 470 : 268, rows = ["Our page", "April", "May", "June"], rh = tall ? 138 : 98;
  return <g><Fill c="#eee6d8" />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M-2000 ${i * 280 + 80}H4000`} stroke="#e2d7c4" strokeWidth={4} />)}
    <G x={X} y={Y}><rect y={12} width={W} height={H} rx={14} fill="#0a2b2a" opacity={0.16} /><rect width={W} height={H} rx={14} fill="#6d4a33" /><rect x={16} y={16} width={W - 32} height={H - 32} rx={6} fill="#24413a" />
      <Txt x={48} y={tall ? 90 : 76} size={tall ? 38 : 32} w={800} c="#f2ead8">Our page</Txt><Txt x={W - (tall ? 262 : 268)} y={tall ? 90 : 76} size={26} c="#bcd0c2">IN</Txt><Txt x={W - (tall ? 118 : 118)} y={tall ? 90 : 76} size={26} c="#bcd0c2">OUT</Txt>
      {rows.slice(1).map((r, i) => { const y = (tall ? 150 : 116) + i * rh * 1.18, k = b ? smooth(bt, 0.5 + i * 0.5, 0.5) : 0, w = tall ? 128 : 128, x0 = W - 304; return <g key={r}><Txt x={48} y={y + 66} size={tall ? 42 : 38} c="#fff">{r}</Txt><rect x={x0} y={y + 18} width={w * 2 + 12} height={76} rx={10} fill="#152c27" /><rect x={x0 + 6 + (1 - k) * w} y={y + 24} width={w} height={64} rx={8} fill={k > 0.5 ? "#7fb08c" : "#c9614c"} /><Txt a="middle" x={x0 + 6 + (1 - k) * w + w / 2} y={y + 67} size={31} w={800} c="#fff">{k > 0.5 ? "IN" : "OUT"}</Txt></g>; })}</G>
    {b === 0 ? <G x={tall ? 620 : 1270} y={tall ? 1390 : 540} s={go(t, 0.7) * (tall ? 0.62 : 1)}><Phone id="em" w={300} h={570} bg="#f2f2ee">{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-132 + (i % 3) * 89} y={-120 + Math.floor(i / 3) * 108} width={84} height={102} fill={i < 2 ? "#d5c8b6" : "#e6e6e1"} />)}<circle cy={-190} r={34} fill="#dadad4" /><Txt a="middle" y={240} size={19} w={500} c={C.mid}>Last post: 7 months ago</Txt></Phone></G>
      : [0, 1, 2].map((i) => <G key={i} x={tall ? 180 + i * 270 : 985 + i * 212} y={tall ? 1390 : 550} r={[-3, 2, -2][i]} s={pop(bt, 1.6 + i * 0.4) * (tall ? 0.74 : 0.6)}><rect x={-160} y={-198} width={320} height={395} rx={20} fill="#0a2b2a" opacity={0.12} transform="translate(0 12)" /><rect x={-160} y={-198} width={320} height={395} rx={20} fill="#fff" /><G x={-150} y={-188}><PostArt i={[0, 1, 5][i]} id={"dy" + i} /></G><G y={tall ? 246 : -236}><Txt a="middle" size={36} w={800} c={C.teal}>{["Monday", "Wednesday", "Friday"][i]}</Txt></G></G>)}
    <Step n={n} no={6} name="Post" /><Title n={n} lines={[["A silent page says: *the doctor is out.*"], ["So your page keeps days. *Like your OPD.*"]][b]} tall={[["A silent page says:", "*the doctor is out.*"], ["So your page keeps", "days. *Like your OPD.*"]][b]} y={198} ty={270} size={66} ts={72} />
    <Note n={n} y={850} ty={1610} c={C.deep} o={1}>{b ? (tall ? ["We post for you, or hand each post over ready.", "You keep your password."] : "We post for you, or hand each post over ready to go. You keep your password. The three days are our suggestion.") : "Drawn as an example."}</Note>
  </g>;
} };

// ---------- 7. the follow-up
const Slip = ({ w, h, children }: { w: number; h: number; children?: ReactNode }) => <g><rect y={10} x={6} width={w - 12} height={h} rx={14} fill="#0a2b2a" opacity={0.1} /><rect width={w} height={h} rx={14} fill="#fff" />{children}</g>;
const follow: Scene = { id: "follow", bg: C.sage, steps: ["Every good prescription ends the same way.", "So does our month. We sit down and look."], draw: (n) => {
  const { t, b, bt, tall } = n, rows: [string, string, number | null][] = [["Asked most", "“Khaali pet?”", 1], ["Saved most", "What to bring", 3], ["Nobody opened", "Who will see you", 6]];
  return <g><Fill c={b ? C.mint : C.sage} />
    {b === 0 && <G x={tall ? 110 : 840} y={tall ? 520 : 90} s={tall ? 1.16 : 1}><G r={2}><Slip w={590} h={tall ? 780 : 720}><Pen d="M44 60h26M57 47v26" w={9} c={C.teal} /><Br x={92} y={72} size={34} c={C.deep}>Dr. [Name]</Br><path d="M36 112H554" stroke={C.line} strokeWidth={4} /><It x={44} y={196} size={74} c={C.teal}>Rx</It>{[0, 1, 2, 3].map((i) => <g key={i}>{[0, 1, 2, 3, 4].slice(0, 5 - (i % 2)).map((j) => <Pen key={j} d={`M${150 + j * 74} ${190 + i * 74}q10 -26 20 -4t18 0t14 -8`} w={4} c={C.grey} />)}</g>)}<path d="M36 520H554" stroke={C.line} strokeWidth={4} /><Txt x={44} y={592} size={32} c={C.mid}>Follow-up:</Txt><G o={go(t, 0.9)}><It x={232} y={596} size={54} c={C.ink}>after one month</It></G><path d="M226 616Q380 638 545 612" fill="none" stroke={C.red} strokeWidth={6} strokeLinecap="round" strokeDasharray={t > 3 ? undefined : `${clamp((t - 1.5) / 0.6) * 380} 600`} /></Slip></G></G>}
    {b === 1 && <g>{rows.map(([h, a, p], i) => { const x = tall ? 70 : 110 + i * 350, y = tall ? 460 + i * 260 : 272, z = go(bt, 0.2 + i * 0.35), w = tall ? 760 : 330, H = tall ? 236 : 490; return <G key={h} x={x} y={y + (1 - z) * 40} o={z}><Slip w={w} h={H}><Txt x={28} y={52} size={29} w={800}>{h}</Txt>{i === 0 && tall ? null : null}{p !== null && <G x={tall ? 600 : 88} y={tall ? 24 : 84} s={tall ? 0.5 : 0.52}><g opacity={i === 2 ? 0.4 : 1}><PostArt i={p} id={"fo" + i} /></g></G>}<It x={28} y={tall ? 128 : 346} size={tall ? 46 : 42} c={C.ink}>{a}</It><Txt x={28} y={tall ? 186 : 396} size={tall ? 29 : 25} w={500} c={C.mid} lh={1.35}>{(tall ? [["Explain it again, in a film."], ["Make more like this."], ["We say so. We change it."]] : [["Explain it again,", "in a film."], ["Make more", "like this."], ["We say so.", "We change it."]])[i]}</Txt></Slip></G>; })}
      <G x={tall ? 70 : 1160} y={tall ? 1250 : 272} o={go(bt, 1.5)}><rect width={tall ? 760 : 330} height={tall ? 250 : 490} rx={14} fill={C.teal} /><Txt x={28} y={54} size={29} w={800} c="#fff">Next month</Txt><It x={28} y={tall ? 124 : 130} size={tall ? 48 : 44} c={C.sage}>{tall ? "starts from their questions." : "starts from"}</It>{!tall && <It x={28} y={178} size={44} c={C.sage}>their questions.</It>}<G x={tall ? 700 : 270} y={tall ? 190 : 430}><Tick k={pop(bt, 2.4)} s={1.5} /></G><Txt x={28} y={tall ? 200 : 440} size={27} c={C.mist}>After your yes</Txt></G></g>}
    <Step n={n} no={7} name="Look back" /><Title n={n} c={C.ink} ic={b ? C.teal : "#fff"} lines={[["Every good", "prescription", "ends *the same way.*"], ["So does our month. *We sit down and look.*"]][b]} tall={[["Every good prescription", "ends *the same way.*"], ["So does our month.", "*We sit down and look.*"]][b]} y={b ? 198 : 340} ty={270} size={b ? 64 : 76} ts={70} />
    {b === 1 && <Note n={n} y={850} ty={1590} c={C.deep} o={1}>{tall ? ["Examples. We never promise a number of patients.", "We show what people saved, asked and skipped."] : "Examples. We never promise a number of patients. We show what people saved, asked and skipped."}</Note>}
  </g>;
} };

// ---------- the same night, some months later
const AN: [string, string, P, P][] = [["Kitna time lagega?", "About 40 minutes. Here is why.", [1060, 268], [450, 640]], ["Dard hoga?", "One small pinch. You can look away.", [1180, 400], [450, 806]], ["Kaun dekhega?", "Meet the doctor. Two minutes.", [1130, 532], [450, 972]]];
const night: Scene = { id: "night", bg: "#17294a", steps: ["The same night, some months later.", "The questions are answered. She can sleep."], draw: (n) => {
  const { t, b, bt, tall } = n, k = b ? go(bt, 0.2, 1) : 0;
  return <g><Fill c="#17294a" />{b === 1 && Array.from({ length: 26 }, (_, i) => <circle key={i} cx={((i * 0.618034 + 0.13) % 1) * (tall ? 900 : 1600)} cy={(tall ? 420 : 40) + ((i * 0.7548777) % 1) * (tall ? 560 : 420)} r={2 + (i % 3)} fill="#f6e7c1" opacity={k * (0.45 + 0.4 * Math.abs(Math.sin((t >= 900 ? 1 : t) / 2 + i)))} />)}
    <Bed t={t} tall={tall} awake={b ? 0 : 1} lit={b ? 1 - k : 1} calm><G y={0} s={0.42}><Mark /></G></Bed>
    {b === 0 && AN.map(([q, a, p, r], i) => { const [x, y] = tall ? r : p, z = pop(t, 0.6 + i * 0.7), W = tall ? 760 : 730; return <G key={q} x={x} y={y} s={z}><rect x={-W / 2} y={-56} width={W} height={tall ? 150 : 112} rx={26} fill="#fff" /><Txt x={-W / 2 + 34} y={tall ? -8 : -14} size={tall ? 30 : 25} c={C.mid}>{q}</Txt><Br x={-W / 2 + 34} y={tall ? 52 : 30} size={tall ? 36 : 34}>{a}</Br><G x={W / 2 - 48} y={tall ? 18 : 0}><Tick k={pop(t, 1 + i * 0.7)} c={J.leaf} /></G></G>; })}
    <Title n={n} dark ic="#a9d2dc" lines={[["The same night, *some months later.*"], ["The questions are answered. *She can sleep.*"]][b]} tall={[["The same night,", "*some months later.*"], ["The questions", "are answered.", "*She can sleep.*"]][b]} y={150} ty={210} size={62} ts={80} />
    <Note n={n} dark y={868} ty={1640} o={0.9}>{b ? "This is what we work for." : "Sample answers, for a made-up clinic. Yours come from you."}</Note>
  </g>;
} };

// ---------- who does what, the first weeks, the beginning
const Talk = () => <g><G x={-34} y={-20} s={0.62}><Bubble w={190} h={110} fill={C.teal} /></G><G x={34} y={40} s={0.62}><Bubble w={190} h={110} fill={C.sage} tail="right" /></G></g>;
const Thumb = () => <g><rect x={-52} y={-86} width={104} height={176} rx={20} fill={C.ink} /><rect x={-43} y={-74} width={86} height={152} rx={12} fill="#fff" /><rect x={-30} y={-58} width={60} height={68} rx={8} fill={C.mint} /><rect x={-30} y={28} width={60} height={30} rx={15} fill={C.yes} /><path d="M-10 43L-3 50L11 36" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>;
const parts = partsScene({ id: "parts", steps: ["Your part is small.", "Ours is everything else."], lines: [["Your part *is small.*"], ["Ours is *everything else.*"]], tall: [["Your part", "*is small.*"], ["Ours is", "*everything else.*"]],
  yours: [{ name: ["One talk"], when: "an hour, to begin", art: <Talk /> }, { name: ["Ten minutes"], when: "of a doctor, each week", art: <Clock a={60} hand={60} /> }, { name: ["Your yes"], when: "on your phone", art: <Thumb /> }],
  ours: ["Listening", "Page check-up", "Brand look", "The month’s plan", "Writing", "Drawing", "Filming", "Hindi and English", "Guideline checks", "Captions", "Posting", "Month-end review"], note: "Our suggestion. We agree it with you, in writing, before we start." });
const Box = () => <g><rect x={-74} y={-58} width={148} height={116} rx={16} fill={C.mint} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-60 + (i % 3) * 42} y={-46 + Math.floor(i / 3) * 32} width={36} height={26} rx={5} fill={i % 3 === 1 ? "#fff" : [J.clay, J.leaf, J.wine, J.blush, J.clay][(i * 2) % 5]} />)}</g>;
const Film = () => <g><rect x={-54} y={-74} width={108} height={148} rx={14} fill="#cfe4ea" /><rect x={-40} y={-60} width={80} height={120} rx={8} fill={C.dark} /><circle cy={-34} r={13} fill="#7fb6c9" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-33 + (i % 3) * 23} y={-8 + Math.floor(i / 3) * 28} width={20} height={24} rx={3} fill="#9fd0df" opacity={0.55 - i * 0.07} />)}</g>;
const weeks = weeksScene({ id: "weeks", steps: ["The first four weeks. One step at a time."], lines: ["The first four weeks. *One step at a time.*"], tall: ["The first four weeks.", "*One step at a time.*"], weeks: [["Week 1", "We listen", <G key="a" x={6} s={0.94}><Film /></G>], ["Week 2", "Your look", <G key="b" y={-4} s={0.86}><Mark /></G>], ["Week 3", "Your plan", <Box key="c" />], ["Week 4", "First posts", <G key="d" s={0.42}><G x={-150} y={-187}><PostArt i={0} id="wk" /></G></G>]], note: ["Our suggestion. Nothing moves on until", "you say yes to the step before it."] });
const begin: Scene = { id: "begin", bg: C.deep, steps: ["When shall we take the history?"], draw: (n) => {
  const { t, tall } = n, x = tall ? 130 : 850, y = tall ? 660 : 130, w = tall ? 640 : 560, h = tall ? 720 : 620;
  return <g><Fill c={C.deep} /><Ribbon n={n} a={C.teal} b={C.sage} />
    <G x={x} y={y + (1 - go(t, 0.2, 0.9)) * 200} o={go(t, 0.2)} r={2}><Page w={w} h={h} rule={84} top={tall ? 250 : 222} margin><Txt x={98} y={76} size={30} w={800}>Your clinic</Txt><Txt x={98} y={118} size={24} w={500} c={C.mid}>Date: _ _ / _ _</Txt>{["Who comes to you?", "What do they fear?", "What do you repeat all day?"].map((q, i) => <It key={q} x={98} y={(tall ? 238 : 210) + i * 84} size={tall ? 44 : 41} c={C.mid} o={go(t, 0.8 + i * 0.35)}>{q}</It>)}<Hi w="saath" x={98} y={h - 100} size={86} c={C.teal} o={go(t, 1.9)} /><It x={258} y={h - 104} size={44} c={C.mid} o={go(t, 2.2)}>means with.</It></Page><G x={w - 70} y={tall ? 330 : 300} r={34} s={1.1}><G y={sway(t, 1.6, 5)}><Pencil c={C.yes} /></G></G></G>
    <Title n={n} dark lines={["When shall we", "take *the history?*"]} y={330} ty={330} size={84} ts={96} />
    <G o={go(t, 1.6)}><Logo light x={tall ? 70 : 110} y={tall ? 130 : 690} w={tall ? 220 : 190} /><Txt x={tall ? 70 : 112} y={tall ? 1540 : 824} size={tall ? 40 : 28} w={700} c="#fff">{saath.whatsappShown}</Txt></G>
  </g>;
} };
export const D = { days, follow, night, parts, weeks, begin };
void [Card, mix];
