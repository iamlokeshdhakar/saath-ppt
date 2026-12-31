import type { ReactNode } from "react";
import { C, Cloth, Felt, G, Line, SANS, Thread, Words } from "../kit/felt";
import { Foal, Patch } from "../kit/foal";
import { Adult, Face, Kid } from "../kit/dolls";
import { House, Phone, Say, Slate, Tick } from "../kit/things";
import { Logo } from "../kit/logo";
import { blob, box, feather, go, hop, line, mix, oval, poly, pop, smooth, star, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Hill, Note, Title } from "./parts";
import { saath } from "../saath";

// ---------- sample posts, one family
const Bee = ({ t }: { t: number }) => <G y={sway(t, 1.6, 6)}><G r={-20 + sway(t, 0.2, 9)}><Felt d={blob([[0, 0], [-34, -36], [-10, -66], [16, -40]])} c={C.white} st="#c9d3ea" pad={4} sh={2} /></G><Felt d={blob([[-52, 0], [-20, -34], [30, -30], [54, 0], [30, 30], [-20, 32]])} c={C.gold} st={false} pad={5} /><path d="M-14 -31Q-2 0 -14 30M12 -31Q24 0 12 30" stroke={C.ink} strokeWidth={13} fill="none" /><circle cx={38} cy={-6} r={5} fill={C.ink} /><Line d="M32 8q7 6 13 -1" c="#7b2f2a" w={3} /><Line d="M36 -30q4 -18 18 -20M46 -24q12 -12 24 -6" w={3.5} /></G>;
const Moon = () => <Felt d="M20 -62A64 64 0 1 0 62 26A52 52 0 0 1 20 -62Z" c={C.gold} st={C.amber} />;
type Post = { bg: string; line?: string; ink: string; top: string; say: string[]; art: (t: number) => ReactNode };
const POSTS: Post[] = [
  { bg: C.navy, ink: C.white, top: "Ask tonight", say: ["Who made you", "laugh today?"], art: (t) => <><G x={-70} y={-16} s={0.95}><Moon /></G><G x={78} y={sway(t, 2.4, 4)} s={1.15}><Face hair="buns" mouth="big" eyes="closed" /></G></> },
  { bg: C.gold, line: C.amber, ink: C.navy, top: "This week in LKG", say: ["We learned to", "say: your turn."], art: (t) => <><G x={-84} y={74} s={0.86}><Kid hair="crop" skin={C.skin2} look={0.8} mouth="smile" r={[[42, -86], [60, -92]]} /></G><G x={84} y={74} s={0.86}><Kid hair="bob" skin={C.skin3} look={-0.8} mouth="big" l={[[-42, -86], [-60, -92]]} /></G><G x={sway(t, 2, 22)} y={-14}><Felt d={oval(0, 0, 24)} c={C.coral} st={C.rose} pad={5} /></G></> },
  { bg: C.coral, line: C.rose, ink: C.white, top: "Community Helpers", say: ["One helmet.", "One full sentence."], art: () => <G y={40} s={1.42}><G y={-4} s={0.95}><Face hair="bob" mouth="big" /></G><G y={-32} s={0.82}><Felt d={blob([[-52, -6], [-46, -44], [0, -72], [46, -44], [52, -6], [0, -18]], 0.9)} c={C.gold} st={C.amber} pad={6} sh={3} /><Felt d={poly([[-64, -12], [64, -12], [70, 2], [-70, 2]], 7)} c={C.gold} st={false} pad={3} sh={2} /></G></G> },
  { bg: C.sky, line: C.white, ink: C.navy, top: "At the gate", say: ["One hug.", "\u201cAfter snack time.\u201d"], art: () => <><G x={-34} y={86} s={0.62}><Adult kneel wear="saree" top={C.leaf} trim={C.gold} hair="bun" look={0.8} eyes="closed" r={[[50, -190], [96, -160]]} l={[[-20, -196], [60, -150]]} /></G><G x={30} y={88} s={0.72}><Kid hair="crop" bag={C.coral} look={-0.8} eyes="closed" l={[[-46, -110], [-66, -124]]} /></G></> },
  { bg: C.leaf, line: C.mint, ink: C.white, top: "Garba practice, day 1", say: ["We turned the wrong", "way. Twice."], art: (t) => <><G x={-84} y={80} s={0.8} r={-6 + sway(t, 1.2, 4)}><Kid wear="frock" top={C.coral} trim={C.gold} hair="bun" skin={C.skin1} look={-1} mouth="big" l={[[-52, -120], [-66, -158]]} r={[[50, -110], [70, -142]]} /></G><G x={84} y={80} s={0.8} r={6 - sway(t, 1.2, 4)}><Kid wear="frock" top={C.gold} trim={C.coral} hair="ponytail" skin={C.skin2} look={1} mouth="o" l={[[-50, -110], [-70, -142]]} r={[[52, -120], [66, -158]]} /></G></> },
  { bg: C.cream, line: C.amber, ink: C.navy, top: "From our wall", say: ["Bee the best", "you can Bee."], art: (t) => <G y={6} s={1.7}><Bee t={t} /></G> },
];
/** One post. 340 wide, 400 high, centre at 0,0. */
const Card = ({ i, t, name = true }: { i: number; t: number; name?: boolean }) => {
  const p = POSTS[i];
  return (
    <g>
      <Felt d={box(-170, -200, 340, 400, 16)} c={p.bg} st={p.line ?? C.soft} pad={9} sh={8} />
      <Words x={-146} y={-152} size={23} font={SANS} w={700} c={p.ink} o={0.85}>{p.top}</Words>
      <G y={-30}>{p.art(t)}</G>
      <Words y={106} size={i === 4 ? 30 : 34} a="middle" lh={1.06} c={p.ink}>{p.say}</Words>
      {name && <><G x={132} y={-164} s={0.17}><Patch w={210} /></G></>}
    </g>
  );
};
const quilt: Scene = {
  id: "quilt", bg: "#e7ecf8", steps: ["This is how it could look.", "Cover the name. You still know it's Sian."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? smooth(bt, 0.1, 1.1) : 0, ph = tall ? { x: 450, y: 960, s: 1.7 } : { x: 1130, y: 460, s: 1.5 };
    const big: P[] = [0, 1, 2, 3, 4, 5].map((i) => (tall ? [260 + (i % 2) * 380, 556 + Math.floor(i / 2) * 402] : [i < 3 ? 730 + i * 330 : 730 + (i - 3) * 330, i < 3 ? 245 : 645]) as P), bs = tall ? 0.94 : 0.89;
    const small: P[] = [0, 1, 2, 3, 4, 5].map((i) => [ph.x + (-1 + (i % 3)) * 87 * ph.s, ph.y + (-86 + Math.floor(i / 3) * 103) * ph.s] as P), ss = 0.245 * ph.s;
    return (
      <g>
        <Cloth c="#e7ecf8" line={C.soft} o={0.12} />
        {b > 0 && <G {...ph} o={go(bt, 0.1)}><Phone w={290} h={470}><G y={-178}><circle cx={-104} r={26} fill={C.gold} /><G x={-104} y={5} s={0.2}><Patch w={210} /></G><path d={box(-62, -20, 176, 18, 9)} fill="#dfe5f3" /><path d={box(-62, 6, 120, 14, 7)} fill="#eaeef8" />
          <G s={pop(bt, 1.3)} x={26} y={-10} r={-3}><Felt d={box(-104, -23, 208, 46, 8)} c={C.coral} st={C.rose} pad={5} sh={4} /><Words y={9} size={25} a="middle" c={C.white}>name covered</Words></G></G><defs><clipPath id="feed"><rect x={-140} y={-140} width={280} height={368} /></clipPath></defs><g clipPath="url(#feed)" opacity={go(bt, 0.9)}>{[5, 3, 0, 1, 4, 2].map((c, i) => <G key={i} x={(-1 + (i % 3)) * 87} y={120 + Math.floor(i / 3) * 103} s={0.245}><Card i={c} t={900} /></G>)}</g></Phone></G>}
        {big.map(([x, y], i) => <G key={i} x={mix(x, small[i][0], k)} y={mix(y, small[i][1], k)} s={mix(bs * pop(t, 0.3 + i * 0.22), ss, k)} r={b ? 0 : (i % 2 ? 1 : -1) * 0.8}><Card i={i} t={b ? 900 : t} /></G>)}
        {b === 0 ? <Title n={n} c={C.navy} y={170} size={74} lines={["This is how", "it could look."]} /> : <Title n={n} c={C.navy} y={200} size={78} lines={["Cover the name.", "You still know", "it's Sian."]} tall={["Cover the name. You", "still know it's Sian."]} ts={74} ty={230} />}
        {!tall && b === 0 && <G x={250} y={780} s={1.05}><Foal flap={sway(t, 2, 0.3)} mouth="big" tail={sway(t, 1.8, 8)} /></G>}
        <Note n={n} c={C.navy} y={b ? 832 : 868} ty={1660} tall={["Samples drawn by Saath. Your teachers have the last word."]}>{b ? "Samples drawn by Saath. Your teachers have the last word." : "Samples drawn by Saath."}</Note>
      </g>
    );
  },
};

