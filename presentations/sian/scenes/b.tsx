import { C, Cloth, Felt, G, Line, SANS, Thread, Words } from "../kit/felt";
import { Foal } from "../kit/foal";
import { Kid } from "../kit/dolls";
import { Cloud, Cup, Hoop, House, Say } from "../kit/things";
import { along, box, go, hop, mix, poly, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Hill, Note, Title } from "./parts";

// ---------- 5. you said it first
const rim = along(Array.from({ length: 16 }, (_, i): P => { const a = (i / 16) * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * 318, Math.sin(a) * 318]; }), true, 8);
const said = ["\u201c\u2026to show parents", "how kids are taught", "in an international school", "and to showcase that", "learning can be fun too.\u201d"];
const first: Scene = {
  id: "first", bg: C.leaf, steps: ["You said it first.", "We would like to help you finish it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 850, s: 1.12 } : { x: 1090, y: 440, s: 1.04 };
    return (
      <g>
        <Cloth c={C.leaf} />
        <G {...at}>
          <Hoop r={332} />
          <Thread pts={rim} k={smooth(t, 0.6, 3)} c={C.gold} w={6} on={16} off={12} />
          {said.map((l, i) => <Words key={l} y={-120 + i * 64} size={i === 2 ? 44 : 50} a="middle" c={i === 1 ? C.coral : C.navy} o={go(t, 1 + i * 0.38)}>{l}</Words>)}
          <G y={-214} o={go(t, 0.6)}><Felt d={poly([[-22, 0], [0, -26], [22, 0], [0, 26]], 6)} c={C.gold} st={false} pad={3} sh={0} /></G>
        </G>
        <G x={tall ? 250 : 330} y={tall ? 1500 : 800} s={tall ? 1.1 : 1.1}><Foal wing={mix(0.5, 1, b ? go(bt, 0.3) : 0)} flap={b ? 0.3 + sway(t, 1.4, 0.3) : -0.4} eyes="up" mouth={b ? "big" : "smile"} tail={sway(t, 1.8, 9)} nod={-6} /></G>
        {b === 0 ? <Title n={n} size={92} y={210} ty={230} lines={["You said", "it first."]} tall={["You said it first."]} ts={92} /> : <Title n={n} size={72} y={196} ty={210} lines={["We'd like to", "help you", "finish it."]} tall={["We'd like to", "help you finish it."]} />}
        <Note n={n} x={860} y={872} tall={["Sian's own words, on its YouTube video", "of 23 November 2019."]}>Sian's own words, on its YouTube video of 23 November 2019.</Note>
      </g>
    );
  },
};

