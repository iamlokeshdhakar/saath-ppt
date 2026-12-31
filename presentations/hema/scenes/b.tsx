import { C, Cut, G, Pen, Words } from "../kit/paper";
import { Adult, Glow, Kid } from "../kit/people";
import type { Look } from "../kit/people";
import { Book, Crown, Hand, Phone, Say, School, Tree, Wheel, Play } from "../kit/things";
import { BALOO, H, PlainPost, Sample } from "../kit/posts";
import { box, clamp, cut, disc, go, line, mix, pop, rays, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Note, Street, Title } from "./a";
import { Logo } from "../kit/logo";
import { saath } from "../saath";

const Fill = ({ c }: { c: string }) => <rect x={-2600} y={-2600} width={7000} height={7000} fill={c} />;
/** The person from Saath: always in teal, always with the notebook. */
const Us = (k: Partial<Look> & { t: number }) => <g><Adult top={C.white} low={C.red} trim={C.red} wear="kurti" hair="plait" skin={C.skin3} look={1} l={[[-56, -184], [-6, -168]]} r={[[60, -184], [34, -176 + sway(k.t, 0.9, 5)]]} {...k} /><G x={6} y={-172} r={-6}><Cut d={box(-30, -34, 58, 66, 4, 0.8)} fill={C.dusk} sh={3} /><Pen d="M-18 -18H14M-18 -4H14M-18 10H2" c={C.white} w={4} /></G></g>;

// ---------- the emblem
const swatch = [H.red, H.gold, H.navy], sun = rays(7, 14, 62, -180, 0, 0.52), arrow = line([[0, 0], [40, -10], [84, 0]]);
const emblem: Scene = {
  id: "emblem", bg: "#fff6e0", steps: ["Your emblem already tells the story.", "So let your posts wear it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 1) : 0;
    const from: P[] = tall ? [[450, 620], [450, 990], [450, 1330]] : [[340, 520], [800, 560], [1260, 500]], to: P[] = tall ? [[170, 1150], [170, 1330], [170, 1500]] : [[210, 330], [210, 540], [210, 730]];
    const label = ["Kerala", "Learning", "BHEL"];
    const mid = tall ? 330 : 430;
    return (
      <g>
        <Fill c="#fff6e0" />
        <rect x={-2600} y={tall ? 1640 : 868} width={7000} height={14} fill={C.lamp} /><rect x={-2600} y={tall ? 1662 : 890} width={7000} height={5} fill={C.lamp} />
        {from.map(([x, y], i) => {
          const p = pop(t, 0.5 + i * 0.7), s = mix(tall ? 0.98 : 1.35, i === 1 ? 0.42 : 0.5, k);
          return <G key={i} x={mix(x, to[i][0], k)} y={mix(y, to[i][1], k)} s={p}>
            <G s={s} y={b ? 0 : sway(t, 4, 5, i)}>{i === 0 ? <G y={36}><Crown /></G> : i === 1 ? <G y={44}><Book light={go(t, 1.5, 1.2)} /></G> : <Wheel r={t * 14} s={1.18} c={C.teal} inner="#fff6e0" />}</G>
            <Words x={tall ? 190 : 0} y={tall ? 16 : 778 - y} size={tall ? 48 : 44} a={tall ? "start" : "middle"} c={C.deep} o={(1 - go(bt, 0, 0.3) * b) * go(t, 0.9 + i * 0.7)}>{label[i]}</Words>
          </G>;
        })}
        {b > 0 && <>
          {to.map(([x, y], i) => <G key={i} x={x} y={y} o={go(bt, 0.7 + i * 0.3)}>
            <G x={tall ? 78 : 100} s={0.9}><Pen d={arrow} c={C.teal} w={5} /><Pen d="M70 -14L86 0L70 14" c={C.teal} w={5} /></G>
            <G x={mid - x} s={tall ? 0.86 : 1}>
              {i === 0 && swatch.map((c, q) => <G key={c} x={26 + q * 56}><Cut d={disc(0, 0, 34)} fill={c} sh={3} /></G>)}
              {i === 1 && <G x={82} y={30} s={1.15}>{sun.map((d, q) => <path key={q} d={d} fill={C.lamp} />)}</G>}
              {i === 2 && <G x={70} s={0.95}><Cut d={box(-74, -30, 184, 60, 6, 1.4)} fill={C.white} sh={3} /><G x={-40} s={0.22}><Wheel c={C.red} inner={C.white} sh={0} /></G><Words x={-8} y={11} size={32} font={BALOO} c={H.ink}>HEMA</Words></G>}
            </G></G>)}
          <G x={tall ? 450 : 1090} y={tall ? 670 : 500} r={(1 - go(bt, 1.5)) * -10 + 1.5} s={pop(bt, 1.5)}><G x={tall ? -300 : -285} y={-300} s={tall ? 2 : 1.95}><Sample i={0} id="em0" /></G></G>
        </>}
        {b === 0 ? <Title n={n} c={C.deep} a="middle" x={800} y={140} lines={["Your emblem already tells the story."]} tallLines={["Your emblem", "already tells", "the story."]} ty={170} /> : <Title n={n} c={C.deep} a="start" x={110} y={130} lines={["So let your posts wear it."]} tallLines={["So let your", "posts wear it."]} ty={180} />}
        <Note n={n} c={C.deep}>{tall ? "Our drawing and sample. Your real emblem stays as it is." : "Our drawing and our sample. Your real emblem stays exactly as it is."}</Note>
      </g>
    );
  },
};

