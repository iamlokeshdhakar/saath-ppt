import { G, Knit, SANS, Thread, W, Words } from "../kit/wool";
import { Bundle, Doll } from "../kit/dolls";
import { Pin, Say } from "../kit/things";
import { Post, Square, chartOf } from "../kit/squares";
import { clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Back, Floor, Note, Title } from "./bits";
import type { Scene } from "./types";

// ---------- said once
const Mobile = ({ on = 1 }: { on?: number }) => <g><rect x={-24} y={-42} width={48} height={84} rx={9} fill={W.night2} /><rect x={-18} y={-34} width={36} height={68} rx={4} fill={W.honeyL} opacity={0.4 + on * 0.6} /></g>;
const once: Scene = {
  id: "once", bg: W.cream, steps: ["You say it once, between two patients.", "We draw it. You check it.", "Reception sends it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at: P[] = tall ? [[230, 830], [650, 1130], [270, 1560]] : [[260, 850], [800, 850], [1330, 850]];
    const s = tall ? 1.05 : 1.15, T = [t, b > 0 ? (b === 1 ? bt : 99) : 0, b > 1 ? bt : 0];
    const kd = b === 0 ? 0 : b === 1 ? smooth(bt, 0, 0.8) : 1, D0 = tall ? [360, 1570, 2] : [900, 850, 1.5], dx = mix(D0[0], at[0][0], kd), dy = mix(D0[1], at[0][1], kd), ds = mix(D0[2], s, kd);
    const rows = b > 0 ? Math.round(smooth(T[1], 0.7, 2.6) * 13) : 0;
    const A: P[] = tall ? [[320, 720], [470, 640], [640, 720], [650, 830]] : [[400, 560], [520, 480], [620, 540], [690, 560]];
    const B: P[] = tall ? [[620, 1020], [560, 1180], [380, 1200], [330, 1300]] : [[910, 560], [1020, 470], [1110, 540], [1190, 600]];
    return (
      <g>
        <Back c={W.cream} /><Floor y={tall ? 1540 : 810} c={W.sand} />
        {tall && <><rect x={-300} y={834} width={760 * kd} height={20} rx={8} fill={W.tan} /></>}
        <G x={dx} y={dy} s={ds} o={1 - 0.45 * kd}><Doll wear="coat" y="rust" hair="bun" look={0.8} mouth={b === 0 && Math.floor(t * 4) % 2 ? "o" : "smile"} r={[[70, -160], [66, -218]]} /><G x={70} y={-232} r={8}><Mobile /></G></G>
        {b === 0 && <G x={dx + (tall ? 240 : 370)} y={dy - (tall ? 670 : 480) + sway(t, 3, 4)} s={pop(t, 0.7) * (tall ? 1.35 : 1.25)}><Say w={tall ? 330 : 350} h={120} tx={-90}>{Array.from({ length: 15 }, (_, i) => { const h = 10 + Math.abs(Math.sin(i * 1.7)) * 46 * (t >= 900 ? 1 : 0.65 + 0.35 * Math.sin(t * 7 + i)); return <rect key={i} x={-126 + i * 13} y={-62 - h / 2} width={7} height={h} rx={3.5} fill={W.rust} />; })}<Words x={122} y={-50} size={30} a="middle" c={W.ink} w={600}>0:40</Words></Say></G>}
        {b > 0 && <>
          <Thread y="rust" w={11} k={smooth(T[1], 0, 1)} pts={A} />
          <G x={at[1][0]} y={(tall ? 950 : 560)} o={b === 1 ? 1 : 0.6}>
            <G x={-120} y={-120}><rect width={240} height={240} rx={6} fill={W.milk} stroke={W.tan} strokeWidth={4} strokeDasharray="10 12" />{rows > 0 && <G y={240 - rows * (240 / 13)}><g transform={`scale(1 ${(1 / 0.84).toFixed(4)})`}><Knit chart={chartOf("tube", "rust")} s={240 / 13} show={rows} /></g></G>}</G>
            {b === 1 && <G x={112} y={100} s={pop(bt, 3.2)}><circle r={44} fill={W.leaf} /><path d="M-20 2L-6 17L22 -15" fill="none" stroke={W.milk} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></G>}
          </G>
        </>}
        {b > 1 && <>
          <Thread y="leaf" w={11} k={smooth(bt, 0, 1)} pts={B} />
          <G x={at[2][0]} y={at[2][1]} s={s * pop(bt, 0.2)}><Doll wear="kurti" y="leaf" hair="bob" skin={W.skin3} look={0.8} r={[[68, -160], [96, -184]]} /><G x={100} y={-198} r={8}><Mobile /></G></G>
          <G x={at[2][0]} y={at[2][1]} s={s}><rect x={-120} y={-92} width={250} height={100} rx={10} fill={W.wood} /><rect x={-132} y={-104} width={274} height={22} rx={8} fill={W.woodD} /><Words x={4} y={-30} size={30} a="middle" c={W.night} w={600}>Reception</Words></G>
          <G x={mix(at[2][0] + 110, tall ? 680 : 1500, go(bt, 0.9, 1.2))} y={mix(at[2][1] - 230, tall ? 1330 : 400, go(bt, 0.9, 1.2))} r={8} s={go(bt, 0.9)}><G x={-52} y={-52}><Square p="tube" y="rust" size={104} /></G></G>
        </>}
        {b === 0 && <Title n={n} c={W.ink} lines={["You say it once,", "between two patients."]} tallLines={["You say it once,", "between two patients."]} y={140} size={74} ts={78} />}
        {b === 1 && <Title n={n} c={W.ink} lines={["We draw it.", "You check it."]} y={140} size={74} />}
        {b === 2 && <Title n={n} c={W.ink} lines={["Reception", "sends it."]} y={140} size={74} />}
      </g>
    );
  },
};

