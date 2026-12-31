import { memo } from "react";
import { C, Birds, Cloud, Floor, Flower, G, Grass, Paint, Pen, SANS, Sun, Tree, Wall, Words } from "../kit/paint";
import { LionHead, LionWalk } from "../kit/lion";
import { Adult, Kid } from "../kit/people";
import { Engine, Month, Roller, Shelf, Shutter, Wagon } from "../kit/things";
import { Logo } from "../kit/logo";
import { box, clamp, go, mix, oval, poly, pop, seeded, smooth, sway } from "../kit/draw";
import { blink, Note, Title } from "./parts";
import type { Scene } from "./types";

// ---------- the lion behind the shelf
const Jungle = memo(function Jungle({ tall }: { tall: boolean }) {
  const y = tall ? 1130 : 610;
  return <g><Wall /><Cloud x={tall ? 180 : 230} y={tall ? 560 : 250} s={0.9} /><Cloud x={tall ? 760 : 1330} y={tall ? 620 : 220} s={0.8} /><Birds at={tall ? [[600, 560], [330, 660]] : [[120, 370], [1420, 340], [1500, 390]]} />
    <Tree x={tall ? 30 : 110} y={y + 40} s={tall ? 1.4 : 1.35} /><Tree x={tall ? 890 : 1510} y={y + 50} s={tall ? 1.3 : 1.5} /><Grass y={y} h={64} step={32} /><Flower x={tall ? 90 : 260} y={y + 90} /><Flower x={tall ? 830 : 1370} y={y + 100} c={C.sun} /><Floor y={y + (tall ? 260 : 170)} /></g>;
});
const lab: Scene = {
  id: "lab", bg: C.sky, steps: ["Someone lives behind this shelf.", "Your science lab has a lion."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1330, s: 1.62 } : { x: 800, y: 742, s: 1.85 };
    const slide = b ? smooth(bt, 0.25, 1.5) : 0, shake = b === 0 ? sway(t, 0.22, 2.4) * clamp(1 - Math.abs(((t + 0.4) % 4) - 2) * 3) : sway(bt, 0.16, 3) * (1 - slide) * clamp(bt * 4);
    const sx = tall ? 170 : 510, sy = tall ? 850 : 222, w = tall ? 560 : 580, h = tall ? 400 : 440;
    return (
      <g>
        <Jungle tall={tall} />
        <G x={at.x} y={at.y} s={at.s} sx={-1}><LionWalk step={0.5} look={b ? 0 : 1} mood={b && bt > 1.2 ? "big" : "smile"} blink={blink(t)} wag={sway(t, 1.5, 16)} nod={sway(t, 3, 2)} /></G>
        <G x={sx + slide * (tall ? 1000 : 1240) + shake} y={sy}><Shelf w={w} h={h} rows={4} cols={tall ? 5 : 6} /></G>
        {b === 0 ? <Title n={n} lines={["Someone lives behind this shelf."]} tall={["Someone lives", "behind this shelf."]} at={0.5} /> : <Title n={n} lines={["Your science lab has a lion."]} tall={["Your science lab", "has a lion."]} at={0.7} />}
        <G x={tall ? 370 : 70} y={tall ? 1420 : 770} o={go(t, 0.2)}><Paint d={box(-22, -18, 204, 92, 14)} c={C.white} w={5} /><Logo w={160} /></G>
        <Words x={tall ? 450 : 1530} y={tall ? 1580 : 826} a={tall ? "middle" : "end"} size={tall ? 32 : 26} font={SANS} w={700} c={C.white} ink={C.ink} o={go(t, 1)}>A short story for Dedication School of Excellence</Words>
      </g>
    );
  },
};

