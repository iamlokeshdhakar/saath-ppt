import { memo } from "react";
import { C, Cloud, Flower, G, Grass, Hin, Paint, Pen, SANS, Sun, Tree, Wall, Words } from "../kit/paint";

import { Adult, Kid } from "../kit/people";
import { Badge, Heart, Phone, Say, Wagon } from "../kit/things";
import { blob, box, clamp, go, line, mix, oval, poly, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Note, Title } from "./parts";
import type { Scene } from "./types";

// ---------- small pictures of true moments, about 100 high, centred
export const Diya = memo(function Diya({ f = 0 }: { f?: number }) { return <g><Paint d="M-44 8Q0 24 44 8Q36 48 0 50Q-36 48 -44 8Z" c={C.orange} w={5} /><Pen d="M-30 28Q0 40 30 28" w={4} c={C.red} /><G y={8} sy={1 + f}><Paint d="M0 -52Q22 -22 0 0Q-22 -22 0 -52Z" c={C.sun} w={5} /></G></g>; });
export const Bridge = memo(function Bridge({ w = 230, h = 150, k = 1 }: { w?: number; h?: number; k?: number }) {
  const stones: P[] = [[-80, 18], [-46, 2], [-10, -6], [28, -4], [62, 6], [94, 20]];
  return <g><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C.pale} /><rect x={-w / 2} y={-2} width={w} height={h / 2 + 2} fill={C.deep} /><Pen d={line([[-w / 2 + 6, 40], [-60, 34], [-20, 44], [30, 36], [w / 2 - 6, 46]])} c={C.white} w={5} k={k} /><Paint d={oval(-w / 2 + 40, -h / 2 + 34, 18)} c={C.sun} w={5} k={k} />{stones.map(([x, y], i) => <Paint key={i} d={blob([[x - 20, y], [x - 8, y - 14], [x + 14, y - 12], [x + 20, y + 4], [x, y + 12]])} c={i % 2 ? C.grey : C.wood} w={5} k={clamp(k * 6 - i)} />)}</g>;
});

