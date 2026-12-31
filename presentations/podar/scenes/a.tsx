import { C, G, HAND, Line, Paint, Wash, Words } from "../kit/paint";
import { Person, Stand } from "../kit/people";
import type { Look } from "../kit/people";
import { Bubble, DoorFrame, Mark, Page, Pencil, School, Small, Title, Tree } from "../kit/props";
import { Logo } from "../kit/logo";
import { clamp, curve, go, mix, oval, pop, smooth, soft, straight, sway } from "../kit/pencil";
import type { P } from "../kit/pencil";
import type { Scene } from "./types";

/** The child this story follows, at three heights. */
export const girl: Record<"small" | "kid" | "teen", Look> = {
  small: { kind: "small", hair: "plaits", wear: "pinafore", top: C.page, low: C.night, ribbon: C.coral },
  kid: { kind: "kid", hair: "plaits", wear: "pinafore", top: C.page, low: C.night, ribbon: C.coral },
  teen: { kind: "teen", hair: "pony", wear: "shirt", top: C.page, low: C.night, ribbon: C.coral },
};
export const mother: Look = { kind: "adult", hair: "bun", wear: "saree", top: C.sun, low: C.coral, bindi: true, skin: C.skin };
const floor = straight([[-2000, 0], [3600, 0]], false, 60);
export const Floor = ({ y, k = 1, o = 0.5 }: { y: number; k?: number; o?: number }) => <G y={y}><Line p={floor} k={k} w={2.2} o={o} /></G>;

// ---------- 1. the door at home
const ages = [2, 3, 4, 5, 6], later = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
const h = (age: number) => (age <= 6 ? -215 - (age - 2) * 36 : -359 - (age - 6) * 29);
const door: Scene = {
  id: "door", bg: C.paper, steps: ["Every home has a wall like this.", "Small lines. A whole childhood."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = smooth(t, 0.1, 1.6), at = tall ? { x: 400, y: 1520, s: 1.1 } : { x: 1150, y: 838, s: 0.94 };
    const line5 = go(t, 1.7 + 4 * 0.42 + 0.5, 0.8);
    return <g>
      <Page /><Floor y={at.y} k={go(t, 0, 1.4)} />
      <G {...at}>
        <DoorFrame k={k} />
        {ages.map((a, i) => <Mark key={a} y={h(a)} k={i < 4 ? go(t, 1.7 + i * 0.42, 0.4) : line5} label={String(a)} c={i === 4 ? C.coral : C.ink} />)}
        {b === 1 && later.map((a, i) => <Mark key={a} y={h(a)} k={go(bt, 0.5 + i * 0.16, 0.5)} label={String(a)} c={C.soft} o={mix(0.75, 0.32, i / 9)} />)}
        <G o={go(t, 0.7, 0.9)}>
          <Stand x={-66} y={0} s={1.18} {...girl.small} up={0.7} look={0.15} eyes={t % 5 > 4.8 && t < 900 ? "closed" : "open"} mouth={b ? "grin" : "small"} />
          <Stand x={-232} y={0} s={1.2} {...mother} look={0.7} tilt={4} eyes="down" l={[[-54, 62], [-30, 112]]} r={[[92, 62], [128 + (1 - line5) * -6, 40 + sway(t, 4, 0.8)]]} />
          <G x={mix(8, 66, line5)} y={h(6) + 2} r={180}><Pencil /></G>
        </G>
        <Wash p={oval(38, -290, 74, 130)} c={C.sun} a={0.14} o={b ? go(bt, 0.2, 1) : 0} />
      </G>
      <Title n={n} step={0} lines={["Every home has", "a wall like this."]} x={120} y={270} a="start" size={74} ty={230} tsize={76} />
      <Title n={n} step={1} lines={["Small lines.", "A whole childhood."]} x={120} y={270} a="start" size={74} ty={230} tsize={76} />
      {tall ? <><Logo x={360} y={64} w={180} /><Small x={450} y={420} size={29}>For Podar International School, Bhopal</Small></> : <><Small x={122} y={440} a="start" size={27}>For Podar International School, Bhopal</Small><Logo x={122} y={690} w={170} /></>}
    </g>;
  },
};

