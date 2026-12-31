import { Ball, Dye, G, Knit, Needle, SANS, Thread, W, Words, knit } from "../kit/wool";
import { Bundle, Doll } from "../kit/dolls";
import { Bed, Clock, Glow, Hospital, NameBoard, Room, Say, Tag } from "../kit/things";
import { clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Logo } from "../kit/logo";
import { Back, Floor, Note, Title } from "./bits";
import type { Now, Scene } from "./types";

// ---------- the blanket on two needles: the mother's yarn and the baby's, one heart across the join
const HEART = ["...##.....##...", "..####...####..", ".######.######.", "###############", "###############", "###############", ".#############.", "..###########..", "...#########...", "....#######....", ".....#####.....", "......###......", ".......#......."];
const COVER: string[] = (() => {
  const w = 47, h = 34, out: string[] = [];
  for (let r = 0; r < h; r++) {
    let row = "";
    for (let c = 0; c < w; c++) {
      const hr = r - 9, hc = c - 16, on = hr >= 0 && hr < 13 && hc >= 0 && hc < 15 && HEART[hr][hc] === "#";
      const rim = r === 3 || r === h - 4 ? c % 2 === 0 : false, rim2 = r === 5 || r === h - 6 ? c % 4 === 1 : false;
      row += on ? "m" : rim ? "m" : rim2 ? "h" : c < 23 || (c === 23 && r % 2) ? "r" : "l";
    }
    out.push(row);
  }
  return out;
})();
/** Cloth hanging from two crossed needles. rows: how much is knitted. */
export function OnNeedles({ t, rows, chart = COVER, s = 14, moving = true }: { t: number; rows: number; chart?: string[]; s?: number; moving?: boolean }) {
  const w = chart[0].length * s, a = moving ? sway(t, 0.9, 1.6) : 0, b = moving ? sway(t, 0.9, 1.6, 1.4) : 0;
  return (
    <g>
      <G x={-w / 2} y={0}><Knit chart={chart} s={s} show={rows} /></G>
      <G x={70} y={-8} r={9 + a}><Needle l={w / 2 + 210} knob="rust" /></G>
      <G x={-70} y={-8} r={-9 - b} sx={-1}><Needle l={w / 2 + 210} knob="leaf" /></G>
    </g>
  );
}
const cover: Scene = {
  id: "needles", bg: W.night, steps: ["Two needles. One blanket."],
  draw: (n) => {
    const { t, tall } = n, rows = Math.max(2, Math.round(smooth(t, 0.4, 3.6) * 34));
    const at = tall ? { x: 450, y: 800, s: 0.92 } : { x: 1150, y: 270, s: 0.88 };
    const yb = tall ? 1530 : 800;
    return (
      <g>
        <Back c={W.night} /><Floor y={yb} c={W.night2} />
        <G x={at.x} y={at.y + 160}><Glow id="cg" r={tall ? 620 : 640} o={0.55} /></G>
        <Thread y="rust" pts={tall ? [[170, 1490], [60, 1330], [70, 1000], [at.x - 250, 806]] : [[800, 742], [720, 640], [750, 470], [at.x - 282, 420]]} />
        <Thread y="leaf" pts={tall ? [[730, 1490], [845, 1330], [830, 1000], [at.x + 250, 806]] : [[1470, 742], [1550, 640], [1530, 470], [at.x + 282, 420]]} />
        <G {...at}><OnNeedles t={t} rows={rows} /></G>
        <G x={tall ? 170 : 800} y={yb - 50} r={sway(t, 1.8, 5)}><Ball y="rust" /></G><G x={tall ? 730 : 1470} y={yb - 50} r={sway(t, 1.8, -5)}><Ball y="leaf" /></G>
        <G x={tall ? 370 : 110} y={tall ? 110 : 76} o={go(t, 0.3)}><Logo light x={0} w={160} /></G>
        <Title n={n} lines={["Two needles.", "One blanket."]} y={350} size={86} ty={330} ts={108} at={0.7} />
        <Words x={tall ? 450 : 114} y={tall ? 530 : 520} size={tall ? 36 : 30} font={SANS} a={tall ? "middle" : "start"} c={W.honeyL} o={go(t, 1.6)}>A short story, for Marvel Hospital</Words>
      </g>
    );
  },
};