// ---------- the giraffe that measures
const spots: P[] = [[-8, -150], [16, -196], [-10, -250], [14, -300], [-8, -356], [12, -408], [-6, -460], [10, -510]];
const Giraffe = memo(function Giraffe() {
  return (
    <g>
      {[-150, -96, 0, 34].map((x, i) => <g key={x}><Paint d={poly([[x - 13, -150], [x + 13, -150], [x + 10, 0], [x - 10, 0]], 4)} c={i % 2 ? "#e3a03a" : C.sun} /><Paint d={poly([[x - 13, -20], [x + 13, -20], [x + 15, 0], [x - 15, 0]], 3)} c={C.bark} w={5} /></g>)}
      <Paint d={blob([[-176, -190], [-130, -236], [-30, -236], [40, -260], [62, -190], [30, -136], [-70, -128], [-160, -140]])} c={C.sun} w={7} />
      <Paint d={poly([[-34, -200], [-24, -540], [26, -540], [52, -200]], 20)} c={C.sun} w={7} /><path d={box(-28, -240, 70, 56, 20)} fill={C.sun} />
      {spots.map(([x, y], i) => <path key={i} d={blob([[x - 14, y], [x - 4, y - 16], [x + 13, y - 8], [x + 12, y + 12], [x - 6, y + 14]])} fill={C.mane} />)}
      {[[-130, -196], [-84, -178], [-110, -156], [-40, -200], [10, -170]].map(([x, y]) => <path key={x} d={blob([[x - 18, y], [x - 4, y - 16], [x + 18, y - 6], [x + 12, y + 14], [x - 10, y + 14]])} fill={C.mane} />)}
      <Pen d="M-174 -186Q-206 -160 -198 -112" w={7} />
      {[-10, 14].map((x) => <g key={x}><Pen d={`M${x} -590L${x - 2} -626`} w={11} /><Pen d={`M${x} -590L${x - 2} -622`} w={5} c={C.sun} /><Paint d={oval(x - 2, -632, 9)} c={C.bark} w={4} /></g>)}
      <Paint d={blob([[-44, -588], [-68, -600], [-60, -576], [-38, -570]])} c={C.sun} w={5} />
      <Paint d={blob([[-42, -560], [-26, -600], [24, -602], [58, -580], [104, -556], [106, -528], [60, -514], [-20, -520]])} c={C.sun} w={7} /><Paint d={blob([[66, -574], [104, -558], [108, -528], [64, -516], [54, -544]])} c={C.muzzle} w={5} />
      <path d={oval(12, -570, 10, 12)} fill="#fff" stroke={C.ink} strokeWidth={4} /><path d={oval(15, -568, 5, 6)} fill={C.ink} /><path d={oval(92, -548, 3.5)} fill={C.ink} /><Pen d="M66 -530Q84 -522 102 -530" w={4} />
    </g>
  );
});
const measure: Scene = {
  id: "measure", bg: C.sky, steps: ["We measured your own page.", "Real days stand much taller."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1330 : 730, u = tall ? 7.4 : 6.3, gx = tall ? 250 : 420, k13 = go(t, 1, 0.9), k75 = b ? smooth(bt, 0.3, 1.5) : 0, px = tall ? 470 : 760, rx = tall ? 700 : 1130;
    const pics = [<g key="d"><rect x={-90} y={-70} width={180} height={140} fill={C.plum} /><G y={6}><Diya f={sway(t, 0.5, 0.08)} /></G></g>, <G key="b" s={0.8}><Bridge w={230} h={180} /></G>, <g key="t"><rect x={-90} y={-70} width={180} height={140} fill={C.sun} /><G y={64} s={0.36}><Adult wear="saree" top={C.cream} trim={C.red} low={C.cream} bindi mouth="big" /></G></g>];
    const H = 75 * u, each = H / 3;
    return (
      <g>
        <Wall /><Cloud x={tall ? 660 : 1350} y={tall ? 480 : 300} s={0.9} /><Tree x={tall ? 900 : 1540} y={y + 10} s={1.2} /><Grass y={y - 6} h={46} />
        <G x={gx} y={y} s={(80 * u) / 640}><Giraffe /></G>
        <Pen d={`M${gx + 90} ${y}V${y - 80 * u}`} w={8} c={C.white} />{Array.from({ length: 9 }, (_, i) => <g key={i}><Pen d={`M${gx + 90} ${y - i * 10 * u}h${i % 2 ? 18 : 32}`} w={6} c={C.white} />{i % 2 === 0 && i > 0 && <Words x={gx + 134} y={y - i * 10 * u + 10} size={28} c={C.white} ink={C.ink}>{String(i * 10)}</Words>}</g>)}
        <G x={px} y={y} o={go(t, 0.7)}><Paint d={box(-58, -13 * u * k13, 116, 13 * u * k13, 6)} c={C.white} w={6} />{k13 > 0.95 && <><Words x={0} y={-13 * u + 40} size={21} a="middle" c={C.red}>Greetings</Words><Words x={0} y={-13 * u + 68} size={20} a="middle" c={C.navy}>&amp; posters</Words></>}<Words x={0} y={-13 * u - 24} size={78} a="middle" c={C.sun} ink={C.ink} o={go(t, 1.6)}>13</Words></G>
        {b > 0 && <G x={rx} y={y}><clipPath id="grow"><rect x={-200} y={-H * k75 - 6} width={400} height={H * k75 + 10} /></clipPath><g clipPath="url(#grow)">{pics.map((p, i) => <G key={i} y={-each * (i + 0.5)} s={each / 160}><Paint d={box(-100, -80, 200, 160, 6)} c={C.wood} w={7} />{p}</G>)}</g><Words x={0} y={-H * k75 - 26} size={96} a="middle" c={C.sun} ink={C.ink} o={go(bt, 0.5)}>{String(Math.round(75 * k75))}</Words></G>}
        <G x={1400} y={y + 100} s={1.15} o={tall ? 0 : 1}><Kid hair="crop" card look={tall && b ? 1 : -0.8} up={b ? 1 : 0} mouth={b ? "big" : "smile"} r={b && tall ? [[62, -160], [96, -200]] : undefined} l={!b || !tall ? [[-62, -150], [-96, b ? -200 : -164]] : undefined} /></G>
        {b === 0 ? <Title n={n} lines={["We measured your own page."]} tall={["We measured", "your own page."]} /> : <Title n={n} at={0.3} lines={["Real days stand much taller."]} tall={["Real days stand", "much taller."]} />}
        <Note n={n} c={C.ink} x={740} y={824} lines={["Middle number of likes on your Instagram, 31 December 2026: 10 posters and greetings from 2025,", "and 13 real school days. Many real days were shared by a second account too, which adds likes."]} tall={["Middle number of likes on your Instagram, 31 Dec 2026:", "10 posters and greetings from 2025, and 13 real school days.", "Many were shared by a second account too, which adds likes."]} ty={1660} />
      </g>
    );
  },
};

