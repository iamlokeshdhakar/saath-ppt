import { C, Cloth, Felt, G, Line, SANS, Thread, Words } from "../kit/felt";
import { Adult, Kid } from "../kit/dolls";
import { Heart } from "../kit/foal";
import { Bat, Bell, Bunting, House, Kite, Say, Stumps, Sun, Tag, Tree } from "../kit/things";
import { along, blob, box, go, hop, mix, poly, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now, Scene } from "./types";
import { Hill, Note, Title } from "./parts";

/** Under every small lesson: where the advice comes from, and whose word is last. */
const Sample = ({ n, from }: { n: Now; from: string }) => <Note n={n} c={C.navy} y={832} lines={[`Advice we read at: ${from}.`, "A sample by Saath. Your teachers have the last word."]} />;
const spool = (x0: number, x1: number, y: number): P[] => [[x0, y], [x1, y]];

// ---------- one child, one table
const table: Scene = {
  id: "table", bg: C.blue, steps: ["One small child. One table. 60.8 thousand views.", "That is not just cute. That is a lesson."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1330, s: 1.5 } : { x: 1130, y: 745, s: 1.32 }, k = smooth(t, 0.8, 2.2), num = (60.8 * k).toFixed(1);
    const turn = bt >= 900 ? 0.5 : (bt % 3) / 3, ball = b ? (turn < 0.5 ? turn * 2 : 2 - turn * 2) : 0, L = tall ? 740 : 1380, x0 = tall ? 80 : 110, y = tall ? 1490 : 800;
    return (
      <g>
        <Cloth c={C.blue} />
        <path d={`M-2600 ${at.y - 20}H4400V4400H-2600Z`} fill="#2b428f" />
        <G {...at}>
          <G x={-128}><Kid hair="crop" skin={C.skin2} look={0.8} mouth={b ? (ball < 0.5 ? "big" : "smile") : "big"} l={[[-46, -80], [-34, -52]]} r={[[42, -84], [58 + sway(t, 1.6, 5), -108 + sway(t, 1.2, 8)]]} tilt={sway(t, 2, 4)} /></G>
          <G x={138} y={6}><Adult kneel wear="saree" top={C.leaf} trim={C.gold} hair="bun" look={-0.9} mouth="smile" eyes="open" l={[[-52, -182], [-24, -160]]} r={[[50, -176], [40, -140]]} tilt={-7 + (b ? Math.sin(ball * Math.PI) * -3 : 0)} /></G>
          <G x={0} y={14}><Felt d={box(-92, -78, 184, 20, 8)} c={C.gold} st={C.amber} pad={5} /><Line d="M-72 -58V0M72 -58V0" c={C.amber} w={12} /><Line d="M0 -80V-104" c={C.ink} w={5} /><G y={-116}><Felt d={box(-10, -18, 20, 34, 10)} c={C.ink} st={false} pad={3} sh={2} /></G></G>
          {b > 0 && <><path d="M-96 -196Q0 -330 104 -262" fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" opacity={go(bt, 0.3)} /><G x={mix(-96, 104, ball)} y={mix(-196, -262, ball) - Math.sin(ball * Math.PI) * 62} s={pop(bt, 0.4)}><Felt d={blob([[-22, 0], [0, -22], [22, 0], [0, 22]], 1.5)} c={C.coral} st={C.rose} pad={5} /></G></>}
        </G>
        {b === 0 && <G><Words x={tall ? 450 : 110} y={tall ? 560 : 520} size={tall ? 250 : 230} a={tall ? "middle" : "start"} c={C.gold} o={go(t, 0.6)}>{`${num}K`}</Words><Words x={tall ? 450 : 118} y={tall ? 640 : 592} size={tall ? 46 : 42} a={tall ? "middle" : "start"} c={C.white} o={go(t, 0.9)}>views on your Instagram</Words></G>}
        {b === 0 && <G o={go(t, 1)}><Thread pts={spool(x0, x0 + L, y + (tall ? 0 : 0))} k={k} c={C.gold} w={13} on={24} off={9} /><Line d={`M${x0} ${y + 38}h${Math.max(1, (L * 0.8) / 60.8)}`} c={C.white} w={13} /><Words x={x0 + 46} y={y + 47} size={tall ? 30 : 26} font={SANS} w={700} c={C.white}>most of your films: about 800</Words></G>}
        {b === 0 ? <Title n={n} y={170} size={78} lines={["One small child.", "One table."]} /> : <Title n={n} y={230} size={82} ty={260} lines={["That is not", "just cute.", "That is a lesson."]} tall={["That is not just cute.", "That is a lesson."]} ts={76} />}
        {b > 0 && <Words x={tall ? 450 : 110} y={tall ? 470 : 560} size={tall ? 42 : 38} font={SANS} w={700} a={tall ? "middle" : "start"} c={C.gold} o={go(bt, 0.9)} lh={1.35}>{tall ? ["A child speaks. A grown-up listens,", "and answers. Back and forth."] : ["A child speaks.", "A grown-up listens, and answers.", "Back and forth."]}</Words>}
        {b === 0 ? <Note n={n} y={tall ? 0 : 882} ty={1640} tall={["Sian's Instagram, seen on 31 December 2026."]}>Sian's Instagram, seen on 31 December 2026.</Note> : <Note n={n} tall={["Harvard's Center on the Developing Child", "calls this \u201cserve and return\u201d."]}>Harvard's Center on the Developing Child calls this “serve and return”.</Note>}
      </g>
    );
  },
};

// ---------- the line that is missing
const Helmet = () => <g><Felt d={blob([[-52, -6], [-46, -44], [0, -72], [46, -44], [52, -6], [0, -18]], 0.9)} c={C.coral} st={C.rose} pad={6} sh={3} /><Felt d={poly([[-64, -12], [64, -12], [70, 2], [-70, 2]], 7)} c={C.coral} st={false} pad={3} sh={2} /><Felt d={poly([[-15, -50], [15, -50], [12, -24], [0, -15], [-12, -24]], 4)} c={C.gold} st={false} pad={3} sh={0} /></g>;
const missing: Scene = {
  id: "line", bg: C.rose, steps: ["Your photos are already full of joy.", "One line is missing: what she learned."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 860, s: 1.02 } : { x: 1090, y: 392, s: 0.92 };
    const w = tall ? 760 : 800;
    return (
      <g>
        <Cloth c="#f7d3c8" line={C.coral} o={0.14} />
        <G {...at}>
          <G r={b ? 0 : sway(t, 5, 0.6)}>
            <Felt d={box(-w / 2, -360, w, 640, 14)} c={C.white} st="#e4d9c6" pad={10} sh={12} />
            <defs><clipPath id="joy"><path d={box(-w / 2 + 26, -334, w - 52, 588, 10)} /></clipPath></defs>
            <g clipPath="url(#joy)">
              <path d={box(-w / 2 + 26, -334, w - 52, 588, 10)} fill={C.sky} /><path d={box(-w / 2 + 26, 150, w - 52, 120, 0)} fill="#e9c98c" />
              <Bunting from={[-w / 2, -300]} to={[w / 2, -300]} sag={46} n={9} s={0.8} />
              <G x={0} y={216} s={1.75}><Kid wear="shirt" top={C.coral} trim={C.gold} low={C.navy} hair="bob" skin={C.skin1} mouth="big" l={[[-48, -84], [-60, -52]]} r={[[46, -120], [62 + sway(t, 1, 4), -160 + sway(t, 0.8, 6)]]} /><Line d="M-26 -78H26" c={C.gold} w={9} /><G y={-186} s={0.86}><Helmet /></G></G>
              <G x={-250} y={216} s={1.35}><Kid wear="shirt" top={C.white} trim={C.sky} low={C.white} hair="crop" skin={C.skin3} look={0.8} mouth="smile" l={[[-42, -80], [-40, -46]]} r={[[36, -92], [20, -110]]} /></G>
              <G x={250} y={216} s={1.35}><Kid wear="shirt" top="#c9a24d" trim={C.brown} low="#a8812f" hair="crop" skin={C.skin2} look={-0.8} mouth="smile" l={[[-36, -92], [-20, -112]]} r={[[42, -80], [40, -46]]} /></G>
            </g>
            {b === 0 && [0, 1, 2].map((i) => <G key={i} x={w / 2 - 60 - i * 58} y={300 - i * 22 + sway(t, 1.8, 7, i * 2)} s={pop(t, 0.8 + i * 0.25) * (1.1 - i * 0.2)}><Heart /></G>)}
          </G>
          {b > 0 && <G y={tall ? 400 : 366} s={mix(0.9, 1, go(bt, 0.3))} o={go(bt, 0.3)}>
            <Felt d={box(-w / 2 - 20, -72, w + 40, 144, 16)} c={C.gold} st={false} pad={8} sh={10} />
            <Thread pts={[[-w / 2 - 2, -54], [w / 2 + 2, -54], [w / 2 + 2, 54], [-w / 2 - 2, 54], [-w / 2 - 2, -54]]} k={smooth(bt, 0.6, 1.8)} c={C.navy} w={5} on={16} off={11} />
            <Words y={-9} size={tall ? 40 : 41} a="middle" lh={1.12} c={C.navy} o={go(bt, 1)}>{["“Today she stood up and told", "her whole class how she helps.”"]}</Words>
          </G>}
        </G>
        {b === 0 ? <Title n={n} c={C.navy} y={190} size={76} lines={["Your photos", "are already", "full of joy."]} tall={["Your photos are", "already full of joy."]} /> : <Title n={n} c={C.navy} y={190} size={76} lines={["One line", "is missing:", "what she", "learned."]} tall={["One line is missing:", "what she learned."]} ts={74} />}
        {b === 0 ? <Note n={n} c={C.navy} tall={["Your Community Helpers day in December,", "in our own drawing. Not your photo."]}>Your Community Helpers day in December, in our own drawing. Not your photo.</Note> : <Note n={n} c={C.navy} tall={["A sample by Saath.", "The true line comes from your teacher."]}>A sample by Saath. The true line comes from your teacher.</Note>}
      </g>
    );
  },
};

