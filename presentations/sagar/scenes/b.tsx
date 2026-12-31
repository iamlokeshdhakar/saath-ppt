import { memo } from "react";
import { Blocks, Bubbles, C, Fill, G, Glow, Ink, Pen, Sea, Small, Words } from "../kit/print";
import { Adult, Kid } from "../kit/people";
import { Bag, Booklet, Bookie, Bottle, Coral, Diver, Fish, Oyster, Pearl, Phone, Play, Say, Sun, Tiffin, Trophy, Weed } from "../kit/things";
import { STILL, blob, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Bed, Deep, Note, Page, Room, Title, Win } from "./bits";
import { Under } from "../kit/print";

// ---------- a letter in a bottle
const shore = cut([[-1600, 60], [0, 10], [420, 40], [900, -14], [1300, 26], [1700, -10], [3200, 40], [3200, 1700], [-1600, 1700]], 120, 3);
const bottle: Scene = {
  id: "bottle", bg: C.sand, steps: ["The answer is already here.", "“The teachers know every student beyond their names.” A former student, on your own website."],
  draw: (n) => {
    const { t, b, bt, tall } = n, h = tall ? 860 : 420, k = smooth(t, 0.4, 2.6), bx = mix(tall ? 980 : 1700, tall ? 470 : 1020, k), by = mix(h + 120, h + (tall ? 400 : 246), k), open = b ? go(bt, 0.2, 0.8) : 0;
    return (
      <g><Blocks /><Fill c={C.cream} /><Fill c="url(#grain)" />
        <G x={tall ? 200 : 1240} y={h - 10}><Sun t={t} r={tall ? 110 : 100} c={C.coral} /></G>
        <Sea t={t} rows={[{ y: h, L: 150, a: 18, c: C.aqua, v: 11 }, { y: h + 90, L: 210, a: 26, c: C.sea, v: 18 }]} />
        <G y={h + (tall ? 330 : 190) + sway(t, 5, 7)}><path d={shore} fill={C.foam} transform="translate(0 -16)" /><path d={shore} fill={C.sand} /><path d={shore} fill="url(#grain)" /><Pen d={shore} w={5} /></G>
        <G x={bx} y={by + sway(t, 2.6, k < 1 ? 14 : 0)} r={mix(-16, -10, k) + (k < 1 ? sway(t, 2.6, 7) : 0)} s={tall ? 2 : 1.7}><Bottle>{open > 0.5 ? <g /> : undefined}</Bottle></G>
        {b === 0 ? <Title n={n} c={C.maroon} lines={["The answer", "is already here."]} y={160} size={100} ty={260} ts={98} /> : null}
        {b === 1 && <G x={mix(bx, tall ? 450 : 800, open)} y={mix(by, tall ? 760 : 430, open)} s={mix(0.1, 1, open)} r={mix(-14, tall ? -1 : -1.5, open)}>
          <Ink d={tall ? box(-400, -480, 800, 960, 10, 4) : box(-600, -330, 1200, 640, 10, 4)} fill={C.white} off={12} w={6} />
          <path d={tall ? box(-372, -452, 744, 904, 6, 2) : box(-572, -302, 1144, 584, 6, 2)} fill="none" stroke={C.sea} strokeWidth={5} />
          {tall ? <Words x={0} y={-270} size={84} a="middle" c={C.maroon} lh={1.2}>{["“…the teachers", "know every", "student beyond", "their names.”"]}</Words> : <Words x={0} y={-140} size={88} a="middle" c={C.maroon} lh={1.2}>{["“…the teachers know", "every student", "beyond their names.”"]}</Words>}
          <Small x={0} y={tall ? 210 : 156} size={tall ? 38 : 34} a="middle" c={C.ink} o={go(bt, 1.1)}>Vinamra Shrivastava</Small>
          <Small x={0} y={tall ? 268 : 204} size={tall ? 32 : 28} w={500} a="middle" c={C.ink} o={go(bt, 1.4)}>{tall ? ["Joined in 2001.", "The year your school opened."] : "Joined in 2001, the year your school opened."}</Small>
          <Small x={0} y={tall ? 410 : 256} size={tall ? 26 : 22} w={500} a="middle" c={C.blue} o={go(bt, 1.8)}>From the alumni page of your website</Small>
        </G>}
      </g>
    );
  },
};

