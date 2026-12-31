import type { ReactNode } from "react";
import { C, DAWN, DUSK, Dark, Field, G, HEAD, NIGHT, Pen, SANS, Sky, Star, Words, blend } from "../kit/base";
import { Adult, Kid } from "../kit/people";
import type { Look } from "../kit/people";
import { Building, Flats, Label, Lamp, Roofs, Tree, icons } from "../kit/things";
import { STILL, clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import type { Now, Scene } from "./types";
import { Logo } from "../kit/logo";

/** The one sentence of a scene. It rises into place. */
export function Title({ n, lines, tall, x = 110, y = 136, size = 70, c = C.paper, at = 0.15, ty = 200, ts = 74 }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; c?: string; at?: number; ty?: number; ts?: number }) {
  const k = go(n.bt, at, 0.8);
  return <G y={(1 - k) * 24} o={k}><Words x={n.tall ? 64 : x} y={n.tall ? ty : y} size={n.tall ? ts : size} c={c} lh={1.12}>{n.tall ? tall ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, c = C.paper, o = 0.85, y = 868, ty = 1640, tall, x = 112 }: { n: Now; children: string; c?: string; o?: number; y?: number; ty?: number; tall?: string[]; x?: number }) =>
  <Words x={n.tall ? 64 : x} y={n.tall ? ty - ((tall?.length ?? 1) - 1) * 34 : y} size={n.tall ? 27 : 23} font={SANS} w={500} c={c} o={o * go(n.bt, 0.9)} lh={1.25}>{n.tall && tall ? tall : children}</Words>;
export const Ground = ({ y, c = C.road, line = "#1c3a50" }: { y: number; c?: string; line?: string }) => <g><rect x={-3000} y={y} width={9000} height={5000} fill={c} /><rect x={-3000} y={y} width={9000} height={7} fill={line} /></g>;
/** The person from Saath: star-yellow kurti. */
export const Us = (k: Partial<Look>) => <Adult wear="kurti" top={C.star} low="#33566b" trim={C.coral} hair="plait" skin={C.s3} {...k} />;
/** Someone who runs the hospital. A drawn figure, not a likeness. */
export const Doc = (k: Partial<Look>) => <Adult wear="coat" top={C.glass} low="#33566b" hair="short" skin={C.s1} {...k} />;
export const Dadi = (k: Partial<Look>) => <Adult wear="shawl" top={C.green} low={C.green2} trim={C.sand} hair="bun" hc={C.old} glasses skin={C.s2} {...k} />;
export const Woman = (k: Partial<Look>) => <Adult wear="saree" top={C.coral} low={C.green2} trim={C.star} hair="bun" bindi skin={C.s2} {...k} />;
export const Man = (k: Partial<Look>) => <Adult wear="shirt" top={C.paper} trim={C.glass2} low="#33566b" hair="short" skin={C.s1} {...k} />;
const wave = (t: number, x: number, y: number, a = 6, p = 1.6): [number, number] => [x, y + sway(t, p, a)];

// ---------- 1. cover
const cover: Scene = {
  id: "star", bg: DUSK[0], steps: ["The star that stays."],
  draw: (n) => {
    const { t, tall } = n, base = tall ? 1330 : 742, cx = tall ? 450 : 1130, lit = go(t, 0.5, 1.4);
    return (
      <g>
        <Sky x={cx} y={base} colors={DUSK} r0={tall ? 340 : 330} step={tall ? 165 : 172} /><Field t={t} tall={tall} n={60} h={tall ? 700 : 420} />
        <Roofs c="#1a4462" y={base + 20} /><G x={cx} y={base} s={tall ? 0.98 : 0.86}><Building lit={lit} day={0.12} /></G>
        <G x={tall ? 40 : 700} y={base + 4} s={0.9}><Tree /></G><G x={tall ? 880 : 1560} y={base + 4} s={1.05}><Tree /></G><Ground y={base} />
        <G x={tall ? 640 : cx} y={(tall ? 620 : 132) + (1 - go(t, 0.1, 1.6)) * 130}><Star t={t} s={(tall ? 1.25 : 0.98) * Math.max(0.02, go(t, 0.1, 1.2))} glow={4} /></G>
        <G x={tall ? 300 : 330} y={tall ? 1590 : 868} s={tall ? 1.02 : 0.9}><Dadi look={0.9} r={[[62, -214], [100, -272 + sway(t, 2, 3)]]} /></G><G x={tall ? 440 : 460} y={tall ? 1590 : 868} s={tall ? 1.02 : 0.9}><Kid look={0.9} mouth="big" top={C.coral} low="#33566b" hair="short" r={[[44, -150], [66, -196 + sway(t, 1.8, 4)]]} /></G>
        <G o={go(t, 0.3)}><Logo x={tall ? 64 : 112} y={tall ? 84 : 66} w={150} light /></G>
        <Title n={n} lines={["The star", "that stays."]} y={318} size={112} at={0.5} ty={300} ts={112} />
        <Label x={tall ? 68 : 116} y={tall ? 500 : 516} size={tall ? 35 : 31} a="start" w={500} c={C.paper} o={go(t, 1.4)}>A short story, for Venus Hospital</Label>
      </g>
    );
  },
};