// ---------- goodbye
const knot = along([[-150, 0], [-60, -70], [20, 40], [-70, 60], [-90, -50], [40, -90], [90, 20], [0, 80], [-30, -20], [70, -40], [150, 0]], false, 10);
const goodbye: Scene = {
  id: "goodbye", bg: "#ffe3a3", steps: ["A long goodbye makes it harder.", "One hug. Same words. Every morning."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1330, s: 1.36 } : { x: 1010, y: 772, s: 1.22 }, near = b ? go(bt, 0.1, 0.8) : 0;
    return (
      <g>
        <Cloth c="#ffe3a3" line={C.amber} o={0.16} />
        <G x={tall ? 760 : 1420} y={tall ? 480 : 190} s={0.9} r={sway(t, 30, 8)}><Sun /></G>
        <Hill y={tall ? 1290 : 730} h={30} c="#b8dcc6" />
        <G {...at}>
          <G x={tall ? 158 : 250} y={-14} s={tall ? 0.8 : 1.1}><House sign="sian" /></G>
          <G x={mix(tall ? -190 : -290, tall ? -110 : -120, near)}><Adult kneel={near > 0.5} wear="kurta" hair="short" top={C.white} trim={C.sky} low={C.blue} look={0.9} eyes={b ? "closed" : "open"} mouth={b ? "smile" : "sad"} r={b ? [[52, -196], [104, -168]] : [[62, -196], [96 + sway(t, 1, 6), -230 + sway(t, 1, 10)]]} l={b ? [[-20, -196], [60, -150]] : undefined} /></G>
          <G x={mix(tall ? 66 : 170, tall ? -14 : -24, near)} y={8}><Kid hair="ponytail" skin={C.skin1} bag={C.coral} look={-0.9} eyes={b ? "closed" : "open"} mouth={b ? "smile" : "sad"} l={b ? [[-46, -110], [-70, -128]] : [[-50, -104], [-78 + sway(t, 1, 5), -124 + sway(t, 1, 8)]]} />{b === 0 && <G x={-22} y={-140 + ((t % 1.6) / 1.6) * 26} o={t >= 900 ? 0.9 : 1 - (t % 1.6) / 1.6}><path d="M0 -10Q9 4 0 8Q-9 4 0 -10Z" fill={C.soft} /></G>}</G>
          {b === 0 && <G x={tall ? -58 : -60} y={tall ? -252 : -212} s={tall ? 0.56 : 0.86}><Thread pts={knot} k={smooth(t, 0.7, 2.4)} c={C.coral} w={8} on={20} off={9} needle={false} /></G>}
        </G>
        {b > 0 && <G x={tall ? 330 : 700} y={tall ? 720 : 330} s={pop(bt, 0.9)}><Say w={tall ? 560 : 500} h={tall ? 176 : 150} tail={tall ? 20 : 120}><Words y={-8} size={tall ? 52 : 46} a="middle" c={C.navy}>{["\u201cAfter snack time,", "I'm back.\u201d"]}</Words></Say></G>}
        {b > 0 && <G x={tall ? 700 : 1290} y={tall ? 800 : 330} s={pop(bt, 1.5) * 0.9} r={bt < 3.2 ? Math.sin(bt * 14) * 9 : 0}><Bell /></G>}
        {b === 0 ? <Title n={n} c={C.navy} y={160} size={78} lines={["A long goodbye", "makes it harder."]} /> : <Title n={n} c={C.navy} y={150} size={74} lines={["One hug. Same words.", "Every morning."]} tall={["One hug.", "Same words.", "Every morning."]} ts={74} />}
        <Sample n={n} from="American Academy of Pediatrics" />
      </g>
    );
  },
};

