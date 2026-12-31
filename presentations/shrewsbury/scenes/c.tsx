import { C, Cross, Felt, G, Needle, Pen, Rope, SANS, Thread, Words, spot, way } from "../kit/thread";
import { Head, Person } from "../kit/people";
import { Biscuit, Bunch, Cup, Flower, Glow, Hall, Home, Label, Moon, Nest, Patch, Say, Stars } from "../kit/things";
import { Logo } from "../kit/logo";
import { box, clamp, cut, disc, go, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Base, Note, Title, ground } from "./parts";
import { LittleBlazer } from "./a";
import { saath } from "../saath";

// ---------- sample posts, sewn by Saath
const Bowl = () => <><path d={disc(0, 58, 96, 12)} fill="#080d22" opacity={0.22} /><Felt d={cut([[-92, -14], [92, -14], [62, 54], [-62, 54]], 18)} c={C.white} h="sh" e={C.sky} /><Felt d={disc(0, -14, 92, 22)} c={C.gold} sh={0} e={C.gold2} />{[[-30, -18], [10, -10], [38, -20]].map(([x, y], i) => <Pen key={i} d={`M${x} ${y}q8 -8 16 0`} c={C.leaf} w={5} />)}{[-26, 6, 36].map((x) => <Pen key={x} d={`M${x} -46q10 -14 0 -28t0 -28`} c={C.white} w={5} o={0.6} />)}</>;
const LitWindow = () => <><Glow id="lw" r={150} /><Felt d={cut([[-62, 72], [-62, -40], [0, -92], [62, -40], [62, 72]], 12)} c="#ffe39a" h="" e={C.gold} /><Pen d="M0 -88V70M-60 -4H60" c={C.bark} w={7} /><G x={0} y={40} s={0.5}><Cup /></G></>;
const Bag = () => <><Pen d="M-26 -62Q0 -104 26 -62" c={C.bark} w={12} /><Felt d={cut([[-66, -62], [66, -62], [78, 66], [-78, 66]], 22)} c={C.madder} /><Felt d={box(-48, 4, 96, 48, 10)} c="#a03226" h="sb" sh={2} e={C.gold} /><G y={-26}><Label name="MIRA" w={92} s={2.6} /></G></>;
const POSTS: [string, string[], React.ReactNode, string][] = [["light", ["9:45 PM.", "One light on.", "Someone’s awake."], <LitWindow key="p" />, C.night], ["dal", ["Tonight,", "the dal won.", "Two helpings each."], <Bowl key="p" />, "#7d4766"], ["bag", ["She packed", "her own bag.", "Checked it twice."], <Bag key="p" />, "#3f6a6a"], ["nest", ["An empty nest.", "Now a", "flower basket."], <G key="p" y={24} s={0.6}><Nest><Bunch t={900} /></Nest></G>, C.leaf]];
/** One small post in the series. */
const Post = ({ i, w = 300 }: { i: number; w?: number }) => { const [, l, pic, c] = POSTS[i], k = w / 300; return <G s={k}><Patch w={300} h={400} c={c} e={C.gold} hatch="sa" sh={8} /><Cross text="FROM WITHIN" x={0} y={-178} s={3.4} c="#ffe39a" /><G y={-54} s={0.86}>{pic}</G><Words x={0} y={94} size={27} a="middle" lh={1.24}>{l}</Words></G>; };