// ---------- 2. one star, two names
const cup = <g><path d="M-14 -16H14L10 14H-10Z" fill={C.coral} /><path d="M14 -10q14 2 -2 16" fill="none" stroke={C.coral} strokeWidth={5} /></g>;
const two: Scene = {
  id: "names", bg: DUSK[0], steps: ["At dusk, people call it the evening star.", "Before sunrise, the morning star.", "It was one star all along. Venus."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1340 : 730, k = b === 1 ? smooth(bt, 0, 1.6) : 0, both = b === 2, s = tall ? 1.35 : 1.12;
    const L = tall ? { x: 230, y: 760 } : { x: 420, y: 400 }, R = tall ? { x: 660, y: 700 } : { x: 1190, y: 330 }, m = both ? smooth(bt, 0.2, 1.3) : 0, mid = tall ? { x: 450, y: 700 } : { x: 800, y: 410 };
    const dusk = <g><Sky x={tall ? 80 : 160} y={base + 30} colors={DUSK} r0={300} step={tall ? 190 : 210} /><Field t={t} tall={tall} n={60} h={tall ? 800 : 420} /><Roofs c="#184059" y={base} /></g>;
    const dawn = <g><Sky x={tall ? 820 : 1440} y={base + 30} colors={DAWN} r0={300} step={tall ? 190 : 210} /><Roofs c="#5c93a6" y={base} /></g>;
    const eve = <><G x={tall ? 270 : 330} y={base + 128} s={s}><Dadi look={both ? 0.9 : 0.3} r={[[58, -218], [both ? 86 : 70, -278 + sway(t, 2, 3)]]} /></G><G x={tall ? 130 : 200} y={base + 128} s={s}><Kid hair="bob" wear="frock" top={C.star} look={0.8} mouth="big" /></G></>;
    const morn = <G x={tall ? 650 : 1270} y={base + 128} s={s}><Man look={-0.8} top={C.glass2} trim={C.paper} tash l={[[-54, -196], [-34, -232 + sway(t, 2.4, 3)]]} /><G x={-34} y={-250 + sway(t, 2.4, 3)}>{cup}</G><Pen d={`M-40 -278q-8 -12 0 -22q8 -10 0 -20`} c={C.paper} w={4} o={0.7} /></G>;
    const half = tall ? 450 : 800;
    return (
      <g>
        <defs><clipPath id="nr"><rect x={half} y={-3000} width={5000} height={9000} /></clipPath></defs>
        {both ? <>{dusk}<g clipPath="url(#nr)">{dawn}</g></> : <>{k < 1 && dusk}{k > 0 && <G o={k}>{dawn}</G>}</>}
        <Ground y={base + 100} c={b === 1 ? "#2f6d8f" : C.night2} line={b === 1 ? "#6c9fb0" : "#22566f"} />{both && <rect x={half} y={base + 100} width={4000} height={4000} fill="#2f6d8f" />}
        {(b === 0 || both) && eve}{(b === 1 || both) && morn}
        {b === 0 && <G x={L.x} y={L.y - (1 - go(t, 0.2, 1.4)) * 60} o={go(t, 0.2)}><Star t={t} s={tall ? 1.25 : 1.15} glow={4} /></G>}
        {b === 1 && <G x={R.x} y={R.y + (1 - go(bt, 0.5, 1.6)) * 160} o={go(bt, 0.5)}><Star t={t} s={tall ? 1.25 : 1.15} glow={4} c="#ffffff" gc="#ffffff" /></G>}
        {both && <>{m < 1 && <><G x={mix(L.x, mid.x, m)} y={mix(L.y, mid.y, m)}><Star t={t} /></G><G x={mix(R.x, mid.x, m)} y={mix(R.y, mid.y, m)}><Star t={t} c="#ffffff" /></G></>}<G x={mid.x} y={mid.y} o={go(bt, 1.2, 0.4)}><Star t={t} s={(tall ? 1.7 : 1.7) * (0.8 + 0.2 * pop(bt, 1.2, 0.6))} glow={5} /></G></>}
        {b === 0 && <Title n={n} lines={["At dusk, people call it", "the evening star."]} tall={["At dusk,", "people call it", "the evening star."]} />}
        {b === 1 && <Title n={n} c={C.paper} at={0.6} lines={["Before sunrise,", "the morning star."]} tall={["Before sunrise,", "the morning star."]} />}
        {both && <Title n={n} lines={["It was one star", "all along."]} tall={["It was one star", "all along."]} />}
        {both && <Note n={n} x={490} tall={["Venus is really a planet.", "This January, look east before sunrise."]}>Venus is really a planet. This January, look east before sunrise.</Note>}
      </g>
    );
  },
};

