import type { ReactNode } from "react";
import { C, Chowk, Fill, Flower, G, Ground, Note, Pill, Sample, TEXT, Title, Wall, Words } from "../kit/paint";
import { Person, cast } from "../kit/people";
import { Bag, Bowl, Card, Door, Folder, Hospital, House, Kite, Laddoos, Moon, Peacock, Phone, RateList, Scooter, Whisper } from "../kit/things";
import { box, clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import { Logo } from "../kit/logo";
import { saath } from "../saath";
import type { Scene } from "./types";

// ---------- 9. what could go in the bowl
const MiniDoor = () => <g transform="translate(0 20)"><rect x={-36} y={-92} width={72} height={100} fill={C.teal} /><path d="M0 -92V8M-26 -76h16v30h-16zM10 -76h16v30h-16z" stroke={C.brassL} strokeWidth={4} fill="none" /></g>;
const MiniMap = () => <g transform="translate(0 -42)"><rect x={-58} y={-46} width={116} height={96} fill={C.white} /><path d="M-40 40Q-30 -6 4 -4T40 -34" fill="none" stroke={C.geruL} strokeWidth={9} strokeDasharray="10 10" /><circle cx={40} cy={-26} r={13} fill={C.blue} /></g>;
const MiniDesk = () => <g transform="translate(0 18) scale(.34)"><Person {...cast.nurse} /></g>;
const fill: [string, () => ReactNode][] = [
  ["Who sits which day", () => <MiniDoor />], ["What it costs", () => <G y={-46} s={0.32}><RateList /></G>], ["The way to No. 1", () => <MiniMap />],
  ["One folder for Dadi", () => <G y={-36} s={0.4}><Folder /></G>], ["Til-gud, and a tip", () => <Laddoos />], ["Who is at the desk", () => <MiniDesk />],
];
const shelf: Scene = {
  id: "shelf", bg: C.blueD, steps: ["So what goes in the bowl? Six ideas, all from your own lane."],
  draw: (n) => {
    const { t, tall } = n, cols = tall ? 2 : 3, X = (i: number) => (tall ? 240 + (i % 2) * 420 : 330 + (i % 3) * 470), Y = (i: number) => (tall ? 620 + Math.floor(i / 2) * 370 : 380 + Math.floor(i / 3) * 312);
    return (
      <g><Wall c={C.blueD} m={C.blue} o={0.5} />
        {Array.from({ length: 6 / cols }, (_, r) => <g key={r}><path d={box(tall ? 40 : 100, Y(r * cols) + (tall ? 118 : 100), tall ? 820 : 1400, 18, 3, 0.8)} fill={C.brassD} /></g>)}
        {fill.map(([label, Art], i) => { const k = tall ? 1.02 : 0.95, o = pop(t, 0.5 + i * 0.35); return <g key={label}><G x={X(i)} y={Y(i)} s={k * o}><Bowl>{Art()}</Bowl></G><Words x={X(i)} y={Y(i) + (tall ? 176 : 152)} size={tall ? 35 : 32} a="middle" font={TEXT} w={700} c={C.chalk} o={go(t, 0.7 + i * 0.35)}>{label}</Words></g>; })}
        <Title n={n} lines={["So what goes in the bowl?"]} tall={["So what goes", "in the bowl?"]} x={800} a="middle" y={130} size={80} ty={210} ts={112} c={C.brassL} />
        <Note n={n} x={800} a="middle" y={196} ty={392} at={0.6} size={29} ts={36} c={C.chalk}>Six ideas. All from your own lane.</Note>
      </g>
    );
  },
};

// ---------- 10. four samples
const posts: { bg: string; title: string[]; tall: string[]; why: string[]; art: (t: number) => ReactNode; card: string }[] = [
  { bg: C.rose, card: C.limeL, title: ["In the bowl:", "the right day", "to come."], tall: ["In the bowl: the", "right day to come."], why: ["The days come from you.", "Names, only if you decide."],
    art: () => <><Words y={-196} size={52} a="middle" c={C.geru}>Which door</Words><Words y={-140} size={52} a="middle" c={C.geru}>is open today?</Words>
      {["Bones", "Children", "Women", "Medicine", "Teeth"].map((w, i) => <G key={w} x={-208 + i * 104} y={150}><Door c={[C.blue, C.teal, C.geru, C.leafD, C.ochreD][i]} w={66} h={150} toran={false} open={i === 1 ? 0.8 : 0} /><Words y={-190} size={21} a="middle" font={TEXT} w={700}>{w}</Words><Words y={36} size={18} a="middle" font={TEXT} w={500}>Day ____</Words></G>)}
      <Words y={228} size={24} a="middle" font={TEXT} w={700}>Come on the right day. Save a trip.</Words></> },
  { bg: C.limeD, card: C.ochre, title: ["In the bowl:", "one less thing", "to be shy about."], tall: ["In the bowl: one less", "thing to be shy about."], why: ["Your rate list is already", "on the wall. Tell the lane", "that it is there."],
    art: () => <><Words y={-192} size={56} a="middle" c={C.geruD}>Ask the price first.</Words><G x={140} y={42} s={1.08} r={3}><RateList /></G><Words x={-240} y={-112} size={27} font={TEXT} w={700} lh={1.3}>{["The list is on the", "wall, by the desk."]}</Words><G x={-116} y={258} s={0.84}><Person {...cast.ravi} look={1} r={[[72, -216], [110, -246]]} /></G></> },
  { bg: C.sky, card: C.rose, title: ["In the bowl:", "a calmer", "morning."], tall: ["In the bowl:", "a calmer morning."], why: ["Useful at any hospital.", "That is why they keep it."],
    art: () => <><Words y={-192} size={52} a="middle" c={C.geruD}>One folder for Dadi.</Words><G x={118} y={-28} s={0.8} r={3}><Folder /></G><G x={-168} y={256} s={0.96}><Person {...cast.dadi} look={0.8} l={[[-54, -186], [-10, -168]]} r={[[56, -186], [12, -166]]} /></G><Words x={-44} y={146} size={27} font={TEXT} w={700} lh={1.32}>{["Old reports.", "The medicines she takes.", "One phone number."]}</Words></> },
  { bg: C.ochre, card: C.skyD, title: ["In the bowl:", "til-gud, and a", "safer ride home."], tall: ["In the bowl: til-gud,", "and a safer ride."], why: ["A greeting is a knock.", "This one brings something."],
    art: (t) => <><path d="M-270 -40Q-60 40 270 -140" fill="none" stroke={C.ink} strokeWidth={2.5} /><G x={176} y={-150 + sway(t, 3, 6)} r={24 + sway(t, 4, 4)} s={0.86}><Kite /></G><Words x={-246} y={-184} size={58} c={C.geruD}>Happy</Words><Words x={-246} y={-122} size={58} c={C.geruD}>Sankranti!</Words><G x={-150} y={100} s={0.84}><Bowl><Laddoos /></Bowl></G><G x={118} y={150} s={0.86}><Scooter /></G><Words y={222} size={25} a="middle" font={TEXT} w={700}>On a two-wheeler? Watch for kite string.</Words></> },
];
const samples: Scene = {
  id: "samples", bg: C.rose, steps: ["In the bowl: the right day to come. A sample.", "In the bowl: one less thing to be shy about. A sample.", "In the bowl: a calmer morning. A sample.", "In the bowl: til-gud, and a safer ride home. A sample."],
  draw: (n) => {
    const { t, b, bt, tall } = n, p = posts[b];
    return (
      <g><Wall c={p.bg} /><Ground y={tall ? 1470 : 812} />
        <G x={tall ? 450 : 1130} y={tall ? 860 : 412} s={(tall ? 1.38 : 1.24) * mix(0.94, 1, go(bt, 0, 0.5))} r={(b % 2 ? 1 : -1) * 1.2}><Card c={p.card}>{p.art(t)}</Card></G>
        <Title n={n} lines={p.title} tall={p.tall} y={230} size={66} ty={190} ts={78} c={C.geruD} />
        <Note n={n} x={102} y={470} ty={1340} at={0.8} size={30} ts={36}>{p.why}</Note>
        <Sample x={tall ? 450 : 102} y={tall ? 1600 : 782} a={tall ? "middle" : "start"} c={tall ? C.chalk : C.ink} size={tall ? 30 : 24} />
      </g>
    );
  },
};

// ---------- 11. faces, not posters
const people: Scene = {
  id: "people", bg: C.dusk, steps: ["People open the door to people.", "Short films with your own team. Only those who want to."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1360 : 780, x = tall ? 450 : 1120, z = tall ? 1.55 : 1.2;
    const Who = ({ i, look, at }: { i: number; look: Parameters<typeof Person>[0]; at: number }) => <G x={x + (i - 1) * (tall ? 260 : 270)} y={g + (i === 1 ? 30 : 0)} s={z * (0.9 + 0.1 * pop(t, at))} o={go(t, at)}><Person {...look} l={i === 0 ? [[-70, -232], [-80 + sway(t, 1.2, 8), -292]] : undefined} r={i === 2 ? [[70, -232], [80 + sway(t, 1.3, 8, 1), -292]] : undefined} /></G>;
    return (
      <g><Wall c={C.dusk} m={C.duskD} o={0.6} />
        <path d={box(x - (tall ? 420 : 430), g - (tall ? 760 : 560), tall ? 840 : 860, tall ? 760 : 560, 4, 1)} fill={C.brassL} />
        <path d={box(x - 150, g - (tall ? 730 : 536), 300, 60, 6, 0.8)} fill={C.geru} /><Words x={x} y={g - (tall ? 688 : 494)} size={36} a="middle" c={C.chalk}>Reception</Words>
        <Who i={0} look={cast.nurse} at={0.3} /><Who i={2} look={cast.ravi} at={0.8} /><Who i={1} look={{ ...cast.asha, top: C.leaf, low: C.cream, trim: C.brassL }} at={0.55} />
        <Ground y={g} />
        <path d={box(x - (tall ? 380 : 380), g - (tall ? 150 : 120), 760, tall ? 170 : 138, 5, 1)} fill={C.chalk} />{[0, 1, 2].map((i) => <rect key={i} x={x - 366} y={g - (tall ? 128 : 100) + i * (tall ? 44 : 36)} width={732} height={tall ? 24 : 18} fill={C.ink} />)}
        {b === 1 && [0, 1, 2].map((i) => <Pill key={i} t={bt} at={0.3 + i * 0.25} x={x + (i - 1) * 250} y={g - (tall ? 70 : 52)} w={210} c={C.blue} size={tall ? 28 : 25}>{["Night desk", "Ward", "Pharmacy"][i]}</Pill>)}
        {b === 1 && <path d={(() => { const w = tall ? 430 : 450, h0 = g - (tall ? 800 : 596), h1 = g + 66, q = 60; return `M${x - w} ${h0 + q}V${h0}H${x - w + q}M${x + w - q} ${h0}H${x + w}V${h0 + q}M${x - w} ${h1 - q}V${h1}H${x - w + q}M${x + w - q} ${h1}H${x + w}V${h1 - q}`; })()} fill="none" stroke={C.chalk} strokeWidth={9} opacity={go(bt, 0.1)} />}
        {b === 0 ? <Title n={n} lines={["People open", "the door", "to people."]} tall={["People open the", "door to people."]} y={260} size={84} ty={250} ts={104} c={C.brassL} /> : <Title n={n} lines={["Short films", "with your", "own team."]} tall={["Short films with", "your own team."]} y={260} size={84} ty={250} ts={104} c={C.brassL} />}
        {b === 1 && <Note n={n} x={102} y={530} ty={466} at={0.9} size={31} ts={38} c={C.chalk}>Only those who want to.</Note>}
      </g>
    );
  },
};

// ---------- 12. what a good neighbour never does
const no: [string[], () => ReactNode][] = [[["Never tells who", "was unwell."], () => <Whisper />], [["Never says", "“I am the best.”"], () => <G y={36} s={0.86}><Peacock /></G>], [["Never promises", "the moon."], () => <Moon />], [["Never comes", "only to sell."], () => <Bag />]];
const never: Scene = {
  id: "never", bg: C.geru, steps: ["Four things a good neighbour never does. We never do them either."],
  draw: (n) => {
    const { t, tall } = n;
    return (
      <g><Fill c={C.geru} /><g opacity={0.25}>{Array.from({ length: 28 }, (_, i) => <G key={i} x={-300 + (i % 7) * 380} y={60 + Math.floor(i / 7) * 460}><Flower r={90} w={4} /></G>)}</g>
        {no.map(([w, Art], i) => { const x = tall ? 240 + (i % 2) * 420 : 260 + i * 360, y = tall ? 690 + Math.floor(i / 2) * 500 : 480, k = pop(t, 0.6 + i * 0.7); return (
          <G key={i} x={x} y={y} s={k * (tall ? 1.14 : 1)}><path d={box(-164, -190, 328, 400, 6, 1.6)} fill={C.chalk} /><G y={-52}>{Art()}</G><Words y={128} size={34} a="middle" lh={1.16}>{w}</Words><G x={128} y={-166} s={pop(t, 0.9 + i * 0.7, 0.4)}><circle r={30} fill={C.red} /><path d="M-11 -11L11 11M11 -11L-11 11" stroke={C.white} strokeWidth={8} strokeLinecap="round" /></G></G>); })}
        <Title n={n} lines={["Four things a good neighbour never does"]} tall={["Four things a", "good neighbour", "never does"]} x={800} a="middle" y={150} size={72} ty={180} ts={96} c={C.brassL} />
        <Note n={n} x={800} a="middle" y={786} ty={1540} at={3.6} size={33} ts={40} c={C.chalk} tall={["No patient’s face. No patient’s story.", "No offers. No “best”."]}>No patient’s face. No patient’s story. No offers. No “best”.</Note>
      </g>
    );
  },
};

// ---------- 13. a month
const month: Scene = {
  id: "month", bg: C.lime, steps: ["Every Sunday, one bowl.", "And two short films a month. Our suggestion. You decide."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 760 : 660, cs = [C.rose, C.ochre, C.cream, C.skyD], ds = [C.blue, C.geru, C.teal, C.leafD];
    const film = (i: number) => <G key={i} x={tall ? 260 + i * 380 : 1180 + i * 240} y={tall ? 1440 : 146} s={(tall ? 1.2 : 0.76) * (b ? pop(bt, 0.2 + i * 0.3) : 0)}><path d={box(-100, -54, 200, 124, 6, 1)} fill={C.ink} /><path d={box(-100, -92, 200, 34, 3, 1)} fill={C.chalk} transform="rotate(-7 -100 -58)" /><path d="M-84 -66l26 -28M-34 -72l26 -28M16 -78l26 -28M66 -84l22 -24" stroke={C.ink} strokeWidth={13} /><path d="M-18 -22L34 8L-18 38Z" fill={C.brassL} /></G>;
    return (
      <g><Wall c={C.lime} />
        {tall ? [0, 1].map((r) => <Ground key={r} y={g + r * 480} edge={r === 1} />) : <Ground y={g} />}
        {cs.map((c, i) => { const x = tall ? 230 + (i % 2) * 440 : 240 + i * 375, y = tall ? g + Math.floor(i / 2) * 480 : g; return <G key={i} x={x} y={y} s={tall ? 1 : 0.92}><House c={c} door={ds[i]} w={320} h={360} win={false} roof={i % 2} open={go(t, 0.8 + i * 0.6)} /></G>; })}
        {tall && <Ground y={g + 480} />}
        {cs.map((_, i) => { const x = tall ? 230 + (i % 2) * 440 : 240 + i * 375, y = (tall ? g + Math.floor(i / 2) * 480 : g) - 6; return <g key={i}><G x={x} y={y - 68} s={0.62 * pop(t, 1.1 + i * 0.6)}><Bowl cloth={1} /></G><Pill t={t} at={1.3 + i * 0.6} x={x} y={y + (tall ? 38 : 104)} w={220} c={C.chalk} tc={C.ink} size={27}>{`Sunday ${i + 1}`}</Pill></g>; })}
        {[0, 1].map(film)}
        <Title n={{ ...n, bt: t }} lines={["Every Sunday,", "one bowl."]} tall={["Every Sunday,", "one bowl."]} y={130} size={84} ty={170} ts={104} c={C.geru} />
        <Words x={tall ? 450 : 1300} y={tall ? 1590 : 250} size={tall ? 38 : 30} a="middle" font={TEXT} w={700} c={tall ? C.chalk : C.ink} o={b ? go(bt, 0.6) : 0}>And two short films</Words>
        <Words x={tall ? 450 : 800} y={tall ? 1632 : 848} size={tall ? 32 : 28} a="middle" font={TEXT} w={500} c={C.chalk} o={b ? go(bt, 1.1) : 0}>Our suggestion. You decide.</Words>
      </g>
    );
  },
};

// ---------- 14. first, a nameplate
const plate: Scene = {
  id: "nameplate", bg: C.ochre, steps: ["The first thing? A nameplate. Your Instagram page has no line about you yet.", "We can write it together, today."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1440 : 860, x = tall ? 450 : 1130, y = tall ? 850 : 420, w = 640, h = 380, k = (at: number) => clamp((bt - at) / 0.9);
    const Row = ({ yy, size, at, children, font = TEXT, wt = 700, c = C.chalk }: { yy: number; size: number; at: number; children: string; font?: string; wt?: number; c?: string }) => <g clipPath={k(at) >= 1 ? undefined : `url(#np${at * 10})`}><defs><clipPath id={`np${at * 10}`}><rect x={-w / 2} y={yy - size} width={w * k(at)} height={size * 1.5} /></clipPath></defs><Words y={yy} size={size} a="middle" font={font} w={wt} c={c}>{children}</Words></g>;
    const at = [0.3, 1.3, 2.1, 2.9].filter((q) => bt >= q).pop() ?? 0.3, ay = [-70, -4, 52, 112][[0.3, 1.3, 2.1, 2.9].indexOf(at)], hx = b && bt < 4 ? mix(-w / 2, w / 2, k(at)) : 0;
    return (
      <g><Wall c={C.orange} m={C.brassL} o={0.35} />
        <Ground y={g} />
        <G x={x} y={y} s={tall ? 1.22 : 1.12} r={b ? 0 : sway(t, 4, 0.7)}>
          <path d={`M${-w / 2 + 60} ${-h / 2}L0 ${-h / 2 - 90}L${w / 2 - 60} ${-h / 2}`} fill="none" stroke={C.geruD} strokeWidth={7} /><circle cy={-h / 2 - 92} r={13} fill={C.ink} />
          <path d={box(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 8, 1.4)} fill={C.brass} /><path d={box(-w / 2, -h / 2, w, h, 5, 1.2)} fill={C.blueD} /><rect x={-w / 2 + 16} y={-h / 2 + 16} width={w - 32} height={h - 32} fill="none" stroke={C.chalk} strokeWidth={3} />
          {[-1, 1].map((m) => <G key={m} x={m * (w / 2 - 56)} y={h / 2 - 56}><Flower r={26} n={6} w={3} /></G>)}
          {b === 0 ? <path d="M-190 -60H190M-150 0H150M-110 60H110" stroke={C.blueL} strokeWidth={9} strokeDasharray="1 18" strokeLinecap="round" /> : <>
            <Row yy={-70} size={62} at={0.3} font={'"Yatra One", serif'} wt={400} c={C.brassL}>Vaidehi Hospital</Row><Row yy={-10} size={32} at={1.3}>1, Nikunj Dham Colony, Khejda Baramad</Row><Row yy={46} size={32} at={2.1}>Open 24 hours, every day</Row><Row yy={106} size={32} at={2.9}>To talk to us: ____________</Row></>}
          {b === 1 && bt < 4.2 && <G x={hx} y={ay}><path d="M0 0L44 74" stroke={C.brassD} strokeWidth={13} strokeLinecap="round" /><path d="M-8 -12Q8 -4 12 14L-2 18Q-10 4 -8 -12Z" fill={C.chalk} /></G>}
        </G>
        <Title n={n} lines={b ? ["We can write", "it together,", "today."] : ["The first", "thing?", "A nameplate."]} tall={b ? ["We can write it", "together, today."] : ["The first thing?", "A nameplate."]} y={250} size={82} ty={230} ts={104} c={C.ink} />
        <Note n={n} x={102} y={520} ty={1240} at={1} size={29} ts={36} tall={b ? ["You correct it. You type it.", "It is your page."] : ["Your Instagram page has", "no line about you yet."]}>{b ? ["You correct it.", "You type it.", "It is your page."] : ["Your Instagram page", "has no line", "about you yet."]}</Note>
      </g>
    );
  },
};

// ---------- 15. the same lane, again
const again: Scene = {
  id: "home", bg: C.sky, steps: ["Next time someone new looks for No. 1,", "somebody’s home."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1360 : 780;
    if (b === 0) return (
      <g><Wall c={C.limeD} /><Ground y={g} />
        <G x={tall ? 200 : 780} y={g + 70} s={tall ? 1.7 : 1.34}><Person {...cast.nayi} look={0.8} mouth="smile" r={[[70, -210], [58, -246]]} l={[[-62, -200], [-50, -150]]}><path d={box(46, -290, 30, 52, 6, 0.3)} fill={C.ink} /></Person></G>
        <G x={tall ? 610 : 1170} y={tall ? 930 : 450} r={tall ? 3 : 4} s={tall ? 1.42 : 1.4}><Phone>
          <rect x={-144} y={-236} width={288} height={64} fill={C.blueD} /><Words y={-194} size={28} a="middle" font={TEXT} w={800} c={C.brassL}>Vaidehi Hospital</Words>
          {[["Who sits which day", C.rose], ["What it costs", C.ochre], ["The way to No. 1", C.skyD], ["One folder for Dadi", C.limeL]].map(([w, c], i) => <G key={w} y={-126 + i * 88} o={go(t, 0.5 + i * 0.35)}><rect x={-126} y={-34} width={252} height={74} rx={8} fill={c} /><G x={-86} y={-4} s={0.3}><Bowl><Laddoos /></Bowl></G><Words x={-44} y={12} size={18.5} font={TEXT} w={700}>{w}</Words></G>)}
        </Phone></G>
        <Title n={n} lines={["Next time", "someone new", "looks for No. 1,"]} tall={["Next time someone", "new looks for No. 1,"]} y={220} size={70} ty={220} ts={80} c={C.geruD} />
      </g>
    );
    return (
      <g><Wall c={C.lime} />
        {!tall && <G x={1560} y={g} s={1}><House c={C.ochre} door={C.tealD} w={260} h={420} win={false} roof={2} /></G>}
        <G x={tall ? 480 : 1180} y={g} s={tall ? 1.3 : 1.12}><Hospital t={t} open={go(bt, 0.3, 1.2)} lit={1} /></G>
        <Ground y={g} />
        <G x={tall ? 620 : 1290} y={g + 16} s={tall ? 0.86 : 0.78} o={go(bt, 0.8)}><Person {...cast.nurse} look={-1} l={[[-66, -196], [-70, -190]]} r={[[56, -190], [-14, -182]]}><G x={-46} y={-206} s={0.52}><Bowl><Laddoos /></Bowl></G></Person></G>
        <G x={mix(tall ? -60 : 700, tall ? 270 : 900, go(bt, 0.6, 1.8))} y={g + (tall ? 90 : 60)} s={tall ? 1.4 : 1.08}><Person {...cast.nayi} look={1} walk={bt < 2.4 ? Math.sin(bt * 7) * 0.7 : 0} r={[[66, -200], [92, -212]]} /></G>
        <Title n={n} lines={["somebody’s", "home."]} y={300} size={112} ty={260} ts={130} c={C.geru} />
      </g>
    );
  },
};

// ---------- 16. shall we walk together
const end: Scene = {
  id: "chalein", bg: C.geru, steps: ["Saath chalein? Shall we walk together?"],
  draw: (n) => {
    const { t, tall } = n, g = tall ? 1230 : 640, st = t < 5 ? Math.sin(t * 6) * 0.7 : 0.3;
    return (
      <g><Wall c={C.brassL} m={C.white} o={0.35} />
        {(tall ? [150, 750] : [150, 1130, 1500]).map((x, i) => <G key={x} x={x} y={g} s={tall ? 1 : 0.86}><House c={[C.rose, C.limeD, C.skyD][i]} door={[C.teal, C.blue, C.geru][i]} w={tall ? 300 : 340} h={420} win={false} roof={i} no={String(2 + i)} open={go(t, 1.4 + i * 0.5)} /></G>)}
        <Ground y={g} /><G x={tall ? 450 : 640} y={g + (tall ? 190 : 150)}><Chowk k={smooth(t, 1, 3)} s={1.2} /></G>
        <G x={mix(tall ? 200 : 380, tall ? 450 : 640, smooth(t, 0, 4.6))} y={g + (tall ? 200 : 146)} s={tall ? 1.42 : 1.18}>
          <G x={-96}><Person {...cast.nurse} look={1} walk={st} r={[[62, -190], [78, -180]]} /></G><G x={96}><Person {...cast.saath} look={-1} walk={-st} l={[[-62, -190], [-78, -180]]} /></G><G y={-196} s={0.62}><Bowl><Laddoos /></Bowl></G>
        </G>
        <Title n={n} lines={["Saath chalein?"]} x={800} a="middle" y={150} size={112} ty={260} ts={108} c={C.geru} />
        <Note n={n} x={800} a="middle" y={208} ty={330} at={0.8} size={34} ts={42}>Shall we walk together?</Note>
        <G x={tall ? 370 : 1130} y={tall ? 1546 : 716} o={go(t, 2)}><Logo w={160} light /></G>
        <Words x={tall ? 450 : 1320} y={tall ? 1662 : 750} size={tall ? 30 : 27} a={tall ? "middle" : "start"} font={TEXT} w={700} c={C.chalk} o={go(t, 2.3)} lh={1.3}>{tall ? `${saath.whatsappShown}` : [saath.whatsappShown, "saath-desk.vercel.app"]}</Words>
      </g>
    );
  },
};
export const partB: Scene[] = [shelf, samples, people, never, month, plate, again, end];