// ---------- a wall can't teach alone
export const Teacher = (p: { l?: [P, P]; r?: [P, P]; look?: number; mouth?: "smile" | "big" | "o" | "flat"; up?: number }) => <Adult wear="saree" top={C.red} low={C.cream} trim={C.red} hair="bun" bindi {...p} />;
const point: Scene = {
  id: "point", bg: C.sky, steps: ["But a wall can’t teach alone.", "Someone has to point.", "A post can be that finger."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1360 : 770, k = b ? go(bt, 0.2, 0.7) : 0, wx = tall ? 450 : 800, wy = tall ? 940 : 640, home = b === 2 ? smooth(bt, 0, 0.9) : 0;
    const ring = b === 1 ? go(bt, 0.8, 0.7) : 0;
    return (
      <g>
        <Wall /><Sun x={tall ? 120 : 200} y={tall ? 520 : 300} s={0.8} /><Cloud x={tall ? 740 : 1360} y={tall ? 500 : 280} />
        <G o={1 - home}>
          <Flower x={tall ? 90 : 130} y={y} s={1.5} c={C.red} /><Flower x={tall ? 830 : 1500} y={y} s={1.6} c={C.orange} /><Grass y={y - 10} h={40} />
          <G x={wx} y={wy} s={tall ? 1.8 : 1.5}><Wagon n="7" word="SEVEN" c={C.deep} /></G>
          {ring > 0 && <Pen d={oval(wx, wy - (tall ? 351 : 292), tall ? 88 : 76)} c={C.sun} w={12} k={ring} />}
          <G x={tall ? 690 : 1130} y={y + (tall ? 200 : 62)} s={tall ? 1.35 : 1.4}><Kid hair="plaits" card look={b ? -1 : 1} up={b ? 1 : -0.4} mouth={b ? "big" : "flat"} l={b ? [[-58, -146], [-84, -184]] : undefined} /></G>
          {b >= 1 && <G x={mix(tall ? -260 : -240, tall ? 210 : 460, k)} y={y + (tall ? 200 : 62)} s={tall ? 1.28 : 1.22}><Teacher look={0.8} up={0.6} mouth="big" r={[[92, -262], [mix(110, 146, go(bt, 0.6)), mix(-240, -318, go(bt, 0.6))]]} />{(() => { const q = go(bt, 0.6), hx = mix(110, 146, q), hy = mix(-240, -318, q), ex = tall ? 146 : 226, ey = tall ? -470 : -420, d = `M${hx - (ex - hx) * 0.12} ${hy - (ey - hy) * 0.12}L${mix(hx + 90, ex, q)} ${mix(hy, ey, q)}`; return <><Pen d={d} w={13} /><Pen d={d} w={6} c={C.sun} /></>; })()}</G>}
        </G>
        {b === 2 && <g>
          <G o={home}><rect x={-2000} y={-2000} width={6000} height={6000} fill={C.cream} /><Paint d={box(tall ? -200 : -200, y + (tall ? 20 : -6), 2400, 900, 2)} c={C.wood} w={7} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <Pen key={i} d={`M${i * 260 - 60} ${y + 20}V${y + 900}`} c={C.bark} w={4} o={0.4} />)}</G>
          <G x={tall ? 450 : 800} y={mix(1500, tall ? 850 : 500, home)} s={tall ? 1.32 : 1.02}><Phone w={300} h={tall ? 470 : 440} bg={C.sky}><g><G y={90} s={1.05}><Wagon n="7" word="SEVEN" c={C.deep} /></G><Pen d={oval(0, -96, 52)} c={C.sun} w={9} k={go(bt, 1.2, 0.7)} />
            <G x={mix(150, 66, go(bt, 0.9))} y={mix(40, -66, go(bt, 0.9))} r={-38}><Paint d={blob([[-12, -10], [-10, -44], [0, -52], [10, -44], [12, -8], [36, 4], [44, 40], [36, 96], [-22, 96], [-34, 50], [-28, 18]])} c={C.skin1} w={6} /><Pen d="M12 -8V30M24 0V34M35 6V38" w={4} o={0.6} /></G></g></Phone></G>
          <G x={tall ? 200 : 430} y={y + (tall ? 230 : 96)} s={tall ? 1.15 : 1.3} o={home}><Adult wear="kurti" top={C.pink} trim={C.sun} low={C.plum} hair="plait" bindi look={0.8} mouth="big" r={[[66, -200], [104, -236]]} /></G>
          <G x={tall ? 700 : 1170} y={y + (tall ? 230 : 96)} s={1.42} o={home}><Kid hair="plaits" top={C.sun} low={C.red} look={-0.9} up={0.8} mouth="big" l={[[-58, -146], [-90, -186 + sway(t, 1.2, 4)]]} /></G>
          {[0, 1, 2].map((i) => { const q = bt > 900 ? 0.5 : ((bt * 0.4 + i * 0.33) % 1); return <G key={i} x={(tall ? 690 : 1060) + i * 60} y={(tall ? 760 : 360) - q * 90 + i * 30} s={0.7} o={home * Math.sin(q * 3.14) * go(bt, 1.6)}><Heart /></G>; })}
        </g>}
        {b === 0 ? <Title n={n} lines={["But a wall can’t teach alone."]} tall={["But a wall can’t", "teach alone."]} /> : b === 1 ? <Title n={n} at={0.4} lines={["Someone has to point."]} tall={["Someone has", "to point."]} /> : <Title n={n} at={0.6} lines={["A post can be that finger."]} tall={["A post can be", "that finger."]} />}
        {b === 1 && <Words x={tall ? 450 : 800} y={tall ? 1650 : 880} size={tall ? 27 : 22} font={SANS} w={700} a="middle" c={C.ink} lh={1.3} o={go(bt, 1.2)}>{tall ? ["Four-year-olds looked at print nearly twice as often", "when the adult pointed to it. Ohio State University."] : "Four-year-olds looked at print nearly twice as often when the adult pointed to it. Ohio State University."}</Words>}
      </g>
    );
  },
};