// ---------- under the wing: the rules
const NEVER: [string[], number][] = [[["A crying", "child"], -4], [["A child being", "scolded"], 3], [["A face with", "a full name"], -2], [["A song that", "isn't ours"], 4]];
const wing: Scene = {
  id: "wing", bg: C.soft, steps: ["Faces stay under the wing until a parent says yes.", "Four things we never post.", "From May 2027, the data law asks for a parent's yes."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 330, y: 1330, s: 2.1 } : { x: 960, y: 800, s: 1.9 }, open = smooth(t, 0.5, 1.4);
    return (
      <g>
        <Cloth c="#cfdaf5" line={C.white} o={0.3} />
        <Hill y={tall ? 1320 : 780} h={14} c="#a9d6b8" />
        {b === 0 && <>
          <G {...at}><Foal wing={0} eyes="down" mouth="smile" nod={8} tail={sway(t, 2.4, 6)} /></G>
          {[0, 1, 2].map((i) => <G key={i} x={at.x + (tall ? [50, 200, 345] : [-14, 128, 262])[i] * 1} y={at.y + (tall ? 96 : 46) + (i % 2) * 12} s={tall ? 1.3 : 1.12}><Kid hair={(["crop", "buns", "bob"] as const)[i]} skin={[C.skin1, C.skin3, C.skin2][i]} l={[[-42, -80], [-44, -46 + sway(t, 1.4, 3, i)]]} r={[[42, -80], [44, -46]]} /></G>)}
          <G x={at.x - (tall ? 120 : 190)} y={at.y - (tall ? 330 : 296)} r={mix(-60, 0, open)}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <G key={i} r={(tall ? 98 : 97) + i * (tall ? 8.6 : 8)}><Felt d={feather((tall ? 640 : 600) - i * (tall ? 27 : 30), tall ? 176 : 150)} c={i % 2 ? "#eef2fb" : C.white} st="#c9d3ea" pad={8} sh={6} w={4} /></G>)}
            <Felt d={blob([[-60, 20], [-50, -50], [10, -76], [70, -40], [60, 40], [0, 64]])} c={C.white} st="#c9d3ea" pad={8} sh={0} w={4} />
          </G>
        </>}
        {b === 1 && <>{NEVER.map(([w, r], i) => { const x = tall ? [250, 650, 250, 650][i] : [230, 610, 990, 1370][i], y = tall ? (i < 2 ? 660 : 1050) : 440; return (
          <G key={i} x={x} y={y + (tall ? 0 : (i % 2) * 40)} r={r} s={pop(bt, 0.2 + i * 0.35)}><Felt d={box(-160, -150, 320, 300, 18)} c={[C.sky, C.gold, C.mint, C.rose][i]} st={C.white} pad={10} sh={9} /><Words y={-10} size={48} a="middle" lh={1.08} c={C.navy}>{w}</Words>
            <G x={118} y={-128} s={pop(bt, 0.7 + i * 0.35)}><Felt d={oval(0, 0, 40)} c={C.coral} st={false} pad={5} sh={4} /><Line d="M-15 -15L15 15M15 -15L-15 15" c={C.white} w={10} /></G></G>); })}
          <G x={tall ? 450 : 880} y={tall ? 1520 : 850} s={tall ? 0.9 : 0.72}><Foal flap={0.1} mouth="flat" eyes="down" /></G></>}
        {b === 2 && <>
          <G x={tall ? 450 : 1200} y={tall ? 800 : 480} r={sway(t, 5, 0.8)} s={pop(bt, 0.1) * (tall ? 1.15 : 1.08)}>
            <Felt d={box(-270, -250, 540, 500, 20)} c={C.white} st="#c9d3ea" pad={12} sh={12} w={4} /><path d={box(-270, -250, 540, 130, 18)} fill={C.navy} /><Words y={-160} size={66} a="middle" c={C.white}>May 2027</Words>
            {[-150, 150].map((x) => <Line key={x} d={`M${x} -280V-226`} c={C.gold} w={18} />)}
            <Words y={122} size={230} a="middle" c={C.coral}>13</Words><Thread pts={Array.from({ length: 25 }, (_, i): P => [Math.cos(i / 24 * 6.3 - 1.4) * 190, 48 + Math.sin(i / 24 * 6.3 - 1.4) * 146])} k={smooth(bt, 0.7, 1.5)} c={C.gold} w={9} on={18} off={12} />
          </G>
          <G x={tall ? 200 : 790} y={tall ? 1480 : 820} s={tall ? 1.1 : 0.9}><Foal flap={sway(t, 2, 0.4)} mouth="big" eyes="up" tail={sway(t, 1.8, 8)} /></G>
          {tall && <G x={630} y={1350} s={pop(bt, 1.6)}><Say w={380} h={110} tail={-150}><Words y={18} size={50} a="middle" c={C.leaf}>We begin now.</Words></Say></G>}
          {!tall && <G x={530} y={520} s={pop(bt, 1.6)}><Say w={420} h={116} tail={150}><Words y={18} size={54} a="middle" c={C.leaf}>We begin now.</Words></Say></G>}
        </>}
        {b === 0 && <Title n={n} c={C.navy} y={150} size={70} lines={["Faces stay under the wing", "until a parent says yes."]} tall={["Faces stay under", "the wing until a", "parent says yes."]} />}
        {b === 1 && <Title n={n} c={C.navy} a="middle" x={800} y={150} size={78} lines={["Four things we never post."]} tall={["Four things", "we never post."]} />}
        {b === 2 && <Title n={n} c={C.navy} y={150} size={70} lines={["Soon, the data law", "will ask for that yes."]} tall={["Soon, the data law", "will ask for that yes."]} ts={72} />}
        {b === 0 && <Note n={n} c={C.navy} y={832} lines={["In writing. For each use.", "And a parent can take it back."]} />}
        {b === 1 && <Note n={n} c={C.navy} a={tall ? "middle" : "start"} y={832} lines={["Saath's own rules, shaped by the laws on children's dignity", "and copyright, and the advertising code for schools."]} />}
        {b === 2 && <Note n={n} c={C.navy} y={832} lines={["Digital Personal Data Protection Act 2023, Rules 2025.", "Our reading, not legal advice."]} />}
      </g>
    );
  },
};