// ---------- a walk along the walls
const Ground = memo(function Ground({ w, c, x }: { w: number; c: string; x: number }) {
  return <g><rect x={x} y={-2600} width={w + 2} height={7000} fill={c} />{Array.from({ length: 34 }, (_, i) => { const l = 160 + seeded(i) * 380, a = x + 20 + seeded(i + 3) * Math.max(10, w - l - 60), y = -300 + i * 62; return <path key={i} d={`M${a} ${y}h${l}`} stroke={i % 3 ? "#fff" : C.navy} strokeWidth={8 + seeded(i + 9) * 18} strokeOpacity={i % 3 ? 0.1 : 0.045} strokeLinecap="round" />; })}</g>;
});
const label = (x: number, y: number, tx: number, ty: number, s: string, a: "start" | "end" = "start") => <g key={s}><Pen d={`M${x} ${y}L${tx} ${ty}`} w={5} /><path d={oval(x, y, 7)} fill={C.red} /><Words x={tx + (a === "start" ? 12 : -12)} y={ty + 13} size={40} a={a} c={C.ink}>{s}</Words></g>;
const walls: Scene = {
  id: "walls", bg: C.sky, steps: ["Here, numbers ride a train.", "Months come in two languages.", "At your school, the walls teach."],
  draw: (n) => {
    const { t, b, bt, tall } = n, W = tall ? 1000 : 1800, cam = mix(Math.max(0, b - 1), b, b ? smooth(bt, 0, 1.3) : 0) * W, y = tall ? 1230 : 690;
    const roll = Math.min(t, 40) * 26, walkX = tall ? 230 : 230, moving = b > 0 && bt < 1.4, step = moving ? bt * 9 : t < 900 ? t * 3 : 0.5;
    const wagons = tall ? [["6", "SIX", C.orange], ["7", "SEVEN", C.deep], ["8", "EIGHT", C.red]] : [["6", "SIX", C.orange], ["7", "SEVEN", C.deep], ["8", "EIGHT", C.leaf]];
    const ts = tall ? 1.05 : 1.1, off = Math.min(roll, tall ? 90 : 150);
    const months: [string, "sep" | "oct" | "nov" | "dec"][] = [["SEPTEMBER", "sep"], ["OCTOBER", "oct"], ["NOVEMBER", "nov"], ["DECEMBER", "dec"]];
    return (
      <g>
        <G x={-cam}>
          <Ground w={W + 3000} x={-3000} c={C.sky} /><Ground w={W} x={W} c={C.sun} /><Ground w={W + 3200} x={2 * W} c={C.pale} />
          {/* train */}
          <Sun x={tall ? 740 : 1430} y={tall ? 520 : 290} s={0.9} /><Cloud x={tall ? 210 : 260} y={tall ? 560 : 300} /><Tree x={tall ? 800 : 1500} y={y} s={tall ? 1 : 1.1} />
          <Pen d={`M-2000 ${y - 8}H${W - 20}`} w={10} c={C.wood} />
          <G x={(tall ? -30 : 400) + off} y={y - (tall ? 150 : 0)} s={ts}>{wagons.map(([a, w, c], i) => <G key={a} x={(tall ? 60 : 40) + i * 236} y={sway(t, 0.7, 1.6, i)}><Wagon n={a} word={w} c={c} /></G>)}{!tall && <G x={40 + wagons.length * 236 + 18} y={sway(t, 0.7, 1.6)}><Engine /></G>}</G>
          {tall && <Pen d={`M-2000 ${y - 158}H${W - 20}`} w={10} c={C.wood} />}
          {/* months */}
          <G x={W}>{months.map(([en, hi], i) => { const k = b >= 1 ? pop(b === 1 ? bt : 9, 0.7 + i * 0.22) : 0.001; return <G key={hi} x={tall ? 500 : 690 + (i % 2) * 500} y={tall ? 480 + i * 170 : 270 + Math.floor(i / 2) * 205} s={k} o={clamp(k)}><Month en={en} hi={hi} w={tall ? 400 : 440} /></G>; })}</G>
          {/* body and habits */}
          <G x={2 * W}>
            <G x={tall ? 440 : 560} y={y - (tall ? 40 : 20)} s={tall ? 2.1 : 1.95}><Kid hair="crop" top={C.grass} wear="sweater" low={C.orange} l={[[-56, -118], [-84, -96]]} r={[[56, -118], [84, -96]]} /></G>
            {tall ? [label(470, 704, 640, 650, "HAIR"), label(492, 792, 660, 770, "EYE"), label(614, 990, 700, 1080, "HAND"), label(436, 814, 230, 800, "NOSE", "end"), label(322, 942, 200, 950, "ARM", "end"), label(480, 1160, 660, 1190, "FOOT")] :
              [label(586, 214, 760, 200, "HAIR"), label(609, 299, 780, 290, "EYE"), label(722, 486, 830, 440, "HAND"), label(556, 321, 360, 300, "NOSE", "end"), label(452, 440, 330, 430, "ARM", "end"), label(600, 650, 770, 620, "FOOT")]}
            {!tall && <G x={1190} y={y + 10}><Flower x={-120} y={0} s={1.4} c={C.red} /><Flower x={-20} y={0} s={1.9} c={C.pink} /><Flower x={100} y={0} s={1.3} c={C.orange} /><Tree x={290} y={0} s={1.25} /></G>}
          </G>
        </G>
        <G x={-cam}><Grass y={y} h={34} x0={-1500} x1={3 * W + 900} step={36} /><G x={W + (tall ? 700 : 1400)} y={y + (tall ? 170 : 130)} s={1.05}><Kid hair="bob" wear="pinafore" look={-1} up={1} mouth="big" r={[[56, -120], [54, -84]]} l={[[-64, -170], [-96, -214 + sway(t, 1.3, 5)]]} /></G></G>
        <G x={walkX} y={y + (tall ? 230 : 172)} s={tall ? 1 : 0.92}><LionWalk step={step} mood="smile" blink={blink(t)} wag={sway(t, 1.2, 12)} nod={sway(t, 0.9, 2)} /></G>
        {b === 0 ? <Title n={n} lines={["Here, numbers ride a train."]} tall={["Here, numbers", "ride a train."]} /> : b === 1 ? <Title n={n} at={0.7} lines={["Months come in two languages."]} tall={["Months come in", "two languages."]} /> : <Title n={n} at={0.7} lines={["At your school, the walls teach."]} tall={["At your school,", "the walls teach."]} />}
      </g>
    );
  },
};