// ---------- the badge
const vine = (s: number): P[] => [[0, 0], [s * 60, -70], [s * 20, -150], [s * 90, -220], [s * 60, -310]];
const Vine = ({ s, k }: { s: number; k: number }) => { const d = line(vine(s)); return <g><Pen d={d} c={C.ink} w={18} k={k} /><Pen d={d} c={C.leaf} w={9} k={k} />{vine(s).slice(1).map(([x, y], i) => <G key={i} x={x} y={y} s={pop(k, 0.2 + i * 0.18, 0.25)} r={(i % 2 ? 1 : -1) * 38 * s}>{i === 3 ? <Flower c={C.pink} h={0} s={1.1} /> : <Paint d="M0 0Q-26 -26 0 -58Q26 -26 0 0Z" c={C.grass} w={5} />}</G>)}</g>; };
const motto: Scene = {
  id: "motto", bg: C.sun, steps: ["It’s already on your badge.", "Knowledge grows when you use it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, bx = tall ? 450 : mix(800, 420, b ? smooth(bt, 0, 0.8) : 0), by = tall ? mix(850, 660, b ? smooth(bt, 0, 0.8) : 0) : 500, bs = (tall ? mix(1.75, 1.2, b ? smooth(bt, 0, 0.8) : 0) : 1.35) * mix(0.7, 1, pop(t, 0.2));
    const rows: ["vidya" | "viniyogat" | "vikasah", string][] = [["vidya", "knowledge"], ["viniyogat", "by using it"], ["vikasah", "grows"]];
    return (
      <g>
        <Wall c={C.sun} light="#fff" dark={C.orange} /><Grass y={tall ? 1420 : 790} h={40} />
        {b === 1 && <><G x={bx - (tall ? 150 : 160)} y={tall ? 900 : 790} s={tall ? 1.1 : 1.5}><Vine s={-1} k={smooth(bt, 0.8, 1.6)} /></G><G x={bx + (tall ? 150 : 160)} y={tall ? 900 : 790} s={tall ? 1.1 : 1.5}><Vine s={1} k={smooth(bt, 1, 1.6)} /></G></>}
        <G x={bx} y={by} s={bs} r={sway(t, 4, 1.4)}><Badge /></G>
                {rows.map(([h, en], i) => { const k = b ? go(bt, 0.9 + i * 0.5) : 0; return <G key={h} x={tall ? 450 : 830} y={(tall ? 1080 : 380) + i * (tall ? 135 : 150) + (1 - k) * 24} o={k}><Hin h={h} x={tall ? -390 : 0} size={tall ? 84 : 96} c={C.navy} ink={C.white} /><Words x={tall ? 60 : 440} y={-4} size={tall ? 52 : 56} c={C.red} ink={C.white}>{en}</Words></G>; })}
        {b === 0 && <G x={tall ? 740 : 1290} y={tall ? 1640 : 874} s={1.35}><Kid hair="crop" card look={-1} up={0.8} l={[[-58, -156], [-88, -200]]} /></G>}
        {b === 0 ? <Title n={n} lines={["It’s already on your badge."]} tall={["It’s already", "on your badge."]} /> : <Title n={n} at={0.4} lines={["Knowledge grows when you use it."]} tall={["Knowledge grows", "when you use it."]} />}
        {b === 0 && <Note n={n} lines={["Our own quick sketch of your badge."]} x={800} y={850} ty={1310} />}
      </g>
    );
  },
};