// ---------- how we work
const work: Scene = {
  id: "work", bg: C.leaf, steps: ["You tell. We draw. You say yes."],
  draw: (n) => {
    const { t, tall } = n, xs = tall ? [450, 450, 450] : [290, 800, 1310], ys = tall ? [640, 1010, 1380] : [500, 500, 500], names = ["You tell.", "We draw.", "You say yes."], s = tall ? 0.92 : 1.16;
    const path: P[] = tall ? [[230, 500], [230, 1500]] : [[150, 500], [1450, 500]];
    const art = [
      <g key="a"><G x={-60} y={92} s={0.62}><Adult hair="bun" top={C.coral} trim={C.gold} look={0.8} mouth="big" r={[[56, -210], [78, -236]]} /></G><G x={62} y={-46 + sway(t, 2, 4)} s={0.8}><Say w={150} h={100} tail={-50}><path d="M-44 -14H40M-44 12H12" stroke={C.soft} strokeWidth={11} strokeLinecap="round" /></Say></G></g>,
      <g key="b"><G y={6} s={0.66} o={go(t, 2)}><G y={110}><Foal flap={sway(t, 2, 0.4)} mouth="smile" /></G></G><Thread pts={[[-110, 92], [-40, 106], [40, 84], [112, 98]]} k={smooth(t, 1.6, 1.4)} c={C.coral} w={6} on={14} off={9} /></g>,
      <g key="c"><G y={-6}><Felt d={box(-78, -92, 156, 190, 10)} c={C.white} st="#c9d3ea" pad={8} /><path d="M-48 -56H48M-48 -28H48M-48 0H20" stroke="#d5dcee" strokeWidth={10} strokeLinecap="round" /><Line d="M-46 58q14 -28 26 -4t24 -6t30 4" c={C.navy} w={5} o={go(t, 3.4)} /></G><G x={76} y={64} s={pop(t, 3.7) * 1.5}><Tick /></G></g>,
    ];
    return (
      <g>
        <Cloth c={C.leaf} />
        <Thread pts={path} k={smooth(t, 0.4, 3)} c={C.gold} w={8} on={20} off={14} needle={false} />
        {names.map((w, i) => <G key={w} x={xs[i]} y={ys[i]}><G x={tall ? -220 : 0} s={pop(t, 0.4 + i * 1.2) * s}><circle cx={5} cy={9} r={164} fill="#0d1433" opacity={0.18} /><Felt d={oval(0, 0, 160)} c={[C.sky, C.cream, C.gold][i]} st={C.navy} pad={12} w={4} /><G s={1.12}>{art[i]}</G></G><Words x={tall ? 0 : 0} y={tall ? 22 : 268} size={tall ? 66 : 64} a={tall ? "start" : "middle"} c={C.white} o={go(t, 0.7 + i * 1.2)}>{w}</Words></G>)}
        <Title n={n} a="middle" x={800} y={150} size={82} lines={["Nothing goes out without your yes."]} tall={["Nothing goes out", "without your yes."]} />
      </g>
    );
  },
};