// ---------- 2. the gate, 5 April 2017
const pillar = straight([[-52, 0], [52, 0], [52, -430], [-52, -430]], true), capP = soft(-66, -462, 132, 34, 8), arch = soft(-420, -556, 840, 84, 16);
const bars = [-1, 1].map((q) => ({ frame: straight([[0, -10], [q * 296, -10], [q * 296, -320], [0, -360]], true), rods: [48, 98, 148, 198, 248].map((x) => straight([[q * x, -12], [q * x, -354 + x * 0.13]])) }));
export const Gate = ({ k = 1, open = 0, marks = 0, mc = C.coral }: { k?: number; open?: number; marks?: number; mc?: string }) => <>
  {[-1, 1].map((q, i) => <G key={q} x={-q * -346}><G sx={-1 * mix(1, 0.16, open)}><Paint p={bars[i === 0 ? 0 : 1].frame} c={C.sea} a={0.12} k={k} under="none" />{bars[i === 0 ? 0 : 1].rods.map((r, j) => <Line key={j} p={r} k={k} w={4} c={C.sea} />)}</G></G>)}
  {[-1, 1].map((q) => <G key={q} x={q * 398}><Paint p={pillar} c={C.wood} a={0.5} k={k} /><Paint p={capP} c={C.wood} k={k} /></G>)}
  <Paint p={arch} c={C.plum} a={0.5} k={go(k, 0.3, 0.7)} /><Words x={0} y={-500} size={42} a="middle" font={HAND} w={700} o={smooth(k, 0.6, 0.4)}>Podar International School, Bhopal</Words>
  {Array.from({ length: 10 }, (_, i) => <G key={i} x={398 - 36} y={-34 - i * 40}><Mark y={0} k={go(marks, i / 11, 1 / 8)} c={mc} label={String(i + 1)} /></G>)}
</>;
const gate: Scene = {
  id: "gate", bg: C.paper, steps: ["5 April 2017. Your gate opened.", "This April, your school turns ten."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = smooth(t, 0.1, 1.8), open = go(t, 2, 1.6), at = tall ? { x: 450, y: 1290, s: 0.92 } : { x: 800, y: 822, s: 0.98 };
    const kids: [number, Look, number][] = [[-120, girl.small, 0], [20, { kind: "small", hair: "crop", top: C.page, low: C.night, bag: C.sea }, 1], [140, { kind: "small", hair: "bob", wear: "pinafore", top: C.page, low: C.night, bag: C.sun }, 2]];
    return <g>
      <Page /><Floor y={at.y} k={go(t, 0, 1.4)} />
      <G {...at}>
        <G y={-6} s={0.8} o={0.9}><School k={k} lit={b ? go(bt, 0.3, 1.8) : 0} /></G><G x={-560} s={1.2}><Tree k={k} /></G><G x={580} s={0.95}><Tree k={go(k, 0.2, 0.8)} /></G>
        <Gate k={k} open={open} marks={b ? smooth(bt, 0.4, 2.4) : 0} />
        {kids.map(([x, q, i]) => { const w = go(t, 2.4 + i * 0.3, 1.4), step = w < 1 ? Math.sin(w * 16 + i) * 0.4 : 0; return <G key={i} o={clamp(w * 3)}><Stand x={x * (0.6 + w * 0.4)} y={mix(0, 34 + (i % 2) * 14, w)} s={mix(0.72, 0.92, w)} {...q} back={!b} bag={q.bag ?? C.coral} walk={step} eyes={b ? "happy" : "open"} mouth="grin" l={b ? [[-58, 20], [-66, -40]] : undefined} r={b && i !== 1 ? [[58, 20], [66, -40]] : undefined} /></G>; })}
      </G>
      <Title n={n} step={0} lines={["5 April 2017. Your gate opened."]} tallLines={["5 April 2017.", "Your gate opened."]} y={110} ty={220} />
      <Title n={n} step={1} lines={["This April, your school turns ten."]} tallLines={["This April, your", "school turns ten."]} y={110} ty={220} />
      <Small x={tall ? 450 : 800} y={tall ? 400 : 156} o={b ? 0 : go(t, 2.6)}>Opening date as on CBSE's record</Small>
    </g>;
  },
};

