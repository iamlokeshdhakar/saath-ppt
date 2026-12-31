import { C, Cloth, Felt, G, Glow, Line, SANS, Thread, Words } from "../kit/felt";
import { Foal, Heart, Patch } from "../kit/foal";
import { Adult, Kid } from "../kit/dolls";
import { Bunting, Curtain, Phone, Say, Tag } from "../kit/things";
import { along, blob, box, clamp, edge, feather, go, hop, line, mix, poly, pop, seeded, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now, Scene } from "./types";
import { Logo } from "../kit/logo";
import { Note, Title, wide } from "./parts";

// ---------- 1. the horse on every shirt
const badge: P[] = [[0, -118], [60, -112], [100, -90], [96, -4], [62, 62], [0, 110], [-62, 62], [-96, -4], [-100, -90], [-60, -112]];
const badgeEdge = along(badge.map(([x, y]): P => [x * 1.62, y * 1.62]), true);
const cloth = blob([[-560, -330], [-250, -440], [250, -440], [560, -330], [640, 40], [620, 900], [-620, 900], [-640, 40]]);
const horse: Scene = {
  id: "horse", bg: C.navy, steps: ["There is a winged horse on every Sian shirt.", "What if it told your story?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1150, s: 0.9 } : { x: 1230, y: 545, s: 0.9 };
    const sewn = smooth(t, 0.5, 2.4), out = b ? smooth(bt, 0.3, 1.5) : 0;
    const start: P = [at.x - 14 * at.s, at.y + 168 * at.s], end: P = tall ? [430, 860] : [420, 812];
    const fx = mix(start[0], end[0], out), fy = mix(start[1], end[1], out) - Math.sin(out * Math.PI) * (tall ? 200 : 250);
    return (
      <g>
        <Cloth c={C.navy} />
        <G {...at}>
          <Felt d={cloth} c={C.gold} st={C.amber} pad={10} sh={14} w={5} on={18} off={12} />
          <Felt d={poly([[-250, -452], [-40, -452], [6, -300], [-104, -196], [-300, -376]], 22)} c={C.navy} st={C.soft} pad={8} />
          <Felt d={poly([[250, -452], [40, -452], [-6, -300], [104, -196], [300, -376]], 22)} c={C.navy} st={C.soft} pad={8} />
          <Line d="M0 -250V-190" c={C.amber} w={7} />
          <G y={70}>
            <Felt d={blob(badge.map(([x, y]): P => [x * 1.62, y * 1.62]))} c={C.navy} st={false} pad={30} sh={10} />
            <Felt d={blob(badge.map(([x, y]): P => [x * 1.62, y * 1.62]))} c={C.sky} st={false} pad={0} sh={0} />
            <Thread pts={badgeEdge} k={sewn} c={C.gold} w={11} on={24} off={14} />
            {b > 0 && <G x={-14} y={98} s={0.86} r={-10} o={0.2 * go(bt, 0.4, 0.6)}><Foal legs="fly" flap={0.5} sh={0} /></G>}
          </G>
        </G>
        {b === 0 ? <G x={start[0]} y={start[1]} s={0.86 * at.s * mix(0.9, 1, pop(t, 0.2))} r={-10} o={go(t, 0.2)}><Foal legs="fly" flap={0.5 + sway(t, 2.6, 0.12)} eyes={t < 900 && t % 4 > 3.82 ? "closed" : "open"} sh={0} /></G>
          : <G x={fx} y={fy + (out >= 1 ? hop(bt, 1.8, 0.5, 16) : 0)} s={mix(0.86 * at.s, tall ? 1.05 : 1.08, out)} r={mix(-10, 0, out)}><Foal legs={out < 0.95 ? "fly" : "stand"} flap={out < 0.95 ? Math.sin(bt * 16) * 0.8 : -0.4 + sway(t, 3, 0.08)} mouth="big" tail={sway(t, 1.6, 8)} nod={sway(t, 3.2, 3)} /></G>}
        <G x={tall ? 370 : 110} y={tall ? 90 : 74} o={go(t, 0.3)}><Logo light w={160} /></G>
        {b === 0 ? <Title n={n} at={0.7} size={86} y={300} ts={88} ty={300} lines={["There is a", "winged horse", "on every", "Sian shirt."]} tall={["There is a winged", "horse on every", "Sian shirt."]} /> : <Title n={n} at={0.9} size={84} y={270} ts={88} ty={300} lines={["What if it told", "your story?"]} />}
        {b === 0 && <Words x={tall ? 450 : 112} y={tall ? 556 : 654} size={tall ? 32 : 27} font={SANS} a={tall ? "middle" : "start"} c={C.sky} o={go(t, 1.8)} lh={1.3}>{tall ? "A short story, for Sian International School" : ["A short story,", "for Sian International School"]}</Words>}
      </g>
    );
  },
};