// ---------- a first month
const KINDS: [string, string, string][] = [["4", "small lessons", C.gold], ["2", "short films", C.coral], ["2", "for the home", C.mint]];
const month: Scene = {
  id: "month", bg: C.deep, steps: ["One small true thing. Then another. A wing."],
  draw: (n) => {
    const { t, tall } = n, at = tall ? { x: 610, y: 1010 } : { x: 1340, y: 640 }, cols = [C.gold, C.gold, C.gold, C.gold, C.coral, C.coral, C.mint, C.mint], L = tall ? 520 : 590;
    return (
      <g>
        <Cloth c={C.deep} />
        <G {...at} s={1}>
          {[7, 6, 5, 4, 3, 2, 1, 0].map((i) => { const k = pop(t, 0.5 + (7 - i) * 0.28); return <G key={i} r={-100 + i * 13 + sway(t, 4, 1.2, i * 0.3)} s={Math.max(0.001, k)}><Felt d={feather(L - (7 - i) * 14, 124)} c={cols[7 - i]} st={C.white} pad={9} sh={8} w={4} /></G>; })}
          <Felt d={blob([[-56, 40], [-60, -36], [0, -72], [58, -30], [52, 42], [0, 64]])} c={C.white} st="#c9d3ea" pad={9} sh={6} w={4} /><G y={0} s={0.42}><Patch w={210} /></G>
        </G>
        {KINDS.map(([a, w, c], i) => <G key={w} x={tall ? 140 : 110} y={(tall ? 1230 : 470) + i * (tall ? 108 : 112)} o={go(t, 1.2 + i * 0.6)}><Words size={tall ? 100 : 104} c={c}>{a}</Words><Words x={tall ? 90 : 92} y={-8} size={tall ? 54 : 52} c={C.white}>{w}</Words></G>)}
        <Title n={n} y={160} size={78} lines={["A first month:", "eight feathers."]} />
        <Note n={n} tall={["A suggestion by Saath. We settle it together."]}>A suggestion by Saath. We settle it together.</Note>
      </g>
    );
  },
};