const sunday: Scene = {
  id: "sunday", bg: "#3a3164", steps: ["Every Sunday evening, one small true thing.", "Small enough to be true. Warm enough to be kept.", "This term has ten Sundays. On one of them, he is home."],
  draw: (n) => {
    const { t, b, bt, tall } = n, ribbon: P[] = tall ? [[110, 560], [620, 640], [790, 830], [430, 960], [130, 1100], [430, 1250], [800, 1370]] : [[110, 560], [470, 460], [800, 600], [1130, 500], [1500, 570]], w = way(ribbon);
    return (
      <Base n={n} fill={["#3a3164", "#c8674c", C.night][b]}>
        {b === 0 && <><G x={tall ? 300 : 560} y={tall ? 1220 : 560}><Glow id="tv" r={tall ? 460 : 520} c="#ffd9a0" /></G><path d={ground(tall ? 1440 : 800, 10)} fill="#282148" />
          <G x={tall ? 330 : 400} y={tall ? 380 : 90} s={tall ? 1.15 : 1}><Felt d={cut([[-190, tall ? 860 : 590], [-180, tall ? 700 : 430], [230, tall ? 700 : 430], [240, tall ? 860 : 590], [236, tall ? 920 : 690], [-186, tall ? 920 : 690]], 26)} c={C.leaf} h="sh" /></G>
          {[0, 1].map((i) => <G key={i} x={(tall ? 250 : 350) + i * (tall ? 200 : 170)} y={tall ? 1540 : 940} s={tall ? 1.4 : 1.4}>{i ? <Person wear="kurta" hair="crop" tash skin={C.skin2} look={-0.8} eyes="down" l={[[-54, -172], [-24, -160]]} /> : <Person wear="sari" low="#6b4a78" hair="bun" bindi look={0.8} eyes="down" r={[[58, -172], [58, -158]]} l={[[-56, -166], [20, -150]]} />}</G>)}
          <G x={tall ? 356 : 446} y={tall ? 1316 : 716} r={-4}><Felt d={box(-30, -48, 60, 96, 9, 0.6)} c={C.ink} h="" e={C.gold} /></G>
          <Felt d={tall ? cut([[90, 1420], [630, 1420], [620, 1530], [100, 1530]], 22) : cut([[180, 780], [680, 780], [670, 870], [190, 870]], 22)} c="#66905c" h="sh" />
          <G x={tall ? 660 : 1160} y={(tall ? 760 : 500) + (1 - go(t, 0.7)) * 60} o={go(t, 0.7)} r={tall ? 3 : 2 + sway(t, 6, 0.8)}><Post i={0} w={tall ? 350 : 400} /></G>
          <Thread pts={tall ? [[390, 1270], [420, 1130], [480, 1010], [520, 930]] : [[490, 690], [620, 600], [800, 640], [940, 560]]} k={go(t, 0.2, 1)} c={C.gold} /></>}
        {b === 1 && [0, 1, 2, 3].map((i) => { const x = tall ? 246 + (i % 2) * 408 : 236 + i * 376, y = tall ? 690 + Math.floor(i / 2) * 540 : 520; return <G key={i} x={x} y={y + (1 - go(bt, 0.2 + i * 0.2)) * 200 + sway(t, 6, 4, i)} o={go(bt, 0.2 + i * 0.2)} r={[-2, 1.5, -1, 2][i]}><Post i={i} w={tall ? 370 : 340} /></G>; })}
        {b === 2 && <><Thread pts={ribbon} c={C.gold} w={9} len={24} gap={13} k={go(bt, 0.2, 2.4)} />
          {Array.from({ length: 10 }, (_, i) => { const p = spot(w, w.len * (0.045 + i * 0.101)), home = i === 4, k = pop(bt, 0.5 + i * 0.2); return <G key={i} x={p.x} y={p.y} s={k * (tall ? 1.12 : 1)}>{home ? <G s={0.34} y={44}><Home lit={1} /></G> : <><circle r={52} fill={C.night} /><Felt d={disc(0, 0, 50)} c={[C.indigo, C.madder, C.leaf, "#6b4a78", C.blue][i % 5]} e={C.gold} /><G s={0.62}><Flower c={[C.gold, C.white, C.rose, C.gold, C.white][i % 5]} mid={C.madder} /></G></>}<Words x={tall && i === 6 ? -66 : 0} y={home ? 88 : tall && i === 6 ? 74 : 92} size={24} w={700} font={SANS} a="middle" c={home ? C.gold : C.pale}>{["10 Jan", "17 Jan", "24 Jan", "31 Jan", "7 Feb", "14 Feb", "21 Feb", "28 Feb", "7 Mar", "14 Mar"][i]}</Words></G>; })}</>}
        {b === 0 && <Title n={n} lines={["Every Sunday evening, one small true thing."]} tl={["Every Sunday evening,", "one small true thing."]} size={54} y={126} ts={70} ty={230} />}
        {b === 1 && <><Title n={n} lines={["Small enough to be true. Warm enough to keep."]} tl={["Small enough to be true.", "Warm enough to keep."]} size={54} y={130} ts={66} ty={230} /><Note n={n} at={1.6} y={850} x={70} ty={1650} tl={["Samples by Saath, in no school’s name.", "Only the nest has happened."]}>Samples by Saath. Only the nest has happened.</Note></>}
        {b === 2 && <><Title n={n} lines={["This term has ten Sundays.", "On one of them, he is home."]} tl={["This term has ten", "Sundays. On one of", "them, he is home."]} size={62} y={140} ts={70} ty={220} /><Note n={n} at={2.6} y={770} x={114} ty={1560} o={0.95} c={C.gold} tl={["Our suggestion: one film and one small post", "each week, in step with your term dates."]}>Our suggestion: one film and one small post each week, in step with your term dates.</Note></>}
      </Base>
    );
  },
};