// ---------- ask first
const jar = cut([[-88, -190], [88, -190], [96, -160], [96, 0], [-96, 0], [-96, -160]], 20, 1.5), lid = box(-78, -214, 156, 28, 6, 1.4);
const counts = [15, 9, 7, 4], jarName = ["First day", "Class size", "Bus", "Fees"], bead = [C.red, C.teal, C.dusk, C.mid];
const ask: Scene = {
  id: "ask", bg: "#cfe4d8", steps: ["A good teacher asks before teaching.", "The question asked most is answered first."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    const qs = [["What if he cries", "on day one?"], ["How many children", "in one class?"], ["Will the bus", "come to us?"], ["What are", "the fees?"]];
    const folk: (Look & { x: number })[] = [{ x: 640, top: C.red, low: C.lamp, hair: "bun", bindi: true }, { x: 880, top: C.white, low: C.night, trim: C.mint, wear: "shirt", hair: "short", skin: C.skin2, tash: true }, { x: 1120, top: C.dusk, low: C.deep, trim: C.white, hair: "greybun", glasses: true }, { x: 1360, top: C.lamp, low: C.red, trim: C.red, wear: "kurti", hair: "plait", skin: C.skin3 }];
    const g = tall ? 1500 : 800, jx = (i: number) => (tall ? 250 + (i % 2) * 400 : 600 + i * 270), jy = (i: number) => (tall ? 1000 + Math.floor(i / 2) * 400 : 730);
    return (
      <g>
        <Fill c={b ? C.lamp : "#cfe4d8"} />
        {b === 0 && <>
          <path d={`M-2600 ${g - 70}H4400V4400H-2600Z`} fill={C.sage} />
          <G x={tall ? 860 : 1590} y={g - 60} s={1.2}><Tree /></G>
          <G x={tall ? 150 : 270} y={g + 20} s={1.16}><Us t={t} hair="bun" mouth="smile" /></G>
          {folk.map((p, i) => {
            const x = tall ? 390 + i * 145 : p.x, y = g + (tall ? (i % 2 ? 60 : -40) : i % 2 ? 40 : 0), say = pop(t, 0.8 + i * 0.7), sad = i === 0;
            return <G key={i} x={x} y={y} s={tall ? 1 : 1.08}><Adult {...p} look={-1} mouth={sad ? "flat" : "o"} r={[[52, -180], [sway(t, 2, 4, i) + 26, -176]]} />{tall ? null : <G x={10} y={(i % 2 ? -582 : -428) + sway(t, 4, 4, i)} s={say}><Say w={300} h={116}><Words x={0} y={-9} size={29} a="middle" w={700} c={C.ink} lh={1.2}>{qs[i]}</Words></Say></G>}</G>;
          })}
          {tall && qs.map((q, i) => <G key={i} x={i % 2 ? 640 : 270} y={500 + i * 158 + sway(t, 4, 4, i)} s={pop(t, 0.8 + i * 0.7)}><Say w={400} h={124} tail={i % 2 ? "right" : "left"}><Words x={0} y={-8} size={36} a="middle" w={700} c={C.ink} lh={1.2}>{q}</Words></Say></G>)}
        </>}
        {b === 1 && <>
          {tall ? [1000, 1400].map((y) => <Cut key={y} d={box(-200, y, 1300, 26, 4, 1)} fill="#a4693f" />) : <><path d="M-2600 730H4400V4400H-2600Z" fill="#e9a92a" /><Cut d={box(430, 730, 1150, 28, 4, 1.5)} fill="#a4693f" /></>}
          {counts.map((c, i) => {
            const best = i === 0 ? go(bt, 3.2) : 0;
            return <G key={i} x={jx(i)} y={jy(i)}><G s={tall ? 1.2 : 1.32}>
              <path d={jar} fill="#fff" fillOpacity={0.5 + best * 0.4} />
              {Array.from({ length: c }, (_, q) => { const row = Math.floor(q / 4), x = -62 + (q % 4) * 41 + (row % 2) * 6, rest = -24 - row * 38, d = clamp((bt - 0.5 - q * 0.14 - i * 0.09) / 0.45); return d <= 0 ? null : <G key={q} x={x} y={mix(-400, rest, d * d)}><path d={disc(0, 0, 18.5, 18.5, 8, 0.03)} fill={bead[i]} /><path d="M-7 -6q4 -5 9 -4" stroke="#fff" strokeOpacity={0.7} strokeWidth={3} fill="none" strokeLinecap="round" /></G>; })}
              <Pen d={jar} c="#fff" w={5} />
              <G y={-214 - (1 - go(bt, 3)) * 120} o={go(bt, 3)}><Cut d={box(-82, 0, 164, 26, 6, 1.4)} fill={C.white} sh={3} /></G></G>
              <Words x={0} y={tall ? 84 : 84} size={tall ? 40 : 36} a="middle" c={C.ink}>{jarName[i]}</Words>
            </G>;
          })}
          {!tall && <G x={250} y={800} s={1.16}><Us t={t} hair="bun" r={[[66, -196], [104, -238 + sway(t, 1.5, 6)]]} /></G>}
          <G x={tall ? 250 : 600} y={(tall ? 1000 : 730) - (tall ? 330 : 350)} s={pop(bt, 3.6)} r={-4 + sway(t, 3, 1.5)}><Cut d={cut([[-104, -34], [104, -34], [104, 34], [16, 34], [0, 54], [-16, 34], [-104, 34]], 8, 1.4)} fill={C.red} /><Words x={0} y={12} size={34} a="middle">Make first</Words></G>
        </>}
        {b === 0 ? <Title n={n} c={C.deep} a="middle" x={800} y={120} size={72} lines={["A good teacher asks before teaching."]} tallLines={["A good teacher", "asks before", "teaching."]} ty={160} /> : <Title n={n} c={C.ink} x={110} y={120} size={64} lines={["The question asked most", "is answered first."]} tallLines={["The question", "asked most is", "answered first."]} ty={190} />}
        {b === 1 && <Note n={n} c={C.ink} x={1550} y={872} a={"end" as "start"}>An example. The real count comes from your front office.</Note>}
      </g>
    );
  },
};