// ---------- slow to warm up
const slow: Scene = {
  id: "slow", bg: C.mint, steps: ["Don't sew this on her.", "She takes a little time. A nod counts."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1230 } : { x: 1130, y: 800 }, off = b ? go(bt, 0.3, 1.1) : 0, z = tall ? 4 : 3.3;
    const steps = tall ? 5 : 6;
    return (
      <g>
        <Cloth c={C.mint} line={C.leaf} o={0.14} />
        {b === 0 ? <G x={at.x + (tall ? 0 : 60)} y={at.y + (tall ? 170 : 60)} s={z}>
          <Kid hair="bob" skin={C.skin2} eyes="down" mouth="flat" l={[[-42, -74], [-20, -52]]} r={[[42, -74], [20, -52]]} />
          <G y={-73} r={-3} s={pop(t, 0.5)}><Felt d={box(-25, -12, 50, 24, 3)} c={C.white} st={false} pad={2} sh={2} /><Words y={7} size={21} a="middle" c={C.coral}>shy</Words><G s={0.25}><Thread pts={[[-90, -38], [90, -38], [90, 38], [-90, 38], [-90, -38]]} k={t >= 900 ? 0.62 : smooth(t, 1, 2.6) * 0.62} c={C.coral} w={8} on={16} off={12} /></G></G>
        </G> : <g>
          <Hill y={tall ? 1290 : 740} h={26} c="#8fc9ae" />
          <G x={tall ? 660 : 1240} y={tall ? 1240 : 770} s={tall ? 1.35 : 1.45}>
            <G x={-64}><Kid hair="crop" skin={C.skin1} look={-0.7} mouth="big" l={[[-46, -116], [-58 + sway(t, 0.9, 4), -152 + sway(t, 0.9, 6)]]} /></G><G x={50} y={8}><Kid hair="buns" skin={C.skin3} look={-0.8} mouth="smile" /></G>
            <G x={120} y={-250 + sway(t, 2.4, 12)} s={0.72} r={sway(t, 3, 8)}><Kite /></G><Line d={`M66 -44Q110 -110 120 ${-198 + sway(t, 2.4, 12)}`} c={C.thread} w={3} />
          </G>
          {Array.from({ length: steps }, (_, i) => <G key={i} x={mix(tall ? 330 : 510, tall ? 520 : 1040, i / (steps - 1))} y={(tall ? 1300 : 786) - (i % 2) * 16} s={pop(bt, 0.9 + i * 0.28)}><Felt d={blob([[-26, 0], [0, -12], [26, 0], [0, 12]])} c={C.gold} st={C.amber} pad={3} sh={3} /></G>)}
          <G x={tall ? 200 : 380} y={(tall ? 1250 : 800) + hop(bt, 1.6, 0.4, 8)} s={tall ? 1.6 : 1.62}><Kid hair="bob" skin={C.skin2} look={0.9} mouth="smile" eyes="open" tilt={bt < 900 ? Math.max(0, Math.sin(bt * 2.6)) * 9 : 6} r={[[42, -80], [46, -48]]} /></G>
          <G x={mix(tall ? 200 : 380, tall ? 470 : 760, off)} y={mix(tall ? 1130 : 640, tall ? 700 : 330, off)} r={mix(-3, 7, off)} s={mix(1.2, 1, off)}><Tag w={620} h={120} size={56} st={C.leaf}>She takes a little time.</Tag></G>
        </g>}
        {b === 0 ? <Title n={n} c={C.navy} y={250} size={92} ts={90} lines={["Please don't", "sew this", "on her."]} tall={["Please don't sew", "this on her."]} /> : <Title n={n} c={C.navy} y={160} size={82} at={0.9} ty={270} lines={["A nod counts."]} />}
        <Sample n={n} from="Raising Children Network, Australia" />
      </g>
    );
  },
};