// ---------- the biscuit
const glassD = cut([[-34, -96], [34, -96], [26, 0], [-26, 0]], 6, 0.6);
const Chai = ({ t }: { t: number }) => <><path d={disc(0, 2, 40, 8)} fill="#080d22" opacity={0.25} /><Felt d={glassD} c="#c98a52" h="sv" e={C.white} /><Pen d="M-32 -78H32" c={C.white} w={4} o={0.7} />{[-10, 10].map((x, i) => <Pen key={i} d={`M${x} -108q${10 + sway(t, 3, 5, i)} -14 0 -28t0 -28`} c={C.white} w={5} o={0.5} />)}</>;
const pune: Scene = {
  id: "pune", bg: "#b8543f", steps: ["In Pune, “Shrewsbury” is a biscuit.", "She hasn’t met you yet. And she is reading too."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1180 : 620;
    return (
      <Base n={n} fill={b ? "#2f5a66" : "#b8543f"}>
        <path d={`M-2600 ${y}H4400V4600H-2600Z`} fill={b ? "#e8d5ae" : C.linen} /><path d={`M-2600 ${y}H4400V4600H-2600Z`} fill="url(#weave)" /><Pen d={`M-2600 ${y + 26}H4400`} c={C.madder} w={7} /><Pen d={Array.from({ length: 80 }, (_, i) => `M${-1200 + i * 52} ${y + 52}l26 24l26 -24`).join("")} c={C.madder} w={5} />
        {b === 0 && <><G x={tall ? 450 : 800} y={y + (tall ? 190 : 118)} s={tall ? 1.4 : 1.5}><path d={disc(0, 26, 236, 40)} fill="#080d22" opacity={0.2} /><Felt d={disc(0, 6, 232, 52)} c={C.white} h="" e={C.sky} sh={3} /><path d={disc(0, 2, 170, 32)} fill={C.pale} />
            {[[-96, -8], [96, -10], [0, 4], [-52, -46], [54, -48], [0, -92]].map(([x, yy], i) => <G key={i} x={x} y={yy + (1 - pop(t, 0.4 + i * 0.18)) * -300} o={clamp((t - 0.4 - i * 0.18) * 6)}><G sx={1} sy={0.82}><Biscuit /></G></G>)}</G>
          <G x={tall ? 170 : 330} y={y + (tall ? 90 : 90)} s={tall ? 1.6 : 1.5}><Chai t={t} /></G><G x={tall ? 740 : 1290} y={y + (tall ? 80 : 90)} s={tall ? 1.6 : 1.5}><Chai t={t + 1} /></G>
          <G x={tall ? 450 : 800} y={tall ? 760 : 300} s={pop(t, 1.8)} r={sway(t, 6, 0.8)}><Say2 /></G></>}
        {b === 1 && <><G x={tall ? 330 : 500} y={y - 120}><Glow id="rd" r={tall ? 420 : 430} c="#ffe0a6" /></G><G x={tall ? 300 : 480} y={y + (tall ? 250 : 236)} s={1.6}><Person wear="kurta" top={C.gold2} trim={C.white} hair="pony" skin={C.skin3} look={0.8} eyes="down" nod={1} l={[[-60, -178], [-30, -158]]} r={[[62, -176], [44, -160]]} /></G>
          <path d={`M-2600 ${y}H4400V4600H-2600Z`} fill="#e8d5ae" /><path d={`M-2600 ${y}H4400V4600H-2600Z`} fill="url(#weave)" /><Pen d={`M-2600 ${y + 26}H4400`} c={C.madder} w={7} /><Pen d={Array.from({ length: 80 }, (_, i) => `M${-1200 + i * 52} ${y + 52}l26 24l26 -24`).join("")} c={C.madder} w={5} />
          <G x={tall ? 316 : 496} y={y - 26} r={-3}><Felt d={box(-34, -56, 68, 108, 10, 0.6)} c={C.ink} h="" e={C.gold} /></G>
          <G x={tall ? 160 : 250} y={y + (tall ? 170 : 110)} s={1.3}><Chai t={t} /></G><G x={tall ? 400 : 640} y={y + (tall ? 200 : 140)} s={1.1}><path d={disc(0, 10, 110, 22)} fill={C.white} /><G x={-34} y={-6} sy={0.7}><Biscuit /></G><G x={40} y={-10} sy={0.7}><Biscuit /></G></G>
          <Thread pts={tall ? [[360, 1130], [470, 1050], [540, 1000]] : [[540, 560], [700, 500], [880, 520]]} k={go(bt, 0.5)} c={C.gold} /><G x={tall ? 690 : 1160} y={tall ? 850 : 540} r={3 + sway(t, 6, 0.8)} s={pop(bt, 0.8)}><Post i={3} w={tall ? 340 : 400} /></G></>}
        {b === 0 ? <Title n={n} lines={["In Pune, “Shrewsbury” is a biscuit."]} tl={["In Pune, “Shrewsbury”", "is a biscuit."]} size={66} y={140} ts={72} ty={250} /> : <Title n={n} lines={["She hasn’t met you yet.", "She is reading too."]} tl={["She hasn’t met you yet.", "She is reading too."]} size={66} y={140} ts={70} ty={240} />}
        {b === 1 && <Note n={n} c={C.night} o={0.85} at={1.8} x={820} y={850} ty={1610} tl={["What calms one parent can introduce", "you to the next."]}>What calms one parent can introduce you to the next.</Note>}
      </Base>
    );
  },
};
const Say2 = () => <><Patch w={430} h={110} c={C.gold} e={C.white} r={26} hatch="sh" /><Words x={0} y={15} size={42} a="middle" c={C.night}>With tea, please.</Words></>;