// ---------- eleven pages, one horse
const Stall = ({ i, t }: { i: number; t: number }) => (
  <g>
    <Felt d={box(-58, -112, 116, 112, 8)} c={i % 3 ? C.cream : C.gold} st={C.amber} pad={5} sh={5} />
    <Felt d={poly([[-74, -108], [74, -108], [0, -160]], 8)} c={i < 7 ? C.coral : i < 10 ? C.blue : C.leaf} st={false} pad={5} sh={3} />
    <path d="M-36 0V-62A36 36 0 0 1 36 -62V0Z" fill={C.navy} />
    <G x={-34 + sway(t, 2.6, 3, i * 1.7)} y={42} s={0.42}><g clipPath="url(#stall)"><Foal wing={0} sh={0} eyes={i % 2 ? "open" : "up"} /></g></G>
    <path d="M-44 0H44" stroke="#c98a4b" strokeWidth={12} strokeLinecap="round" /><path d="M-44 -24H44" stroke="#c98a4b" strokeWidth={9} strokeLinecap="round" opacity={0.95} />
  </g>
);
const pages: Scene = {
  id: "pages", bg: C.sky, steps: ["Eleven pages carry your name.", "Four branches. One horse."],
  draw: (n) => {
    const { t, b, bt, tall } = n, pull = b ? smooth(bt, 0.2, 1.4) : 0, end = tall ? { x: 450, y: 1130 } : { x: 800, y: 640 };
    const spots: P[] = Array.from({ length: 11 }, (_, i) => (tall ? [130 + (i % 3) * 320 + (i > 8 ? 160 : 0), 640 + Math.floor(i / 3) * 236] : [i < 6 ? 150 + i * 260 : 280 + (i - 6) * 260, i < 6 ? 420 : 690]) as P);
    const flags = [C.coral, C.gold, C.leaf, C.white];
    return (
      <g>
        <Cloth c={C.sky} o={0.35} />
        <defs><clipPath id="stall"><rect x={-6} y={-330} width={260} height={228} /></clipPath></defs>
        <G x={(tall ? 160 : 260) + sway(t, 20, 30)} y={tall ? 430 : 215} s={0.7}><Cloud /></G><G x={(tall ? 740 : 1400) + sway(t, 24, 30, 2)} y={tall ? 420 : 190} s={0.65}><Cloud /></G>
        <Hill y={tall ? 1250 : 700} h={50} c="#a9d6b8" /><Hill y={tall ? 1420 : 790} h={26} c="#7dbd97" />
        {pull < 1 && <>
          <G o={0.9 * (1 - pull)}><Thread pts={along(spots)} k={b ? 1 : 0} c={C.gold} w={6} needle={false} /></G>
          {spots.map(([x, y], i) => <G key={i} x={mix(x, end.x, pull)} y={mix(y, end.y - 40, pull)} s={pop(t, 0.3 + i * 0.14) * mix(1, 0.2, pull)} o={1 - pull * pull}><Stall i={i} t={t} /><Words y={44} size={25} font={SANS} w={700} a="middle" c={C.navy} o={1 - pull * 2}>{i < 7 ? "YouTube" : i < 10 ? "Facebook" : "Instagram"}</Words></G>)}
        </>}
        {b > 0 && <G x={end.x} y={end.y + (tall ? 130 : 110)} s={pop(bt, 1.1, 0.7) * (tall ? 1.35 : 1.35)}>
          <G x={-150} y={-270}>{flags.map((c, i) => <G key={i} x={i * 100}><Line d="M0 20V-66" c={C.brown} w={6} /><G x={3} y={-62} sx={1 + sway(t, 1.3, 0.07, i)}><Felt d={poly([[0, 0], [58, 14], [0, 32]], 4)} c={c} st={false} pad={3} sh={2} /></G></G>)}</G>
          <House sign="sian" door={C.navy} />
        </G>}
        {b > 0 && <G x={end.x + (tall ? 70 : 390)} y={end.y + (tall ? 380 : 150) + hop(bt, 1.9, 0.5, 18)} o={go(bt, 1.6)} s={tall ? 1.1 : 0.98}><Foal flap={sway(t, 1.6, 0.4)} mouth="big" tail={sway(t, 1.4, 9)} /></G>}
        {b === 0 ? <Title n={n} c={C.navy} a="middle" x={800} y={140} size={82} lines={["Eleven pages carry your name."]} tall={["Eleven pages", "carry your name."]} /> : <Title n={n} c={C.navy} a="middle" x={800} y={140} size={82} at={0.8} lines={["Four branches. One horse."]} tall={["Four branches.", "One horse."]} />}
        <Note n={n} c={C.navy} a="middle" x={800} y={868} tall={["Seven YouTube channels, three Facebook pages", "and one Instagram, found on 30 December 2026."]}>Seven YouTube channels, three Facebook pages and one Instagram, found on 30 December 2026.</Note>
      </g>
    );
  },
};

// ---------- 7. the door that leads nowhere
const link: Scene = {
  id: "link", bg: "#dfe7f8", steps: ["This link on your page leads nowhere.", "Let's fix it over this cup of tea."],
  draw: (n) => {
    const { t, b, bt, tall } = n, open = smooth(t, 1.5, 0.9), at = tall ? { x: 480, y: 1330, s: 1.16 } : { x: 1120, y: 780, s: 1.04 }, fix = b ? go(bt, 0.5, 0.9) : 0;
    const knock = t < 1.4 ? Math.abs(Math.sin(t * 9)) * -6 : 0;
    return (
      <g>
        <Cloth c="#dfe7f8" line={C.soft} o={0.12} />
        <Hill y={tall ? 1290 : 740} h={36} c="#b8dcc6" />
        <G {...at}>
          <G o={1 - fix}><path d={box(-96, -350, 192, 350, 8)} fill="#f4f7ff" stroke={C.soft} strokeWidth={5} strokeDasharray="16 14" /><Words y={-150} size={92} a="middle" c={C.soft} o={open}>?</Words></G>
          {fix > 0 && <G o={fix}><path d={box(-96, -350, 192, 350, 8)} fill="#ffe9a6" /><G x={0} y={-6} s={0.62 * fix}><House /></G></G>}
          <Felt d={poly([[-124, 0], [-124, -380], [124, -380], [124, 0], [96, 0], [96, -350], [-96, -350], [-96, 0]], 6)} c={C.navy} st={C.soft} pad={5} />
          <G x={-96}><G sx={mix(1, 0.24, open)} sy={1}><Felt d={box(0, -346, 190, 344, 6)} c={C.coral} pad={2} sh={0} /><path d={box(28, -310, 134, 116, 8)} fill="#d14f3c" /><path d={box(28, -158, 134, 116, 8)} fill="#d14f3c" /><circle cx={164} cy={-172} r={9} fill={C.gold} /></G></G>
          <G y={-430}><Felt d={box(-330, -34, 660, 66, 12)} c={C.white} st="#c9d3ea" pad={6} /><Words y={10} size={31} font={SANS} w={700} a="middle" c={C.navy}>sian-international-school.business.site</Words></G>
        </G>
        <G x={tall ? 170 : 770} y={at.y + (tall ? 90 : 14)} s={tall ? 1.05 : 1.05}><Foal wing={1} flap={-0.6} nod={knock + (open > 0.9 && !b ? 6 : 0)} eyes={b ? "open" : open > 0.8 ? "up" : "open"} mouth={b ? "big" : open > 0.8 ? "o" : "smile"} tail={sway(t, 2, 6)} /></G>
        {b > 0 && <G x={tall ? 740 : 380} y={tall ? 1500 : 786} s={pop(bt, 0.2) * 1.7}><Cup />{[0, 1].map((i) => <G key={i} x={-8 + i * 16} y={-74 + sway(t, 3, 4, i * 2)} o={0.55}><Line d="M0 0q-9 -14 0 -26t0 -26" c={C.soft} w={5} /></G>)}</G>}
        {b === 0 ? <Title n={n} c={C.navy} y={160} size={76} lines={["This link on your", "page leads nowhere."]} tall={["This link on", "your page leads", "nowhere."]} /> : <Title n={n} c={C.navy} y={160} size={76} lines={["Let's fix it over", "this cup of tea."]} />}
        <Note n={n} c={C.navy} tall={["Google closed all these free websites", "in March 2024. It happened to everyone."]}>Google closed all these free websites in March 2024. It happened to everyone.</Note>
      </g>
    );
  },
};