// ---------- 2. one feather for each review
const ALL = 563, FIVE = 521;
/** Two wings made of exactly 563 small feathers, in rows. */
const wings = (() => {
  const rows = [14, 20, 26, 32, 38, 44, 50, 57.5], groups: { d: string; row: number; five: boolean }[] = [];
  let id = 0;
  const parts: Record<string, string> = {};
  const place = (side: 1 | -1, r: number, i: number, count: number) => {
    const u = (i + 0.5) / count, reach = 150 + r * 72, a = mix(-1.3, 0.16, u);
    const x = side * (20 + Math.cos(a) * reach * 1.13), y = Math.sin(a) * reach * 0.74 + u * 40;
    const l = 42 + r * 6.4, w = 14.5 + r * 0.5, turn = side * mix(20, 118, u);
    const k = (turn * Math.PI) / 180, rot = ([px, py]: P): string => `${(x + px * Math.cos(k) - py * Math.sin(k)).toFixed(1)} ${(y + px * Math.sin(k) + py * Math.cos(k)).toFixed(1)}`;
    const nums = feather(l, w).match(/-?\d+(\.\d+)?/g)!.map(Number), p = (j: number) => rot([nums[j], nums[j + 1]]);
    const five = Math.floor(((id + 1) * (ALL - FIVE)) / ALL) === Math.floor((id * (ALL - FIVE)) / ALL);
    parts[`${r}-${five}`] = (parts[`${r}-${five}`] ?? "") + `M${p(0)}C${p(2)} ${p(4)} ${p(6)}C${p(8)} ${p(10)} ${p(12)}Z`;
    id++;
  };
  rows.forEach((c, r) => { const left = Math.floor(c), right = Math.ceil(c); for (let i = 0; i < left; i++) place(-1, r, i, left); for (let i = 0; i < right; i++) place(1, r, i, right); });
  for (const key of Object.keys(parts)) { const [r, five] = key.split("-"); groups.push({ d: parts[key], row: +r, five: five === "true" }); }
  return { groups, made: id };
})();
export const feathersMade = wings.made;
const feathers: Scene = {
  id: "feathers", bg: C.deep, steps: ["Parents have already given you wings.", "563 reviews on Google. 521 give five stars."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1080, s: 0.56 } : { x: 800, y: 640, s: 0.92 };
    const beat = 1 + sway(t, 3.4, 0.012), lit = b ? go(bt, 0.2, 1) : 0;
    return (
      <g>
        <Cloth c={C.deep} />
        <G {...at}><Glow id="fw" r={640} c="#3f59b8" />
          <G s={beat}>{wings.groups.map((g, i) => { const k = go(t, 0.5 + g.row * 0.17, 0.8); return <G key={i} o={k} s={mix(0.7, 1, k)} y={(1 - k) * -60}><path d={g.d} fill={g.five ? C.white : "#8fa3da"} stroke="#141d47" strokeWidth={1.4} />{g.five && lit > 0 && <path d={g.d} fill={C.gold} stroke="#a8700f" strokeWidth={1.2} opacity={clamp(lit * 1.6 - g.row * 0.08)} />}</G>; })}</G>
          <G x={tall ? -12 : -10} y={172} s={tall ? 1.35 : 1.1}><Foal wing={0} nod={sway(t, 3, 3)} tail={sway(t, 1.8, 8)} eyes="up" mouth={b ? "big" : "smile"} /></G>
        </G>
        {b === 0 ? <Title n={n} a="middle" x={800} y={118} size={74} ty={260} lines={["Parents have already given you wings."]} tall={["Parents have", "already given", "you wings."]} />
          : <Title n={n} a="middle" x={800} y={118} size={74} ty={260} c={C.gold} lines={["563 reviews. 521 give five stars."]} tall={["563 reviews.", "521 give", "five stars."]} />}
        <Note n={n} a="middle" x={800} y={868} tall={["One feather for each Google review.", "Lalghati 295, Chunabhatti 268. Read 30 December 2026."]}>One feather for each Google review: Lalghati 295, Chunabhatti 268. Read on 30 December 2026.</Note>
      </g>
    );
  },
};

