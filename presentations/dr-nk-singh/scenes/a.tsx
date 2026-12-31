import type { ReactNode } from "react";
import { C, Cut, G, HAND, Pen, Words } from "../kit/paper";
import { Adult, Head } from "../kit/people";
import type { Look } from "../kit/people";
import { Calendar, Car, Clinic, Cloud, Cross, Fill, Moon, NightTag, Pea, Phone, Say, Scooter, ScooterBack, Skyline, SlipBack, SlipFront, Sun, Tree, Tube, Voice, blend } from "../kit/things";
import { STILL, blob, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now, Scene } from "./types";
import { Logo } from "../kit/logo";

/** The one sentence of a scene. It rises into place. */
export function Title({ n, lines, tall, x = 110, y = 140, size = 74, a = "start", c = C.ink, at = 0.15, ty = 200, ts = 78, ta = "start", tx }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; at?: number; ty?: number; ts?: number; ta?: "start" | "middle"; tx?: number }) {
  const k = go(n.bt, at, 0.8);
  return <G y={(1 - k) * 26} o={k}><Words x={n.tall ? tx ?? (ta === "middle" ? 450 : 64) : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={n.tall ? ta : a} c={c} lh={1.06}>{n.tall ? tall ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, c = C.ink, o = 0.78, x = 112, y = 866, a = "start", ty = 1640, tall, wide }: { n: Now; children: string; c?: string; o?: number; x?: number; y?: number; a?: "start" | "middle" | "end"; ty?: number; tall?: string[]; wide?: string[] }) =>
  <Words x={n.tall ? 64 : x} y={n.tall ? ty : y} size={n.tall ? 28 : 22} w={500} a={n.tall ? "start" : a} c={c} o={o * go(n.t, 0.8)} lh={1.25}>{n.tall && tall ? tall : !n.tall && wide ? wide : children}</Words>;
/** The doctor. A drawn figure, not a likeness. */
export const Doc = (k: Partial<Look>) => <Adult top={C.sky} low={C.ink} trim={C.white} wear="shirt" hair="short" skin={C.skin1} coat {...k} />;
/** The person from Saath: marigold kurta, always with a pencil or scissors. */
export const Us = (k: Partial<Look>) => <Adult top={C.gold} low={C.ink} trim={C.brick} wear="kurti" hair="plait" skin={C.skin3} {...k} />;
export const roadY = "M-3000 0H5000V3000H-3000Z";
export const Road = ({ y, h = 150, t = 0, verge = C.leaf }: { y: number; h?: number; t?: number; verge?: string }) => <G y={y}><path d={roadY} fill={verge} /><rect x={-3000} y={0} width={8000} height={h} fill={C.road} />{Array.from({ length: 44 }, (_, i) => <rect key={i} x={-2600 + i * 150 + (t >= STILL ? 0 : 0)} y={h / 2 - 4} width={76} height={8} rx={3} fill={C.sun} opacity={0.85} />)}</G>;

// ---------- 1. cover
const cover: Scene = {
  id: "parcha", bg: C.gold, steps: ["The other side of the parcha."],
  draw: (n) => {
    const { t, tall } = n, ride = go(t, 0.2, 2.6), turn = smooth(t, 1.5, 1.1), sx = Math.cos(turn * Math.PI), base = tall ? 1380 : 720;
    const s = tall ? { x: 590, y: 850, k: 1.0 } : { x: 1130, y: 380, k: 1.02 };
    return (
      <g>
        <Fill c={C.gold} /><G x={tall ? 450 : 1180} y={tall ? 940 : 430}><Sun s={tall ? 3.1 : 2.7} c={C.sun} o={0.4} /></G>
        <G y={base}><Skyline c="#f2984a" /></G><G x={tall ? 60 : 60} y={base}><Tree c={C.leaf} /></G><G x={tall ? 840 : 1540} y={base}><Tree c={C.leaf} /></G>
        <Road y={base} h={tall ? 190 : 170} />
        <G x={mix(-300, tall ? 270 : 470, ride)} y={base + (tall ? 130 : 112) + sway(t, 0.7, 1.2)} s={tall ? 1.05 : 1}>
          <G x={-32} y={-6}><Adult top={C.brick} low={C.cream} trim={C.sun} hair="plait" skin={C.skin2} look={1} mouth="big" l={[[-44, -186], [-18, -160]]} r={[[70, -208], [98, -262 + sway(t, 1.7, 4)]]} /></G>
          <Scooter roll={t >= STILL ? 0 : ride * 900} /><Pen d="M66 -150L52 -186M38 -190H70" c={C.ink} w={8} />
        </G>
        {/* the slip, turning over in the morning air */}
        <G x={s.x} y={s.y + sway(t, 4, 9)} r={9 + sway(t, 5, 1.6)} s={s.k * go(t, 0.3, 0.9)}><G sx={Math.abs(sx) < 0.03 ? 0.03 : Math.abs(sx)}>
          {sx > 0 ? <SlipFront /> : <SlipBack><Pen d="M-130 -150C-60 -210 -20 -120 40 -165S130 -150 150 -190" c={C.gold} w={16} /><G x={-70} y={10} s={1.35}><path d={disc(0, 0, 44, 44, 12, 0.01)} fill={C.gold} /></G><G x={80} y={40} s={1.5}><path d="M6 -46A46 46 0 1 0 44 18A40 40 0 0 1 6 -46Z" fill={C.night} /></G><Pen d="M-150 170Q-80 120 -10 165T150 160" c={C.leaf} w={16} /><Pen d="M-150 216Q-80 170 -10 212T150 206" c={C.brick} w={16} /></SlipBack>}
        </G></G>
        <G o={go(t, 0.3)}><Logo x={tall ? 64 : 112} y={tall ? 84 : 66} w={150} /></G>
        <Title n={n} lines={["The other side", "of the parcha."]} tall={["The other side", "of the parcha."]} y={262} size={96} at={0.5} ty={300} ts={104} />
        <Words x={tall ? 66 : 114} y={tall ? 490 : 432} size={tall ? 36 : 30} w={700} c={C.ink} o={go(t, 1.4)}>A short story, for Dr. N. K. Singh</Words>
      </g>
    );
  },
};

// ---------- 2. his day
const day: Scene = {
  id: "day", bg: C.sky, steps: ["Morning at Minal Mall.", "Evening at Awadhpuri."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? smooth(bt, 0.1, 3) : 0, eve = clamp(k * 1.5 - 0.35), base = tall ? 1250 : 660;
    const sky = k < 0.55 ? blend("#9fd8ea", "#ffc27a", k / 0.55) : blend("#ffc27a", "#e9764a", (k - 0.55) / 0.45);
    const A = tall ? { x: 236, y: 800, s: 1.02 } : { x: 380, y: 0, s: 1.1 }, B = tall ? { x: 650, y: 0, s: 1.02 } : { x: 1220, y: 0, s: 1.1 };
    const sunP: P = tall ? [mix(690, 250, k), 520 + Math.sin(k * Math.PI) * -90 + k * 420] : [mix(800, 1480, k), 260 - Math.sin(k * Math.PI) * 60 + k * 250];
    const roll = t >= STILL ? 0 : k * 1500;
    return (
      <g>
        <Fill c={sky} /><G x={sunP[0]} y={sunP[1]}><Sun s={0.72} c={k > 0.6 ? "#ffcf66" : C.sun} o={0.35} /></G>
        <G x={(tall ? 300 : 620) + sway(t, 16, 30)} y={tall ? 560 : 250} s={1.1}><Cloud o={mix(0.85, 0.35, k)} /></G><G x={(tall ? 760 : 1130) + sway(t, 19, 34, 2)} y={tall ? 660 : 180} s={0.8}><Cloud o={mix(0.85, 0.35, k)} /></G>
        {tall && <><G y={800}><Skyline c={blend("#7fc3d8", "#d9643f", k)} /><path d={roadY} fill={blend("#8fcb9c", "#c98a52", k)} /></G>
          <path d="M-3000 850H640Q880 850 880 1090V1275Q880 1515 640 1515H-3000V1365H610Q730 1365 730 1250V1110Q730 1000 610 1000H-3000Z" fill={C.road} /><Pen d="M-3000 925H620Q805 925 805 1100V1265Q805 1440 620 1440H-3000" c={C.sun} w={8} o={0.8} /></>}
        {!tall && <G y={base}><Skyline c={blend("#7fc3d8", "#d9643f", k)} /></G>}
        {!tall && <Road y={base} h={168} verge={blend("#2f8f5b", "#7a5a3a", k)} />}
        <G x={A.x} y={tall ? A.y : base} s={A.s}><Clinic name="Minal Mall" time="10:30 to 12:30" trim={C.leaf} lit={0} /></G>
        {tall ? <G x={300} y={1345} s={1.02}><Clinic name="Awadhpuri" time="6 to 9" trim={C.brick} lit={eve} /></G> : <G x={B.x} y={base} s={B.s}><Clinic name="Awadhpuri" time="6 to 9" trim={C.brick} lit={eve} /></G>}
        {!tall && <><G x={86} y={base}><Tree /></G><G x={800} y={base} s={1.12}><Tree /></G><G x={1560} y={base}><Tree /></G></>}
        {tall ? (() => { const L = [610, 480, 850], total = L[0] + L[1] * 0.7 + 0, d = k * 1; const p: [number, number, number] = d < 0.35 ? [mix(470, 700, d / 0.35), 960, 1] : d < 0.7 ? [mix(700, 790, Math.sin(((d - 0.35) / 0.35) * Math.PI)), mix(960, 1475, (d - 0.35) / 0.35), d < 0.52 ? 1 : -1] : [mix(700, 610, (d - 0.7) / 0.3), 1475, -1]; void total; return <G x={p[0]} y={p[1]} sx={p[2]} s={0.9}><G x={24} y={-134} s={0.62}><Head hair="short" skin={C.skin1} look={1} /></G><Car roll={roll} /></G>; })()
          : <G x={mix(640, 960, k)} y={base + 128 + sway(t, 0.8, k > 0 && k < 1 ? 1.4 : 0)} s={1.05}><G x={24} y={-134} s={0.62}><Head hair="short" skin={C.skin1} look={1} /></G><Car roll={roll} /></G>}
        {b === 0 ? <Title n={n} lines={["Morning at Minal Mall."]} tall={["Morning at", "Minal Mall."]} /> : <Title n={n} lines={["Evening at Awadhpuri."]} tall={["Evening at", "Awadhpuri."]} at={0.6} />}
        <Note n={n} c={C.white} o={0.95} tall={["Timings from Google Maps, 30 December."]} ty={1640}>Timings from your Google Maps pages, 30 December. Please correct us.</Note>
      </g>
    );
  },
};

// ---------- 3. the question at his table
const topD = box(-420, 0, 840, 30, 8, 2), legD = cut([[-380, 28], [380, 28], [374, 172], [-374, 172]], 6, 2);
const ask: Scene = {
  id: "ask", bg: C.peach, steps: ["It starts with one question.", "And you explain. Patiently."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1370 : 636, cx = tall ? 450 : 800, s = tall ? 1.42 : 1.36;
    const bits: [ReactNode, string][] = [[<Pea key="p" />, "how much"], [<NightTag key="n" />, "when"], [<Calendar key="c" n="4" />, "how many weeks"]];
    return (
      <g>
        <Fill c={C.peach} /><rect x={-3000} y={base + 170} width={8000} height={4000} fill="#f0b877" />
        <G x={cx - (tall ? 235 : 330)} y={base + 190} s={s}><Adult top={C.leaf} low={C.sun} trim={C.sun} hair="plait" skin={C.skin2} look={0.8} mouth={b ? "smile" : "flat"} l={[[-52, -190], [-6, -196]]} r={[[56, -178], [80, -200]]} />{b === 0 && <><circle cx={66} cy={-190} r={5} fill={C.brick} /><circle cx={58} cy={-183} r={3} fill={C.brick} /></>}</G>
        <G x={cx + (tall ? 235 : 330)} y={base + 190} s={s}><Doc look={-0.8} mouth={b ? "big" : "smile"} l={b ? [[-60, -194], [-92, -224 + sway(t, 1.7, 6)]] : [[-52, -190], [-34, -160]]} r={[[52, -190], [34, -160]]} /></G>
        <G x={cx} y={base}><Cut d={legD} fill={C.wood2} /><Cut d={topD} fill={C.wood} sh={8} /><G x={mix(120, 110, 1)} y={-6} r={-4}><G sy={0.3} s={0.36}><SlipFront /></G></G></G>
        {b === 0 && <G x={tall ? 330 : 560} y={(tall ? 800 : 262) + sway(t, 4, 4)} s={pop(t, 0.7)}><Say w={tall ? 560 : 520} h={tall ? 190 : 150} tip={tall ? [-60, 210] : [-40, 110]}><Words x={0} y={24} size={tall ? 84 : 76} a="middle" font={HAND} w={700} c={C.brick}>Yeh kya hai?</Words></Say></G>}
        {b === 1 && <G x={tall ? 450 : 930} y={(tall ? 780 : 262) + sway(t, 4, 4)} s={pop(bt, 0.4)}><Say w={tall ? 790 : 690} h={tall ? 270 : 210} tip={tall ? [200, 226] : [200, 132]}>
          {bits.map(([d, w], i) => <G key={w} x={(i - 1) * (tall ? 250 : 218)} y={tall ? -22 : -18} s={pop(bt, 1 + i * 0.55)}><G s={tall ? 1 : 0.88}>{d}</G><Words x={0} y={tall ? 106 : 92} size={tall ? 30 : 25} w={700} a="middle" c={C.ink}>{w}</Words></G>)}
        </Say></G>}
        {b === 0 ? <Title n={n} lines={["It starts with one question."]} tall={["It starts with", "one question."]} y={128} /> : <Title n={n} lines={["And you explain. Patiently."]} tall={["And you explain.", "Patiently."]} y={128} />}
        {b === 1 && <Note n={n} tall={["“Explains clearly” comes up again and again", "in the Google reviews we read."]} ty={1636}>“Explains clearly” comes up again and again in the Google reviews we read.</Note>}
      </g>
    );
  },
};

// ---------- 4. the ride home
const ride: Scene = {
  id: "ride", bg: "#f7b26a", steps: ["On the way home, much of it falls off."],
  draw: (n) => {
    const { t, tall } = n, base = tall ? 1180 : 620, x = mix(tall ? -260 : -300, tall ? 600 : 1230, smooth(t, 0, 3.4)), sc = tall ? 1.25 : 1.3;
    const drops: [ReactNode, number, number][] = tall ? [[<NightTag key="a" />, 150, 0.9], [<Calendar key="b" n="4" />, 320, 1.6], [<Pea key="c" />, 60, 0.5]] : [[<Pea key="a" />, 200, 0.7], [<NightTag key="b" />, 480, 1.3], [<Calendar key="c" n="4" />, 770, 2]];
    return (
      <g>
        <Fill c="#f7b26a" /><G x={tall ? 640 : 1300} y={tall ? 720 : 400}><Sun s={1.3} c="#ffd98a" o={0.4} /></G><G y={base}><Skyline c="#d97f45" /></G>
        <Road y={base} h={tall ? 330 : 250} verge={C.moss} />
        {drops.map(([d, dx, at], i) => { const k = clamp((t - at) / 0.75), y0 = base - 150, y1 = base + (tall ? [250, 140, 120][i] : [150, 175, 145][i]); const hop = k >= 1 ? 0 : Math.sin(k * Math.PI) * 130; return k <= 0 ? null : <G key={i} x={dx + (1 - k) * 130} y={mix(y0, y1, k * k) - hop} r={(1 - k) * 200 + [-14, 10, 12][i]} s={tall ? 1.15 : 1.1}>{d}</G>; })}
        <G x={x} y={base + (tall ? 200 : 146) + sway(t, 0.6, t < 3.4 ? 2 : 0)} s={sc}>
          <G x={-32} y={-6}><Adult top={C.leaf} low={C.sun} trim={C.sun} hair="plait" skin={C.skin2} look={1} mouth="smile" l={[[-52, -186], [-30, -150]]} r={[[56, -196], [66, -184]]} /></G>
          <Scooter roll={t >= STILL ? 0 : t * 340} c={C.brick} /><Pen d="M66 -150L52 -186M38 -190H70" c={C.ink} w={8} />
          <G x={-92} y={-128} r={-8}><Cut d={cut([[-38, -44], [30, -44], [36, 34], [-42, 34]], 10)} fill={C.night} sh={3} /><Pen d="M-24 -44Q-4 -92 18 -44" c={C.night} w={6} /><G x={8} y={-48} r={14} s={0.11}><SlipFront /></G></G>
        </G>
        <Title n={n} lines={["On the way home,", "much of it falls off."]} tall={["On the way", "home, much of", "it falls off."]} />
        <Note n={n} c={C.white} o={0.95} tall={["Studies found that 40 to 80% of what doctors say", "is forgotten at once. (Kessels, 2003)"]} ty={1614}>Research puts it at 40 to 80%, forgotten at once. (Kessels, Journal of the Royal Society of Medicine, 2003)</Note>
      </g>
    );
  },
};

// ---------- 5. the slip, turned over
const cloth = Array.from({ length: 15 }, (_, i) => i);
const slip: Scene = {
  id: "slip", bg: C.brick, steps: ["This is what reaches home.", "The other side is empty."],
  draw: (n) => {
    const { t, b, bt, tall } = n, turn = b ? smooth(bt, 0.1, 0.9) : 0, sx = Math.cos(turn * Math.PI), c = tall ? { x: 450, y: 960, s: 1.5 } : { x: 1090, y: 462, s: 1.36 };
    return (
      <g>
        <Fill c={C.brick} />{cloth.map((i) => <g key={i}><rect x={-1200 + i * 280} y={-3000} width={120} height={8000} fill={C.cream} opacity={0.1} /><rect x={-3000} y={-1100 + i * 280} width={8000} height={120} fill={C.cream} opacity={0.1} /></g>)}
        <G x={c.x} y={c.y + (1 - go(t, 0.1)) * 500} r={4 - turn * 7} s={c.s}><G sx={Math.max(0.03, Math.abs(sx))}>{sx > 0 ? <SlipFront /> : <SlipBack />}</G></G>
        {/* tea and the tube, on the same table */}
        <G x={tall ? 130 : 640} y={tall ? 1500 : 560} s={pop(t, 0.5) * (tall ? 1.2 : 1.25)} r={-24}><Tube band={C.leaf} /></G>
        <G x={tall ? 770 : 390} y={tall ? 1520 : 660} s={tall ? 1.3 : 1.2}><path d={disc(0, 6, 112, 112, 14, 0.01)} fill="#1a1440" opacity={0.16} /><path d={disc(0, 0, 108, 108, 14, 0.01)} fill={C.cream} /><path d={disc(0, 0, 66, 66, 14, 0.01)} fill={C.sky} /><path d={disc(0, 0, 55, 55, 14, 0.01)} fill="#b56a35" /><path d={disc(-12 + sway(t, 5, 3), -14, 20, 12, 9, 0.04)} fill="#cf8a52" /><Pen d="M64 -14Q104 -18 98 10Q92 30 62 20" c={C.sky} w={13} /></G>
        {b === 0 ? <Title n={n} c={C.white} lines={["This is what", "reaches home."]} tall={["This is what", "reaches home."]} y={170} size={84} /> : <Title n={n} c={C.white} lines={["The other side", "is empty."]} tall={["The other side", "is empty."]} y={170} size={84} at={0.7} />}
        <Note n={n} c={C.white} o={0.85} tall={["Our drawing of a prescription slip, a parcha."]}>Our drawing of a prescription slip, a parcha.</Note>
      </g>
    );
  },
};

// ---------- 6. five hours, nineteen hours
const arc = (r: number, h0: number, h1: number) => { const p = (h: number): P => { const a = (h / 24) * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * r, Math.sin(a) * r]; }; const a = p(h0), z = p(h1); return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}A${r} ${r} 0 ${h1 - h0 > 12 ? 1 : 0} 1 ${z[0].toFixed(1)} ${z[1].toFixed(1)}`; };
const med = box(-170, -330, 340, 330, 4, 2), medB = box(-184, -352, 368, 76, 6, 2);
const clock: Scene = {
  id: "clock", bg: C.night, steps: ["Five hours a day, they can ask you.", "The other nineteen, they ask someone else."],
  draw: (n) => {
    const { t, b, bt, tall } = n, R = 214, c = tall ? { x: 450, y: 690, s: 1.16 } : { x: 380, y: 520, s: 1.1 }, dark = b ? go(bt, 0.1, 1.2) : 0;
    const base = tall ? 1590 : 830, off = [[12.5, 18], [21, 34.5]];
    const who = [{ x: tall ? 150 : 850, say: ["Meri cream", "lagao."], y: 0 }, { x: tall ? 450 : 1130, say: ["Yeh tube", "le jao."], y: 1 }, { x: tall ? 760 : 1410, say: ["Nimbu", "lagao!"], y: 0 }];
    return (
      <g>
        <Fill c={C.night} />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={((i * 397) % 2600) - 500} cy={((i * 211) % (tall ? 1400 : 780)) + 10} r={1.6 + (i % 3) * 0.8} fill="#fff" opacity={0.3 + sway(t, 3 + (i % 4), 0.2, i)} />)}
        <rect x={-3000} y={base} width={8000} height={4000} fill={C.night2} />
        <G {...c} s={c.s * go(t, 0, 0.8)}>
          <path d={disc(0, 0, R + 46, R + 46, 18, 0.006)} fill={C.night2} /><circle r={R} fill="none" stroke="#3a4287" strokeWidth={48} />
          <path d={arc(R, 10.5, 10.5 + 2 * go(t, 0.5, 0.7) + 0.001)} stroke={C.gold} strokeWidth={48} fill="none" /><path d={arc(R, 18, 18 + 3 * go(t, 1.1, 0.8) + 0.001)} stroke={C.dusk} strokeWidth={48} fill="none" />
          {b > 0 && off.map(([a, z], i) => <path key={i} d={arc(R, a + 0.25, a + 0.25 + Math.max(0.01, (z - a - 0.5) * dark))} stroke="#5d67b8" strokeWidth={20} fill="none" strokeLinecap="round" />)}
          {[[0, "12 am"], [6, "6 am"], [12, "12 pm"], [18, "6 pm"]].map(([h, l]) => { const a = ((h as number) / 24) * Math.PI * 2 - Math.PI / 2; return <Words key={l} x={Math.cos(a) * 146} y={Math.sin(a) * 158 + 7} size={20} w={700} a="middle" c="#aab1e6">{l as string}</Words>; })}
          <Words x={0} y={42} size={150} a="middle" c={b ? "#c3c9f5" : C.gold}>{b ? "19" : "5"}</Words><Words x={0} y={84} size={30} w={700} a="middle" c={C.white}>hours</Words>
        </G>
        {b === 0 && <>{(tall ? [[250, "Minal Mall", "10:30 to 12:30", C.gold], [650, "Awadhpuri", "6 to 9", C.dusk]] : [[840, "Minal Mall", "10:30 to 12:30", C.gold], [840, "Awadhpuri", "6 to 9", C.dusk]]).map(([x, a, z, col], i) => <G key={i} x={x as number} y={tall ? 1130 : 400 + i * 160} o={go(t, 0.7 + i * 0.6)}><G x={tall ? -150 : 0}><path d={disc(0, 0, 20)} fill={col as string} /><Words x={42} y={6} size={40}>{a as string}</Words><Words x={42} y={46} size={28} w={500} c="#c3c9f5">{z as string}</Words></G></G>)}
          <G x={tall ? 450 : 1330} y={base + 20} s={tall ? 1.12 : 1.5}><Doc look={tall ? 0 : -0.6} mouth="smile" r={[[58, -200], [70, -250 + sway(t, 1.6, 5)]]} /></G></>}
        {b === 1 && who.map((p, i) => <G key={i} x={p.x} y={base} s={pop(bt, 0.8 + i * 0.7) * (tall ? 1 : 1.08)}>
          {i === 0 && <G y={16}><Adult top={C.leaf} low={C.sun} trim={C.gold} hair="greybun" glasses bindi mouth="big" look={0.6} r={[[56, -196], [74, -238]]} /><G x={78} y={-262} s={0.6} r={10}><Tube band={C.gold} /></G></G>}
          {i === 1 && <G s={0.72}><Cut d={med} fill={C.cream} /><path d={box(-140, -250, 280, 130, 3)} fill={C.sky2} />{[0, 1, 2, 3, 4].map((q) => <path key={q} d={box(-124 + q * 52, -236, 36, 44, 3)} fill={[C.brick, C.leaf, C.gold, C.dusk, C.night][q]} />)}<defs><clipPath id="shop"><rect x={-150} y={-280} width={300} height={200} /></clipPath></defs><g clipPath="url(#shop)"><G y={130} s={1.15}><Adult top={C.sky} low={C.ink} trim={C.white} wear="shirt" hair="short" tash skin={C.skin2} mouth="smile" /></G></g><Cut d={box(-182, -112, 364, 112, 4, 2)} fill={C.wood} /><Cut d={medB} fill={C.leaf} /><Words x={0} y={-298} size={42} a="middle">Medical store</Words></G>}
          {i === 2 && <G y={-150}><Phone id="fw" w={176} h={300} bg="#d9f0dc"><Cut d={box(-66, -84, 120, 118, 10, 1)} fill={C.white} sh={2} /><path d={disc(-6, -36, 36, 32, 11, 0.02)} fill={C.gold} /><path d={disc(-6, -36, 26, 23, 11, 0.02)} fill="#ffe58a" /><Pen d="M-6 -56V-16M-26 -36H14M-20 -50L8 -22M8 -50L-20 -22" c={C.gold} w={3} /><Words x={-54} y={24} size={15} w={700} c={C.leaf}>Forwarded</Words><Cut d={box(-40, 54, 106, 34, 10, 1)} fill="#bfe6b0" sh={2} /></Phone></G>}
        </G>)}
        {b === 1 && who.map((p, i) => <G key={i} x={p.x + (i === 1 ? 0 : 0)} y={(base - (tall ? 412 : 442) - (i === 1 ? (tall ? 60 : 0) : 0)) + sway(t, 4, 4, i)} s={pop(bt, 1.2 + i * 0.7)}><Say w={tall ? 250 : 246} h={112} fill={i === 2 ? C.sun : C.white} tip={[0, 86]}><Words x={0} y={-6} size={34} a="middle" font={HAND} w={700} c={C.ink} lh={1.05}>{p.say}</Words></Say></G>)}
        {b === 0 ? <Title n={n} c={C.white} lines={["Five hours a day, they can ask you."]} tall={["Five hours a day,", "they can ask you."]} size={70} ty={170} ts={74} /> : <Title n={n} c={C.white} lines={["The other nineteen, they ask someone else."]} tall={["The other nineteen,", "they ask", "someone else."]} size={66} ty={140} ts={70} />}
      </g>
    );
  },
};
export const partA = [cover, day, ask, ride, slip, clock];
void [blob, line, Voice, Cross, Moon, ScooterBack, Tick0];
function Tick0() { return null; }