// ---------- the timetable
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], lessons = ["Maths", "Hindi", "EVS", "English", "Art", "Games", "Hindi", "Maths", "Music", "EVS", "English", "Library", "English", "Science", "Maths", "Hindi", "Yoga", "Dance", "Science", "Maths", "English", "Games", "Hindi", "Art"];
// One month: 12 pieces, 3 a week. Each week has one film (1 = film) and one "Try tonight".
const spots: [number, number, number, number][] = [[0, 0, 5, 1], [0, 2, 1, 0], [0, 4, 12, 0], [1, 1, 3, 0], [1, 3, 9, 1], [1, 5, 0, 0], [2, 0, 4, 0], [2, 2, 10, 1], [2, 4, 6, 0], [3, 1, 7, 0], [3, 3, 8, 0], [3, 5, 11, 1]];
const timetable: Scene = {
  id: "timetable", bg: C.teal, steps: ["Lessons have a timetable.", "Posts get one too."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cw = tall ? 134 : 186, ch = tall ? 215 : 138, x0 = tall ? 50 : 118, y0 = tall ? 520 : 252, w = cw * 6, h = ch * 4;
    return (
      <g>
        <Fill c={C.teal} />{!tall && <path d="M-2600 846H4400V4400H-2600Z" fill={C.deep} />}
        <Cut d={box(x0 - 30, y0 - 78, w + 60, h + 104, 8, 2)} fill="#a4693f" sh={8} /><path d={box(x0 - 14, y0 - 62, w + 28, h + 72, 4, 1.5)} fill="#123f39" />
        {days.map((d, i) => <Words key={d} x={x0 + cw * (i + 0.5)} y={y0 - 18} size={tall ? 32 : 28} a="middle" w={700} c={C.sage}>{d}</Words>)}
        <Pen d={[0, 1, 2, 3].map((r) => `M${x0} ${y0 + r * ch}H${x0 + w}`).join("") + [1, 2, 3, 4, 5].map((c) => `M${x0 + c * cw} ${y0 - 46}V${y0 + h}`).join("")} c="#2f625a" w={2.5} />
        {lessons.map((l, i) => { const wipe = b ? go(bt, 0.05 + (i % 6) * 0.07, 0.3) : 0; return <Words key={i} x={x0 + cw * ((i % 6) + 0.5)} y={y0 + ch * (Math.floor(i / 6) + 0.5) + 10} size={tall ? 27 : 29} a="middle" w={500} c="#e7f2ec" o={go(t, 0.4 + i * 0.03) * (1 - wipe)}>{l}</Words>; })}
        {b > 0 && spots.map(([r, c, k, film], i) => { const p = pop(bt, 0.6 + i * 0.17), s = tall ? 0.42 : 0.42; return <G key={i} x={x0 + cw * (c + 0.5)} y={y0 + ch * (r + 0.5)} s={p} r={(i % 3) - 1}><G x={-150 * s} y={-150 * s} s={s}><Sample i={k} id={"tt" + i} /></G>{film > 0 && <G x={tall ? 54 : 56} y={k === 5 ? 46 : -48} s={pop(bt, 2.9 + i * 0.12)}><Play r={tall ? 22 : 21} /></G>}</G>; })}
        {!tall && <G x={1420} y={850} s={1.35}><Us t={t} hair="bun" look={-1} mouth={b ? "big" : "smile"} l={b ? [[-66, -200], [-100, -240 + sway(t, 1.6, 6)]] : undefined} /></G>}
        {b === 0 ? <Title n={n} x={104} y={118} lines={["Lessons have a timetable."]} tallLines={["Lessons have", "a timetable."]} /> : <Title n={n} x={104} y={118} lines={["Posts get one too."]} tallLines={["Posts get", "one too."]} />}
        {b === 1 && <Note n={n} x={104} y={878}>A sample month: 4 films and 8 posts, planned around exams.</Note>}
      </g>
    );
  },
};

