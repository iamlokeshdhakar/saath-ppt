import { C, Fill, G, Hi, It, Note, Pen, Title, Txt } from "../kit/base";
import { clamp, go, mix, pop, sway } from "../kit/draw";
import { Chalk, Cloud, Crate, FCOL, FRUIT, KIND, Legend, M, MONTHS, Mango, Slate, Turn } from "../kit/mandi";
import type { Now, Scene } from "../kit/types";
import { Part } from "./parts";
import { DAYS, YEAR } from "./year";

// ---------- the whole year on one stall
const year: Scene = { id: "year", bg: "#fdf6e6", steps: ["The whole year, on one stall.", "Every month, the question in season."], draw: (n) => {
  const { t, b, bt, tall } = n, cols = tall ? 3 : 6;
  return <g><Fill c="#fdf6e6" />
    {Array.from({ length: tall ? 4 : 2 }, (_, r) => <g key={r}><rect x={tall ? -20 : 60} y={(tall ? 712 : 536) + r * (tall ? 292 : 300)} width={tall ? 940 : 1480} height={18} rx={6} fill={M.woodL} /><rect x={tall ? -20 : 76} y={(tall ? 730 : 554) + r * (tall ? 292 : 300)} width={tall ? 940 : 1448} height={10} fill={M.woodD} opacity={0.6} /></g>)}
    {MONTHS.map((m, i) => { const x = tall ? 164 + (i % 3) * 286 : 192 + (i % 6) * 243, y = (tall ? 712 : 536) + Math.floor(i / cols) * (tall ? 292 : 300), W = tall ? 236 : 214, fk = b ? go(bt, 0.15 + i * 0.12, 0.5) : 0, up = tall ? 8 : 0; return <G key={m} x={x} y={y}><g opacity={1 - fk * 0.0}><G y={0} s={mix(1, 0.86, fk)}><Crate m={i} w={W} label={m} k={b ? 1 : clamp((t - 0.15 - i * 0.1) / 0.9)} h={70} /></G></g>{fk > 0 && <G y={-196 + up + (1 - fk) * 40} s={fk} r={i % 2 ? 1.2 : -1.2}><Slate w={W + 8} h={96}><Chalk size={tall ? 34 : 32} w={W - 28}>{YEAR[i].q}</Chalk></Slate></G>}</G>; })}
    <Part n={n} no={3} /><Title n={n} lines={[["The whole year, *on one stall.*"], ["Every month, *the question in season.*"]][b]} tall={[["The whole year,", "*on one stall.*"], ["Every month, *the*", "*question in season.*"]][b]} y={204} size={66} ty={270} ts={78} />
    <Note n={n} y={884} ty={1650}>{tall ? "A sample year by Saath. Yours starts from your own diary." : "A sample year by Saath. Yours starts from your own diary, your board and your parents."}</Note></g>;
} };