// ---------- 3. the road sleeps
const awake: Scene = {
  id: "awake", bg: NIGHT[0], steps: ["At night, the whole road sleeps.", "You don’t."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1390 : 742, lit = b ? go(bt, 0.1, 1) : 0, cx = tall ? 450 : 800;
    const all = [3, 7, 1, 10, 5, 8, 14, 12], rows: [number, number, number, number][] = tall ? [[70, 200, 420, 1], [840, 190, 500, 2]] : [[70, 210, 330, 1], [282, 180, 440, 2], [1322, 190, 390, 3], [1530, 210, 300, 4]];
    return (
      <g>
        <Sky x={cx} y={base} colors={NIGHT} r0={420} step={260} /><Field t={t} tall={tall} n={90} h={tall ? 1000 : 560} />
        <Roofs c="#0c2438" y={base - 30} seed={3} />
        {b === 1 && [3, 2, 1, 0].map((i) => <ellipse key={i} cx={cx} cy={base - 180} rx={(430 + i * 95) * lit} ry={(330 + i * 70) * lit} fill="#ffd877" opacity={0.045} />)}
        {rows.map(([x, w, h, s], i) => <G key={i} x={x} y={base}><Flats c="#153a56" w={w} h={h} seed={s} lamps={all.filter((_, j) => b === 0 && t < STILL ? t < 0.9 + ((j * 5 + i * 3) % 9) * 0.38 : j === 0 && b === 0)} /></G>)}
        <G x={cx} y={base} s={tall ? 0.84 : 0.86}><Building lit={lit} day={0} sign={b ? 1 : 0.5} /></G>
        <Ground y={base} />
        {(tall ? [150, 750] : [330, 1290]).map((x) => <G key={x} x={x} y={base + 10}><Lamp /></G>)}
        <G x={tall ? 640 : 1090} y={base + (tall ? 116 : 104)} s={tall ? 1 : 0.92}><path d="M-88 -26Q-70 -70 -10 -64Q40 -66 74 -30Q92 -14 78 -6H-78Q-96 -8 -88 -26Z" fill="#8f5534" /><path d="M66 -34q20 -26 34 -8q6 20 -18 22Z" fill="#8f5534" /><Pen d="M80 -22q5 4 9 0" w={3} /><Pen d="M-86 -14Q-116 -20 -104 -44" c="#8f5534" w={10} />{[0, 1, 2].map((i) => <Words key={i} x={96 + i * 24} y={-64 - i * 30 + sway(t, 2.4, 6, i)} size={24 + i * 7} c={C.glass2} o={0.9 - i * 0.18}>z</Words>)}</G>
        {b === 1 && <G x={cx} y={(tall ? 700 : 176)} o={go(bt, 0.5)}><Star t={t} s={tall ? 1.3 : 0.76} glow={4} /></G>}
        {b === 0 ? <Title n={n} lines={["At night, the whole road sleeps."]} tall={["At night, the", "whole road", "sleeps."]} /> : <Title n={n} lines={["You don’t."]} size={92} ts={110} tall={["You don’t."]} ty={240} />}
        {b === 1 && <Note n={n} tall={["Google Maps shows you as open 24 hours."]}>Google Maps shows you as open 24 hours.</Note>}
      </g>
    );
  },
};