// ---------- one worry, one film
const leg = ["M0 0L-70 330", "M0 0L70 330", "M0 0V320"];
const Hands = ({ t }: { t: number }) => (
  <g><Hand skin={C.skin1} sleeve={C.red} trim={C.lamp} />
    <G x={62} y={10 + sway(t, 3, 2)} r={-128} s={0.62}><Hand skin={C.skin2} sleeve={C.white} trim={C.teal} /></G>
    {[0, 1, 2, 3].map((i) => <g key={i} fill="none" strokeLinecap="round"><path d={`M4 ${-32 + i * 19}Q44 ${-46 + i * 20} ${74 - i * 5} ${-20 + i * 17}`} stroke="#8a5534" strokeWidth={23} transform="translate(1 3)" /><path d={`M4 ${-32 + i * 19}Q44 ${-46 + i * 20} ${74 - i * 5} ${-20 + i * 17}`} stroke={C.skin1} strokeWidth={20} /></g>)}</g>
);
const film: Scene = {
  id: "film", bg: "#cfe4d8", steps: ["One worry.", "One thing a teacher does.", "One small film that answers it."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    return (
      <g>
        <Fill c={["#cfe4d8", C.deep, C.sage][b]} />
        {b === 0 && <G x={tall ? 450 : 800} y={tall ? 1420 : 800}>
          <path d="M-3400 -40H3600V3600H-3400Z" fill={C.sage} />
          <G x={tall ? 60 : 400} y={-34} s={tall ? 0.8 : 0.78}><School day={1} lit={() => 0.5} /></G>
          <G x={-60} s={tall ? 1.65 : 1.42}><Adult top={C.red} low={C.lamp} trim={C.lamp} bindi hair="bun" look={1} mouth="flat" r={[[58, -174], [76, -124]]} /></G>
          <G x={tall ? 150 : 118} y={6} s={tall ? 1.65 : 1.42}><Kid top={C.lamp} low={C.teal} hair="crop" skin={C.skin2} bag={C.teal} eyes="closed" mouth="sad" l={[[-38, -122], [-42, -122]]} r={[[42, -140], [22, -168 + sway(t, 0.8, 3)]]} />{[0, 1].map((i) => { const q = ((t >= 900 ? 0.4 : t) * 0.7 + i * 0.5) % 1; return <path key={i} d="M0 0q7 11 0 16q-7 -5 0 -16" transform={`translate(${i ? 13 : -13} ${-172 + q * 30})`} fill="#4aa3c7" fillOpacity={1 - q} />; })}</G>
          <G x={tall ? 60 : 420} y={tall ? -760 : -470} s={pop(t, 0.9)}><Say w={tall ? 640 : 470} h={tall ? 210 : 170} tail="left"><Words x={0} y={tall ? -14 : -12} size={tall ? 62 : 46} a="middle" c={C.ink} lh={1.15}>{["“What if he cries", "on day one?”"]}</Words></Say></G>
        </G>}
        {b === 1 && <>
          <G x={tall ? 380 : 500} y={tall ? 700 : 440} s={tall ? 1.25 : 1.5}><Glow id="fl" r={380} o={0.8} /><Hands t={t} /></G>
          <G x={tall ? 560 : 1180} y={(tall ? 1240 : 440) + (1 - go(bt, 0.3)) * 500}>
            {leg.map((d) => <path key={d} d={d} transform={`translate(0 ${tall ? 150 : 170})`} stroke={C.ink} strokeWidth={16} strokeLinecap="round" />)}
            <G r={-90} s={tall ? 1.05 : 1}><Phone id="cam" w={270} h={470} bg="#174a48" head={false}><G r={90} x={0}><Glow id="fl2" r={230} o={0.9} /><G x={-20} y={-20} s={0.72}><Hands t={t} /></G></G></Phone></G>
            <G x={-190} y={-94} o={t >= 900 ? 1 : (t * 1.2) % 1 < 0.6 ? 1 : 0.15}><circle r={11} fill={C.red} /></G>
          </G>
          <G x={tall ? 450 : 520} y={tall ? 500 : 0} o={0}><path d="M0 0" /></G>
          <G o={go(bt, 1.2)}><Words x={tall ? 450 : 114} y={tall ? 462 : 236} size={tall ? 48 : 42} w={700} a={tall ? "middle" : "start"} c={C.lamp}>Hands, not faces.</Words></G>
        </>}
        {b === 2 && <>
          <G x={tall ? 450 : 1090} y={(tall ? 950 : 460) + (1 - go(bt, 0.1)) * 300} r={tall ? 0 : 3} s={tall ? 1.35 : 1.15}>
            <Phone id="reel" w={380} h={680} bg={H.gold} head={false}>
              <G x={-190} y={-190} s={1.27}><Sample i={5} id="reels" /></G>
              <rect x={-190} y={-340} width={380} height={152} fill={H.gold} /><rect x={-190} y={184} width={380} height={160} fill={H.gold} />
              <Words x={-154} y={-262} size={27} font={BALOO} c={H.ink}>HEMA SCHOOL</Words><rect x={-154} y={270} width={308} height={8} rx={4} fill="#fff" fillOpacity={0.6} /><rect x={-154} y={270} width={Math.max(8, 308 * (t >= 900 ? 0.6 : clamp(bt / 8)))} height={8} rx={4} fill={C.red} />
            </Phone></G>
          {!tall && <G x={250} y={870} s={1.4}><Adult top={C.red} low={C.lamp} trim={C.lamp} bindi hair="bun" look={1} mouth="big" l={[[-54, -180], [-14, -168]]} r={[[54, -180], [20, -168]]} /><G x={4} y={-178}><Cut d={box(-20, -34, 42, 66, 7, 0.6)} fill={C.ink} sh={3} /></G></G>}
        </>}
        <Title n={n} c={b === 1 ? C.white : C.deep} x={110} y={b === 2 ? 150 : 150} size={76} lines={[["One worry."], ["One thing a teacher does."], ["One small film", "that answers it."]][b]} tallLines={[["One worry."], ["One thing", "a teacher does."], ["One small film", "that answers it."]][b]} ty={b === 2 ? 170 : 260} />
        {b === 2 && <Note n={n} c={C.ink} o={0.85} x={114} y={282}>A sample by Saath. Your teachers give the real answer.</Note>}
      </g>
    );
  },
};