// ---------- new squares
const NEW = [
  { y: "rust", p: "file", head: ["First", "check-up?"], sub: ["Bring every old report.", "Even the old ones."] },
  { y: "rust", p: "tube", head: ["Sugar test.", "Why now?"], sub: ["Your doctor’s reason,", "in 40 seconds."], play: true },
  { y: "leaf", p: "shield", head: ["Vaccine", "day?"], sub: ["Bring the favourite toy.", "Hold, cuddle, sing."] },
  { y: "leaf", p: "fever", head: ["Fever", "at night?"], sub: ["A young baby?", "Call the doctor first."] },
] as const;
const samples: Scene = {
  id: "samples", bg: W.sand, steps: ["New squares, before the baby.", "New squares, and after."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at: P[] = tall ? [[44, 500], [460, 500], [44, 980], [460, 980]] : [[104, 372], [456, 372], [808, 372], [1160, 372]], s = tall ? 1.2 : 1.02;
    return (
      <g>
        <Back c={W.sand} />
        <Thread y="rust" w={11} pts={tall ? [[-80, 462], [200, 442], [640, 462], [980, 442]] : [[-80, 326], [200, 336], [520, 316], [806, 332]]} />
        {(b === 1) && <Thread y="leaf" w={11} k={smooth(bt, 0, 0.9)} pts={tall ? [[-80, 948], [200, 930], [640, 948], [980, 930]] : [[806, 332], [1060, 342], [1340, 316], [1700, 336]]} />}
        {NEW.map((q, i) => { const late = i > 1, k = late ? (b ? pop(bt, 0.3 + (i - 2) * 0.4) : 0) : pop(t, 0.4 + i * 0.4); return <G key={i} x={at[i][0] + 165 * s} y={at[i][1]} s={s * k} r={sway(t, 4, 1.2, i)} o={clamp(k * 2)}><G x={-165}><Post y={q.y} p={q.p} head={[...q.head]} sub={[...q.sub]} play={"play" in q} /></G></G>; })}
        {b === 0 ? <Title n={n} c={W.ink} lines={["New squares, before the baby."]} tallLines={["New squares,", "before the baby."]} y={150} /> : <Title n={n} c={W.ink} lines={["New squares, and after."]} tallLines={["New squares,", "and after."]} y={150} />}
        <Note n={n} c={W.ink}>{["Samples by Saath.", "Your doctors confirm every line first."]}</Note>
      </g>
    );
  },
};