// ---------- the care label
const Sym = ({ i }: { i: number }) => <>{[
  <><Pen d="M-38 -14L-30 30H30L38 -14M-38 -14q9 10 19 0t19 0t19 0t19 0" c={C.night} w={5} /><Pen d="M-12 8L-3 17L15 -4" c={C.madder} w={7} /></>,
  <><G s={0.86} y={2}><Head hair="curl" /></G><Pen d="M14 14L24 25L42 2" c={C.white} w={13} /><Pen d="M14 14L24 25L42 2" c={C.madder} w={7} /></>,
  <><Felt d={cut([[-36, -16], [22, -16], [38, 0], [22, 16], [-36, 16]], 4, 0.6)} c={C.white} h="" e={C.night} sh={0} /><Pen d="M-24 0H10" c={C.night} w={5} /><Pen d="M-32 -30L32 30" c={C.madder} w={7} /></>,
  <><path d="M0 -38C8 -18 23 -6 23 11A23 23 0 1 1 -23 11C-23 -6 -8 -18 0 -38Z" fill={C.sky} stroke={C.night} strokeWidth={5} strokeLinejoin="round" /><Pen d="M-32 -30L32 30" c={C.madder} w={7} /></>,
  <><Felt d={box(-34, -30, 68, 60, 8, 0.6)} c={C.white} h="" e={C.night} sh={0} /><Cross text="95" x={0} y={-15} s={4.4} c={C.madder} /></>,
  <><Pen d="M-30 -30H30V4Q30 24 0 36Q-30 24 -30 4Z" c={C.night} w={5} /><G s={0.5} y={-2}><Flower c={C.madder} /></G></>,
][i]}</>;
const CARE = [["A parent says yes, in writing.", "It can be taken back."], ["The pupil says yes too."], ["No full name beside a face."], ["No tears. No bedrooms."], ["Every number has a source."], ["Your own brand rules come first."]];
const care: Scene = {
  id: "care", bg: C.indigo, steps: ["Every blazer has a care label. So does our work.", "A parent’s written yes. The pupil’s yes. No full name beside a face. No tears, no bedrooms. A source for every number. Your brand rules first.", "From May 2027, the data law asks for a parent’s consent. We begin now."],
  draw: (n) => {
    const { t, b, bt, tall } = n, L = tall ? { x: 450, y: 935 } : { x: 1060, y: 480 }, w = tall ? 760 : 850, h = tall ? 1060 : 760, row = tall ? 150 : 104;
    return (
      <Base n={n} fill={C.indigo} tag>
        <G x={L.x} y={L.y} r={b ? 0 : sway(t, 6, 1) - 1}>{!tall && <Pen d={`M-60 ${-h / 2 - 80}V${-h / 2 + 8}M60 ${-h / 2 - 80}V${-h / 2 + 8}`} c={C.gold} w={7} />}{tall && <Pen d={`M-60 ${-h / 2 - 60}V${-h / 2 + 8}M60 ${-h / 2 - 60}V${-h / 2 + 8}`} c={C.gold} w={7} />}
          <Patch w={w} h={h} c={C.white} e={C.gold2} hatch="sh" sh={14} /><Cross text="CARE LABEL" x={0} y={-h / 2 + 44} s={tall ? 6.6 : 6} c={C.night} />
          <Pen d={`M${-w / 2 + 40} ${-h / 2 + 112}H${w / 2 - 40}`} c={C.gold2} w={3} />
          {CARE.map((l, i) => { const y = -h / 2 + (tall ? 200 : 166) + i * row, on = b === 0 ? go(t, 0.5 + i * 0.12) : 1, k = b === 0 ? 0 : b === 1 ? go(bt, 0.2 + i * 0.42) : 1; const cx = b === 0 ? (tall ? -200 + (i % 3) * 200 : -240 + (i % 3) * 240) : -w / 2 + 84, cy = b === 0 ? (tall ? -80 : -70) + Math.floor(i / 3) * (tall ? 280 : 240) : y, s0 = b === 0 ? (tall ? 2 : 1.7) : mix(1.3, 1.02, k); return <G key={i}><G x={cx} y={cy} s={s0} o={on * (b === 0 ? 1 : k)}><Sym i={i} /></G>{b > 0 && <Words x={-w / 2 + 148} y={y + (l.length > 1 ? -4 : 12)} size={tall ? 33 : 34} c={C.night} o={k} lh={1.12}>{l[0]}</Words>}{b > 0 && l.length > 1 && <Words x={-w / 2 + 150} y={y + 30} size={tall ? 25 : 22} w={500} font={SANS} c={C.madder} o={k}>{l[1]}</Words>}</G>; })}
        </G>
        {b === 2 && <G x={tall ? 450 : 300} y={tall ? 1500 : 700} s={pop(bt, 0.5)}>{!tall && <Patch w={420} h={150} c={C.gold} e={C.white} hatch="sh" />}{tall && <Patch w={620} h={96} c={C.gold} e={C.white} hatch="sh" />}<Words x={0} y={tall ? 14 : -10} size={tall ? 38 : 38} a="middle" c={C.night} lh={1.2}>{tall ? "13 May 2027. We begin now." : ["13 May 2027.", "We begin now."]}</Words></G>}
        {b === 0 && <Title n={n} lines={["Every blazer", "has a care", "label. So does", "our work."]} tl={["Every blazer has a care", "label. So does our work."]} size={70} y={200} ts={66} ty={230} />}
        {b === 1 && <><Title n={n} lines={["How we", "handle every", "child’s story."]} tl={["How we handle", "every child’s story."]} size={72} y={220} ts={74} ty={220} /><Note n={n} x={114} y={500} ty={1620} at={3} tl="Your policy already says no name with a clear face.">{["Your own policy already", "says no name with a", "clear face. We agree."]}</Note></>}
        {b === 2 && <Title n={n} lines={["The data law", "will ask for", "a parent’s", "consent."]} tl={["The data law will ask", "for a parent’s consent."]} size={72} y={220} ts={70} ty={220} />}
      </Base>
    );
  },
};

