import { Dye, G, Knit, SANS, Thread, W, Words, knit } from "../kit/wool";
import { Bundle, Doll } from "../kit/dolls";
import { Bed, Clock, Glow, Hospital, Phone, Room } from "../kit/things";
import { Square } from "../kit/squares";
import type { Pic } from "../kit/squares";
import type { Yarn } from "../kit/wool";
import { clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import type { ReactNode } from "react";
import type { P } from "../kit/draw";
import { Logo } from "../kit/logo";
import { Back, Floor, Note, Title } from "./bits";

import { Mother, OnNeedles } from "./a";
import { saath } from "../saath";
import type { Scene } from "./types";

const Tick = ({ c = W.leaf }: { c?: string }) => <><circle r={25} fill={c} /><path d="M-11 1L-3 10L13 -9" fill="none" stroke={W.milk} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></>;
// ---------- the pattern
const FACTS: [Pic, string][] = [["pin", "Where you are"], ["bundle", "Your departments"], ["heart", "Your facilities"], ["clock", "Emergency, day and night"], ["rupee", "Your charges"]];
const pattern: Scene = {
  id: "pattern", bg: W.cream, steps: ["The rules let a hospital share plain facts.", "Let your lawyer read our agreement."],
  draw: (n) => {
    const { t, b, bt, tall } = n, w = tall ? 720 : 700, h = tall ? 730 : 620, x = tall ? 90 : 770, y = (tall ? 470 : 130) + (1 - go(t, 0.1, 0.8)) * 200, gap = tall ? 120 : 98, k = b ? go(bt, 0.1, 0.9) : 0;
    return (
      <g>
        <Back c={W.cream} />
        <Thread y="honey" w={12} pts={tall ? [[-80, 1400], [240, 1320], [620, 1400], [980, 1330]] : [[-80, 700], [240, 640], [520, 720], [800, 660]]} />
        <G x={x} y={y} r={tall ? -1 : 1.5}>
          <rect x={8} y={12} width={w} height={h} rx={10} fill="#000" opacity={0.14} /><rect width={w} height={h} rx={10} fill={W.white} />
          <path d={`M0 78H${w}`} stroke={W.sand} strokeWidth={3} /><Words x={40} y={54} size={34} c={W.rustD}>Pattern: what a hospital may say</Words>
          {FACTS.map(([p, s], i) => { const q = go(t, 0.6 + i * 0.3), yy = (tall ? 112 : 100) + i * gap, sz = tall ? 92 : 80; return <G key={s} x={40} y={yy} o={q}><Square p={p} y="honey" size={sz} /><Words x={sz + 32} y={sz * 0.64} size={tall ? 38 : 35} c={W.ink} w={600}>{s}</Words><G x={w - 90} y={sz * 0.5} s={pop(t, 0.9 + i * 0.3)}><Tick /></G></G>; })}
        </G>
        {k > 0 && <G x={tall ? 450 : 330} y={(tall ? 1355 : 640) + (1 - k) * 500} r={-3}>
          <rect x={-214} y={-150} width={440} height={300} rx={10} fill="#000" opacity={0.16} transform="translate(6 10)" /><rect x={-220} y={-150} width={440} height={300} rx={10} fill={W.milk} stroke={W.sand} strokeWidth={3} />
          <Words x={-186} y={-94} size={34} c={W.ink}>Our agreement</Words>{[-52, -16, 20].map((q) => <path key={q} d={`M-186 ${q}H${q === 20 ? 40 : 180}`} stroke={W.sand} strokeWidth={10} strokeLinecap="round" />)}
          <Words x={-186} y={100} size={27} font={SANS} w={700} c={W.rustD}>For your lawyer to read</Words><G x={168} y={104} r={-24} s={pop(bt, 1.1)}><path d="M-10 0V-74Q-10 -84 0 -84T10 -74V0L0 22Z" fill={W.rust} /><path d="M-10 0H10L0 22Z" fill={W.night2} /></G>
        </G>}
        {b === 0 ? <Title n={n} c={W.ink} lines={["The rules let", "a hospital share", "plain facts."]} tallLines={["The rules let a hospital", "share plain facts."]} y={190} size={76} ts={72} /> : <Title n={n} c={W.ink} lines={["Let your lawyer", "read our", "agreement."]} tallLines={["Let your lawyer", "read our agreement."]} y={190} size={76} ts={72} />}
        <Note n={n} c={W.ink}>{["From the medical commission’s guidelines,", "October 2026"]}</Note>
      </g>
    );
  },
};

// ---------- a month
const ROWS: [Pic, Yarn][][] = [[["file", "rust"], ["drop", "leaf"], ["pin", "honey"]], [["tube", "rust"], ["fever", "leaf"], ["clock", "honey"]], [["kick", "rust"], ["bowl", "leaf"], ["rupee", "honey"]], [["butterfly", "rust"], ["tooth", "leaf"], ["heart", "honey"]]];
const OLD = [[1, 1], [2, 0], [2, 1], [3, 1]];
const month: Scene = {
  id: "month", bg: W.night, steps: ["Three small squares a week.", "Four of them you have already filmed."],
  draw: (n) => {
    const { t, b, bt, tall } = n, u = tall ? 226 : 172, x0 = tall ? 150 : 880, y0 = tall ? 500 : 118;
    return (
      <g>
        <Back c={W.night} /><G x={x0 + u * 1.5} y={y0 + u * 2}><Glow id="mog" r={tall ? 760 : 640} o={0.45} /></G>
        {ROWS.map((row, r) => { const q = go(t, 0.3 + r * 0.55); return <G key={r} o={q}><Words x={x0 - 24} y={y0 + r * u + u / 2 + 10} size={26} a="end" font={SANS} w={700} c={W.honeyL}>{`Week ${r + 1}`}</Words>
          {row.map(([p, y], c) => { const old = b === 1 && OLD.some(([a, d]) => a === r && d === c), k = go(t, 0.3 + r * 0.55 + c * 0.16, 0.7); return <G key={c} x={x0 + c * u + u / 2} y={y0 + r * u + u / 2 - (1 - k) * 80} s={old ? 1 + 0.03 * pop(bt, 0.4) : 1} o={b === 1 && !old ? mix(1, 0.42, go(bt, 0.2)) : clamp(k * 2)}><G x={-u / 2 + 1} y={-u / 2 + 1}><Square p={p} y={y} size={u - 2} /></G>{old && <G x={u / 2 - 28} y={u / 2 - 28} s={pop(bt, 0.5 + r * 0.2) * (tall ? 1.2 : 1)}><circle r={26} fill={W.milk} /><path d="M-8 -12L14 0L-8 12Z" fill={W.rustD} /></G>}</G>; })}</G>; })}
        {!tall && <G x={114} y={b ? 480 : 430} o={go(bt, 0.7)}>{b === 0 ? (["rust", "leaf", "honey"] as const).map((y, i) => <G key={y} y={i * 66}><rect x={0} y={-30} width={46} height={44} rx={6} fill={knit(y)} /><Words x={66} y={4} size={34} w={600}>{["for the mother", "for the baby", "one plain fact"][i]}</Words></G>) : <Words x={0} y={0} size={34} w={600} lh={1.35}>{["Old videos, cut shorter,", "checked by you again."]}</Words>}</G>}
        {b === 0 ? <Title n={n} lines={["Three small", "squares a week."]} y={210} size={80} /> : <Title n={n} lines={["Four of them", "you already", "filmed."]} tallLines={["Four of them", "you already filmed."]} y={190} size={80} ts={78} />}
        <Note n={n}>Our proposal. You decide the number.</Note>
      </g>
    );
  },
};

// ---------- the last knot
const STRIPE = Array.from({ length: 16 }, (_, r) => Array.from({ length: 44 }, (_, c) => (c < 22 ? (r % 5 === 2 && c % 2 ? "m" : "r") : r % 5 === 2 && c % 2 ? "m" : "l")).join(""));
const knot: Scene = {
  id: "knot", bg: W.milk, steps: ["Leave one end open, and it all comes undone.", "So the last knot is always yours."],
  draw: (n) => {
    const { t, b, bt, tall } = n, s = tall ? 17 : 20, w = 44 * s, cx = tall ? 450 : 800, top = tall ? 640 : 250;
    const lost = b ? Math.round(mix(6, 0, smooth(bt, 0, 1))) : Math.round(smooth(t, 1, 3.4) * 6), chart = STRIPE.slice(0, 16 - lost), bottom = top + chart.length * s * 0.84;
    const k = b ? smooth(bt, 1, 1) : 0;
    return (
      <g>
        <Back c={W.milk} /><Floor y={tall ? 1500 : 800} c={W.cream} />
        <G x={cx - w / 2} y={top}><Knit chart={chart} s={s} /></G>
        {b === 0 && <Thread y="rust" w={10} pts={[[cx - w / 2 + 40, bottom], [cx - 60, bottom + 34], [cx + 120, bottom + 90 + lost * 6], [cx - 40, bottom + 130 + lost * 8], [cx + 200, bottom + 160 + lost * 8], [cx + 330, bottom + 120 + sway(t, 2, 10)]]} />}
        {b === 1 && <>
          <Thread y="rust" w={13} pts={[[cx - 8, bottom - 4], [cx - 40, bottom + 60], [cx + 34 * k, bottom + 112], [cx + 6, bottom + 150 - 20 * k], [cx - 40, bottom + 112], [cx + 60 * k, bottom + 150], [cx - 110, bottom + (tall ? 454 : 236)]]} />
          <Thread y="leaf" w={13} pts={[[cx + 8, bottom - 4], [cx + 40, bottom + 60], [cx - 34 * k, bottom + 112], [cx - 6, bottom + 146 - 20 * k], [cx + 40, bottom + 112], [cx - 60 * k, bottom + 150], [cx + 110, bottom + (tall ? 454 : 236)]]} />
          <G x={cx - (tall ? 270 : 400)} y={tall ? 1560 : 868} s={(tall ? 1.25 : 1.18) * pop(bt, 0.2)}><Doll wear="coat" y="rust" hair="bun" look={1} r={[[70, -140], [tall ? 128 : 232, tall ? -190 : -96]]} /></G>
          <G x={cx + (tall ? 270 : 400)} y={tall ? 1560 : 868} s={(tall ? 1.25 : 1.18) * pop(bt, 0.35)}><Doll wear="coat" y="leaf" hair="short" skin={W.skin2} look={-1} l={[[-70, -140], [tall ? -128 : -232, tall ? -190 : -96]]} /></G>
        </>}
        {b === 0 ? <Title n={n} c={W.ink} a="middle" x={800} y={140} size={70} lines={["Leave one end open, and it all comes undone."]} tallLines={["Leave one end open,", "and it all", "comes undone."]} ts={80} /> : <Title n={n} c={W.ink} a="middle" x={800} y={140} size={74} lines={["So the last knot is always yours."]} tallLines={["So the last knot", "is always yours."]} />}
        {b === 1 && <G x={tall ? 450 : 800} y={tall ? 1060 : 0} o={go(bt, 1.6)}>{tall ? <Words x={0} y={575} size={36} font={SANS} w={700} a="middle" c={W.rustD}>No knot, no post.</Words> : <Words x={0} y={852} size={32} font={SANS} w={700} a="middle" c={W.rustD}>No knot, no post.</Words>}</G>}
      </g>
    );
  },
};

// ---------- the page
const page: Scene = {
  id: "page", bg: W.rustD, steps: ["One page. Both halves."],
  draw: (n) => {
    const { t, tall } = n, at = tall ? { x: 450, y: 1020, s: 1.42 } : { x: 1130, y: 448, s: 1.18 }, up = 1 - go(t, 0.1, 0.9);
    const nine: [Pic, Yarn][] = [["ask", "rust"], ["drop", "leaf"], ["pin", "honey"], ["kick", "rust"], ["fever", "leaf"], ["clock", "honey"], ["butterfly", "rust"], ["tooth", "leaf"], ["rupee", "honey"]];
    return (
      <g>
        <Back c={W.rustD} />
        <G x={at.x} y={at.y + up * 900} s={at.s} r={tall ? 0 : sway(t, 6, 0.8)}>
          <Phone id="pg" w={336} h={640}>
            <rect x={-168} y={-320} width={336} height={70} fill={W.night} /><Words x={0} y={-276} size={23} a="middle" font={SANS} w={800}>marvelhospital</Words>
            <G x={-112} y={-190}><circle r={41} fill={knit("rust")} /><path d="M0 -41A41 41 0 0 1 0 41Z" fill={knit("leaf")} /><path d="M0 20L-19 0A11 11 0 0 1 0 -11A11 11 0 0 1 19 0Z" fill={W.milk} /></G>
            <Words x={-56} y={-204} size={20} c={W.ink}>Marvel Hospital</Words><Words x={-56} y={-180} size={15} font={SANS} c={W.ink} lh={1.4}>{["Mother and child care", "Emergency open 24 hours"]}</Words>
            {["When to come", "Expecting", "First weeks", "Tests, why"].map((s, i) => <G key={s} x={-124 + i * 82} y={-92}><circle r={29} fill={W.white} stroke={i ? (i === 2 ? W.leaf : W.rust) : W.honey} strokeWidth={5} /><Words x={0} y={9} size={24} a="middle" c={i ? W.ink : W.rustD}>{["!", "9", "0+", "?"][i]}</Words><Words x={0} y={48} size={11.5} a="middle" font={SANS} w={700} c={W.ink}>{s}</Words></G>)}
            {nine.map(([p, y], i) => { const k = go(t, 0.9 + i * 0.12); return <G key={i} x={-168 + (i % 3) * 112} y={-26 + Math.floor(i / 3) * 114 + (1 - k) * 40} o={k}><Square p={p} y={y} size={111} /></G>; })}
          </Phone>
        </G>
        <Title n={n} lines={["One page.", "Both halves."]} y={330} size={104} ts={100} />
        <Words x={tall ? 450 : 114} y={tall ? 400 : 540} size={tall ? 34 : 32} font={SANS} a={tall ? "middle" : "start"} c={W.honeyL} o={go(t, 1.4)} lh={1.4}>{tall ? "The mother’s, the baby’s, and plain facts." : ["The mother’s, the baby’s,", "and plain facts about the hospital."]}</Words>
        <Note n={n}>A sample by Saath, not your real page.</Note>
      </g>
    );
  },
};

// ---------- she goes home
const Auto = ({ t, children }: { t: number; children?: ReactNode }) => (
  <g>
    <ellipse cx={0} cy={8} rx={200} ry={14} fill="#000" opacity={0.25} />
    <rect x={-166} y={-248} width={270} height={190} rx={20} fill={W.honeyL} />
    {children}
    <path d="M-182 -80V-206Q-182 -266 -122 -266H66Q104 -266 120 -222L140 -140L126 -136L104 -210Q94 -240 64 -240H-120Q-152 -240 -152 -206V-80Z" fill={W.night2} />
    <path d="M-184 -104H52Q60 -70 84 -70L108 -142H136L174 -106Q188 -70 180 -26H-174Q-188 -56 -184 -104Z" fill={W.leaf} /><path d="M-184 -84H56" stroke={W.leafD} strokeWidth={7} />
    {[-108, 122].map((x) => <G key={x} x={x} y={-18}><circle r={35} fill={W.night2} /><circle r={14} fill={W.sand} /></G>)}<circle cx={174} cy={-86} r={12} fill={W.honeyL} opacity={0.8 + sway(t, 1, 0.2)} />
  </g>
);
const home: Scene = {
  id: "home", bg: W.night, steps: ["She goes home.", "3 AM again. Now she knows where to look."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    if (b === 0) {
      const go1 = smooth(t, 0.3, 2.6), y = tall ? 1440 : 830, hy = tall ? y - 230 : y - 48;
      return (
        <g>
          <Back c="#4a2a1c" /><circle cx={tall ? 720 : 760} cy={tall ? 640 : 560} r={90} fill={W.honey} opacity={0.9} /><Floor y={hy - 2} c={W.night2} /><path d={`M-3000 ${y + 6}H5000`} stroke={W.sand} strokeWidth={6} strokeDasharray="60 50" opacity={0.4} />
          <G x={tall ? 560 : 1240} y={hy} s={tall ? 0.86 : 0.92}><Hospital day={0.25} /></G>
          <G x={mix(tall ? 660 : 1080, tall ? 290 : 520, go1)} y={y + 20} s={tall ? 1.1 : 1.14}><Auto t={t}><G x={-104} y={-70} s={0.6}><Doll wear="shawl" y="rust" y2="honey" hair="plait" skin={W.skin3} bindi sit eyes="down" /><G x={6} y={-92} s={0.8}><Bundle /></G></G><G x={-22} y={-70} s={0.6}><Doll wear="shirt" y="sand" hair="short" skin={W.skin2} sit look={-1} /></G><G x={72} y={-66} s={0.6}><Doll wear="shirt" y="cocoa" hair="short" sit look={1} /></G></Auto></G>
          <Title n={n} lines={["She goes home."]} tallLines={["She goes", "home."]} y={170} size={88} ts={104} />
          <Words x={tall ? 450 : 114} y={tall ? 440 : 236} size={tall ? 38 : 36} font={SANS} a={tall ? "middle" : "start"} c={W.honeyL} o={go(t, 1)}>The answers go with her.</Words>
        </g>
      );
    }
    const fl = tall ? 1230 : 700, show: [Pic, Yarn][] = [["fever", "leaf"], ["drop", "leaf"], ["ask", "rust"]];
    return (
      <g>
        <Room t={t} tall={tall} /><Dye />
        <G x={tall ? 690 : 1030} y={tall ? 610 : 210}><Clock at={3} r={tall ? 92 : 72} /></G>
        <G x={tall ? 440 : 1130} y={fl + (tall ? 60 : 90)} s={1.05}><Bed y="leaf" /></G>
        <G x={tall ? 450 : 520} y={fl + (tall ? 370 : 130)} s={tall ? 1.6 : 1.2}><rect x={-120} y={-34} width={250} height={40} rx={16} fill={W.woodD} /><Mother t={t} calm={1} /></G>
        <G x={tall ? 450 : 930} y={tall ? 1000 : 432} s={pop(bt, 0.8) * (tall ? 1.1 : 0.92)}>
          <rect x={-250} y={-84} width={500} height={176} rx={20} fill="#000" opacity={0.25} transform="translate(5 9)" /><rect x={-250} y={-84} width={500} height={176} rx={20} fill={W.milk} />
          {!tall && <path d="M-236 40L-300 92L-180 88Z" fill={W.milk} />}
          <Words x={-222} y={-42} size={28} font={SANS} w={800} c={W.rustD}>When to come in, at once</Words><path d="M-222 -26H222" stroke={W.sand} strokeWidth={3} />
          {show.map(([p, y], i) => <G key={i} x={-222 + i * 152} y={-14}><Square p={p} y={y} size={94} /></G>)}
        </G>
        <Title n={n} lines={["3 AM again. Now she", "knows where to look."]} tallLines={["3 AM again.", "Now she knows", "where to look."]} y={130} size={66} ty={170} ts={80} />
        <Words x={tall ? 450 : 1130} y={tall ? 1660 : 846} size={tall ? 29 : 24} font={SANS} a="middle" o={0.8 * go(bt, 1.2)}>Your doctors write this list.</Words>
      </g>
    );
  },
};

// ---------- begin
const begin: Scene = {
  id: "begin", bg: W.night, steps: ["Let’s begin with one row.", "When can we sit together?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, rows = Math.min(6, 2 + Math.floor((t >= 900 ? 9 : t) * 1.6)), at: P = tall ? [450, 620] : [1130, 250];
    const list = ["One hour with both of you", "One old video, made new", "Two new squares"];
    return (
      <g>
        <Back c={W.night} /><G x={at[0]} y={at[1] + 80}><Glow id="bg" r={620} o={0.55} /></G>
        <G x={at[0]} y={at[1]} s={tall ? 0.86 : 0.94}><OnNeedles t={t} rows={rows} /></G>
        {list.map((q, i) => { const k = go(t, 1 + i * 0.35); return <G key={q} x={tall ? 130 : 840} y={(tall ? 920 : 476) + i * (tall ? 88 : 74)} o={k}><G y={-12}><Tick c={[W.rust, W.leaf, W.honeyD][i]} /></G><Words x={48} y={0} size={tall ? 42 : 38} w={600}>{q}</Words></G>; })}
        <Title n={n} lines={b === 0 ? ["Let’s begin", "with one row."] : ["When can we", "sit together?"]} y={330} size={92} ts={100} />
        <G x={tall ? 450 : 114} y={tall ? 1330 : 640} o={b ? go(bt, 0.5) : 0}>
          <G x={tall ? -80 : 0} y={-60}><Logo light w={160} /></G>
          <Words x={0} y={76} size={tall ? 44 : 40} a={tall ? "middle" : "start"} w={600}>{saath.whatsappShown}</Words><Words x={0} y={122} size={tall ? 30 : 26} font={SANS} a={tall ? "middle" : "start"} c={W.honeyL}>WhatsApp</Words>
        </G>
      </g>
    );
  },
};
export const partD = { pattern, month, knot, page, home, begin };