// ---------- the shutters come down
const front = { w: 300, h: 330 };
const Letters = () => <><Words x={78} y={150} size={92} a="middle" c={C.sun} ink={C.ink}>1</Words><Words x={150} y={250} size={92} a="middle" c={C.red} ink={C.ink}>2</Words><Words x={222} y={150} size={92} a="middle" c={C.grass} ink={C.ink}>3</Words></>;
export function School({ up, night, t, lion = true, only }: { up: (i: number) => number; night: number; t: number; lion?: boolean; only?: number }) {
  const pic = [<Letters key="a" />, <g key="b"><Flower x={90} y={330} s={1.5} c={C.pink} /><Flower x={200} y={330} s={1.9} c={C.orange} /></g>, <G key="c" x={150} y={160} s={1.15}><LionHead look={0} /></G>];
  const xs = only !== undefined ? [only] : [0, 1, 2], w = xs.length * 330 + 40;
  return (
    <g>
      <Paint d={box(-w / 2 - 20, -640, w + 40, 640, 4)} c="#ece4d2" w={8} />{xs.map((_, i) => <Paint key={i} d={box(-w / 2 + 110 + i * 330, -600, 130, 66, 3)} c="#4d4a47" w={5} off={0} />)}
      <Paint d={box(-w / 2 - 34, -508, w + 68, 104, 4)} c={C.white} w={7} />
      <Words x={0} y={-440} size={only !== undefined ? 27 : 50} a="middle" c={C.red}>{only !== undefined ? "DEDICATION SCHOOL" : "DEDICATION SCHOOL OF EXCELLENCE"}</Words>
      {xs.map((k, i) => <G key={k} x={-w / 2 + 35 + i * 330} y={-338}><Shutter id={`s${k}${only ?? ""}`} w={front.w} h={front.h} up={up(k)} c={C.sky} inside={<g><rect width={300} height={330} fill={C.sun} /><path d="M0 230H300V330H0Z" fill={C.leaf} /><G x={k === 1 ? 100 : 90} y={326} s={0.8}><Kid hair={k === 1 ? "plaits" : "crop"} card /></G><G x={k === 1 ? 210 : 205} y={326} s={0.8}><Kid hair={k === 1 ? "crop" : "bob"} wear={k === 1 ? "sweater" : "pinafore"} /></G></g>}><path d="M0 262q30 -26 60 0t60 0t60 0t60 0t60 0V330H0Z" fill={C.grass} />{pic[k]}</Shutter></G>)}
      {night > 0 && <path d={box(-w / 2 - 60, -660, w + 120, 660, 4)} fill={C.night} opacity={0.5 * night} />}
      {[0, 1, 2].map((i) => <Paint key={i} d={box(-w / 2 - 40 - i * 26, i * 24, w + 80 + i * 52, 26, 3)} c={["#d8cdb8", "#c9bda6", "#b9ad96"][i]} w={5} off={0} />)}
    </g>
  );
}
const evening: Scene = {
  id: "evening", bg: C.sky, steps: ["School is over. The shutters come down.", "At night, a parent looks you up."],
  draw: (n) => {
    const { t, b, bt, tall } = n, night = b ? smooth(bt, 0, 1.2) : 0, up = (i: number) => 1 - smooth(b ? 9 : t, 1.1 + i * 0.35, 1.0);
    const y = tall ? 1150 : 724, look = b ? go(bt, 1.1, 0.8) : 0;
    return (
      <g>
        <Wall c="#f6b45f" light={C.sun} dark={C.red} /><rect x={-3000} y={-3000} width={8000} height={8000} fill={C.night} opacity={night * 0.94} />
        <G x={tall ? 740 : 1440} y={mix(tall ? 520 : 300, y + 300, night)} s={0.9}><Sun x={0} y={0} /></G>
        {night > 0 && <g>{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={((i * 397) % 2200) - 300} cy={(i * 211) % (tall ? 760 : 420)} r={2 + (i % 3)} fill={C.muzzle} fillOpacity={night * (0.6 + sway(t, 3 + (i % 4), 0.3, i))} />)}<G x={tall ? 740 : 1400} y={tall ? 460 : 260} o={night}><Paint d="M8 -50A50 50 0 1 0 46 22A44 44 0 0 1 8 -50Z" c={C.muzzle} w={6} /></G></g>}
        <G x={tall ? 450 : 610} y={y} s={tall ? 0.8 : 0.79}><School up={up} night={night} t={t} /></G>
        <rect x={-3000} y={y + (tall ? 58 : 66)} width={8000} height={3000} fill={b ? "#2b2745" : "#a58a63"} /><Pen d={`M-3000 ${y + (tall ? 60 : 68)}H5000`} w={7} />
        {b === 0 && [0, 1, 2].map((i) => { const k = go(t, 0.2 + i * 0.25, 2.4); return <G key={i} x={(tall ? 360 : 560) + k * (tall ? 200 + i * 110 : 420 + i * 140)} y={y + (tall ? 260 : 160) - Math.abs(sway(t, 0.8, 6, i))} s={tall ? 1 : 0.92}><Kid hair={(["plaits", "crop", "bob"] as const)[i]} bag={[C.red, C.deep, C.orange][i]} walk={t < 3 ? t * 6 + i : 0.4} look={1} mouth={i === 1 ? "big" : "smile"} /></G>; })}
        {b === 1 && <G x={tall ? 450 : 1330} y={tall ? 1640 : 890} s={tall ? 1.3 : 1.32} o={go(bt, 0.9)}>
          <path d={oval(0, -200, 190 + sway(t, 2, 6))} fill={C.pale} opacity={0.18 * look} /><Adult wear="kurti" top={C.pink} trim={C.sun} low={C.plum} hair="plait" bindi eyes="down" mouth="flat" up={-0.4} l={[[-56, -200], [-22, mix(-150, -186, look)]]} r={[[56, -200], [22, mix(-150, -186, look)]]} />
          <G y={mix(-160, -196, look)}><Paint d={box(-26, -40, 52, 82, 9)} c={C.navy} w={5} /></G></G>}
        {b === 0 ? <Title n={n} lines={["School is over. The shutters come down."]} size={74} tall={["School is over.", "The shutters", "come down."]} /> : <Title n={n} at={0.7} lines={["At night, a parent looks you up."]} tall={["At night, a parent", "looks you up."]} />}
      </g>
    );
  },
};