// ---------- name the horse
const name: Scene = {
  id: "name", bg: C.sky, steps: ["First, let the children name the horse.", "No camera. Just slates and chalk."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 420, y: 1010, s: 1.6 } : { x: 760, y: 720, s: 1.42 }, kids = tall ? [170, 450, 730] : [360, 760, 1200];
    const names = ["Badal?", "Chetak?", "Pankhu?"], base = tall ? 1500 : 850, looks = [{ hair: "short", skin: C.skin1 }, { hair: "buns", skin: C.skin3 }, { hair: "bob", skin: C.skin2 }] as const;
    return (
      <g>
        <Cloth c={C.sky} o={0.4} />
        <Hill y={tall ? 1030 : 640} h={26} c="#a9d6b8" />
        <G {...at} x={at.x - (tall ? 40 : 60)}><Foal flap={sway(t, 2, 0.4)} mouth={b ? "big" : "o"} eyes={b ? "open" : "down"} tail={sway(t, 1.4, 10)} nod={6 + sway(t, 2, 3)} /></G>
        <Hill y={tall ? 1390 : 800} h={12} c="#7dbd97" />
        {kids.map((x, i) => <G key={x} x={x} y={base + (i === 1 ? (tall ? 40 : 30) : 0) + hop(t, 0.8 + i * 0.5, 0.45, 26)} s={tall ? 1.28 : 1.12}><Kid {...looks[i]} back l={[[-46, -128], [-50, -186]]} r={[[46, -128], [50, -186]]} /><G y={-246} s={pop(t, 0.9 + i * 0.5)} r={(i - 1) * 4 + sway(t, 2.4, 2, i)}><Slate w={182} h={104} size={38}>{names[i]}</Slate></G></G>)}
        {b === 0 ? <Title n={n} c={C.navy} y={140} size={74} lines={["First, let the children", "name the horse."]} tall={["First, let the children", "name the horse."]} ts={76} /> : <Title n={n} c={C.navy} y={140} size={74} lines={["No camera.", "Just slates and chalk."]} ts={76} />}
        <Note n={n} c={C.navy} y={284} ty={1640} tall={["This foal is Saath's sketch.", "Your badge stays exactly as it is."]}>This foal is Saath's sketch. Your badge stays exactly as it is.</Note>
      </g>
    );
  },
};