// ---------- 3. a hundred lines
const rise = (i: number) => 60 + 150 * Math.pow(i / 99, 1.5) + Math.sin(i * 1.7) * 13;
const strokes = Array.from({ length: 100 }, (_, i) => straight([[0, 0], [Math.sin(i * 2.3) * 3, -rise(i)]], false, 20)), strokesT = Array.from({ length: 100 }, (_, i) => straight([[0, 0], [Math.sin(i * 2.3) * 3, -118 - Math.sin(i * 1.7) * 11]], false, 20));
const hundred: Scene = {
  id: "hundred", bg: C.paper, steps: ["In 2027, the Podar story turns 100.", "The last ten lines are Bhopal's."],
  draw: (n) => {
    const { t, b, bt, tall } = n, all = clamp((t - 0.7) / 3.2) * 100;
    const at = (i: number): P => (tall ? [102 + (i % 25) * 29, 610 + Math.floor(i / 25) * 205 + (i > 74 ? 110 : 0)] : [126 + i * 13.6, 660]);
    const top: [number, Look][] = [[91, { kind: "small", hair: "curl", top: C.page, low: C.night }], [94.5, girl.small], [98, { kind: "small", hair: "bob", wear: "pinafore", top: C.page, low: C.night }]];
    return <g>
      <Page />
      {strokes.map((s, i) => { const mine = i >= 90, hot = mine && b === 1 ? go(bt, 0.2 + (i - 90) * 0.13, 0.6) : 0, [x, y] = at(i); return <G key={i} x={x} y={y}><Line p={tall ? strokesT[i] : s} k={clamp(all - i)} w={3.4} o={b && !mine ? mix(0.88, 0.4, go(bt, 0.2)) : 0.88} />{hot > 0 && <Line p={tall ? strokesT[i] : s} k={hot} w={7} c={C.coral} />}</G>; })}
      <G x={at(0)[0]} y={at(0)[1] + (tall ? -160 : 46)} o={go(t, 0.5)}><Words x={-6} y={0} size={40} font={HAND} w={700}>1927</Words></G>
      <G x={at(99)[0]} y={at(99)[1] + 46 + (tall ? 8 : 0)} o={go(t, 3.7)}><Words x={6} y={0} size={40} font={HAND} w={700} a="end" c={b ? C.coral : C.ink}>2027</Words></G>
      {b === 1 && <G x={tall ? at(94)[0] : at(94.5)[0]} y={tall ? at(94)[1] + 104 : 740} o={go(bt, 1.5)}><Line p={curve(tall ? [[-134, -40], [-120, -26], [0, -22], [120, -26], [134, -40]] : [[-64, -26], [-58, -14], [0, -10], [58, -14], [64, -26]])} w={3} c={C.coral} />{!tall && <Words x={0} y={42} size={46} font={HAND} w={700} c={C.coral} a="middle">Bhopal</Words>}{tall && <Words x={-150} y={10} size={52} font={HAND} w={700} c={C.coral} a="end">Bhopal</Words>}</G>}
      {b === 1 && top.map(([i, q], j) => { const k = pop(bt, 1.7 + j * 0.25, 0.6), [x, y] = at(tall ? 90 + j * 4 : i); return <G key={j} x={tall ? 100 + 15 * 29 + 30 + j * 118 : x - 14 + (j - 1) * 28} y={tall ? y - 128 : y - rise(i) - 4 + sway(t, 3, 2, j)} s={k * (tall ? 0.5 : 0.44)}><Stand x={0} y={0} {...q} eyes="happy" mouth="grin" l={[[-56, 24], [-70, -36]]} r={[[56, 24], [70, -36]]} /></G>; })}
      <Title n={n} step={0} lines={["In 2027, the Podar story turns 100."]} tallLines={["In 2027, the Podar", "story turns 100."]} y={220} ty={270} />
      <Title n={n} step={1} lines={["The last ten lines are Bhopal's."]} tallLines={["The last ten lines", "are Bhopal's."]} y={220} ty={270} />
    </g>;
  },
};