// ---------- the signature
const coverD = box(-600, -290, 1200, 580, 16, 2.5), pageL = cut([[-572, -268], [-8, -258], [-8, 268], [-572, 262]], 8, 2), pageR = cut([[8, -258], [572, -268], [572, 262], [8, 268]], 8, 2);
const sig: P[] = [[0, 0], [22, -46], [40, -58], [34, 6], [58, -20], [78, -34], [84, 2], [112, -26], [128, -4], [156, -30], [168, 0], [214, -20], [262, -26]];
const card = box(-330, -330, 660, 660, 10, 3);
const sign: Scene = {
  id: "sign", bg: C.red, steps: ["Nothing goes out without your signature.", "And each month, you get our report card."],
  draw: (n) => {
    const { t, b, bt, tall } = n, w = b ? 1 : clamp((bt - 1.3) / 1.6), at = Math.min(sig.length - 1.001, w * (sig.length - 1)), i = Math.floor(at), tip: P = [mix(sig[i][0], sig[i + 1][0], at - i), mix(sig[i][1], sig[i + 1][1], at - i)];
    const rows = ["Did parents watch?", "What did they ask?", "What do we change?"];
    const page = (x: number, y: number) => <G x={x} y={y}><Words x={0} y={0} size={36} w={700} c={C.deep}>{tall ? ["Principal’s signature"] : ["Principal’s signature"]}</Words><Pen d="M0 170H420" c={C.sage} w={4} /><G x={60} y={156}><path d={line(sig)} fill="none" stroke="#1c4fa0" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${Math.round(w * 640)} 2000`} /><G x={tip[0]} y={tip[1]} o={b ? 0 : go(bt, 0.6)}><G x={(1 - w) * 0} r={34}><Cut d={cut([[-9, -190], [9, -190], [9, -26], [0, 0], [-9, -26]], 3, 0.6)} fill={C.ink} /><path d={cut([[-9, -26], [9, -26], [0, 0]], 1, 0.2)} fill={C.lamp} /></G></G></G></G>;
    return (
      <g>
        <Fill c={b ? C.deep : C.red} />
        {b === 0 && (tall ? <G x={450} y={1000}><Cut d={box(-390, -560, 780, 1160, 16, 3)} fill={C.deep} sh={8} /><path d={box(-362, -536, 724, 1112, 8, 2)} fill={C.white} /><G x={-240} y={-480} s={1.6} r={-2}><Sample i={2} id="sg" /></G>{page(-250, 180)}</G>
          : <G x={800} y={520}><Cut d={coverD} fill={C.deep} sh={8} /><Cut d={pageL} fill={C.white} sh={2} /><Cut d={pageR} fill={C.white} sh={2} /><path d={cut([[-8, -258], [8, -258], [8, 268], [-8, 268]], 1, 0)} fill={C.mint} /><G x={-500} y={-204} s={1.36} r={-2}><Sample i={2} id="sg" /></G><path d={cut([[-330, -232], [-262, -238], [-258, -208], [-326, -202]], 2, 1)} fill={C.lamp} opacity={0.85} />{page(80, -60)}</G>)}
        {b === 1 && <G x={tall ? 450 : 1130} y={(tall ? 1010 : 470) + (1 - go(bt, 0.1)) * 900} r={2.5} s={tall ? 1.2 : 1.12}>
          <Cut d={card} fill="#fff6e0" sh={9} /><rect x={-300} y={-296} width={600} height={5} fill={C.lamp} />
          <Words x={0} y={-224} size={56} a="middle" c={C.deep}>Report card</Words><Words x={-270} y={-152} size={30} w={500} c={C.ink}>Student:</Words><Words x={-140} y={-152} size={34} w={700} c={C.red}>Saath</Words><Words x={90} y={-152} size={30} w={500} c={C.ink}>Class:</Words><Words x={186} y={-152} size={34} w={700} c={C.red}>1st</Words>
          {rows.map((r, q) => <G key={r} y={-54 + q * 104} o={go(bt, 0.8 + q * 0.35)}><Pen d="M-280 -52H280" c={C.sage} w={3} /><Words x={-270} y={12} size={36} w={700} c={C.ink}>{r}</Words><path d={box(206, -30, 60, 60, 6, 1)} fill={C.white} stroke={C.teal} strokeWidth={4} /></G>)}
          <Pen d="M-280 206H280" c={C.sage} w={3} /><Words x={0} y={280} size={34} w={700} a="middle" c={C.teal}>Marks by: you</Words></G>}
        {b === 1 && !tall && <G x={330} y={872} s={1.3}><Us t={t} hair="bun" eyes="open" mouth="smile" /></G>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={134} size={72} lines={["Nothing goes out without your signature."]} tallLines={["Nothing goes out", "without your", "signature."]} ty={160} ts={74} /> : <Title n={n} x={110} y={150} size={70} lines={["And each month,", "you get our", "report card."]} tallLines={["And each month,", "you get our", "report card."]} ty={190} />}
      </g>
    );
  },
};

// ---------- the page
const page: Scene = {
  id: "page", bg: C.deep, steps: ["Many school pages look like this.", "Yours could look like this."],
  draw: (n) => {
    const { t, b, bt, tall } = n, order = [0, 8, 3, 6, 5, 4, 2, 7, 1];
    const s = 0.418, cell = 131, x0 = -196, y0 = -152;
    const side: [number, number, number, number][] = tall ? [] : [[100, 190, 12, -5], [140, 520, 7, 4], [1230, 190, 3, 5], [1190, 520, 6, -4]];
    return (
      <g>
        <Fill c={C.deep} />
        {b > 0 && <G x={tall ? 450 : 800} y={tall ? 980 : 520} o={go(bt, 0.8, 1.4)}><Glow id="pg" r={tall ? 700 : 760} o={0.9} /></G>}
        {b > 0 && side.map(([x, y, i, r], q) => <G key={q} x={x + 135} y={y + 135 + sway(t, 5, 4, q)} r={r} s={pop(bt, 1.7 + q * 0.2) * 1.02}><G x={-150} y={-150}><Sample i={i} id={"sd" + q} /></G></G>)}
        <G x={tall ? 450 : 800} y={tall ? 960 : 512} s={tall ? 1.6 : 1.12}>
          <Phone id="feed" w={420} h={620} bg={C.white}>
            <G x={-140} y={-216}><circle r={44} fill={b ? H.gold : "#d5d5d5"} />{b > 0 && <G s={0.34 * pop(bt, 0.3)}><Wheel c={H.red} inner={H.gold} sh={0} r={t * 16} /></G>}</G>
            <Words x={-80} y={-220} size={25} w={700} c={C.ink}>{b ? "HEMA School, Bhopal" : "Any School"}</Words>
            {b ? <Words x={-80} y={-192} size={18} w={500} c={C.teal}>Nursery to Class XII, since 1973</Words> : <path d={box(-80, -208, 200, 14, 6, 0.5)} fill="#dedede" />}
            {order.map((k, i) => { const f = b ? clamp((bt - 0.4 - (Math.floor(i / 3) + (i % 3)) * 0.16) / 0.55) : 0, sq = Math.abs(Math.cos(f * Math.PI)); return <G key={i} x={x0 + 65 + (i % 3) * cell} y={y0 + 65 + Math.floor(i / 3) * cell} sx={Math.max(0.02, sq)} sy={1} s={b ? 1 : pop(t, 0.3 + i * 0.07)}><G x={-150 * s} y={-150 * s} s={s}>{f < 0.5 ? <PlainPost i={k} id={"pf" + i} /> : <Sample i={[2, 9, 0, 1, 11, 4, 10, 3, 13][i]} id={"nf" + i} />}</G></G>; })}
          </Phone></G>
        {b === 0 ? <Title n={n} a="middle" x={800} y={112} size={66} lines={["Many school pages look like this."]} tallLines={["Many school pages", "look like this."]} ty={180} ts={74} /> : <Title n={n} a="middle" x={800} y={112} size={66} lines={["Yours could look like this."]} tallLines={["Yours could", "look like this."]} ty={180} />}
        {b === 0 ? <Note n={n} x={110}>{tall ? "Posts drawn by us as examples." : "Drawn by us as examples."}</Note> : <Note n={n} x={110} y={880}>Samples by Saath, made for this meeting.</Note>}
      </g>
    );
  },
};

// ---------- morning
const begin: Scene = {
  id: "begin", bg: "#bfe3d2", steps: ["Let’s begin with one month."],
  draw: (n) => {
    const { t, tall } = n, day = smooth(t, 0.5, 2.6), walk = go(t, 0.6, 5);
    const g = tall ? { x: 330, y: 1500, s: 1.1 } : { x: 330, y: 872, s: 0.98 };
    return (
      <Street n={n} day={day} lit={(i) => go(t, 0.3 + ((i * 7) % 17) * 0.09, 0.5)}>
        <G x={mix(g.x, g.x + (tall ? 60 : 250), walk)} y={g.y + Math.abs(sway(t, 0.9, 4)) * (1 - walk)} s={g.s * mix(1, 0.94, walk)}>
          <Adult top={C.red} low={C.lamp} trim={C.lamp} back hair="bun" r={[[56, -170], [74, -118]]} />
          <G x={116} y={4}><Kid top={C.white} low={C.teal} hair="plaits" back bag={C.dusk} l={[[-38, -118], [-46, -116]]} r={[[44, -160], [62, -196 + sway(t, 1.4, 8)]]} /></G>
        </G>
        {!tall && <G x={820} y={846} s={0.96} o={go(t, 2)}><Adult top={C.white} low={C.red} trim={C.red} wear="kurti" hair="bun" skin={C.skin3} look={-1} mouth="big" l={[[-60, -196], [-86, -244 + sway(t, 1.3, 9)]]} /></G>}
        <G o={go(t, 1.6, 1)}><Words x={tall ? 450 : 110} y={tall ? 250 : 170} size={tall ? 88 : 80} a={tall ? "middle" : "start"} c={C.deep}>{tall ? ["Let’s begin", "with one month."] : ["Let’s begin", "with one month."]}</Words>
          <Words x={tall ? 450 : 114} y={tall ? 420 : 318} size={tall ? 36 : 30} w={700} a={tall ? "middle" : "start"} lh={1.3} c={C.teal}>{tall ? ["First, the ten questions", "parents ask you most."] : ["First, the ten questions", "parents ask you most."]}</Words></G>
        <G o={go(t, 2.6)}><Logo x={tall ? 110 : 1330} y={tall ? 1588 : 800} w={tall ? 170 : 150} light /><Words x={tall ? 790 : 1480} y={tall ? 1628 : 876} size={tall ? 32 : 22} w={700} a={"end"} c={C.white}>{saath.whatsappShown}</Words></G>
      </Street>
    );
  },
};
export const partB = { emblem, ask, timetable, film, sign, page, begin };