// ---------- the four seasons, three months each
type Look = { id: string; from: number; bg: string; bar: string; ink: string; hi: "garmi" | "barish" | "tyohar" | "sardi"; line: string; tall: string[]; say: string[]; sky: (n: Now) => React.ReactNode };
import type React from "react";
const Rain = (n: Now) => <g><G x={(n.tall ? 760 : 1300) + sway(n.t, 14, 20)} y={n.tall ? 70 : 120}><Cloud s={1.5} c="#fff" /></G><g opacity={0.5}>{Array.from({ length: 44 }, (_, i) => { const x = (i * 137) % (n.tall ? 900 : 1600), y = ((i * 211) % 900 + (n.t >= 900 ? 0 : n.t * 320)) % (n.tall ? 1700 : 900); return <path key={i} d={`M${x} ${y}l-7 26`} stroke="#8fbecb" strokeWidth={3} strokeLinecap="round" />; })}</g></g>;
const Sun = (n: Now) => <G x={n.tall ? 780 : 1450} y={n.tall ? 200 : 110}><circle r={86} fill="#fbd873" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -104V-126" stroke="#fbd873" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 30 + sway(n.t, 20, 12)})`} />)}</G>;
const Lights = (n: Now) => <g>{[0, 1].map((r) => <g key={r}><path d={n.tall ? `M-20 ${30 + r * 24}Q230 ${110 + r * 20} 450 ${40}T920 ${30 + r * 24}` : `M-20 ${16 + r * 14}Q400 ${84 + r * 14} 800 ${24}T1620 ${16 + r * 14}`} fill="none" stroke="#a9708a" strokeWidth={2.5} /></g>)}{Array.from({ length: 18 }, (_, i) => { const x = (i / 17) * (n.tall ? 900 : 1600), y = (n.tall ? 44 : 30) + Math.abs(Math.sin((i / 17) * Math.PI * 2)) * (i < 9 ? 40 : 0); return <circle key={i} cx={x} cy={y + 8} r={9} fill={["#f2a93b", "#e2506a", "#4c8f55", "#fff3c4"][i % 4]} opacity={n.t >= 900 ? 1 : 0.65 + Math.sin(n.t * 3 + i * 1.7) * 0.35} />; })}</g>;
const Fog = (n: Now) => <g opacity={0.6}>{(n.tall ? [[520, 60, 1.1], [1500, 80, 1.3]] : [[860, 60, 1.1], [1350, 120, 1.6]]).map(([x, y, s], i) => <G key={i} x={(n.tall ? x * 0.56 : x) + sway(n.t, 18, 30, i)} y={y + (n.tall ? 80 : 0)}><Cloud s={s} c="#fff" /></G>)}</g>;
function season(o: Look): Scene {
  return { id: o.id, bg: o.bg, steps: [o.say[0], ...[0, 1, 2].map((i) => `${MONTHS[o.from + i]}: ${YEAR[o.from + i].q.join(" ")} ${YEAR[o.from + i].posts.map((p) => p[1]).join(". ")}.`)].slice(0, 1).concat([o.say[1]]), draw: (n) => {
    const { t, b, bt, tall } = n;
    return <g><Fill c={o.bg} />{o.sky(n)}
      {[0, 1, 2].map((j) => { const i = o.from + j, m = YEAR[i], z = b ? 1 : go(t, 0.15 + j * 0.22, 0.7), W = tall ? 800 : 446, x = tall ? 50 : 110 + j * 467, y = tall ? 420 + j * 392 : 250;
        return <G key={i} x={x} y={y + (1 - z) * 60} o={z}><rect y={8} width={W} height={tall ? 366 : 566} rx={26} fill="#0a2b2a" opacity={0.1} /><rect width={W} height={tall ? 366 : 566} rx={26} fill="#fff" /><path d={tall ? "M0 26A26 26 0 0 1 26 0H292V366H26A26 26 0 0 1 0 340Z" : `M0 26A26 26 0 0 1 26 0H${W - 26}A26 26 0 0 1 ${W} 26V252H0Z`} fill={o.bar} opacity={0.2} />
          <G x={tall ? 146 : 120} y={tall ? 340 : 242}><Crate m={i} w={tall ? 208 : 192} h={62} k={b ? 1 : clamp((t - 0.3 - j * 0.22) / 0.9)} label={MONTHS[i]} /></G>
          <G x={tall ? 146 : 332} y={tall ? 78 : 96} s={b ? 1 : pop(t, 0.6 + j * 0.22)} r={-1.5}><Slate w={tall ? 256 : 214} h={tall ? 104 : 108}><Chalk size={tall ? 34 : 32} w={tall ? 220 : 180}>{m.q}</Chalk></Slate></G>
          {!tall && (b ? 1 : go(t, 0.9 + j * 0.22)) > 0 && DAYS[i].map((d, q) => { const fixed = !/expected|pattern/.test(d); return <Txt key={d} x={226} y={DAYS[i].length > 1 ? 190 + q * 27 : 203} size={16} w={fixed ? 700 : 500} c={fixed ? o.ink : C.mid} o={b ? 1 : go(t, 0.9 + j * 0.22)}>{d.replace(" (expected)", "*").replace(" (2026 pattern)", "*")}</Txt>; })}
          {m.posts.map(([k, w], p) => { const u = b ? go(bt, 0.15 + j * 0.42 + p * 0.1, 0.45) : 0; return <G key={w} x={(tall ? 316 : 22) + (1 - u) * -26} y={(tall ? 52 : 298) + p * (tall ? 86 : 72)} o={u}><rect x={0} y={-30} width={tall ? 462 : 402} height={tall ? 70 : 60} rx={14} fill={KIND[k]} fillOpacity={0.13} /><rect x={0} y={-30} width={9} height={tall ? 70 : 60} rx={4} fill={KIND[k]} /><Txt x={26} y={tall ? 14 : 8} size={tall ? 25 : 22} w={700} c={C.ink}>{w}</Txt></G>; })}
          {b === 0 && tall && DAYS[i].map((d, q) => <Txt key={d} x={330} y={190 + (q - (DAYS[i].length - 1) / 2) * 56} size={26} w={/expected|pattern/.test(d) ? 500 : 700} c={/expected|pattern/.test(d) ? C.mid : o.ink} o={go(t, 0.9 + j * 0.22)}>{d}</Txt>)}
          {b === 0 && !tall && [0, 1, 2, 3].map((p) => <rect key={p} x={22} y={268 + p * 72} width={402} height={60} rx={14} fill="none" stroke={C.line} strokeWidth={2.5} strokeDasharray="8 9" opacity={go(t, 0.8 + j * 0.2) * 0.8} />)}
        </G>; })}
      <Part n={n} no={3} /><Hi w={o.hi} x={tall ? 540 : 480} y={tall ? 163 : 106} size={tall ? 52 : 36} c={o.ink} /><Title n={n} still lines={[o.line]} tall={o.tall} y={198} size={54} ty={270} ts={70} ic={o.ink} />
      <Legend x={tall ? 70 : 112} y={tall ? 1622 : 852} tall={tall} o={b ? go(bt, 0.6) : 0} />{!tall && <Txt x={1488} y={858} size={18} w={500} a="end" c={C.mid} o={b ? go(bt, 1) : 0}>* expected, date awaited</Txt>}</g>;
  } };
}
const summer = season({ id: "summer", from: 0, bg: "#fdf0cf", bar: "#e8a01e", ink: "#a86608", hi: "garmi", line: "April to June. *New class, new worries.*", tall: ["April to June.", "*New class, new worries.*"], say: ["April to June. New class, new worries.", "Twelve topics for summer, four for each month."], sky: Sun });
const rain = season({ id: "rain", from: 3, bg: "#d6e9ec", bar: "#2f7f8f", ink: "#1f6b7a", hi: "barish", line: "July to September. *Learning gets real.*", tall: ["July to September.", "*Learning gets real.*"], say: ["July to September. Learning gets real.", "Twelve topics for the rains, four for each month."], sky: Rain });
const lights = season({ id: "lights", from: 6, bg: "#f9e3ea", bar: "#b8456a", ink: "#9c2f55", hi: "tyohar", line: "October to December. *Festivals, forms, the stage.*", tall: ["October to December.", "*Festivals, forms,", "*the stage.*"].slice(0, 1).concat(["*Festivals and forms.*"]), say: ["October to December. Festivals, forms and the stage.", "Twelve topics for the festive months, four for each month."], sky: Lights });
const winter = season({ id: "winter", from: 9, bg: "#dfe5f2", bar: "#5a6fa8", ink: "#3f548e", hi: "sardi", line: "January to March. *Exams, results, new parents.*", tall: ["January to March.", "*Exams and new parents.*"], say: ["January to March. Exams, results and new parents.", "Twelve topics for winter, four for each month."], sky: Fog });