// ---------- 4. from six to sixteen
const postP = straight([[0, 0], [86, 0], [86, -600], [0, -600]], true), postCap = soft(-16, -636, 118, 38, 8);
const grow: Scene = {
  id: "grow", bg: C.paper, steps: ["A child who was six that morning…", "…will be sixteen when you turn ten.", "Your teachers saw every line."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = smooth(t, 0.1, 1.2), at = tall ? { x: 470, y: 1500, s: 1.42 } : { x: 800, y: 826, s: 1.06 };
    const g = b === 0 ? 0 : b === 1 ? smooth(bt, 0.5, 3.4) : 1, years = 1 + g * 10, tallAt = (y: number) => -330 - (y - 1) * 21.6;
    const kind = g < 0.4 ? "small" : g < 0.78 ? "kid" : "teen", base = { small: 1.13, kid: 1.2, teen: 1.17 }[kind], want = -tallAt(years), have = { small: 287.6, kid: 332, teen: 413.6 }[kind], s = clamp(want / have, base * 0.96, base * 1.32);
    return <g>
      <Page /><Floor y={at.y} k={go(t, 0, 1.4)} />
      <G {...at}>
        <Paint p={postP} c={C.wood} a={0.5} k={k} /><Paint p={postCap} c={C.wood} k={k} />
        {Array.from({ length: 11 }, (_, i) => <G key={i} x={4}><Mark y={tallAt(i + 1)} k={i === 0 ? go(t, 1.3, 0.6) : b > 0 ? go(years, i + 0.6, 0.5) : 0} c={i === 0 || i === 10 ? C.coral : C.ink} label={i === 0 ? "6" : i === 10 ? "16" : ""} w={i === 0 || i === 10 ? 5 : 3.4} /></G>)}
        <G o={go(t, 0.6, 0.8)}><Stand x={-78} y={0} s={s} {...girl[kind]} bag={C.coral} look={b === 2 ? -0.7 : 0.2} up={g < 0.4 ? 0.5 : 0} mouth={b === 2 ? "grin" : g > 0.5 ? "smile" : "small"} eyes={b === 2 ? "happy" : g < 0.4 ? "wide" : "open"} l={kind === "teen" ? [[-48, 60], [-34, 34]] : undefined} /></G>
        {b === 2 && <G o={go(bt, 0.2, 0.9)}>
          <Stand x={(tall ? -216 : -260) - (1 - go(bt, 0.2, 1)) * 60} y={0} s={1.12} kind="adult" hair="bun" wear="saree" top={C.sky} low={C.plum} bindi specs look={0.7} eyes="happy" l={[[-56, 62], [-34, 112]]} r={[[72, 60], [tall ? 86 : 110, 26]]} />
          {!tall && <><Stand x={250 + (1 - go(bt, 0.5, 1)) * 60} y={0} s={1.16} kind="adult" hair="crop" wear="kurta" top={C.leaf} low={C.page} skin={C.skin2} look={-0.7} mouth="smile" /><Stand x={420 + (1 - go(bt, 0.8, 1)) * 60} y={0} s={1.1} kind="adult" hair="long" wear="kurta" top={C.sun} low={C.night} skin={C.skin3} look={-0.8} mouth="grin" eyes="happy" l={[[-60, 40], [-70, -20]]} /></>}
          {tall && <Stand x={220 + (1 - go(bt, 0.5, 1)) * 60} y={0} s={1.1} kind="adult" hair="crop" wear="kurta" top={C.leaf} low={C.page} skin={C.skin2} look={-0.7} />}
        </G>}
      </G>
      <Title n={n} step={0} lines={["A child who was six that morning…"]} tallLines={["A child who was", "six that morning…"]} y={112} ty={230} />
      <Title n={n} step={1} lines={["…will be sixteen when you turn ten."]} tallLines={["…will be sixteen", "when you turn ten."]} y={112} ty={230} />
      <Title n={n} step={2} lines={["Your teachers saw every line."]} tallLines={["Your teachers", "saw every line."]} y={112} ty={230} />
    </g>;
  },
};