// ---------- the pearl
const pearl: Scene = {
  id: "pearl", bg: C.abyss, steps: ["So we went diving.", "And we found this. Your own guide for parents, 30 pages, Nursery to Class 10."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = smooth(t, 0, 2.8), o = b ? pop(bt, 0.2, 1.1) : 0, ox = tall ? 480 : 1090, oy = tall ? 1440 : 700;
    const dx = mix(tall ? 80 : 40, tall ? 330 : 560, k), dy = mix(tall ? 180 : -120, tall ? 900 : 470, k), up = b ? go(bt, 0.6, 1.4) : 0;
    return (
      <g><Deep n={n} />
        <G x={tall ? 70 : 90} y={tall ? 1640 : 830}><Weed t={t} /></G><G x={tall ? 850 : 1510} y={tall ? 1660 : 846} s={1.1}><Weed t={t} i={2} c={C.teal} /></G><G x={tall ? 800 : 1370} y={tall ? 1600 : 830} s={0.7}><Coral /></G>
        <G x={(tall ? 720 : 1320) + sway(t, 12, 60)} y={tall ? 620 : 300} s={0.7}><Fish t={t} /></G>
        {b === 1 && <G x={ox} y={oy - 180}><Glow id="found" r={tall ? 620 : 560} o={0.75 * go(bt, 0.3)} /></G>}
        <G x={ox} y={oy} s={tall ? 1.7 : 1.5}><Oyster open={o}>{b === 1 && <G y={mix(0, tall ? -230 : -240, up)} s={mix(0.1, tall ? 1.12 : 1.02, up)} r={mix(-20, sway(t, 5, 2), up)}><Booklet /></G>}</Oyster></G>
        <G x={b && !tall ? mix(dx, 330, go(bt, 0, 1.4)) : b ? mix(dx, 220, go(bt, 0, 1.4)) : dx} y={(b ? mix(dy, tall ? 640 : 660, go(bt, 0, 1.4)) : dy) + sway(t, 3.4, 10)} r={b ? mix(16, 4, go(bt, 0, 1)) : 16} s={tall ? 1.05 : 0.95}><Diver t={t} reach={b ? 1 : 0} lamp={b ? 1 - go(bt, 0, 0.5) : k} mouth={b ? "big" : "smile"} /><Bubbles t={t} x={70} y={-70} w={40} h={b ? 130 : 300} n={b ? 4 : 6} /></G>
        {b === 0 ? <Title n={n} lines={["So we went diving."]} tallLines={["So we", "went diving."]} size={96} ts={112} y={150} />
          : <><Title n={n} lines={["And we", "found this."]} y={180} size={104} ts={108} tallLines={["And we", "found this."]} />
            <Small x={tall ? 450 : 114} y={tall ? 420 : 380} size={tall ? 36 : 31} a={tall ? "middle" : "start"} c={C.sun} o={go(bt, 1.8)}>{["Your own guide for parents.", "30 pages. Nursery to Class 10."]}</Small>
            <Note n={n} at={2.4} x={114} y={480} ty={530} tall={["It sits at the bottom of your website."]}>It sits at the bottom of your website.</Note></>}
      </g>
    );
  },
};