// ---------- 4. four timings. Read on each page on 31 December 2026
export const pie = (r: number, h0: number, h1: number) => { const p = (h: number) => { const a = (h / 24) * Math.PI * 2; return `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; }; return h1 - h0 >= 23.99 ? `M0 ${-r}A${r} ${r} 0 1 1 -0.1 ${-r}Z` : `M0 0L${p(h0)}A${r} ${r} 0 ${h1 - h0 > 12 ? 1 : 0} 1 ${p(h1)}Z`; };
export const ringArc = (r: number, h0: number, h1: number) => { const p = (h: number) => { const a = (h / 24) * Math.PI * 2; return `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; }; const z = Math.min(h1, h0 + 23.98); return `M${p(h0)}A${r} ${r} 0 ${z - h0 > 12 ? 1 : 0} 1 ${p(z)}`; };
/** A round day: midnight on top, noon at the bottom. The lit part is when the page says you're open. */
export function Day({ from, to, k = 1, big, small, r = 140 }: { from: number; to: number; k?: number; big: string; small?: string; r?: number }) {
  return <g><circle r={r + 12} fill="#1d4f72" /><circle r={r} fill={C.night0} /><path d={pie(r - 6, from, from + Math.max(0.01, (to - from) * k))} fill={C.star} />{Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <circle key={i} cx={Math.sin(a) * (r - 20)} cy={-Math.cos(a) * (r - 20)} r={i % 6 ? 2.6 : 5.5} fill={i % 6 ? "#7fa2b6" : C.coral} />; })}<circle r={r * 0.62} fill={C.paper} /><Words x={0} y={small ? 8 : 18} size={big.length > 6 ? 46 : 50} a="middle" c={C.ink}>{big}</Words>{small && <Words x={0} y={42} size={21} font={SANS} w={700} a="middle" c={C.rose}>{small}</Words>}</g>;
}
const four = [{ from: 0, to: 24, big: "24", small: "hours", who: ["Google Maps"] }, { from: 9, to: 17, big: "9 to 5", who: ["Practo,", "one page"] }, { from: 11, to: 17, big: "11 to 5", who: ["Practo,", "another page"] }, { from: 8, to: 20, big: "8 to 8", small: "Sunday shut", who: ["PrognoHealth"] }];
const clocks: Scene = {
  id: "clocks", bg: C.night, steps: ["But online, you have four timings.", "Which one is right?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1590 : 880;
    return (
      <g>
        <Sky x={tall ? 450 : 800} y={tall ? 800 : 380} colors={NIGHT} r0={420} step={240} /><Field t={t} tall={tall} n={70} h={tall ? 1500 : 700} />
        {four.map((q, i) => { const x = tall ? 240 + (i % 2) * 420 : 250 + i * 367, y = tall ? 540 + Math.floor(i / 2) * 440 : mix(430, 340, b ? go(bt, 0) : 0); return <G key={i} x={x} y={y} s={pop(t, 0.3 + i * 0.35) * (tall ? 1.12 : 1)} r={b ? sway(t, 3, 1.6, i * 2) : 0}><Pen d={`M0 -150V${tall ? -220 : -3000}`} c="#1d4f72" w={5} o={tall ? 0 : 1} /><Day {...q} k={go(t, 0.8 + i * 0.35, 0.9)} /><Label y={196} size={30}>{q.who}</Label></G>; })}
        <Ground y={base} c={C.night2} line="#1d4f72" />
        {b === 1 && <G x={tall ? 450 : 800} y={base + 14 + (1 - go(bt, 0.1)) * 300} s={tall ? 1 : 0.86}><G x={-70}><Woman mouth="o" look={-0.7} l={[[-58, -190], [-30, -236]]} /></G><G x={70}><Man mouth="flat" look={0.8} top={C.mint} r={[[60, -214], [40, -270 + sway(t, 1.5, 4)]]} /></G><G x={0} y={6}><Kid hair="bob" wear="frock" top={C.star} mouth="flat" /></G>
          {[[-230, -120], [-180, -250], [235, -120], [190, -250]].map(([x, y], i) => <G key={i} x={x} y={y + sway(t, 2.6, 7, i)} s={pop(bt, 0.6 + i * 0.15)}><Words x={0} y={0} size={72} a="middle" c={C.star}>?</Words></G>)}</G>}
        {b === 0 ? <Title n={n} lines={["But online, you have four timings."]} tall={["But online, you", "have four timings."]} y={120} size={66} ty={170} /> : <Title n={n} lines={["Which one is right?"]} tall={["Which one", "is right?"]} y={120} size={66} ty={170} />}
        <Note n={n} tall={["Read on 31 December. Others run these pages.", "Please correct us."]} ty={1680} o={b && !tall ? 0 : 0.85}>Read on 31 December. Other companies run some of these pages, so please correct us.</Note>
      </g>
    );
  },
};

// ---------- 5. the wedding card
const flower = (c: string) => <g>{[0, 60, 120, 180, 240, 300].map((a) => <G key={a} r={a}><ellipse cx={0} cy={-11} rx={7} ry={11} fill={c} /></G>)}<circle r={6} fill={C.coral} /></g>;
const Card = ({ t, k = 1 }: { t: number; k?: number }) => <g><rect x={-222} y={-292} width={456} height={596} rx={10} fill={C.night0} opacity={0.35} /><rect x={-232} y={-302} width={464} height={604} rx={10} fill={C.rose} /><rect x={-212} y={-282} width={424} height={564} rx={6} fill={C.paper} /><rect x={-200} y={-270} width={400} height={540} rx={4} fill="none" stroke={C.star} strokeWidth={4} />
  {[-160, -96, -32, 32, 96, 160].map((x, i) => <G key={x} x={x} y={-250 + Math.sin(((x + 160) / 320) * Math.PI) * 34} s={1.2} r={sway(t, 4, 5, i)}>{flower(C.star)}</G>)}
  <Words x={0} y={-140} size={54} a="middle" c={C.rose}>Shubh Vivah</Words><Label y={-96} size={26} c={C.ink} w={500}>You are invited at</Label>
  {["any time, day or night", "9 to 5", "11 to 5", "8 to 8, not Sunday"].map((x, i) => <G key={i} y={-26 + i * 72} o={go(t, 0.7 + i * 0.4) * k}><rect x={-170} y={-36} width={340} height={54} rx={27} fill={i % 2 ? "#fbe3d2" : "#ffeeb0"} /><Label y={1} size={29} c={C.ink}>{x}</Label></G>)}</g>;