// ---------- 3. caring. but how?
const labelEdge = edge(-330, -92, 660, 184);
const caring: Scene = {
  id: "caring", bg: C.cream, steps: ["They keep writing one word: caring.", "A new parent reads it and asks: how?", "Don't say caring. Show it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, c = tall ? { x: 450, y: b === 2 ? 1020 : 900, s: 1.02 } : { x: 800, y: 470, s: 1.08 };
    const k = smooth(t, 0.6, 1.8), lift = b === 2 ? go(bt, 0.3, 0.9) : 0, ask = b === 1 ? go(bt, 0.2) : b === 2 ? 1 : 0;
    const small: [string, number, number, number, number][] = [["supportive", tall ? 230 : 330, tall ? 560 : 300, -5, 360], ["dedicated", tall ? 660 : 1270, tall ? 600 : 290, 4, 340], ["understanding", tall ? 270 : 330, tall ? 1250 : 700, 4, 430], ["homely", tall ? 690 : 1290, tall ? 1220 : 690, -5, 270]];
    return (
      <g>
        <Cloth c={C.cream} line={C.amber} o={0.13} />
        {small.map(([w, x, y, r, wd], i) => <G key={w} x={x} y={y + sway(t, 5, 3, i)} r={r} o={go(t, 1.6 + i * 0.2) * (b ? 0 : 0.92)}><Tag w={wd} size={46} c={C.white} st="#d9c89a" ink={C.blue}>{w}</Tag></G>)}
        <G {...c} x={c.x - (tall ? 0 : 160) * (b === 1 ? go(bt, 0) : 0)} y={c.y - (tall ? 160 : 0) * (b === 1 ? go(bt, 0) : 0)}>
          {lift > 0 && <G o={clamp(lift * 2)}>
            <Felt d={box(-400, -235, 800, 470, 20)} c={C.mint} st={C.leaf} pad={10} sh={10} w={4} />
            <path d={box(-400, 130, 800, 105, 16)} fill="#8fc9ae" />
            <G x={-110} y={176} s={1.02}><Adult kneel hair="bun" top={C.coral} trim={C.gold} look={1} mouth="smile" eyes="down" r={[[74, -196], [118, -158]]} l={[[-30, -190], [58, -150]]} tilt={6} /></G>
            <G x={100} y={176} s={1.12}><Kid hair="buns" skin={C.skin3} look={-0.8} mouth={bt > 1.6 ? "smile" : "flat"} l={[[-44, -84], [-22, -62]]} r={[[42, -76], [22, -58]]} /></G>
            <G x={0} y={-178 + sway(t, 3, 4)} s={pop(bt, 1.5)}><Say w={480} h={82} tail={-70}><Words y={13} size={36} a="middle" c={C.navy}>One button you, one me.</Words></Say></G>
          </G>}
          <G y={mix(0, tall ? -400 : -330, lift)} sy={mix(1, 0.5, lift)} sx={mix(1, 0.62, lift)} o={1 - lift * 0.0}>
            <Felt d={box(-330, -92, 660, 184, 14)} c={C.white} st={false} pad={14} sh={9} />
            <Thread pts={labelEdge} k={k} c={C.coral} w={6} on={18} off={12} />
            <Words y={50} size={176} a="middle" c={C.coral} o={go(t, 0.9, 1)}>caring</Words>
          </G>
        </G>
        {b === 1 && <G x={tall ? 450 : 1330} y={tall ? 1580 : 846} o={ask} s={tall ? 1.25 : 1.05}>
          <Adult wear="kurti" hair="long" top={C.leaf} low={C.navy} look={-0.8} mouth="flat" eyes="down" l={[[-56, -186], [-30, -166]]} r={[[44, -180], [-8, -160]]} skin={C.skin3} />
          <G x={-22} y={-172} r={-6}><Felt d={box(-15, -26, 30, 52, 6)} c={C.ink} st={false} pad={3} sh={2} /></G>
        </G>}
        {b === 1 && <G x={tall ? 640 : 1100} y={tall ? 1080 : 640} s={pop(bt, 0.6)}><Say w={230} h={110} tail={tall ? -50 : 80}><Words y={22} size={62} a="middle" c={C.navy}>How?</Words></Say></G>}
        {b === 0 && <Title n={n} c={C.navy} a="middle" x={800} y={130} size={74} lines={["They keep writing one word."]} tall={["They keep", "writing one word."]} />}
        {b === 1 && <Title n={n} c={C.navy} a="middle" x={800} y={130} size={74} lines={["A new parent reads it and asks:"]} tall={["A new parent", "reads it and asks:"]} />}
        {b === 2 && <Title n={n} c={C.navy} a="middle" x={800} y={tall ? 130 : 838} size={78} ty={250} at={0.6} lines={["Don't say caring. Show it."]} tall={["Don't say caring.", "Show it."]} />}
        {b === 0 && <Note n={n} c={C.navy} a="middle" x={800} tall={["Words from Sian's Google reviews.", "Read 30 December 2026."]}>Words from Sian's Google reviews, read on 30 December 2026.</Note>}
      </g>
    );
  },
};

// ---------- 4. the flight, and the wings growing
const Crowd = ({ y, t, tall }: { y: number; t: number; tall: boolean }) => <g>{Array.from({ length: tall ? 6 : 10 }, (_, i) => { const x = (tall ? 30 : 60) + i * 165, up = seeded(i) * 30; return <G key={i} x={x} y={y + (i % 2) * 26}><Felt d={box(-76, 16, 152, 240, 60)} c="#0c1233" st={false} pad={2} sh={0} /><circle cx={0} cy={-30} r={46} fill="#0c1233" />{i % 3 === 0 && <circle cx={0} cy={-84} r={20} fill="#0c1233" />}<G x={48} y={-86 - up + sway(t, 2 + seeded(i + 4), 4, i)} r={-6 + (i % 3) * 6}><Line d="M-6 90L0 26" c="#0c1233" w={18} /><Felt d={box(-19, -34, 38, 66, 7)} c="#0c1233" st={false} pad={4} sh={0} /><path d={box(-17, -31, 34, 58, 4)} fill="#ffe9a6" /></G></G>; })}</g>;
const calendar = <G><Felt d={box(-62, -64, 124, 128, 10)} c={C.white} st={false} pad={6} /><path d={box(-68, -70, 136, 42, 10)} fill={C.coral} /><Words y={26} size={50} a="middle" c={C.navy}>Tue</Words></G>;
const flight: Scene = {
  id: "flight", bg: C.navy, steps: ["Everyone sees the flight.", "Who sees the wings growing?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, H = (tall ? 1700 : 900) + 700, down = b ? smooth(bt, 0.1, 1.5) : 0;
    const beat = t >= 900 ? 0.6 : Math.sin(t * 7) * 0.7, small = t >= 900 ? 0.2 : Math.sin(t * 13) * 0.8;
    const floor = tall ? 1360 : 742, fy = tall ? 1250 : 742;
    return (
      <g>
        {down < 1 && <G y={-down * H}>
          <Cloth c={C.navy} />
          <G x={tall ? 450 : 800} y={tall ? 780 : 420}><Glow id="spot" r={tall ? 460 : 480} c="#ffe08a" /></G>
          <path d={`M-2600 ${floor}H4400V${H + 900}H-2600Z`} fill="#8a4f34" /><Line d={`M-2600 ${floor}H4400`} c="#6d3b26" w={10} />
          <G x={tall ? -60 : -10} y={tall ? 330 : 0}><Curtain w={tall ? 220 : 330} h={floor - (tall ? 330 : 0)} /></G><G x={tall ? 960 : 1610} y={tall ? 330 : 0}><Curtain w={tall ? 220 : 330} h={floor - (tall ? 330 : 0)} flip /></G>
          <Bunting from={[tall ? -40 : 260, tall ? 350 : 196]} to={[tall ? 940 : 1340, tall ? 350 : 196]} sag={tall ? 60 : 56} n={tall ? 9 : 13} />
          <G x={tall ? 450 : 800} y={tall ? 520 : 300} s={pop(t, 0.4) * (tall ? 1 : 0.82)}><Tag w={300} size={80} c={C.gold} st={C.navy}>Utsav</Tag></G>
          <G x={(tall ? 440 : 780) + sway(t, 6, 60)} y={(tall ? 1060 : 704) + sway(t, 2.4, 14)} s={tall ? 1.35 : 1.06} r={-6 + sway(t, 3, 3)}><Foal legs="fly" flap={beat} mouth="big" tail={sway(t, 1, 14)} sh={8} /></G>
          {[...Array(16)].map((_, i) => <circle key={i} cx={(tall ? 160 : 360) + seeded(i) * (tall ? 580 : 880)} cy={(tall ? 480 : 240) + ((seeded(i + 9) * 520 + (t >= 900 ? 0 : t * 46)) % (tall ? 860 : 470))} r={7} fill={[C.coral, C.gold, C.leaf, C.white][i % 4]} />)}
          <Crowd y={floor + 70} t={t} tall={tall} />
        </G>}
        {down > 0 && <G y={(1 - down) * H}>
          <Cloth c={C.cream} line={C.amber} o={0.13} top={down >= 1 ? -2700 : -300} />
          <path d={`M-2600 ${fy}H4400V${H + 900}H-2600Z`} fill="#e8c48d" /><Line d={`M-2600 ${fy}H4400`} c="#d2a562" w={8} />
          <G x={tall ? 160 : 210} y={tall ? 640 : 360} r={-3}>{calendar}</G>
          <G x={tall ? 660 : 1420} y={tall ? 640 : 330}><Felt d={box(-150, -110, 300, 210, 10)} c="#2f6c56" st={C.mint} pad={9} /><Words y={-14} size={64} a="middle" c={C.cream}>1, 2, 3…</Words><Line d="M-90 44H90" c={C.mint} w={5} o={0.6} /></G>
          <G x={tall ? 440 : 800} y={fy + (tall ? 130 : 60)} s={tall ? 1.3 : 1.12}>
            <Felt d={box(-112, -58, 224, 26, 8)} c={C.coral} pad={5} /><Line d="M-88 -30V0M88 -30V0" c={C.brown} w={16} />
            <G y={-66 + (t >= 900 ? 0 : -Math.abs(Math.sin(t * 3.2)) * 16)}><Foal wing={0.2} flap={small} eyes="closed" mouth="flat" tail={sway(t, 0.8, 12)} /></G>
          </G>
          <G x={tall ? 150 : 490} y={fy + (tall ? 260 : 74)} s={tall ? 1.3 : 1.22}><Kid hair="crop" skin={C.skin2} mouth="big" look={0.9} l={[[-52, -112 + small * 12], [-86, -118 + small * 24]]} r={[[52, -112 + small * 12], [86, -118 + small * 24]]} /></G>
          <G x={tall ? 740 : 1130} y={fy + (tall ? 250 : 84)} s={tall ? 1.2 : 1.12}><Adult hair="bun" top={C.leaf} trim={C.gold} look={-0.9} mouth="smile" l={[[-58, -210], [-74, -258 + sway(t, 1.4, 6)]]} /></G>
        </G>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={122} size={82} ty={220} lines={["Everyone sees the flight."]} tall={["Everyone sees", "the flight."]} /> : <Title n={n} a="middle" c={C.navy} x={800} y={122} size={82} ty={220} at={1.1} lines={["Who sees the wings growing?"]} tall={["Who sees the", "wings growing?"]} />}
      </g>
    );
  },
};
export const partA = { horse, feathers, caring, flight };
export { Heart, Patch, Phone, line };