// ---------- the hall
const TOPS = [C.maroon, C.leaf, C.blue, C.coral, C.teal, C.amber, C.wine, C.sea];
const Seat = memo(({ i }: { i: number }) => { const f = (i * 7) % 3 !== 0; return <g><path d="M-44 90Q-46 34 0 34T44 90Z" fill={TOPS[(i * 5) % 8]} stroke={C.ink} strokeWidth={5} /><path d={disc(0, 0, 29, 32)} fill={i % 9 === 4 ? C.grey : C.hair} stroke={C.ink} strokeWidth={4.5} />{f && <><circle cx={0} cy={13} r={15} fill={C.hair} stroke={C.foam} strokeWidth={2.4} /><circle cx={0} cy={13} r={5} fill={C.sun} /></>}</g>; });
Seat.displayName = "Seat";
function Hall({ t, w, h, rows, cols }: { t: number; w: number; h: number; rows: number; cols: number }) {
  const m = w / 2, st = h * 0.56;
  return <g><rect width={w} height={h} fill={C.wine} /><path d={`M${m - 330} ${st - 330}H${m + 330}V${st}H${m - 330}Z`} fill={C.sand} stroke={C.ink} strokeWidth={6} />
    <Ink d={cut([[m - 430, st - 370], [m - 250, st - 370], [m - 300, st], [m - 430, st]], 6)} fill={C.maroon} off={0} /><Ink d={cut([[m + 430, st - 370], [m + 250, st - 370], [m + 300, st], [m + 430, st]], 6)} fill={C.maroon} off={0} />
    <Ink d={box(m - 250, st - 312, 500, 78, 8, 1.5)} fill={C.cream} off={3} /><Words x={m} y={st - 258} size={50} a="middle" c={C.blue}>Sagar Sangam</Words>
    <G x={m - 60} y={st} s={0.72}><Adult wear="shirt" top={C.white} low={C.ink} trim={C.white} hair="grey" glasses look={0.6} mouth="big" r={[[70, -206], [104, -238 + sway(t, 1.7, 14)]]} /></G><G x={m + 110} y={st} s={0.72}><Adult top={C.leaf} low={C.sun} pat="buti" look={-1} hair="bun" /></G>
    <Ink d={box(m - 440, st - 6, 880, 34, 5, 1)} fill={C.amber} off={0} />
    {Array.from({ length: rows }, (_, r) => <G key={r} y={st + 74 + r * ((h - st) / rows) * 0.94 + sway(t, 3.4, 3, r)}>{Array.from({ length: cols }, (_, c) => <G key={c} x={(c + 0.5 + (r % 2 ? 0.25 : -0.25)) * (w / cols)} s={0.86 + r * 0.1}><Seat i={r * 5 + c * 3} /></G>)}</G>)}</g>;
}
const House = ({ i, on }: { i: number; on: number }) => { const c = [C.blue, C.wine, C.teal, C.deep][i % 4], tall = i % 3; return <g><Ink d={box(-62, -110 - tall * 34, 124, 110 + tall * 34, 4, 1.5)} fill={c} off={0} line="#0a1536" />{i % 2 ? <Ink d={cut([[-76, -106 - tall * 34], [0, -164 - tall * 34], [76, -106 - tall * 34]], 5)} fill={C.maroon} off={0} line="#0a1536" /> : <Ink d={box(-70, -124 - tall * 34, 140, 18, 3, 1)} fill={C.maroon} off={0} line="#0a1536" />}
  {on > 0 && <G y={-54 - tall * 14}><Glow id={`h${i}`} r={120} o={on} /></G>}<path d={box(-26, -88 - tall * 14, 52, 62, 4, 0.8)} fill={on > 0.4 ? C.sun : C.night} stroke="#0a1536" strokeWidth={5} />{on > 0.4 && <G y={-54 - tall * 14}><rect x={-11} y={-20} width={22} height={38} rx={5} fill={C.ink} /><rect x={-8} y={-16} width={16} height={30} rx={3} fill={C.foam} /></G>}</g>; };
const hall: Scene = {
  id: "hall", bg: C.night, steps: ["2017. The hall was full. Your parent sessions began by 2016. CBSE’s Parenting Calendar came in 2025.", "Your Chairman wished that more parents could come.", "A hall has walls. A phone does not."],
  draw: (n) => {
    const { t, b, bt, tall } = n, W = tall ? 900 : 1600, H = tall ? mix(1700, 1060, b ? 1 : 0) : 900, z = b === 0 ? 0 : b === 1 ? go(bt, 0, 1.3) : 1, s = mix(1, tall ? 0.56 : 0.34, z), x = mix(0, (W - W * s) / 2, z), y = mix(0, tall ? 700 : 400, z), base = y + H * s;
    const homes: P[] = tall ? [[82, 1010], [818, 1030], [82, 1290], [818, 1310], [250, 1560], [450, 1590], [650, 1560], [90, 1580], [810, 1600]] : [[110, 740], [260, 800], [420, 740], [1180, 740], [1340, 800], [1500, 740], [190, 640], [1420, 636], [560, 850], [1040, 850]];
    return (
      <g><Blocks /><Fill c={C.night} />{z > 0 && <g>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 313) % W} cy={(i * 97) % 520} r={2 + (i % 3)} fill={C.foam} opacity={0.5 * z} />)}<rect x={-2600} y={tall ? 1200 : 700} width={7000} height={3000} fill={C.abyss} opacity={z} />
        {homes.map(([hx, hy], i) => <G key={i} x={hx} y={hy} s={tall ? 1.1 : 0.98} o={z}><House i={i} on={b === 2 ? pop(bt, 0.9 + i * 0.22) : 0} /></G>)}</g>}
        <G x={x} y={y} s={s}><defs><clipPath id="hallc"><rect width={W} height={H} /></clipPath></defs><g clipPath={z > 0 ? "url(#hallc)" : undefined}><Hall t={t} w={W} h={H} rows={tall && b === 0 ? 5 : 4} cols={tall ? 7 : 12} /></g>{z > 0 && <><path d={`M0 0H${W}V${H}H0Z`} fill="none" stroke={C.ink} strokeWidth={26} /><Ink d={cut([[-60, 6], [W / 2, tall ? -200 : -190], [W + 60, 6]], 10)} fill={C.maroon} w={18} off={0} /></>}</G>
        {b === 2 && homes.map(([hx, hy], i) => { const q = t >= STILL ? 1 : smooth(bt, 0.2 + i * 0.22, 0.8); return q > 0 && q < 1 ? <G key={i} x={mix(W / 2, hx, q)} y={mix(base - 120, hy - 60, q) - Math.sin(q * Math.PI) * 200} s={0.5}><Pearl id={`fly${i}`} r={26} glow={0} /></G> : null; })}
        {b === 0 && <><path d="M-2600 -2600H4400V0H-2600Z" fill={C.wine} /><Title n={n} lines={["2017. The hall was full."]} tallLines={["2017. The hall", "was full."]} y={104} size={84} ty={240} ts={108} /></>}
        {b === 1 && <G x={tall ? 450 : 800} y={tall ? 330 : 176} s={pop(bt, 0.7)}><Say w={tall ? 800 : 1240} h={tall ? 340 : 220} fill={C.cream}><Words x={0} y={tall ? -74 : -28} size={tall ? 52 : 54} a="middle" c={C.maroon} lh={1.16}>{tall ? ["“I wish more parents to", "take benefit of the", "counselling sessions.”"] : ["“I wish more parents to take benefit", "of the counselling sessions.”"]}</Words><Small x={0} y={tall ? 126 : 82} size={tall ? 27 : 25} w={700} a="middle" c={C.blue}>Your Chairman, page 1 of the same guide</Small></Say></G>}
        {b === 2 && <Title n={n} lines={["A hall has walls.", "A phone does not."]} y={150} size={96} ty={260} ts={90} />}
        {b === 0 && <Small x={tall ? 450 : 1500} y={tall ? 446 : 76} size={tall ? 32 : 26} a={tall ? "middle" : "end"} c={C.sun} o={go(bt, 1.2)}>{["Your parent sessions: 2016", "CBSE’s Parenting Calendar: 2025"]}</Small>}
      </g>
    );
  },
};