const chair = <g><rect x={-26} y={-96} width={52} height={52} rx={8} fill={C.rose} /><rect x={-28} y={-48} width={56} height={12} rx={4} fill="#8e3b46" /><path d="M-24 -36V0M24 -36V0" stroke="#8e3b46" strokeWidth={7} /></g>;
const shaadi: Scene = {
  id: "card", bg: C.green2, steps: ["Imagine a wedding card with four timings.", "When would you go?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1500 : 800, m = b ? smooth(bt, 0, 1) : 0;
    const lights = (y: number, x0: number, w: number) => <g><Pen d={`M${x0} ${y}Q${x0 + w / 4} ${y + 90} ${x0 + w / 2} ${y}T${x0 + w} ${y}`} c="#0a4a42" w={4} />{Array.from({ length: 15 }, (_, i) => { const q = i / 14, x = x0 + w * q, p = (q * 2) % 1; return <circle key={i} cx={x} cy={y + Math.sin(p * Math.PI) * (q < 0.5 ? 46 : -46) * (q < 0.5 ? 1 : 1)} r={8} fill={i % 2 ? C.star : C.coral} opacity={0.85 + sway(t, 1.2, 0.15, i)} />; })}</g>;
    return (
      <g>
        <Sky x={tall ? 450 : 1100} y={tall ? 860 : 500} colors={["#0f6b58", "#14806a", "#1b957b", "#37ab8f"]} r0={300} step={210} />
        <rect x={-3000} y={base} width={9000} height={4000} fill="#0a4a42" />
        <G x={tall ? 450 + m * 0 : mix(1130, 400, m)} y={tall ? mix(850, 760, m) : 510} r={(1 - go(t, 0.1)) * 14 + mix(2, -4, m)} s={go(t, 0.05, 0.8) * (tall ? mix(1.18, 0.86, m) : mix(0.98, 0.86, m))}><Card t={t >= STILL ? STILL : t} /></G>
        {b === 0 && <><G x={tall ? 260 : 330} y={base + (tall ? 90 : 60)} s={tall ? 1 : 1.42}><Woman top={C.star} trim={C.rose} low={C.rose} look={0.8} mouth="smile" r={[[58, -196], [52, -238 + sway(t, 1.8, 4)]]} /></G><G x={tall ? 640 : 560} y={base + (tall ? 90 : 60)} s={tall ? 1 : 1.42}><Man look={tall ? -0.6 : 0.8} top={C.coral} trim={C.paper} mouth="flat" /></G></>}
        {b === 1 && <G x={tall ? 450 : 1130} y={base} s={tall ? 1 : 1.12} o={go(bt, 0.3)}>
          <path d="M-370 -372Q-185 -470 0 -372Q185 -470 370 -372V-330Q185 -400 0 -330Q-185 -400 -370 -330Z" fill={C.coral} /><path d="M-370 -340V0M370 -340V0" stroke={C.star} strokeWidth={14} />{lights(-318, -366, 732)}
          {[0, 1].map((r) => [-3, -2, -1, 1, 2, 3].map((c) => <G key={r + "" + c} x={c * 96 + (r ? 14 : 0)} y={-30 + r * 56} s={0.95 + r * 0.1}>{chair}</G>))}
          <G x={0} y={70} s={0.98}><Man top={C.star} trim={C.rose} low={C.ink} tash mouth="flat" look={sway(t, 3, 1) || 0.7} r={[[54, -200], [18, -214]]} l={[[-56, -196], [-30, -168]]} front={<G x={-34} y={-166} r={-6}><rect x={-34} y={-30} width={68} height={56} rx={5} fill={C.glass} /><path d="M-6 -30H6V26H-6ZM-34 -8H34V2H-34Z" fill={C.paper} /><circle cy={-34} cx={-10} r={10} fill={C.paper} /><circle cy={-34} cx={10} r={10} fill={C.paper} /></G>} /></G></G>}
        {b === 0 ? <Title n={n} lines={["Imagine a wedding card", "with four timings."]} tall={["Imagine a", "wedding card with", "four timings."]} ty={170} ts={72} /> : <Title n={n} lines={["When would you go?"]} tall={["When would", "you go?"]} />}
      </g>
    );
  },
};