// ---------- the tailors and the needle
const TEAL = "#1d6a63";
const hoop = (r: number) => <><circle r={r + 8} fill="none" stroke="#080d22" strokeOpacity={0.25} strokeWidth={14} transform="translate(4 8)" /><circle r={r} fill={C.linen} /><circle r={r} fill="url(#weave)" /><circle r={r + 6} fill="none" stroke={C.straw} strokeWidth={15} /><circle r={r + 6} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} strokeDasharray="20 12" /><Felt d={box(-13, -r - 26, 26, 26, 5, 0.6)} c={C.gold2} h="" sh={2} /></>;
const Talk = () => <><Felt d={cut([[-62, -50], [62, -50], [62, 26], [-4, 26], [-34, 60], [-30, 26], [-62, 26]], 16)} c={C.madder} h="sb" />{[-28, 0, 28].map((x) => <circle key={x} cx={x} cy={-12} r={8} fill={C.white} />)}</>;
const Write = () => <><Felt d={box(-44, -52, 88, 104, 7)} c={C.white} h="" e={C.sky} /><Pen d="M-26 -26H22M-26 -4H26M-26 18H6" c={C.blue} w={6} /><G x={34} y={28} r={-128} s={0.9}><Needle /></G></>;
const Yes = () => <><Felt d={disc(0, 0, 54)} c={C.leaf} e={C.white} /><Pen d="M-24 2L-6 22L28 -20" c={C.white} w={13} /></>;
const Send = () => <><G s={0.6} y={16}><Nest><Bunch t={900} /></Nest></G></>;
const HO: [string, string, React.ReactNode][] = [["Listen", "to House staff", <Talk key="a" />], ["Write", "one small true thing", <Write key="b" />], ["Your yes", "before anything goes out", <Yes key="c" />], ["Share", "then see what parents say", <Send key="d" />]];
const hands: Scene = {
  id: "hands", bg: "#46623f", steps: ["You already have good tailors.", "We bring one small needle.", "Nothing is sewn in without your yes."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1400 : 810;
    return (
      <Base n={n} fill={["#46623f", TEAL, C.night][b]}>
        {b < 2 && <><path d={ground(y - 40, 20)} fill={b ? "#164f4a" : "#364e31"} /><path d={ground(y - 40, 20)} fill="url(#sa)" /></>}
        {b === 0 && <><G x={tall ? 450 : 1000} y={y - (tall ? 460 : 400)}><Glow id="tl" r={400} c="#ffe7a6" o={0.8} /></G><G x={tall ? 450 : 1000} y={y - 330} s={tall ? 1.7 : 1.75}><Rope d="M0 90V196M-46 200Q0 180 46 200" c={C.bark} w={10} /><LittleBlazer /></G>
          <G x={tall ? 190 : 690} y={y + 20} s={1.36}><Person wear="kurta" top={C.rose} low={C.linen2} hair="plait" skin={C.skin3} look={1} r={[[66, -200], [98, -232 + sway(t, 2, 4)]]} /></G><G x={tall ? 710 : 1310} y={y + 20} s={1.36}><Person wear="cardigan" top={C.blue} low="#454b63" hair="crop" skin={C.skin2} look={-1} l={[[-66, -196], [-98, -218 + sway(t, 2.3, 4)]]} /></G>
          <Pen d={tall ? `M${323} ${y - 294}Q450 ${y - 240} ${577} ${y - 278}` : `M${823} ${y - 296}Q1000 ${y - 230} ${1177} ${y - 278}`} c={C.gold} w={9} /></>}
        {b === 1 && <><G x={tall ? 250 : 760} y={y + 20} s={1.4}><Person wear="kurta" top="#2f8a80" trim={C.white} low={C.linen2} hair="bob" skin={C.skin3} look={1} eyes="open" l={[[-54, -170], [20, -150]]} r={[[62, -176], [40, -140]]} /><G x={26} y={-134} r={-8}><Felt d={box(-34, -26, 68, 54, 5)} c={C.white} h="" e={C.gold2} sh={3} /><Pen d="M-22 -10H20M-22 4H12" c={C.blue} w={4} /></G></G>
          <G x={tall ? 660 : 1180} y={y + 20} s={1.4}><Person wear="cardigan" low="#454b63" hair="greybun" skin={C.skin2} look={-1} mouth={bt % 1 < 0.5 && bt < 900 ? "big" : "smile"} l={[[-62, -190], [-86, -216 + sway(t, 1.7, 6)]]} /></G>
          <G x={tall ? 560 : 1190} y={tall ? 690 : 222} s={pop(bt, 0.9)}><Say3 tall={tall} /></G><G x={tall ? 120 : 640} y={tall ? 780 : 380} r={-38 + sway(t, 5, 2)} s={pop(bt, 0.5)}><Needle s={1.4} /></G></>}
        {b === 2 && <>{HO.map(([h, s, ic], i) => { const x = tall ? (i % 2 ? 660 : 240) : 230 + i * 380, yy = tall ? 640 + Math.floor(i / 2) * 500 + (i % 2) * 40 : 440 + (i % 2) * 40; return <G key={h} x={x} y={yy} s={pop(bt, 0.3 + i * 0.5)}>{hoop(tall ? 140 : 136)}<G s={1.2}>{ic}</G><Words x={0} y={tall ? 206 : 206} size={44} a="middle" c={i === 2 ? C.gold : C.white}>{h}</Words><Words x={0} y={246} size={tall ? 25 : 23} a="middle" w={500} font={SANS} c={C.pale}>{s}</Words></G>; })}
          {!tall && [0, 1, 2].map((i) => <Thread key={i} pts={[[384 + i * 380, 440 + (i % 2) * 40], [420 + i * 380, 424 + (i % 2) * 40], [456 + i * 380, 440 + ((i + 1) % 2) * 40]]} k={go(bt, 0.7 + i * 0.5, 0.5)} c={C.gold} />)}</>}
        {b === 0 && <Title n={n} lines={["You already", "have good", "tailors."]} tl={["You already have", "good tailors."]} size={80} y={230} ts={80} ty={250} />}
        {b === 1 && <Title n={n} lines={["We bring", "one small", "needle."]} tl={["We bring", "one small needle."]} size={80} y={230} ts={80} ty={250} />}
        {b === 2 && <Title n={n} lines={["Nothing is sewn in without your yes."]} tl={["Nothing is sewn in", "without your yes."]} size={62} y={150} ts={74} ty={240} />}
        {b === 0 && <Note n={n} x={114} y={520} ty={1600} at={1.2} tl="Your marketing team keeps the look. We change nothing there.">{["Your marketing team", "keeps the look. We change", "nothing there."]}</Note>}
      </Base>
    );
  },
};
const Say3 = ({ tall }: { tall: boolean }) => <><Say w={tall ? 600 : 560} h={150} tail="left" /><Words x={0} y={-8} size={38} a="middle" c={C.night} lh={1.26}>{["“Last night, two of them", "made up over toast.”"]}</Words></>;