// ---------- the bag
const Crayons = () => <g>{[C.coral, C.sun, C.leaf, C.sea].map((c, i) => <Ink key={c} d={cut([[-27 + i * 14, -50], [-21 + i * 14, -66], [-15 + i * 14, -50], [-15 + i * 14, -20], [-27 + i * 14, -20]], 2, 0.4)} fill={c} off={0} w={3.4} />)}<Ink d={box(-34, -40, 68, 44, 4, 0.8)} fill={C.cream} off={3} w={4} /><Pen d="M-18 -18q9 -8 18 0t18 0" c={C.maroon} w={4} /></g>;
const Table = ({ w = 340 }: { w?: number }) => <g><Pen d={`M${-w / 2 + 34} 0V150M${w / 2 - 34} 0V150`} w={16} /><Ink d={box(-w / 2, -14, w, 30, 7, 1.5)} fill={C.maroon} /></g>;
const bag: Scene = {
  id: "bag", bg: C.sand, steps: ["Every morning, we pack for him.", "Let him pack. Then wait.", "Forgot the crayons? Tomorrow he will look for them."],
  draw: (n) => {
    const { t, b, bt, tall } = n, f = tall ? 1360 : 720, s = tall ? 1.62 : 1.42, tx = tall ? 470 : 1000, ty = f - 150 * (tall ? 1.3 : 1), put = [Bookie, Tiffin, Bookie];
    return (
      <g><Room floor={f} tall={tall} /><G x={tall ? 180 : 330} y={tall ? 640 : 420} s={tall ? 0.9 : 1}><Win t={t} w={270} h={250} /></G>
        <G x={tx} y={ty} s={tall ? 1.3 : 1}><Table w={330} /></G>
        {b === 0 && <><G x={tall ? 200 : 760} y={f + 56} s={s}><Adult top={C.leaf} low={C.coral} trim={C.sun} pat="buti" bindi look={1} l={[[34, -190], [96 + sway(t, 0.7, 12), -176]]} r={[[66, -200], [118 - sway(t, 0.7, 12), -190]]} hair="bun" /></G>
          <G x={tall ? 740 : 1300} y={f + 60} s={s}><Kid hair="crop" skin={C.skin2} eyes="closed" mouth="o" look={-0.5} r={[[36, -150], [14, -166 + sway(t, 2.6, 4)]]} tilt={sway(t, 3, 6)} /></G>
          {[0, 1, 2].map((i) => { const q = t >= STILL ? 0.5 : (t * 0.7 + i / 3) % 1, I = put[i]; return <G key={i} x={mix(tx - (tall ? 190 : 150), tx, q)} y={ty - 180 - Math.sin(q * Math.PI) * 130 + q * 30} s={(1 - q * 0.4) * (tall ? 1.1 : 0.9)} r={q * 120} o={q < 0.9 ? 1 : 0}><I /></G>; })}</>}
        {b === 1 && <><G x={tall ? 740 : 1370} y={f + 56} s={s}><Adult top={C.leaf} low={C.coral} trim={C.sun} pat="buti" bindi look={-1} l={[[-50, -188], [-8, -150]]} r={[[50, -188], [8, -150]]} hair="bun" /></G>
          <G x={mix(tall ? 740 : 1300, tall ? 250 : 790, go(bt, 0, 0.9))} y={f + 60} s={s}><Kid hair="crop" skin={C.skin2} look={1} mouth="smile" l={[[30, -110], [66, -140 + sway(t, 1.6, 10)]]} r={[[56, -140], [88, -164 + sway(t, 1.6, 10, 1)]]} /></G>
          {[0, 1, 2].map((i) => { const q = smooth(bt, 1.2 + i * 1.1, 0.9), I = put[i]; return q < 1 ? <G key={i} x={mix((tall ? 330 : 860) + i * 44, tx, q)} y={mix(f + 90, ty - 160, q) - Math.sin(q * Math.PI) * 190} s={(1 - q * 0.4) * (tall ? 1.2 : 1)} r={(1 - q) * -10}><I c={i ? C.coral : C.leaf} /></G> : null; })}
          <G x={tall ? 740 : 1370} y={f - (tall ? 560 : 500)} s={pop(bt, 2.4)}>{[0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * 36} cy={sway(t, 1.2, 7, i)} r={11} fill={C.maroon} stroke={C.ink} strokeWidth={4} />)}</G></>}
        {b === 2 && <G x={mix(tall ? 250 : 790, tall ? 690 : 1330, go(bt, 0, 1.3))} y={f + 60} s={s}><Kid hair="crop" skin={C.skin2} bag={C.blue} look={bt > 1.4 ? -1 : 1} mouth={bt > 1.4 ? "o" : "smile"} walk={bt < 1.3 ? sway(t, 0.5, 1) : 0} r={bt > 1.4 ? [[46, -140], [34, -176]] : undefined} /></G>}
        <G x={b === 2 ? 0 : tx} y={ty - 14} s={(tall ? 1.35 : 1.1) * (b === 2 ? 0 : 1)}><Bag open={1} /></G>
        <G x={b === 2 ? tx : tx + (tall ? 150 : 128)} y={b === 0 ? f + (tall ? 130 : 90) : ty - 14} s={b === 2 ? 1.8 + sway(bt, 1.4, 0.12) : b === 1 ? 0.8 : 0}><Crayons /></G>
        {b === 0 && <Title n={n} c={C.maroon} lines={["Every morning, we pack for him."]} tallLines={["Every morning,", "we pack for him."]} />}{b === 1 && <Title n={n} c={C.maroon} lines={["Let him pack. Then wait."]} tallLines={["Let him pack.", "Then wait."]} />}{b === 2 && <Title n={n} c={C.maroon} lines={["Forgot the crayons?", "Tomorrow, he looks for them."]} tallLines={["Forgot the crayons?", "Tomorrow, he looks", "for them."]} ts={82} y={130} size={74} />}
        {b > 0 && <Page n={b === 1 ? n : { ...n, bt: 9 }} p="Your guide, Class III, page 9" words="“keeping the bag at appropriate place”" />}
      </g>
    );
  },
};