// ---------- 5. How was school? Fine.
const table = soft(-580, 0, 1160, 46, 14), plate = oval(0, 0, 92, 20), lampS = curve([[-74, 0], [-52, -54], [0, -72], [52, -54], [74, 0]], true), glow = oval(0, 150, 420, 260), windowP = straight([[0, 0], [170, 0], [170, 210], [0, 210]], true);
const fine: Scene = {
  id: "fine", bg: C.paper, steps: ["“How was school?”", "“Fine.”", "That is all many homes ever hear."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1330, s: 0.94 } : { x: 800, y: 720, s: 1.06 }, dim = b === 2 ? go(bt, 0.1, 1.4) : 0, mx = tall ? -210 : -300, kx = tall ? 210 : 300;
    return <g>
      <Page />
      <G {...at}>
        <G o={1 - dim * 0.55}>
          <G y={-566} o={go(t, 0.1, 1)}><Line p={straight([[0, -500], [0, -72]])} w={2.6} /><Wash p={glow} c={C.sun} a={0.2} /><Paint p={lampS} c={C.sun} /></G>
          {!tall && <G x={-660} y={-520} o={go(t, 0.2, 1)}><Paint p={windowP} c={C.night} a={0.55} /><Line p={straight([[85, 0], [85, 210]])} /><Line p={straight([[0, 100], [170, 100]])} /><circle cx={126} cy={44} r={15} fill={C.page} /></G>}
          <G o={go(t, 0.3, 0.9)}>
            <G x={mx} y={-222}><Person {...mother} legs={false} look={0.8} tilt={b >= 1 ? 3 : -2} eyes={b === 2 ? "down" : "open"} mouth={b === 0 ? "smile" : b === 1 ? "small" : "small"} l={[[-54, 80], [-20, 200]]} r={[[62, 90], [66, 196]]} /></G>
            <G x={kx} y={-150}><Person {...girl.kid} legs={false} look={b === 0 ? -0.2 : 0.3} up={-0.6} tilt={5} eyes="down" mouth={b === 0 ? "flat" : "small"} l={[[-54, 60], [-40, 128]]} r={[[50, 60], [10, 122]]} /></G>
          </G>
          <G o={go(t, 0.1, 0.9)}><Paint p={table} c={C.wood} a={0.6} />{[-420, 420].map((x) => <G key={x} x={tall ? x * 0.8 : x}><Line p={straight([[-8, 46], [-8, 260]])} w={3} /><Line p={straight([[14, 46], [14, 260]])} w={3} /></G>)}{[mx + 60, kx - 40].map((x, i) => <G key={x} x={x} y={2}><Paint p={plate} w={2.4} /><Paint p={oval(-24, -8, 30, 9)} c={C.wood} a={0.4} w={2} /><circle cx={34} cy={-8} r={11} fill={i ? C.leaf : C.sun} opacity={0.85} /></G>)}</G>
        </G>
        <G x={mx + (tall ? 40 : 66)} y={tall ? -610 : -510} s={pop(t, 1.1) * (tall ? 1.05 : 0.95)} o={1 - dim * 0.5}><Bubble w={500} h={136} tail={[-40, tall ? 128 : 108]}><Words x={0} y={17} size={54} a="middle" font={HAND} w={700}>How was school?</Words></Bubble></G>
        {b >= 1 && <G x={kx + (tall ? 0 : 30)} y={tall ? -410 : -388} s={(b === 1 ? pop(bt, 0.6) : 1) * mix(1, 1.12, dim)}><Bubble w={236} h={132} tail={[-26, 96]}><Words x={0} y={21} size={66} a="middle" font={HAND} w={700} c={C.coral}>Fine.</Words></Bubble></G>}
      </G>
      <Title n={n} step={2} lines={["That is all many homes ever hear."]} tallLines={["That is all many", "homes ever hear."]} y={86} size={60} ty={210} />
      {tall && b < 2 && <Title n={n} lines={["Evening. At home."]} ty={210} tsize={56} c={C.soft} />}
    </g>;
  },
};
export const partA = { door, gate, hundred, grow, fine };