// ---------- admissions
const LANE: [string, string, string, number, number, string, number][] = [["Nursery and KG", "At schools that publish dates", "November to mid-December", 0, 1.5, "#b8456a", 7], ["Open seats, other classes", "Rolling admissions, KV forms", "January to April", 2, 6, "#2f7f8f", 9], ["Class 11", "Right after the Class 10 result", "Mid-April to July", 5.4, 8.6, "#d98a12", 1]];
const PIN: [number, string, string, boolean, number][] = [[2.42, "4 to 23 Jan", "KV Class 1 forms", true, 1], [3.55, "16 Feb", "CBSE exams begin", true, 1], [5.02, "1 April", "New session", true, 1], [5.5, "Mid-April", "Class 10 result", false, 2]];
const admit: Scene = { id: "admit", bg: C.paper, steps: ["Admission isn’t one season. It’s three.", "This is what comes next in 2027."], draw: (n) => {
  const { t, b, bt, tall } = n, X0 = tall ? 70 : 110, mw = tall ? 760 / 9 : 1380 / 9, y0 = tall ? 560 : 356, gap = tall ? 268 : 130, ms = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"], H = gap * 3;
  return <g><Fill c={C.paper} />
    {ms.map((m, i) => <g key={m}><rect x={X0 + i * mw} y={y0 - 70} width={mw - 4} height={H + 76} rx={10} fill={i % 2 ? C.pale : C.mint} opacity={0.7} /><Txt a="middle" x={X0 + (i + 0.5) * mw} y={y0 - 30} size={tall ? 25 : 26} w={800} c={C.mid}>{m}</Txt></g>)}
    <Txt x={X0 + 2} y={y0 - 84} size={tall ? 23 : 20} c={C.mid}>2026</Txt><Txt x={X0 + 2 * mw + 2} y={y0 - 84} size={tall ? 23 : 20} c={C.mid}>2027</Txt>
    {b === 1 && <G x={X0 + 2 * mw} y={0} o={go(bt, 0.1)}><path d={`M0 ${y0 - 66}V${y0 + H + 2}`} stroke={C.red} strokeWidth={6} strokeDasharray="14 10" /><rect x={-50} y={y0 + H - 6} width={100} height={42} rx={21} fill={C.red} /><Txt a="middle" y={y0 + H + 23} size={24} w={800} c="#fff">1 Jan</Txt></G>}
    {LANE.map(([name, sub, when, f, e, c, m], i) => { const k = b ? 1 : go(t, 0.5 + i * 0.6, 0.9), F = FRUIT[m], y = y0 + i * gap + (tall ? 60 : 44), w = (e - f) * mw * k, x = X0 + f * mw, old = b === 1 && i === 0 ? 0.4 : 1, right = i === 2 && !tall; return <g key={name} opacity={old}><rect x={x} y={y - 26} width={Math.max(0, w)} height={52} rx={26} fill={c} /><G x={x + 26} y={y - 2} s={clamp(k * 1.4) * 0.74}><circle r={58} fill="#fff" /><circle r={58} fill={c} opacity={0.2} /><F /></G>
      <G x={tall ? (i === 2 ? X0 + 760 : x + 6) : right ? x - 24 : x + w + 24} y={tall ? y + 78 : y} o={go(b ? 9 : t, 1 + i * 0.6)}><Txt x={0} y={tall ? 0 : -6} a={i === 2 ? "end" : "start"} size={tall ? 34 : 30} w={800}>{name}</Txt><Txt x={0} y={tall ? 34 : 24} a={i === 2 ? "end" : "start"} size={tall ? 24 : 21} w={500} c={C.mid}>{sub}</Txt></G>
      {w > 250 && <Txt x={x + 74} y={y + 9} size={tall ? 23 : 25} c="#fff" o={go(b ? 9 : t, 1 + i * 0.6)}>{tall && i === 2 ? "from mid-April" : when}</Txt>}</g>; })}
    {b === 1 && PIN.map(([at, d, w, sure], i) => { const x = X0 + at * mw, z = pop(bt, 0.4 + i * 0.35), py = tall ? 1440 + Math.floor(i / 2) * 84 : 852, px = tall ? 70 + (i % 2) * 400 : [430, 720, 1020, 1300][i]; return <G key={d} x={px} y={py} s={z}><rect x={-10} y={-40} width={tall ? 380 : 272} height={72} rx={14} fill={sure ? C.teal : "#fff"} stroke={C.teal} strokeWidth={3} strokeDasharray={sure ? undefined : "9 8"} /><Txt x={12} y={-9} size={tall ? 27 : 23} w={800} c={sure ? "#fff" : C.teal}>{sure ? d : d + ", expected"}</Txt><Txt x={12} y={20} size={tall ? 23 : 20} w={500} c={sure ? "#fff" : C.teal}>{w}</Txt><g opacity={0}>{x}</g></G>; })}
    <Part n={n} no={3} /><Title n={n} lines={[["Admission isn’t one season. *It’s three.*"], ["What comes next, *in 2027.*"]][b]} tall={[["Admission isn’t one", "season. *It’s three.*"], ["What comes next,", "*in 2027.*"]][b]} y={204} size={64} ty={270} ts={76} />
    {b === 0 && <Note n={n} y={872} ty={1560}>{tall ? ["From Bhopal schools’ own pages, read 30 and 31 December.", "Many schools say “open” and give no last date."] : "From Bhopal schools’ own admission pages, read on 30 and 31 December 2026. Many schools say “open” and give no last date."}</Note>}</g>;
} };