// ---------- height marks on the door
const frame = box(-70, -92, 140, 118, 5, 1.5);
const marks: Scene = {
  id: "marks", bg: C.pale, steps: ["“Look at your brother.”", "“Look at you, in June.”"],
  draw: (n) => {
    const { t, b, bt, tall } = n, f = tall ? 1360 : 730, small = b ? mix(0.8, 1.28, go(bt, 0.5, 1.6)) : mix(1.05, 0.8, go(t, 0.8, 1.4)), kx = tall ? 520 : 1030, s = tall ? 1.7 : 1.5, H = (k: number) => 236 * s * k;
    return (
      <g><Room floor={f} wall={b ? C.pale : "#c9b7b0"} ground={b ? C.sand : "#8a7a7c"} tall={tall} />
        {b === 0 ? <g>{(tall ? [[250, 640, 1.1], [470, 610, 1.3], [690, 640, 1.1]] : [[960, 270, 1.05], [1170, 250, 1.25], [1380, 270, 1.05]]).map(([x, y, q], i) => <G key={i} x={x} y={y} s={q * pop(t, 0.1 + i * 0.15)}><Ink d={frame} fill={C.sun} /><path d={box(-56, -78, 112, 90, 3, 1)} fill={C.cream} stroke={C.ink} strokeWidth={4} /><G y={6} s={0.56}><Trophy /></G></G>)}
          <G x={tall ? 240 : 760} y={f + 60} s={s}><Adult wear="shirt" top={C.aqua} low={C.ink} trim={C.white} hair="short" tash look={1} mouth="flat" r={[[70, -236], [118, -296 + sway(t, 1.4, 6)]]} /></G>
          <G x={tall ? 640 : 1150} y={f + 60} s={s * small}><Kid hair="bob" eyes="down" mouth="sad" tilt={6} l={[[-34, -108], [-8, -84]]} r={[[34, -108], [8, -84]]} /></G></g>
          : <g><Ink d={box(kx + (tall ? 130 : 130), f - (tall ? 720 : 560), 60, (tall ? 720 : 560), 4, 1)} fill={C.amber} /><Ink d={box(kx + 190, f - (tall ? 700 : 540), tall ? 260 : 300, tall ? 700 : 540, 4, 1)} fill={C.sea} off={0} />
            <G x={tall ? 200 : 760} y={f + 60} s={s}><Adult top={C.coral} low={C.blue} trim={C.sun} pat="bud" bindi look={1} hair="plait" mouth="big" l={[[-46, -186], [-18, -150]]} r={[[70, -236], [124, -262 + sway(t, 1.3, 5)]]} /></G>
            {[["June", 0.86], [tall ? "Sept" : "September", 1.02], ["Today", 1.28]].map(([w, k], i) => { const q = go(bt, 0.4 + i * 0.7, 0.5); return <G key={w as string} o={q}><Pen d={`M${kx + 116} ${f + 60 - H(k as number)}h${70 * q}`} c={i === 2 ? C.maroon : C.ink} w={i === 2 ? 11 : 7} /><Small x={kx + (tall ? 200 : 206)} y={f + 72 - H(k as number)} size={tall ? 33 : 34} w={800} c={i === 2 ? C.sun : C.cream}>{w as string}</Small></G>; })}
            <G x={kx} y={f + 60} s={s * small}><Kid hair="bob" mouth="big" look={-0.4} l={[[-44, -114], [-40, -78]]} r={[[44, -114], [40, -78]]} /></G></g>}
        {b === 0 ? <Title n={n} c={C.wine} lines={["“Look at your", "brother.”"]} y={150} size={92} tallLines={["“Look at", "your brother.”"]} ts={98} ty={200} /> : <Title n={n} c={C.maroon} lines={["“Look at you,", "in June.”"]} y={150} size={92} tallLines={["“Look at you,", "in June.”"]} ts={98} />}
        {b === 1 && <Page n={n} at={2.4} p="Your guide, Class VI and VII, page 13" words="“Comparison hinders the healthy development”" />}
      </g>
    );
  },
};