// ---------- the board outside
const board: Scene = {
  id: "board", bg: W.cream, steps: ["Two names on your board.", "One for the mother. One for the baby."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0.1, 1.1) : 0;
    const h = tall ? { x: 450, y: 1360, s: 1.2 } : { x: 1090, y: 770, s: 1.02 };
    const by = h.y - 300 * h.s;
    return (
      <g>
        <Back c={W.cream} /><circle cx={tall ? 760 : 1500} cy={tall ? 560 : 170} r={tall ? 80 : 74} fill={W.honey} /><Floor y={h.y - 4} c={W.sand} />
        <path d={`M-3000 ${h.y - 3}Q-600 ${h.y - 190} 500 ${h.y - 60}T3000 ${h.y - 100}T5000 ${h.y}Z`} fill={W.leafL} opacity={0.6} />
        <G {...h} o={1 - k * 0.65}><Hospital board={false} /></G>
        <G x={h.x} y={by + 300 * h.s * (1 + pop(t, 0.7) * 0.12)} s={h.s * (1 + pop(t, 0.7) * 0.12)}><NameBoard /></G>
        {k > 0 && <>
          <G x={h.x - 160 * h.s} y={by + 40} o={k}><Thread y="rust" w={11} k={go(bt, 0.3, 1.2)} pts={[[0, 14], [-14, 44], [12, 74], [0, 110]]} /></G>
          <G x={h.x + 160 * h.s} y={by + 40} o={k}><Thread y="leaf" w={11} k={go(bt, 0.6, 1.2)} pts={[[0, 14], [14, 44], [-12, 74], [0, 110]]} /></G>
          <G x={h.x - 160 * h.s} y={h.y + (tall ? 90 : 50)} s={(tall ? 0.96 : 0.78) * pop(bt, 0.8)}><Doll wear="coat" y="rust" hair="bun" look={1} r={[[62, -150], [84, -196 + sway(t, 2, 4)]]} /></G>
          <G x={h.x + 160 * h.s} y={h.y + (tall ? 90 : 50)} s={(tall ? 0.96 : 0.78) * pop(bt, 1.1)}><Doll wear="coat" y="leaf" hair="short" skin={W.skin2} look={-1} l={[[-58, -136], [-30, -112]]} r={[[58, -136], [36, -106]]} /><G x={4} y={-112} s={0.72}><Bundle /></G></G>
        </>}
        {b === 0 ? <Title n={n} c={W.ink} lines={["Two names", "on your board."]} y={200} /> : <Title n={n} c={W.ink} lines={["One for", "the mother.", "One for", "the baby."]} tallLines={["One for the mother.", "One for the baby."]} y={200} ts={78} />}
        {b === 0 && <Note n={n} c={W.ink}>Our own drawing of your building.</Note>}
      </g>
    );
  },
};

// ---------- her questions
const questions: Scene = {
  id: "questions", bg: W.milk, steps: ["Her questions don’t stop at birth.", "They only change hands."],
  draw: (n) => {
    const { t, b, bt, tall } = n, second = b ? smooth(bt, 0.1, 1.6) : 0;
    const L: P[] = tall ? [[-60, 560], [230, 620], [470, 560], [640, 640], [560, 820], [450, 880]] : [[-80, 300], [180, 350], [420, 280], [640, 320], [800, 310]];
    const R: P[] = tall ? [[450, 880], [340, 940], [250, 1040], [480, 1100], [700, 1040], [980, 1100]] : [[800, 310], [960, 300], [1180, 350], [1420, 280], [1700, 320]];
    const tags = tall
      ? [[230, 626, 330, "Is the baby moving", "enough?", 0], [640, 646, 330, "Is a normal delivery", "possible?", 0], [245, 1046, 300, "Is the milk", "enough?", 1], [690, 1046, 300, "Why does he", "cry at night?", 1]] as const
      : [[180, 352, 340, "Is the baby moving", "enough?", 0], [560, 308, 340, "Is a normal delivery", "possible?", 0], [1060, 330, 300, "Is the milk", "enough?", 1], [1420, 288, 300, "Fever at 2 AM.", "What now?", 1]] as const;
    const fix = (s: string) => s.replace("Why does he", "Fever at 2 AM.").replace("cry at night?", "What now?");
    return (
      <g>
        <Back c={W.milk} />
        <Thread y="rust" w={14} pts={L} k={smooth(t, 0.2, 1.6)} /><Thread y="leaf" w={14} pts={R} k={second} />
        {tags.map(([x, y, w, p, q, side], i) => { const k = side ? pop(bt, 0.7 + (i - 2) * 0.35) * (b ? 1 : 0) : pop(t, 0.8 + i * 0.4); return <G key={i} x={x} y={y + 28} r={sway(t, 3.6, 2.4, i)} s={k} o={clamp(k * 2)}><Tag w={w} lines={[fix(p), fix(q)]} y={side ? "leaf" : "rust"} /></G>; })}
        <G x={tall ? 450 : 800} y={tall ? 870 : 318} s={(tall ? 1.1 : 1.1) * (0.85 + 0.15 * pop(t, 1.4))} r={sway(t, 4, 2)}><Bundle /></G>
        <G x={tall ? 170 : 330} y={tall ? 1600 : 872} s={tall ? 1.08 : 1.12}><Doll wear="coat" y="rust" hair="bun" look={1} mouth="smile" r={[[66, -170], [88, -214 + sway(t, 2.4, 4)]]} /></G>
        <G x={tall ? 730 : 1270} y={tall ? 1600 : 872} s={(tall ? 1.08 : 1.12)} o={0.25 + 0.75 * second}><Doll wear="coat" y="leaf" hair="short" skin={W.skin2} look={-1} l={[[-66, -170], [-88, -214 + sway(t, 2.4, 4, 2)]]} /></G>
        <G x={tall ? 450 : 800} y={tall ? 1600 : 872} s={tall ? 0.98 : 1}><Doll wear="shawl" y="honey" y2="cocoa" hair="plait" skin={W.skin3} bindi look={mix(-1, 1, second)} /></G>
        {b === 0 ? <Title n={n} c={W.ink} a="middle" x={800} y={140} lines={["Her questions don’t stop at birth."]} tallLines={["Her questions", "don’t stop", "at birth."]} /> : <Title n={n} c={W.ink} a="middle" x={800} y={140} lines={["They only change hands."]} tallLines={["They only", "change hands."]} />}
      </g>
    );
  },
};