// ---------- callover
const NAMES = ["AARAV", "MIRA", "KABIR", "ZOYA", "ROHAN", "TARA", "ISHAAN", "ANYA"];
const callover: Scene = {
  id: "callover", bg: "#8d4252", steps: ["Once a year, every name is read aloud.", "The rest of the year, a parent waits to hear one."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1380 : 800, step = t >= 900 ? 0 : t * 26, gap = tall ? 230 : 200;
    return (
      <Base n={n} fill={b ? C.deep : "#a65353"}>
        {b === 0 && <><G x={tall ? 450 : 900} y={y - 40} s={tall ? 1 : 1.25}><Hall /></G><path d={ground(y - 40, 10)} fill="#6e3340" /><path d={ground(y - 40, 10)} fill="url(#sb)" />
          {NAMES.map((nm, i) => { const span = gap * NAMES.length, x = ((i * gap + step) % span) + (tall ? -500 : 120) - (tall ? 0 : 60), edge = clamp((x - (tall ? -200 : 60)) / 120) * clamp(((tall ? 700 : 1240) - x) / 120); return <G key={nm} x={x} y={y + (tall ? 110 : 50) + Math.abs(sway(t, 0.8, 5, i))} s={0.92} o={edge}><Person wear="blazer" kilt={i % 2 === 1} hair={(["curl", "plait", "crop", "bob", "crop", "pony", "curl", "plait"] as const)[i]} skin={[C.skin1, C.skin3, C.skin2, C.skin4][i % 4]} head={1.12} look={1} step={t >= 900 ? 0 : sway(t, 0.8, 7, i)} /><G y={-388} s={pop(t, 0.6 + i * 0.12)}><Label name={nm} w={nm.length * 24 + 40} s={4} ends={0} /></G></G>; })}
          <G x={tall ? 740 : 1380} y={y + (tall ? 90 : 50)} s={tall ? 1.3 : 1.3}><Person wear="gown" hair="grey" skin={C.skin4} look={-1} mouth={t < 900 && t % 1.4 < 0.7 ? "big" : "smile"} eyes="down" l={[[-66, -178], [-52, -146]]} r={[[60, -178], [22, -140]]} /><G x={-20} y={-142} r={-4}><Felt d={box(-34, -44, 68, 84, 4)} c={C.white} h="" e={C.gold2} sh={3} /><Pen d="M-22 -28H20M-22 -14H14M-22 0H20M-22 14H8" c={C.blue} w={4} /></G></G></>}
        {b === 1 && <><Stars w={tall ? 900 : 2600} n={44} h={tall ? 1200 : 600} clear={tall ? 480 : 250} /><path d={ground(tall ? 1500 : 850, 20)} fill="#0a1130" /><G x={tall ? 640 : 1220} y={tall ? 1494 : 846} s={tall ? 1.3 : 1.5}><Home lit={1} /></G><G x={tall ? 130 : 262} y={tall ? 1500 : 850} s={tall ? 0.5 : 0.62}><Hall night lit={3} /></G>
          {(() => { const pts: P[] = tall ? [[150, 1330], [260, 1010], [480, 880], [560, 1130]] : [[230, 640], [520, 420], [860, 380], [1130, 520]], w = way(pts), k = smooth(bt, 0.5, 3), p = spot(w, k * w.len * 0.82); return <><Thread pts={pts} k={k * 0.8} c={C.gold} /><G x={p.x} y={p.y} r={sway(t, 5, 3) - 3} s={1.25}><Label name="AARAV" w={210} s={5} /></G></>; })()}</>}
        {b === 0 ? <Title n={n} lines={["Once a year, every name is read aloud."]} tl={["Once a year, every", "name is read aloud."]} size={62} y={140} ts={74} ty={250} /> : <Title n={n} lines={["The rest of the year,", "a parent waits to hear one."]} tl={["The rest of the year,", "a parent waits", "to hear one."]} size={66} y={140} ts={74} ty={240} />}
        {b === 0 && <Note n={n} x={114} y={196} ty={420} at={1.2} o={0.9}>Callover, June 2026. The first one in India.</Note>}
      </Base>
    );
  },
};