// ---------- everything shouting, then one picture
const shouts = ["Best teachers", "Big rooms", "Smart class", "Good values", "Discipline", "Sports", "Safe campus", "Activities", "Quality", "Confidence", "Results", "Excellence"];
const cols = [C.red, C.deep, C.orange, C.leaf, C.plum, C.pink];
const noise: Scene = {
  id: "noise", bg: C.sun, steps: ["When everything shouts, nobody listens.", "One picture at a time."],
  draw: (n) => {
    const { t, b, bt, tall } = n, wipe = b ? clamp((bt - 0.2) / 2) : 0;
    const X = tall ? 70 : 480, Y = tall ? 400 : 180, W = tall ? 760 : 1040, H = tall ? 800 : 560, bands = tall ? 4 : 4, bh = H / bands;
    const at = wipe * bands, band = Math.min(bands - 1, Math.floor(at)), f = at - band, dir = band % 2 ? 1 - f : f;
    return (
      <g>
        <Wall c={C.pale} /><Grass y={tall ? 1420 : 770} h={40} />
        <Paint d={box(X - 14, Y - 14, W + 28, H + 28, 10)} c={C.wood} w={8} /><clipPath id="nz"><rect x={X} y={Y} width={W} height={H} /></clipPath>
        <g clipPath="url(#nz)">
          <rect x={X} y={Y} width={W} height={H} fill={C.white} />
          {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${X + W / 2} ${Y + H / 2}L${X + W / 2 + Math.cos(i * 0.3927) * 1200} ${Y + H / 2 + Math.sin(i * 0.3927) * 1200}L${X + W / 2 + Math.cos(i * 0.3927 + 0.2) * 1200} ${Y + H / 2 + Math.sin(i * 0.3927 + 0.2) * 1200}Z`} fill={i % 2 ? C.pink : C.sun} opacity={0.65} />)}
          <G x={X + W / 2} y={Y + H / 2} s={1 + sway(t, 0.7, 0.03)}><Paint d={poly(Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * 6.283, r = i % 2 ? 1 : 0.78; return [Math.cos(a) * (tall ? 290 : 300) * r, Math.sin(a) * (tall ? 170 : 150) * r] as [number, number]; }), 6)} c={C.red} /><Words x={0} y={-8} size={tall ? 66 : 68} a="middle" c={C.sun} ink={C.ink}>ADMISSION</Words><Words x={0} y={62} size={tall ? 66 : 68} a="middle" ink={C.ink}>OPEN!!!</Words></G>
          {shouts.map((s, i) => { const row = tall ? 6 : 6, col = Math.floor(i / row), x = tall ? X + (col ? W - 175 : 175) : X + (i % 4) * (W / 4) + W / 8, y = tall ? Y + 74 + (i % 6) * ((H - 110) / 5) : Y + 62 + [0, 1, 2][Math.floor(i / 4)] * 0 + (Math.floor(i / 4) === 0 ? 0 : Math.floor(i / 4) === 1 ? H - 180 : H - 80); const yy = tall && (i % 6 === 2 || i % 6 === 3) ? y + (i % 6 === 2 ? -30 : 30) : y; const k = pop(t, 0.3 + i * 0.09); return <G key={s} x={x} y={yy} s={k * (1 + sway(t, 0.5 + (i % 4) * 0.13, 0.06, i))} r={(i % 2 ? 5 : -5) + sway(t, 0.6, 3, i)}><Words size={tall ? 40 : 38} a="middle" c={cols[i % 6]} ink={C.white}>{s + "!"}</Words></G>; })}
          {/* the roller */}
          {b === 1 && wipe > 0 && <>{Array.from({ length: band + (wipe >= 1 ? 1 : 0) }, (_, i) => <rect key={i} x={X - 5} y={Y + i * bh - 1} width={W + 10} height={bh + 2} fill={C.sky} />)}{wipe < 1 && <rect x={band % 2 ? X + W * (1 - f) : X} y={Y + band * bh} width={W * f} height={bh + 1} fill={C.sky} />}</>}
          {b === 1 && <G y={Y}>{[[X + 160, 80], [X + W - 180, 120]].map(([x, y], i) => <G key={i} o={go(bt, 2.3)}><Cloud x={x} y={y} s={0.7} /></G>)}</G>}
          {b === 1 && <G o={go(bt, 2.4)}><Grass y={Y + H - 70} h={36} x0={X} x1={X + W} /></G>}
          {b === 1 && <G x={X + W / 2 + (1 - go(bt, 2.4, 1)) * -700} y={Y + H - 62} s={tall ? 1.7 : 1.55}><Wagon n="7" word="SEVEN" c={C.red} /></G>}
        </g>
        {b === 1 && wipe < 1 && <G x={X + W * dir} y={Y + (band + 0.5) * bh} r={90}><Roller c={C.sky} w={bh * 0.98} /></G>}
        <G x={tall ? 450 : 250} y={tall ? 1590 : 860} s={tall ? 1.25 : 1.35}><Kid hair="plaits" card eyes={b === 0 ? "swirl" : "open"} mouth={b === 0 ? "o" : bt > 2.6 ? "big" : "smile"} look={1} up={0.5} l={b === 0 ? [[-62, -140], [-42, -186]] : [[-46, -112], [-50, -82]]} r={b === 0 ? [[62, -140], [42, -186]] : [[60, -160], [92, -196]]} /></G>
        {b === 0 ? <Title n={n} lines={["When everything shouts, nobody listens."]} size={72} y={104} tall={["When everything", "shouts, nobody", "listens."]} ty={130} /> : <Title n={n} at={2.1} lines={["One picture at a time."]} y={104} tall={["One picture", "at a time."]} ty={180} />}
        {b === 0 ? <Note n={n} lines={["We drew this poster as an example. It isn’t yours."]} tall={["We drew this as an example. It isn’t yours."]} x={1000} y={810} ty={1660} /> : <Note n={n} lines={["A sample by Saath."]} x={1000} y={810} ty={1670} />}
      </g>
    );
  },
};
export const partA = { lab, walls, evening, noise };