// ---------- sow early
const Tree = ({ bloom, fruit, t }: { bloom: number; fruit: number; t: number }) => <g><path d="M-30 0C-22 -120 -34 -190 -58 -260M30 0C24 -120 30 -190 66 -270" stroke={M.stem} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M-34 6H34L26 -170H-26Z" fill={M.stem} /><g transform={`rotate(${sway(t, 7, 0.8)})`}>{[[-150, -320, 120], [150, -330, 124], [0, -420, 140], [-86, -250, 96], [92, -254, 98], [0, -310, 130]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#3f7d4c" : "#4c8f55"} />)}
  {[[-190, -350], [-120, -260], [-60, -440], [40, -500], [96, -400], [190, -350], [130, -250], [10, -330], [-110, -390], [40, -240], [220, -290], [-220, -290]].map(([x, y], i) => <G key={i} x={x} y={y}>{bloom > 0.01 && <G s={bloom}>{[[0, -14], [10, -2], [-10, -2], [5, 11], [-5, 11], [0, 0]].map(([a, c], j) => <circle key={j} cx={a} cy={c} r={7} fill={j === 5 ? "#f2c14b" : "#fff3c4"} />)}</G>}{fruit > 0.01 && i % 2 === 0 && <G y={14} s={0.62 * fruit}><Mango /></G>}</G>)}</g></g>;