// ---------- 6. one day, two rings
export function Rings({ t, k = 1, dash, s = 1, words = true }: { t: number; k?: number; dash?: boolean; s?: number; words?: boolean }) {
  return <G s={s}><circle r={262} fill={C.night0} />
    <circle r={218} fill="none" stroke="#1a4d70" strokeWidth={60} /><circle r={142} fill="none" stroke="#1a4d70" strokeWidth={60} />
    {dash ? <><circle r={218} fill="none" stroke={C.star} strokeWidth={5} strokeDasharray="14 16" /><circle r={142} fill="none" stroke={C.glass2} strokeWidth={5} strokeDasharray="14 16" /></> : <><path d={ringArc(218, 0, Math.max(0.02, 24 * k))} fill="none" stroke={C.star} strokeWidth={56} /><path d={ringArc(142, 10, 10 + Math.max(0.02, 7 * k))} fill="none" stroke={C.glass2} strokeWidth={56} strokeLinecap="round" /></>}
    <circle r={104} fill={C.paper} />{[[0, "night"], [180, "noon"]].map(([a, w]) => <Label key={w as string} y={a ? 78 : -62} size={22} c={C.ink}>{w as string}</Label>)}
    <G r={sway(t, 9, 8) + 40}><path d="M0 12L-7 0L0 -58L7 0Z" fill={C.coral} /></G><circle r={9} fill={C.ink} />{words && null}</G>;
}
const rings: Scene = {
  id: "rings", bg: C.night2, steps: ["Perhaps more than one is right.", "One clock. You fill it in."],
  draw: (n) => {
    const { t, b, bt, tall } = n, c = tall ? { x: 450, y: 800, s: 1.3 } : { x: b ? 940 : 800, y: 500, s: 1.18 }, base = tall ? 1590 : 850;
    const tags: [string, string, number, number][] = tall ? [["Emergency", C.star, 110, 1206], ["OPD", C.glass2, 560, 1206]] : [["Emergency", C.star, b ? 1290 : 1160, 380], ["OPD", C.glass2, b ? 1290 : 1160, 500]];
    return (
      <g>
        <Sky x={c.x} y={c.y} colors={["#0f3049", "#123c5b", "#17496c", "#1c5880"]} r0={360} step={190} /><Field t={t} tall={tall} n={50} h={tall ? 1500 : 700} o={0.7} />
        <G x={c.x} y={c.y} s={go(t, 0, 0.7)}><Rings t={t} dash={b === 0} s={c.s} k={b ? go(bt, 0.5, 1.6) : 1} /></G>
        {tags.map(([w, col, x, y], i) => <G key={w} x={x} y={y} o={go(t, 0.6 + i * 0.3)}><circle cx={16} cy={-11} r={16} fill={b ? col : "none"} stroke={col} strokeWidth={5} strokeDasharray={b ? undefined : "7 7"} /><Label x={46} size={38} a="start">{w}</Label><Label x={46} y={36} size={25} a="start" w={500} c="#b9d3e2">{i ? "part of the day?" : "day and night?"}</Label></G>)}
        {b === 1 && <G x={tall ? 420 : 330} y={tall ? 1586 : base + 40} s={tall ? 0.94 : 1.7}><Doc look={0.8} hair="bun" r={[[64, -212], [tall ? 104 : 112, -252 + sway(t, 1.2, 7)]]} /><G x={tall ? 106 : 114} y={-262 + sway(t, 1.2, 7)} r={42}><path d="M-6 -60H6V14L0 30L-6 14Z" fill={C.star} /><path d="M-6 14H6L0 30Z" fill={C.ink} /></G></G>}
        {b === 0 ? <Title n={n} lines={["Perhaps more than one is right."]} tall={["Perhaps more than", "one is right."]} y={120} /> : <Title n={n} lines={["One clock. You fill it in."]} tall={["One clock.", "You fill it in."]} y={120} />}
        <Note n={n} x={b ? 700 : 112} tall={["Our drawing. Only you know the real hours."]}>Our drawing. Only you know the real hours.</Note>
      </g>
    );
  },
};