// ---------- the drawing that a child explains
const explain: Scene = {
  id: "explain", bg: C.pale, steps: ["In July, your children drew the Ramayana.", "Then they told everyone what it meant.", "Tonight, a parent only has to listen."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1400 : 790, k = b ? 1 : smooth(t, 0.5, 2.6), ex = tall ? 450 : 700, ey = tall ? 830 : 440, es = tall ? 2.35 : 2, home = b === 2;
    return (
      <g>
        <Wall c={home ? "#f7c98b" : C.pale} light="#fff" />{home && <><Paint d={box(tall ? 40 : 90, tall ? 420 : 230, 230, 240, 8)} c={C.night} w={8} /><G x={tall ? 160 : 210} y={tall ? 520 : 330} s={0.6}><Paint d="M8 -50A50 50 0 1 0 46 22A44 44 0 0 1 8 -50Z" c={C.muzzle} w={6} /></G></>}
        <Paint d={box(-1500, y - 20, 5000, 1500, 2)} c={home ? C.wood : C.grey} w={7} />
        {!home && <g>{[-1, 1].map((s) => <Pen key={s} d={`M${ex + s * 120} ${ey + 60}L${ex + s * 190} ${y + 26}`} w={22} />)}{[-1, 1].map((s) => <Pen key={s} d={`M${ex + s * 120} ${ey + 60}L${ex + s * 190} ${y + 26}`} w={12} c={C.wood} />)}</g>}
        {!home && <G x={ex} y={ey} s={es}><Paint d={box(-127, -87, 254, 174, 4)} c={C.white} w={4} /><Bridge k={k} /></G>}
        {b === 0 && (() => { const a = t < 900 ? t * 2.2 : 0.6, hx = Math.cos(a) * 14, hy = Math.sin(a * 1.3) * 10; return <G x={tall ? 700 : 1010} y={y + (tall ? 170 : 36)} s={tall ? 1.6 : 1.5}><Kid hair="bob" card look={-1} up={0.6} l={[[-60, -150], [-98 + hx * 0.4, -190 + hy * 0.4]]} /><G x={-98 + hx * 0.4} y={-196 + hy * 0.4} r={-50} s={0.34}><G y={56}><Paint d="M-16 -200H16V-20L0 10L-16 -20Z" c={C.red} w={9} /></G></G></G>; })()}
        {b === 1 && <><G x={tall ? 690 : 1090} y={y + (tall ? 170 : 36)} s={tall ? 1.5 : 1.5}><Kid hair="bob" card look={0.8} mouth={t > 900 || Math.sin(bt * 7) > -0.2 ? "big" : "smile"} l={[[-66, -150], [-104, -178]]} r={[[56, -140], [70 + sway(bt, 0.9, 6), -178]]} /></G>
          {[0, 1, 2].map((i) => <G key={i} x={(tall ? 110 : 1310) + i * (tall ? 170 : 112)} y={y + (tall ? 330 : 64) + (i % 2) * 14} s={tall ? 1.15 : 1.05} o={go(bt, 0.3 + i * 0.12)}><Kid hair={(["crop", "plaits", "crop"] as const)[i]} back={tall} look={-1} up={0.5} mouth={i === 1 ? "o" : "smile"} skin={[C.skin2, C.skin1, C.skin3][i]} /></G>)}
          <G x={tall ? 640 : 1180} y={tall ? 1195 : 420} s={pop(bt, 0.5)}><Say w={tall ? 250 : 270} h={120} tail={tall ? 0 : -70}><Words y={16} size={37} a="middle" c={C.red}>{t > 900 ? "They built it" : bt % 5 < 2.5 ? "They built it" : "Stone by stone"}</Words></Say></G></>}
        {home && <><G x={tall ? 230 : 560} y={y + (tall ? 125 : 40)} s={tall ? 1.6 : 1.55}><Adult wear="shirt" top={C.leaf} low={C.navy} hair="short" tash look={0.8} mouth="smile" l={[[-56, -200], [-40, -150]]} r={[[60, -190], [40, -150]]} /></G>
          <G x={tall ? 640 : 1010} y={y + (tall ? 125 : 40)} s={1.6}><Kid hair="bob" top={C.sun} low={C.red} look={-0.8} mouth={t > 900 || Math.sin(bt * 7) > -0.2 ? "big" : "smile"} l={[[-54, -110], [-16, -88]]} r={[[54, -110], [20, -88]]} /><G x={2} y={-86} s={0.62}><Paint d={box(-118, -78, 236, 156, 3)} c={C.white} w={6} /><Bridge /></G></G>
          <G x={tall ? 640 : 1060} y={tall ? 1130 : 440} s={pop(bt, 0.6)}><Say w={tall ? 420 : 430} h={130} tail={tall ? 0 : -80}><Words y={16} size={39} a="middle" c={C.red}>And this is the sea...</Words></Say></G></>}
        {b === 0 ? <Title n={n} lines={["In July, your children drew the Ramayana."]} size={70} tall={["In July, your", "children drew", "the Ramayana."]} ty={160} /> : b === 1 ? <Title n={n} lines={["Then they told everyone what it meant."]} size={74} tall={["Then they told", "everyone what", "it meant."]} ty={160} /> : <Title n={n} lines={["Tonight, a parent only has to listen."]} size={78} tall={["Tonight, a parent", "only has to listen."]} />}
        {b === 0 && <Note n={n} c={C.ink} lines={["From your own post of 14 July 2026. The drawing here is ours."]} y={884} ty={1670} />}
        {home && <Note n={n} c={C.white} lines={["Children of 4 and 5 who explained an answer to their mother, who just listened, later solved harder problems. Vanderbilt University, 2008."]} tall={["Children of 4 and 5 who explained an answer to their", "mother, who just listened, later solved harder problems.", "Vanderbilt University, 2008."]} y={880} ty={1685} />}
      </g>
    );
  },
};
export const partB = { measure, point, motto, explain };