const sow: Scene = { id: "sow", bg: "#e3f0dc", steps: ["The mango you eat in May was a flower in February.", "Trust at the form desk starts months before."], draw: (n) => {
  const { t, b, bt, tall } = n, g = tall ? 1330 : 790, A = tall ? [240, 660] : [470, 1130], s = tall ? 0.94 : 0.98, z = b ? go(bt, 0.1, 0.7) : 0;
  return <g><Fill c="#e3f0dc" /><rect x={-3000} y={g - 12} width={9000} height={4000} fill="#b9d3a2" />
    {[0, 1].map((i) => <G key={i} x={A[i]} y={g} s={s * (i ? pop(t, 1.3) : go(t, 0.1)) * (tall ? 0.84 : 1)}><Tree t={t} bloom={i ? 0 : 1} fruit={i ? pop(b ? 9 : t, 2) : 0} /></G>)}
    <Pen d={tall ? "M385 850Q450 790 515 850" : "M730 520Q800 460 870 520"} w={8} c={C.teal} dash="2 18" o={go(t, 1)} />
    {[0, 1].map((i) => <G key={i} x={A[i]} y={g + (tall ? 90 : 34)} s={tall ? 1.1 : 1}><Turn k={z} front={<Slate w={260} h={92}><Chalk size={48}>{["February", "May"][i]}</Chalk></Slate>} back={<Slate w={tall ? 330 : 380} h={tall ? 130 : 92}><Chalk size={tall ? 38 : 40} w={tall ? 300 : 340}>{tall ? [["April to October:", "small, true posts"], ["November:", "“We know them.”"]][i] : [["April: small, true posts"], ["November: “We know them.”"]][i]}</Chalk></Slate>} /></G>)}
    <Part n={n} no={3} /><Title n={n} lines={[["May’s mango *was February’s flower.*"], ["Trust at the form desk *starts months before.*"]][b]} tall={[["May’s mango *was*", "*February’s flower.*"], ["Trust at the form desk", "*starts months before.*"]][b]} y={204} size={64} ty={280} ts={76} />
  </g>;
} };
void [FCOL, It];
export const CC = { year, summer, rain, lights, winter, admit, sow };