// ---------- 3 AM
const TANGLE: P[][] = [
  [[-250, 60], [-120, -110], [60, 90], [190, -70], [40, -140], [-150, 20], [20, 130], [230, 40], [120, -120], [-90, -60], [-200, 110], [30, 60], [240, 110]],
  [[-230, -60], [-40, 60], [160, -100], [90, 110], [-140, 90], [-60, -130], [150, 10], [220, 120], [-20, 20], [-180, -20], [-40, 140], [140, 70]],
];
export function Mother({ t, calm = 0, phone = 1 }: { t: number; calm?: number; phone?: number }) {
  return (
    <g>
      <Doll wear="shawl" y="rust" y2={calm ? "honey" : "cocoa"} hair="plait" skin={W.skin3} bindi sit eyes={calm ? "down" : "down"} mouth={calm ? "smile" : "flat"} look={0.6} l={[[-62, -138], [-20, -112]]} r={[[64, -146], [70, -204 + sway(t, 3, 2)]]} />
      <path d="M-66 -84Q-90 0 -50 6H70Q96 0 62 -84Z" fill={knit(calm ? "honey" : "sand")} />
      <G x={-14} y={-108} s={0.74} r={-8}><Bundle /></G>
      {phone > 0 && <><G x={76} y={-226}><Glow id={calm ? "mg1" : "mg0"} r={150} c={W.honeyL} /></G><G x={76} y={-226} r={8}><rect x={-20} y={-34} width={40} height={68} rx={7} fill={W.night2} /><rect x={-15} y={-28} width={30} height={56} rx={3} fill={W.honeyL} /></G></>}
    </g>
  );
}
const night: Scene = {
  id: "night", bg: W.night, steps: ["3 AM. Who does she ask?", "Everyone answers. All at once."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? smooth(bt, 0.2, 2.2) : 0, fl = tall ? 1230 : 700;
    const said = tall
      ? [[250, 560, 300, "It’s nothing."], [650, 660, 320, "Go right now!"], [240, 800, 380, "My cousin did this…"], [680, 890, 300, "Try this, dear."], [330, 1000, 430, "Forwarded many times"]] as const
      : [[900, 330, 270, "It’s nothing."], [1190, 430, 290, "Go right now!"], [810, 480, 350, "My cousin did this…"], [1240, 590, 280, "Try this, dear."], [260, 420, 390, "Forwarded many times"]] as const;
    return (
      <g>
        <Room t={t} tall={tall} /><Dye />
        <G x={tall ? 690 : 1030} y={tall ? 610 : 210} o={1 - k}><Clock at={3} r={tall ? 92 : 72} /></G>
        <G x={tall ? 440 : 1130} y={fl + (tall ? 60 : 90)} s={tall ? 1.05 : 1.05}><Bed /></G>
        <G x={tall ? 450 : 520} y={fl + (tall ? 370 : 130)} s={tall ? 1.6 : 1.2}>
          <rect x={-120} y={-34} width={250} height={40} rx={16} fill={W.woodD} /><Mother t={t} />
        </G>
        {k > 0 && <G x={tall ? 450 : 1010} y={tall ? 800 : 440} s={tall ? 1.4 : 1.6} o={0.9}><Thread y="rust" w={8} pts={TANGLE[0]} k={k} /><Thread y="honey" w={8} pts={TANGLE[1]} k={k} /></G>}
        {b === 1 && said.map(([x, y, w, s], i) => { const q = pop(bt, 0.5 + i * 0.35); return <G key={i} x={x} y={y + sway(t, 2.6, 6, i)} s={q} o={clamp(q * 2)}><Say w={w} h={70}><Words x={0} y={-24} size={29} a="middle" c={W.ink} w={600}>{s}</Words></Say></G>; })}
        {b === 0 ? <Title n={n} lines={["3 AM.", "Who does she ask?"]} tallLines={["3 AM. Who", "does she ask?"]} y={170} size={84} /> : <Title n={n} lines={["Everyone answers.", "All at once."]} y={150} />}
      </g>
    );
  },
};
export const partA: Scene[] = [cover, board, questions, night];
export type { Now };