// ---------- the walk
const Mark = ({ s = 1 }: { s?: number }) => <G s={s}><Pen d="M-16 -26Q-14 -52 8 -50T26 -22T2 8V18" c={C.maroon} w={12} /><circle cx={2} cy={42} r={8} fill={C.maroon} /></G>;
const walk: Scene = {
  id: "walk", bg: C.amber, steps: ["Three questions, face to face.", "One walk, side by side."],
  draw: (n) => {
    const { t, b, bt, tall } = n, f = tall ? 1360 : 740, s = tall ? 1.6 : 1.45, step = sway(t, 1, 1), cx = tall ? 450 : 1000, bobs = Math.abs(step) * 6;
    if (b === 0) return (
      <g><Room floor={f} wall={C.pale} ground={C.wine} tall={tall} /><G x={cx} y={tall ? 700 : 240}><Glow id="lampy" r={tall ? 500 : 420} o={0.6} /></G><Pen d={`M${cx} ${tall ? 400 : -200}V${tall ? 640 : 180}`} w={6} /><Ink d={cut([[cx - 70, tall ? 690 : 230], [cx - 30, tall ? 630 : 170], [cx + 30, tall ? 630 : 170], [cx + 70, tall ? 690 : 230]], 6)} fill={C.maroon} />
        <G x={cx - (tall ? 250 : 330)} y={f + 40} s={s}><Adult wear="kurta" top={C.leaf} low={C.cream} trim={C.sun} hair="short" tash look={1} mouth="flat" r={[[66, -200], [98, -224 + sway(t, 1.2, 8)]]} l={[[20, -190], [70, -170]]} /></G>
        <G x={cx + (tall ? 260 : 340)} y={f + 40} s={s * 1.24}><Kid hair="crop" skin={C.skin2} eyes="down" mouth="flat" look={-0.6} l={[[-32, -110], [-10, -86]]} r={[[32, -110], [10, -86]]} /></G>
        <G x={cx} y={f - (tall ? 200 : 150)} s={tall ? 1.32 : 1.2}><Table w={tall ? 260 : 360} /></G>
        {["Marks?", "Homework?", "Phone?"].map((w, i) => <G key={w} x={(tall ? 450 : cx) + (i - 1) * (tall ? 16 : 40)} y={(tall ? 800 : 300) + i * (tall ? 112 : 92)} s={pop(bt, 0.6 + i * 0.5)} r={(i - 1) * 3}><Ink d={box(-128, -40, 256, 78, 26, 1.5)} fill={[C.white, C.sun, C.coral][i]} /><Words x={0} y={14} size={40} a="middle" c={C.ink}>{w}</Words></G>)}
        <Title n={n} c={C.maroon} lines={["Three questions,", "face to face."]} y={130} tallLines={["Three questions,", "face to face."]} size={80} />
      </g>);
    const h = tall ? 900 : 430;
    return (
      <g><Blocks /><Fill c="#f7c777" /><Fill c="url(#grain)" /><G x={tall ? 700 : 760} y={h - (tall ? 60 : 40)}><Sun t={t} r={tall ? 120 : 110} c={C.coral} /></G>
        <Ink d={blob([[-400, h + 30], [0, h - 70], [260, h - 30], [560, h - 96], [860, h - 26], [1240, h - 80], [1700, h - 20], [2200, h + 30]], 1)} fill={C.teal} off={0} />
        <Sea t={t} rows={[{ y: h + 10, L: 130, a: 12, c: C.aqua, v: 8 }, { y: h + 80, L: 190, a: 18, c: C.sea, v: 14 }]} />
        <rect x={-2600} y={f - (tall ? 40 : 60)} width={7000} height={3000} fill={C.sand} /><rect x={-2600} y={f - (tall ? 40 : 60)} width={7000} height={3000} fill="url(#grain)" /><Pen d={`M-2600 ${f - (tall ? 40 : 60)}H4400`} w={5} />
        {Array.from({ length: 14 }, (_, i) => <G key={i} x={-300 + i * 170 - (t >= STILL ? 0 : (t * 46) % 170)} y={f - (tall ? 40 : 60)}><Ink d={box(-9, -86, 18, 90, 4, 0.8)} fill={C.cream} off={0} w={4} /></G>)}<Pen d={`M-2600 ${f - (tall ? 120 : 140)}H4400M-2600 ${f - (tall ? 86 : 106)}H4400`} c={C.ink} w={12} /><Pen d={`M-2600 ${f - (tall ? 120 : 140)}H4400M-2600 ${f - (tall ? 86 : 106)}H4400`} c={C.cream} w={5} />
        <G x={cx - (tall ? 120 : 110)} y={f + 130 - bobs} s={s}><Adult wear="kurta" top={C.leaf} low={C.cream} back hair="short" walk={step * 0.4} r={[[52, -190], [40, -150]]} /></G>
        <G x={cx + (tall ? 130 : 110)} y={f + 130 - (6 - bobs)} s={s * 1.24}><Kid hair="crop" skin={C.skin2} back walk={-step * 0.4} /></G>
        <G x={cx + (tall ? 100 : 330)} y={f - (tall ? 700 : 420)} s={pop(bt, 1.5)}><Say w={tall ? 470 : 440} h={130}><Words x={0} y={18} size={50} a="middle" c={C.maroon}>“So, today…”</Words></Say></G>
        <Title n={n} c={C.maroon} lines={["One walk,", "side by side."]} tallLines={["One walk,", "side by side."]} size={92} y={150} ts={100} />
        <Page n={n} at={2.2} ty={1610} p="Your guide, Class IX, page 20" words="“a short walk and listen to them patiently”" />
      </g>
    );
  },
};