// ---------- 8. ghoda!
const SQUIG = [[-300, 130], [-150, 96], [-34, 150], [136, 84], [240, 60]];
const ghoda: Scene = {
  id: "ghoda", bg: C.gold, steps: ["A three-year-old can't read your name.", "But look who they know."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 800, s: 1.1 } : { x: 1040, y: 460, s: 1.08 }, turn = b ? go(bt, 0.2, 0.7) : 0;
    return (
      <g>
        <Cloth c={C.gold} line={C.amber} o={0.2} />
        <path d={`M-2600 ${tall ? 1400 : 740}H4400V4400H-2600Z`} fill="#eeb01a" />
        <G {...at}>
          <Line d="M-250 200V420M250 200V420" c={C.brown} w={20} />
          <Felt d={box(-350, -230, 700, 440, 16)} c={b ? C.sky : C.white} st={b ? C.white : "#c9d3ea"} pad={10} sh={10} w={4} on={15} off={11} />
          {turn < 1 && <G o={1 - turn}>{SQUIG.map(([x, w], i) => <G key={i} y={sway(t, 2.4, 5, i)} r={sway(t, 3, 2, i)}><Line d={`M${x} ${-70 + (i % 2) * 14}q${w / 8} -44 ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0`} c={C.navy} w={17} /></G>)}
            {[[-250, 250], [40, 210]].map(([x, w], i) => <G key={x} y={sway(t, 2.8, 5, i + 3)}><Line d={`M${x} 60q${w / 10} -34 ${w / 5} 0t${w / 5} 0t${w / 5} 0t${w / 5} 0t${w / 5} 0`} c={C.blue} w={12} /></G>)}
            <Words y={176} size={26} font={SANS} w={700} a="middle" c="#8c97bd">what a small child sees</Words></G>}
          {turn > 0 && <G x={20} y={178} s={1.28 * pop(bt, 0.3, 0.7)}><Foal flap={0.2 + sway(t, 1.5, 0.35)} mouth="big" tail={sway(t, 1.4, 10)} nod={sway(t, 2.2, 4)} /></G>}
        </G>
        <G x={tall ? 270 : 330} y={tall ? 1590 : 846} s={tall ? 1.6 : 1.62}><Kid hair="buns" skin={C.skin1} look={0.9} mouth={b ? "big" : "flat"} r={b ? [[58, -112 + sway(t, 0.7, 3)], [96, -140 + sway(t, 0.7, 7)]] : [[42, -76], [22, -118]]} tilt={b ? 0 : -9} /></G>
        {b > 0 && <G x={tall ? 600 : 450} y={tall ? 1300 : 390} s={pop(bt, 0.8)}><Say w={330} h={130} tail={tall ? -120 : -50}><Words y={26} size={74} a="middle" c={C.coral}>Ghoda!</Words></Say></G>}
        {b === 0 ? <Title n={n} c={C.navy} y={150} size={72} lines={["A three-year-old", "can't read", "your name."]} tall={["A three-year-old", "can't read your name."]} /> : <Title n={n} c={C.navy} y={150} size={76} lines={["But look who", "they know."]} />}
      </g>
    );
  },
};
export const partB = { first, pages, link, ghoda };