// ---------- the classroom
const HEADS = Array.from({ length: 13 }, (_, i) => [i, [W.hair, "#33211b", "#1c100d"][i % 3]] as const);
const klass: Scene = {
  id: "class", bg: W.leafD, steps: ["You both teach future doctors.", "Our test: would you show it in class?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, sc = tall ? { x: 450, y: 780 } : { x: 800, y: 420 }, sw = tall ? 620 : 640, sh = tall ? 520 : 370, k = b ? pop(bt, 0.4) : 0;
    const fl = tall ? 1230 : 690;
    return (
      <g>
        <Back c={W.leafD} /><Floor y={fl} c="#3d5b25" />
        <rect x={sc.x - sw / 2 - 14} y={sc.y - sh / 2 - 14} width={sw + 28} height={sh + 28} rx={12} fill={W.woodD} /><rect x={sc.x - sw / 2} y={sc.y - sh / 2} width={sw} height={sh} rx={6} fill={W.milk} />
        {b === 0 ? <G x={sc.x} y={sc.y + (tall ? 10 : 4)} o={go(t, 0.5)}><Words x={0} y={-20} size={tall ? 44 : 46} a="middle" c={W.ink}>Good morning, doctors.</Words><path d={`M-150 34H150M-110 74H110`} stroke={W.sand} strokeWidth={12} strokeLinecap="round" /></G>
          : <G x={sc.x} y={sc.y - (tall ? 200 : 158)} s={(tall ? 1.18 : 0.96) * k}><G x={-165}><Post y="rust" p="tube" head={["Sugar test.", "Why now?"]} sub={["Your doctor’s reason,", "in 40 seconds."]} play /></G></G>}
        <G x={tall ? 110 : 300} y={fl + (tall ? 90 : 60)} s={tall ? 1.02 : 1.12}><Doll wear="coat" y="rust" hair="bun" look={1} r={[[66, -170], [96, -206 + sway(t, 2, 4)]]} /></G>
        <G x={tall ? 790 : 1300} y={fl + (tall ? 90 : 60)} s={tall ? 1.02 : 1.12}><Doll wear="coat" y="leaf" hair="short" skin={W.skin2} look={-1} l={[[-66, -170], [-96, -206 + sway(t, 2, 4, 2)]]} /></G>
        {HEADS.map(([i, c]) => { const row = i < 7 ? 0 : 1, j = row ? i - 7 : i, x = tall ? 60 + j * 130 + row * 65 : 130 + j * 223 + row * 111, y = (tall ? 1420 : 812) + row * (tall ? 130 : 74); return <G key={i} x={x} y={y + sway(t, 3 + (i % 3), 2, i)} s={tall ? 1.15 : 1.1}><path d="M-62 90Q-62 34 0 34T62 90V600H-62Z" fill="#fbf3e3" /><circle r={42} fill={c} />{i % 3 === 1 && <circle cy={-4} r={20} fill="#3a2722" />}{i % 3 === 2 && <path d="M-9 20Q0 80 9 20V80Q0 96 -9 80Z" fill={c} />}</G>; })}
        {b === 0 ? <Title n={n} a="middle" x={800} y={130} lines={["You both teach future doctors."]} tallLines={["You both teach", "future doctors."]} /> : <Title n={n} a="middle" x={800} y={130} lines={["Our test: would you show it in class?"]} tallLines={["Our test: would you", "show it in class?"]} ts={76} size={72} />}
      </g>
    );
  },
};

// ---------- the pins
const PINS = [["A patient’s face or review", 0], ["A promise", 1], ["“Best”, “No. 1”", 2], ["Praise for one doctor", 3], ["A hint: boy or girl", 4], ["A milk powder brand", 5]] as const;
const PLAINCLOTH = Array.from({ length: 26 }, (_, r) => Array.from({ length: 40 }, (_, c) => (r === 0 || r === 25 || c === 0 || c === 39 ? "m" : (Math.floor(c / 4) + Math.floor(r / 4)) % 2 ? "h" : "H")).join(""));
const pins: Scene = {
  id: "pins", bg: W.cocoa, steps: ["Before a baby is wrapped, someone checks for pins.", "We check every post the same way."],
  draw: (n) => {
    const { t, b, bt, tall } = n, s = tall ? 17 : 18, w = 40 * s, h = 26 * s * 0.84, cx = tall ? 450 : 490, cy = tall ? 700 : 545;
    const spot: P[] = [[-230, -120], [60, -140], [250, -60], [-120, 30], [120, 60], [-260, 120]];
    return (
      <g>
        <Back c={W.cocoa} />
        <G x={cx - w / 2} y={cy - h / 2}><Knit chart={PLAINCLOTH} s={s} /></G>
        {PINS.map(([label, i]) => {
          const k = b ? go(bt, 0.3 + i * 0.4, 0.7) : 0, [px, py] = spot[i], sx = cx + px, sy = cy + py;
          const ex = tall ? 130 : 960, ey = tall ? 1050 + i * 92 : 286 + i * 94;
          return <g key={i}><G x={mix(sx, ex, k)} y={mix(sy, ey, k) - Math.sin(k * Math.PI) * 60} r={mix(-28 + i * 19, 0, k) + (b ? 0 : sway(t, 2.2, 3, i))} s={pop(t, 0.5 + i * 0.12) * mix(1.1, 0.95, k)}><Pin c="#d9d2c6" /></G>{k > 0.6 && <Words x={ex + 86} y={ey + 11} size={tall ? 42 : 38} c={W.milk} w={600} o={clamp((k - 0.6) * 3)}>{label}</Words>}</g>;
        })}
        {b === 0 && <G x={tall ? 450 : 1310} y={(tall ? 1290 : 560)} s={tall ? 1.9 : 1.75} r={sway(t, 3.6, 2)}><Bundle y="milk" /></G>}
        {b === 0 && <G x={tall ? 450 : 1310} y={tall ? 1420 : 690} o={go(t, 1)}><Words x={0} y={0} size={34} a="middle" font={SANS} c={W.honeyL}>waiting</Words></G>}
        {b === 0 ? <Title n={n} lines={["Before a baby is wrapped,", "someone checks for pins."]} tallLines={["Before a baby is", "wrapped, someone", "checks for pins."]} y={130} size={68} ty={180} ts={80} /> : <Title n={n} lines={["We check every post the same way."]} tallLines={["We check every", "post the same way."]} y={130} size={66} ty={200} />}
        {b === 1 && <Note n={n} at={0}>{["From the medical commission’s October 2026 guidelines,", "and two older laws on birth and baby food."]}</Note>}
      </g>
    );
  },
};
export const partC: Scene[] = [once, samples, klass, pins];