// ---------- from one line to one film
const film: Scene = {
  id: "film", bg: C.deep, steps: ["One line from your guide.", "One of your teachers says it.", "One small film. It fits in a pocket."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at: P[] = tall ? [[470, 540], [470, 900], [470, 1350]] : [[290, 510], [780, 510], [1300, 510]], q = b === 0 ? 0 : b - 1 + smooth(bt, 0, 1.2), i0 = Math.min(1, Math.floor(q)), fr = clamp(q - i0), px = mix(at[i0][0], at[i0 + 1][0], fr), py = mix(at[i0][1], at[i0 + 1][1], fr);
    const seen = (i: number) => (i < b ? 1 : i === b ? pop(bt, b ? 0.7 : 0.4, 0.8) : 0), sc = tall ? 1.02 : 1;
    const rope: P[] = tall ? [[62, 380], [70, 560], [58, 900], [70, 1350], [62, 1760]] : [[-60, 300], [290, 268], [780, 292], [1300, 262], [1700, 300]];
    return (
      <g><Blocks /><Fill c={C.abyss} /><Under t={t} top={-200} step={tall ? 560 : 320} />
        <Pen d={line(rope)} c={C.ink} w={14} /><Pen d={line(rope)} c={C.sand} w={6} />
        <G x={at[0][0]} y={at[0][1]} s={sc * seen(0)} r={tall ? 0 : sway(t, 4.4, 1)}><Ink d={tall ? box(-330, -160, 660, 300, 8, 3) : box(-190, -210, 380, 450, 8, 3)} fill={C.cream} w={6} />
          {tall ? <><Words x={0} y={-60} size={44} a="middle" c={C.maroon}>{["“…a short walk and", "listen to them", "patiently”"]}</Words></> : <Words x={0} y={-116} size={41} a="middle" c={C.maroon}>{["“…a short walk", "and listen to", "them patiently”"]}</Words>}
          {!tall && <><G y={134} s={0.4} x={-40}><Adult wear="kurta" top={C.leaf} low={C.cream} back hair="short" /></G><G y={134} s={0.48} x={44}><Kid back hair="crop" /></G></>}<Small x={0} y={tall ? 118 : 204} size={24} a="middle" c={C.blue}>Your guide, page 20</Small></G>
        {b > 0 && <G x={at[1][0]} y={at[1][1]} s={sc * seen(1)}><Ink d={tall ? box(-330, -190, 660, 380, 8, 3) : box(-230, -210, 460, 450, 8, 3)} fill={C.pale} w={6} /><rect x={tall ? -324 : -224} y={tall ? 110 : 150} width={tall ? 648 : 448} height={tall ? 74 : 84} fill={C.sand} /><Pen d={tall ? "M-326 110H326" : "M-226 150H226"} />
          <G x={tall ? -130 : -92} y={tall ? 170 : 212} s={1.04}><Adult top={C.maroon} low={C.sun} trim={C.sun} pat="buti" bindi look={0.8} hair="bun" mouth={(t >= STILL ? 1 : Math.floor(t * 3) % 3) ? "big" : "smile"} r={[[60, -196], [84, -226 + sway(t, 1.5, 12)]]} /></G>
          <G x={tall ? 180 : 134} y={tall ? 170 : 212}><Pen d="M0 -140L-40 0M0 -140L40 0M0 -140V0" w={9} /><Ink d={box(-26, -226, 52, 92, 8, 1)} fill={C.ink} off={0} /><rect x={-18} y={-216} width={36} height={72} fill={C.aqua} /><circle cx={16} cy={-240} r={8} fill={Math.floor(t * 1.4) % 2 ? C.coral : C.wine} stroke={C.ink} strokeWidth={3} /></G></G>}
        {b > 1 && <G x={at[2][0]} y={at[2][1] + (tall ? 0 : 10)} s={(tall ? 0.94 : 1) * seen(2)} r={sway(t, 5, 1.4)}><Phone id="filmp" w={300} h={tall ? 560 : 540} bg="#f7c777"><rect x={-150} y={-20} width={300} height={90} fill={C.sea} /><rect x={-150} y={60} width={300} height={260} fill={C.sand} /><circle cx={70} cy={-40} r={36} fill={C.coral} stroke={C.ink} strokeWidth={4} /><rect x={-150} y={-24} width={300} height={8} fill={C.ink} opacity={0.25} /><G x={-46} y={186} s={0.62}><Adult wear="kurta" top={C.leaf} low={C.cream} back hair="short" walk={sway(t, 1, 0.4)} /></G><G x={48} y={186} s={0.74}><Kid back hair="crop" walk={sway(t, 1, 0.4, 3)} /></G><rect x={-120} y={-216} width={240} height={96} rx={12} fill={C.maroon} /><Words x={0} y={-178} size={31} a="middle" c={C.cream}>{["Ask nothing.", "Just walk."]}</Words><rect x={-126} y={222} width={252} height={8} rx={4} fill={C.cream} /><rect x={-126} y={222} width={252 * (t >= STILL ? 0.6 : (bt / 8) % 1)} height={8} rx={4} fill={C.maroon} /></Phone></G>}
        <G x={tall ? 64 : px} y={tall ? py : 276 + sway(t, 2, 4)} s={1}><Pearl id="ropep" r={34} /></G>
        {b === 0 && <Title n={n} lines={["One line from your guide."]} tallLines={["One line from", "your guide."]} />}{b === 1 && <Title n={n} lines={["One of your teachers says it."]} tallLines={["One of your", "teachers says it."]} />}{b === 2 && <Title n={n} lines={["One small film. It fits in a pocket."]} tallLines={["One small film.", "It fits in a pocket."]} size={74} />}
        {b === 2 && <Note n={n} o={0.95} y={834} ty={1665} at={1.4} tall={["Drawn people. No child’s face. No child’s name."]}>Drawn people. No child’s face. No child’s name.</Note>}
      </g>
    );
  },
};
export const partB = { bottle, pearl, hall, bag, marks, walk, film };
void [Bed, Play, Mark];