// ---------- begin
const begin: Scene = {
  id: "begin", bg: C.navy, steps: ["Shall we give it wings?"],
  draw: (n) => {
    const { t, tall } = n, X = tall ? 900 : 1600, beat = t >= 900 ? 0.7 : Math.sin(t * 4.4) * 0.8, up = smooth(t, 0.2, 2.6), fx = tall ? 470 : 1020, fy = tall ? 900 : 480;
    const homes = tall ? [120, 330, 560, 790] : [610, 860, 1130, 1390], ground = tall ? 1320 : 742;
    const trail = Array.from({ length: 24 }, (_, i): P => { const k = i / 23; return [mix(-60, fx - 90, k), mix(ground - 60, fy - 90, Math.pow(k, 0.8)) + Math.sin(k * 9) * 34]; });
    return (
      <g>
        <Cloth c={C.navy} />
        {[...Array(22)].map((_, i) => <G key={i} x={(i * 197) % X} y={(tall ? 380 : 40) + ((i * 113) % (tall ? 760 : 520))} s={0.5 + (i % 3) * 0.25} o={0.55 + sway(t, 2 + (i % 4), 0.35, i)}><path d={star(12, 4, 0.36)} fill={i % 3 ? C.white : C.gold} /></G>)}
        <Hill y={ground} h={46} c="#2f6c8a" />
        {[0, 1, 2].map((i) => <G key={i} x={sway(t, 6, 24, i)}><Line d={`M${X * (tall ? 0.1 : 0.42) + i * X * (tall ? 0.3 : 0.2)} ${ground + 80 + i * 24}h${X * (tall ? 0.16 : 0.12)}`} c="#7fb8cf" w={6} o={0.6} /></G>)}
        <path d={line([[-200, ground + 150], [X * 0.3, ground + 120], [X * 0.7, ground + 150], [X + 400, ground + 110]]) + "V4400H-200Z"} fill="#1d4d42" />
        {homes.map((x, i) => <G key={x} x={x} y={ground + (i % 2 ? 6 : 16)} s={(tall ? 0.46 : 0.54) * pop(t, 0.3 + i * 0.2)}><House sign="sian" roof={[C.leaf, C.coral, C.amber, C.soft][i]} door={[C.coral, C.leaf, C.blue, C.amber][i]} /></G>)}
        <Thread pts={trail} k={up} c={C.gold} w={7} on={20} off={14} needle={false} />
        <G x={mix(tall ? -200 : 760, fx, up)} y={mix(ground, fy, up) + sway(t, 3, 14)} s={tall ? 1.5 : 1.3} r={mix(-22, -8, up)}><Foal legs="fly" flap={beat} mouth="big" tail={sway(t, 1.2, 14)} sh={0} /></G>
        <Title n={n} y={210} size={104} ts={98} ty={250} lines={["Shall we", "give it", "wings?"]} tall={["Shall we", "give it wings?"]} at={1} />
        <G x={tall ? 330 : 116} y={tall ? 1470 : 700} o={go(t, 2)}><Logo light w={tall ? 240 : 210} /><Words x={tall ? 120 : 2} y={tall ? 150 : 128} size={tall ? 36 : 28} font={SANS} w={700} a={tall ? "middle" : "start"} c={C.white}>{`WhatsApp ${saath.whatsappShown}`}</Words></G>
      </g>
    );
  },
};
export const partD = { quilt, wing, work, month, name, begin };