// ---------- 7. the seven stars: Saptarishi, placed from their real positions
const SEVEN: [number, number][] = [[-437, 160], [-290, 3], [-165, -28], [-14, -56], [76, 36], [272, -39], [227, -189]];
export const spin = ([x, y]: [number, number], a: number): [number, number] => { const q = (a * Math.PI) / 180; return [x * Math.cos(q) - y * Math.sin(q), x * Math.sin(q) + y * Math.cos(q)]; };
export const seven = (cx: number, cy: number, s: number, a = 0): [number, number][] => SEVEN.map((p) => { const [x, y] = spin(p, a); return [cx + x * s, cy + y * s]; });
const LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]];
export const Links = ({ p, k = 1, c = "#7fb6d3", w = 4, o = 0.8, only }: { p: [number, number][]; k?: number; c?: string; w?: number; o?: number; only?: number }) => <g opacity={o}>{LINKS.map(([a, z], i) => { const q = clamp(k * LINKS.length - i); return q <= 0 || (only !== undefined && i >= only) ? null : <path key={i} d={`M${p[a][0]} ${p[a][1]}L${mix(p[a][0], p[z][0], q)} ${mix(p[a][1], p[z][1], q)}`} stroke={c} strokeWidth={w} strokeDasharray="3 13" strokeLinecap="round" />; })}</g>;
const dadi: Scene = {
  id: "saptarishi", bg: NIGHT[0], steps: ["Dadi knew a trick. Find the seven stars.", "They point the way."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1500 : 800, cfg: [number, number, number, number] = tall ? [450, 1010, 0.74, 20] : [390, 560, 0.62, 62], p = seven(...cfg), [px, py] = spin([2, -939], cfg[3]), pole: [number, number] = [cfg[0] + px * cfg[2], cfg[1] + py * cfg[2]];
    const k = b ? go(bt, 0.2, 1.4) : 0, d = p[6];
    return (
      <g>
        <Sky x={tall ? 650 : 1100} y={base} colors={NIGHT} r0={420} step={260} /><Field t={t} tall={tall} n={100} h={tall ? 1300 : 700} />
        <Links p={p} k={go(t, 1.2, 1.8)} />{p.map(([x, y], i) => <G key={i} x={x} y={y}><Star t={t} s={0.44 * pop(t, 0.3 + i * 0.16)} glow={2} /></G>)}
        {b === 1 && <><path d={`M${d[0]} ${d[1]}L${mix(d[0], pole[0], k)} ${mix(d[1], pole[1], k)}`} stroke={C.star} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" /><G x={pole[0]} y={pole[1]}><Star t={t} s={0.8 * pop(bt, 1.2)} c="#ffffff" gc="#ffffff" glow={3} /></G><Label x={pole[0] + (tall ? -86 : 88)} y={pole[1] + 10} size={30} a={tall ? "end" : "start"} o={go(bt, 1.6)}>{tall ? ["Dhruv,", "the North Star"] : "Dhruv, the North Star"}</Label></>}
        <rect x={tall ? -400 : 760} y={base} width={3000} height={3000} fill={C.night2} /><rect x={tall ? -400 : 760} y={base - 16} width={3000} height={24} fill="#1d4f72" />
        <G x={tall ? 560 : 1180} y={base - 6} s={tall ? 1 : 1.1}><path d="M-250 -64H250" stroke="#8f5534" strokeWidth={16} strokeLinecap="round" /><path d="M-232 -64V0M232 -64V0" stroke="#8f5534" strokeWidth={14} /><path d="M-240 -72H240V-60H-240Z" fill={C.sand} />
          <G x={-60} y={-70}><path d="M-92 -10Q-88 -92 -40 -104H46Q88 -84 92 -10Z" fill={C.green} /><path d="M-92 -10Q-91 -30 -86 -44H88Q91 -26 92 -10Z" fill={C.sand} /><rect x={-10} y={-216} width={20} height={26} fill={C.s2} /><path d="M-46 -196H46L58 -92L0 -66L-58 -92Z" fill={C.sand} stroke={C.sand} strokeWidth={8} strokeLinejoin="round" /><path d="M8 -196H46L58 -92L22 -76Z" fill={C.ink} opacity={0.12} /><g fill="none" strokeLinecap="round"><path d={`M-36 -180L-84 -206L${-116} ${-262 + sway(t, 2.2, 5)}`} stroke={C.green2} strokeWidth={18} strokeLinejoin="round" /></g><circle cx={-116} cy={-264 + sway(t, 2.2, 5)} r={11} fill={C.s2} /></G><G x={-60} y={-312}><G r={-8}><DadiHead /></G></G>
          <G x={120} y={-66}><path d="M-46 0Q-44 -46 -16 -52H18Q46 -44 48 0Z" fill="#33566b" /><path d="M-26 -118H26L32 -40H-32Z" fill={C.coral} stroke={C.coral} strokeWidth={8} strokeLinejoin="round" /><rect x={-8} y={-136} width={16} height={18} fill={C.s2} /><G y={-162} r={-10} s={0.92}><KidHead /></G></G></G>
        {b === 0 ? <Title n={n} lines={["Dadi knew a trick.", "Find the seven stars."]} tall={["Dadi knew a trick.", "Find the", "seven stars."]} ty={170} ts={72} /> : <Title n={n} lines={["They point the way."]} tall={["They point", "the way."]} ty={170} ts={72} />}
        <Note n={n} y={874} x={tall ? 64 : 112} tall={["Saptarishi, drawn from their real positions."]}>Saptarishi, drawn from their real positions.</Note>
      </g>
    );
  },
};
import { Head } from "../kit/people";
const DadiHead = () => <Head hair="bun" hc={C.old} glasses skin={C.s2} look={-0.9} />;
const KidHead = () => <Head hair="short" skin={C.s2} look={-0.9} mouth="big" />;

// ---------- 8. seven facts
export const FACTS: [string, string][] = [["name", "Name"], ["place", "Place"], ["hours", "Hours"], ["phone", "Phone number"], ["wards", "Departments"], ["doctors", "Doctors"], ["charges", "Charges"]];
export const FactStar = ({ id, on, s = 1, t = STILL }: { id: string; on: number; s?: number; t?: number }) => <G s={s}>{on > 0.02 && <G o={on}>{[0, 1, 2].map((i) => <circle key={i} r={(112 - i * 20) * (1 + sway(t, 3, 0.03, i))} fill={C.star} opacity={0.07 + i * 0.03} />)}<G s={1.02}><path d={"M0 -84C8 -58 20 -50 44 -44C50 -20 58 -8 84 0C58 8 50 20 44 44C20 50 8 58 0 84C-8 58 -20 50 -44 44C-50 20 -58 8 -84 0C-58 -8 -50 -20 -44 -44C-20 -50 -8 -58 0 -84Z"} fill={C.star} /></G></G>}{on < 0.98 && <G o={1 - on}><circle r={47} fill="#0d2a43" stroke="#5d8199" strokeWidth={5} strokeDasharray="10 10" /></G>}<circle r={42} fill={blend("#7f9db0", C.star2, on)} /><G s={0.82}>{icons[id]}</G></G>;
const facts: Scene = {
  id: "seven", bg: NIGHT[0], steps: ["Seven facts do the same job.", "On Google today, three shine."],
  draw: (n) => {
    const { t, b, bt, tall } = n, p = tall ? seven(424, 1070, 1.36, 90) : seven(890, 520, 1.32), fs = tall ? 1.08 : 1.04;
    const side = tall ? ["r", "r", "r", "r", "l", "l", "u"] : ["r", "d", "d", "u", "d", "d", "u"];
    return (
      <g>
        <Sky x={tall ? 450 : 800} y={tall ? 1000 : 560} colors={NIGHT} r0={420} step={260} /><Field t={t} tall={tall} n={80} h={tall ? 1600 : 860} />
        <Links p={p} k={go(t, 0.3, 1.6)} w={5} o={b ? 0.35 : 0.8} />{b === 1 && <Links p={p} only={2} c={C.star} w={6} o={go(bt, 0.3)} />}
        {FACTS.map(([id, w], i) => { const on = b ? (i < 3 ? 1 : 1 - go(bt, 0.1 + (i - 3) * 0.15, 0.5)) : go(t, 0.4 + i * 0.2, 0.6), flick = i === 2 && b && t < STILL ? 0.72 + 0.28 * Math.sin(t * 9) * Math.sin(t * 2.3) : 1, q = side[i], [x, y] = p[i]; return <G key={id} x={x} y={y}><FactStar id={id} on={on * (b && i === 2 ? flick : 1)} s={fs * pop(t, 0.2 + i * 0.2)} t={t} /><Label x={q === "r" ? 98 : q === "l" ? -98 : 0} y={q === "d" ? 116 : q === "u" ? -86 : 12} a={q === "r" ? "start" : q === "l" ? "end" : "middle"} size={tall ? 34 : 31} c={b && i > 2 ? "#8fb0c4" : C.paper} o={go(t, 0.5 + i * 0.2)}>{w}</Label></G>; })}
        {b === 0 ? <Title n={n} lines={["Seven facts do the same job."]} tall={["Seven facts do", "the same job."]} y={120} /> : <Title n={n} lines={["On Google today, three shine."]} tall={["On Google today,", "three shine."]} y={120} />}
        {b === 1 && <Note n={n} tall={["Your Google Maps page, 31 December."]}>Your Google Maps page, 31 December.</Note>}
      </g>
    );
  },
};
export const partA: Scene[] = [cover, two, awake, clocks, shaadi, rings, dadi, facts];
export type { ReactNode }; void [wave, HEAD, Dark];