// ---------- begin
const begin: Scene = {
  id: "begin", bg: C.night, steps: ["Let’s begin with one Sunday.", "If all is right within, show them."],
  draw: (n) => {
    const { t, b, bt, tall } = n, dawn = b ? go(bt, 0, 2) : 0, y = tall ? 1500 : 830, nx = tall ? 450 : 800, ny = tall ? 1080 : 560, pts: P[] = tall ? [[150, 1330], [200, 1000], [330, 920]] : [[290, 640], [430, 430], [640, 470]], out: P[] = tall ? [[590, 960], [690, 1020], [700, 1160]] : [[960, 470], [1120, 420], [1260, 520]];
    return (
      <Base n={n} fill={C.night}>
        {dawn > 0 && <rect x={-2600} y={-2600} width={7000} height={7200} fill="#d98a5c" opacity={dawn} />}{dawn > 0 && <rect x={-2600} y={-2600} width={7000} height={7200} fill="url(#rowl)" opacity={dawn} />}
        <g opacity={1 - dawn}><Stars w={tall ? 900 : 2600} n={44} h={tall ? 1100 : 560} clear={tall ? 480 : 250} /><G x={tall ? 130 : 1480} y={tall ? 640 : 260} s={0.8}><Moon /></G></g>
        {b === 1 && <G x={nx} y={mix(y, ny - 40, dawn)}><Glow id="sun" r={tall ? 520 : 560} c="#ffe9b0" /></G>}
        <path d={ground(y - 40, 70)} fill={b ? "#7a4a5e" : "#101a42"} /><path d={ground(y - 40, 70)} fill="url(#sb)" />
        <G x={tall ? 170 : 280} y={y - 44} s={tall ? 0.52 : 0.76}><Hall night={!b} lit={3} /></G><G x={tall ? 730 : 1320} y={y - 40} s={tall ? 0.86 : 1.02}><Home lit={1} night={!b} /></G>
        <G x={nx} y={ny} s={tall ? 1.1 : 1.05}><Nest><Bunch t={t} at={1.2} sw={t} /></Nest></G><G x={nx} y={y - 40} s={1}><Rope d={`M0 0Q-12 -${tall ? 120 : 60} 0 -${tall ? 270 : 130}`} c={C.bark} w={22} /></G>
        <Thread pts={pts} k={go(t, 0.4, 1.4)} c={C.gold} w={7} /><Thread pts={out} k={go(t, 2.6, 1.4)} c={C.gold} w={7} needle />
        {b === 0 ? <Title n={n} lines={["Let’s begin with one Sunday."]} tl={["Let’s begin with", "one Sunday."]} size={84} y={170} ts={88} ty={260} at={0.4} /> : <Title n={n} c={C.night} lines={["If all is right within, show them."]} tl={["If all is right within,", "show them."]} size={78} y={170} ts={76} ty={260} at={0.6} />}
        {b === 0 && <Note n={n} x={114} y={228} ty={450} at={1.2} o={0.9} tl={["One evening with your House staff.", "One small film. You decide what comes next."]}>One evening with your House staff. One small film. You decide what comes next.</Note>}
        <G o={go(t, 3)}><Logo x={tall ? 90 : 110} y={tall ? 1496 : 818} w={tall ? 170 : 140} light /><Words x={tall ? 810 : 1490} y={tall ? 1540 : 852} size={tall ? 32 : 24} w={700} font={SANS} a="end">{saath.whatsappShown}</Words></G>
      </Base>
    );
  },
};
export const partC = { sunday, pune, care, hands, callover, begin };