// ---------- one bat, two captains
const ipl: Scene = {
  id: "ipl", bg: "#7cc49a", steps: ["Sian IPL. One bat. Two captains.", "The teacher asks. They solve it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1300, s: 1.62 } : { x: b ? 1080 : 1080, y: 790, s: 1.5 }, tug = b ? 0 : sway(t, 0.7, 9), calm = b ? go(bt, 1.6) : 0;
    return (
      <g>
        <Cloth c="#bfe4f0" line={C.white} o={0.25} />
        <Hill y={tall ? 1130 : 640} h={26} c="#7cc49a" /><Hill y={tall ? 1420 : 836} h={12} c="#66b487" />
        <Bunting from={[tall ? -20 : 700, tall ? 480 : 90]} to={[tall ? 920 : 1640, tall ? 480 : 90]} sag={56} n={tall ? 9 : 10} />
        <G x={tall ? 450 : 1390} y={tall ? 600 : 230} s={pop(t, 0.5) * (tall ? 1 : 0.8)}><Tag w={330} size={64} c={C.gold}>Sian IPL</Tag></G>
        {!tall && <G x={1500} y={700} s={1.1}><Tree /></G>}
        <G {...at}>
          <G x={tall ? 180 : 230} y={6} s={0.9}><Stumps /></G>
          <G x={-76 + tug} r={b ? 0 : -5 + tug * 0.3}><Kid hair="crop" skin={C.skin1} look={0.9} mouth={b ? (calm > 0.5 ? "big" : "o") : "flat"} r={b ? [[42, -86], [54, -58]] : [[40, -92], [68, -84]]} l={b ? undefined : [[-30, -80], [62, -72]]} /></G>
          <G x={76 + tug} r={b ? 0 : 5 + tug * 0.3}><Kid hair="ponytail" skin={C.skin3} look={-0.9} mouth={b ? (calm > 0.5 ? "smile" : "o") : "flat"} l={b ? [[-42, -98], [-50, -118 - calm * 4]] : [[-40, -92], [-68, -84]]} r={b ? undefined : [[30, -80], [-62, -72]]} /></G>
          <G x={b ? mix(0, 134, calm) : tug} y={b ? mix(-20, 0, calm) : -28} r={b ? mix(0, 9, calm) : tug}><Bat /></G>
          {b > 0 && <G x={tall ? -186 : -245} y={12} s={go(bt, 0.1) * 0.86}><Adult kneel wear="kurti" top={C.coral} trim={C.gold} low={C.cream} hair="bun" look={0.9} mouth={calm > 0.5 ? "smile" : "big"} r={[[62, -196], [88, -220]]} /></G>}
        </G>
        {b > 0 && <G x={tall ? 330 : 560} y={tall ? 780 : 410} s={pop(bt, 0.5)}><Say w={tall ? 540 : 500} h={tall ? 170 : 154} tail={tall ? -130 : 90}><Words y={-8} size={tall ? 50 : 46} a="middle" c={C.navy}>{["\u201cWhat could you", "both do now?\u201d"]}</Words></Say></G>}
        {b > 0 && <G x={tall ? 690 : 1230} y={tall ? 950 : 424} s={pop(bt, 2)}><Say w={300} h={86} tail={-80} c={C.gold} st={C.amber}><Words y={14} size={38} a="middle" c={C.navy}>One over each!</Words></Say></G>}
        {b === 0 ? <Title n={n} c={C.navy} y={170} size={84} lines={["One bat.", "Two captains."]} ty={250} /> : <Title n={n} c={C.navy} y={150} size={74} lines={["The teacher asks.", "They solve it."]} ty={250} />}
        <Note n={n} c={C.navy} y={808} lines={["Advice from the CDC, for ages 6 to 8.", "Bullying always needs a grown-up. A sample by", "Saath. Your teachers have the last word."]} tall={["Advice from the CDC, for ages 6 to 8. Bullying needs a", "grown-up. A sample by Saath. Your teachers have the last word."]} />
      </g>
    );
  },
};
export const partC = { table, missing, goodbye, slow, ipl };

