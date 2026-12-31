import { C, Chowk, Fill, Flower, G, Ground, L, Note, Pill, TEXT, Title, Wall, Words } from "../kit/paint";
import { Person, cast } from "../kit/people";
import { Bowl, Door, Horn, Hospital, House, Laddoos, Leaflet, NameBoard, Phone, Pot, RateList, Stove, Sugar, Tempo } from "../kit/things";
import { box, clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import { Logo } from "../kit/logo";
import type { Scene } from "./types";

// ---------- 1. the first house of the colony
const cover: Scene = {
  id: "no1", bg: C.lime, steps: ["The neighbour at No. 1. A short story, for Vaidehi Hospital."],
  draw: (n) => {
    const { t, tall } = n, g = tall ? 1330 : 760;
    return (
      <g><Wall c={C.lime} />
        <G x={tall ? 110 : 760} y={g} s={tall ? 1 : 0.98}><House c={C.rose} door={C.blue} w={260} h={400} roof={1} win={false} /></G>
        <G x={tall ? 850 : 1560} y={g} s={tall ? 1 : 0.98}><House c={C.ochre} door={C.tealD} w={300} h={440} roof={2} win={false} /></G>
        <G x={tall ? 470 : 1130} y={g} s={tall ? 1.16 : 1.1}><Hospital t={t} open={go(t, 2.2, 1.6)}><G x={74} y={0} s={0.5}><Person {...cast.nurse} r={[[60, -230], [74 + sway(t, 1.1, 8), -290]]} /></G></Hospital></G>
        <Ground y={g} /><G x={tall ? 540 : 1210} y={g + (tall ? 170 : 74)}><Chowk k={smooth(t, 0.8, 3.4)} s={tall ? 1.1 : 0.62} /></G>
        <G x={tall ? 376 : 102} y={tall ? 90 : 84} o={go(t, 0.1)}><Logo w={148} /></G>
        <Title n={n} lines={["The neighbour", "at No. 1"]} y={300} size={104} ty={310} ts={106} c={C.geru} at={0.4} />
        <Words x={tall ? 450 : 104} y={tall ? 500 : 484} size={tall ? 38 : 32} font={TEXT} w={500} a={tall ? "middle" : "start"} o={go(t, 1.6)} lh={1.35}>{tall ? "A short story, for Vaidehi Hospital" : ["A short story,", "for Vaidehi Hospital"]}</Words>
      </g>
    );
  },
};

// ---------- 2. the walk they already did
const walk: Scene = {
  id: "walk", bg: C.sky, steps: ["In your first summer, you walked the lanes, leaflet in hand.", "And someone stopped to read."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    if (b === 0) {
      const g = tall ? 1240 : 740, k = tall ? 1.2 : 1, xs = tall ? [220, 680] : [170, 590, 1010, 1430], cs = [C.rose, C.ochre, C.limeD, C.cream], ds = [C.teal, C.blue, C.geru, C.leafD];
      const wx = mix(tall ? -260 : -160, tall ? 520 : 1250, smooth(t, 0.4, 5)), moving = t > 0.4 && t < 5.4, st = moving ? Math.sin(t * 7) : 0.3;
      return (
        <g><Fill c={C.sky} />
          {xs.map((x, i) => <G key={x} x={x} y={g} s={k}><House c={cs[i]} door={ds[i]} w={tall ? 330 : 370} h={490 + (i % 2) * 40} roof={i % 3} no={String(i + 2)} slip={pop(t, 0.4 + (tall ? 2.4 + i * 1.6 : 1.1 + i * 1.12), 0.4)} /></G>)}
          <Ground y={g} />
          <G x={wx} y={g + (tall ? 190 : 116)} s={tall ? 1.28 : 0.98}>
            <G x={-150}><Person {...cast.ravi} look={1} walk={st} r={[[66, -196], [92, -204]]}><G x={104} y={-216} r={-8} s={0.42}><Leaflet /></G></Person></G>
            <Person {...cast.nurse} look={1} walk={-st} l={[[-58, -200], [-14, -176]]} r={[[58, -200], [26, -172]]}><G x={8} y={-184}>{[3, 2, 1, 0].map((i) => <G key={i} x={i * 3} y={i * -4} s={0.44} r={i * 2 - 3}><Leaflet /></G>)}</G></Person>
          </G>
          <Title n={n} lines={["In your first summer, you walked the lanes."]} tall={["In your first", "summer, you", "walked the lanes."]} x={800} a="middle" y={132} size={68} ty={210} ts={92} c={C.geru} />
          <Note n={n} x={60} y={872} ty={1590} c={C.chalk} at={3} size={24}>Films on your own page, June 2025</Note>
        </g>
      );
    }
    const g = tall ? 1360 : 780;
    return (
      <g><Wall c={C.ochre} />
        <G x={tall ? 250 : 1370} y={g} s={tall ? 1.62 : 1.5}><Door c={C.blue} w={200} h={330} no="4" open={0.75} inside={C.geruD} /></G>
        <Ground y={g} />
        <G x={tall ? 590 : 1050} y={g + (tall ? 120 : 60)} s={tall ? 2.3 : 1.72}><Person {...cast.asha} eyes="down" mouth="smile" look={-0.4} l={[[-68, -182], [-42, -204]]} r={[[68, -182], [42, -200]]}><G y={-212 + sway(t, 3, 2)} r={-3} s={0.66}><Leaflet full /></G><circle cx={-42} cy={-196 + sway(t, 3, 2)} r={10} fill={C.skin1} /><circle cx={42} cy={-198 + sway(t, 3, 2)} r={10} fill={C.skin1} /></Person></G>
        <Title n={n} lines={["And someone", "stopped", "to read."]} tall={["And someone", "stopped to read."]} y={280} size={96} ty={230} ts={96} c={C.geruD} />
      </g>
    );
  },
};

// ---------- 3. the bowl
const bowl: Scene = {
  id: "bowl", bg: C.rose, steps: ["A neighbour sends you a bowl of sugar.", "You never send the bowl back empty."],
  draw: (n) => {
    const { t, b, bt, tall } = n, wy = tall ? 1080 : 600, l = tall ? 200 : 830, r = tall ? 700 : 1410, k = tall ? 1.36 : 1.34, back = b === 1;
    const q = back ? 1 - smooth(bt, 0.9, 1.8) : smooth(t, 0.7, 1.8), bx = mix(l + 150 * k, r - 150 * k, q), by = wy - 90 - Math.sin(q * Math.PI) * (tall ? 210 : 130);
    const left = clamp(1 - q * 2), right = clamp(q * 2 - 1);
    return (
      <g><Wall c={back ? C.lime : C.rose} />
        <G x={l} y={wy + 175 * k} s={k}><Person {...cast.asha} look={1} l={[[-62, -200], [-52, -150]]} r={[[70, -206], [mix(92, 128, left), mix(-168, -214, left)]]} /></G>
        <G x={r} y={wy + 175 * k} s={k}><Person {...cast.nayi} look={-1} mouth={q > 0.8 || back ? "smile" : "o"} r={[[62, -200], [52, -150]]} l={[[-70, -206], [mix(-92, -128, right), mix(-168, -214, right)]]} /></G>
        <G x={bx} y={by} s={tall ? 1.16 : 1.02} r={sway(t, 2, 2)}><Bowl>{back ? <Laddoos k={go(bt, 0, 0.9)} /> : <Sugar />}</Bowl></G>
        <path d={box(-2600, wy, 6600, tall ? 330 : 250, 4, 1)} fill={back ? C.ochre : C.ochre} /><rect x={-3000} y={wy - 22} width={8000} height={30} fill={C.chalk} />
        {Array.from({ length: tall ? 5 : 8 }, (_, i) => <G key={i} x={(tall ? 90 : 130) + i * (tall ? 180 : 200)} y={wy + (tall ? 160 : 112)}><Flower r={tall ? 56 : 48} c={C.geru} w={5} /></G>)}
        <Ground y={wy + (tall ? 330 : 216)} />
        {back ? <Title n={n} lines={["You never send", "the bowl back empty."]} tall={["You never", "send the bowl", "back empty."]} y={180} size={86} ty={220} ts={108} c={C.geru} /> : <Title n={n} lines={["A neighbour sends you", "a bowl of sugar."]} tall={["A neighbour", "sends you a", "bowl of sugar."]} y={180} size={86} ty={220} ts={112} c={C.geruD} />}
      </g>
    );
  },
};

// ---------- 4. two ways to knock
const knock: Scene = {
  id: "knock", bg: C.limeL, steps: ["A knock that only says: I am here. The door stays shut.", "A knock with something in the bowl. The door opens."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1370 : 790, dx = tall ? 600 : 1230, px = tall ? 240 : 840, z = tall ? 1.9 : 1.72, op = b ? go(bt, 1.1, 1.2) : 0;
    return (
      <g><Wall c={b ? C.rose : C.skyD} />
        <G x={dx} y={g} s={z}><Door c={b ? C.teal : C.blueD} w={200} h={340} no="7" open={op} inside={C.brassL}><G x={0} y={-2} s={0.84}><Person {...cast.dadi} look={-0.8} /></G></Door></G>
        <Ground y={g} />
        {b === 0 ? <G x={px} y={g + 50} s={tall ? 1.7 : 1.36}>
          <G x={86} y={-300} s={0.9 + sway(t, 0.5, 0.03)}><Horn /></G><Person top={C.red} low={C.dusk} trim={C.brassL} wear="shirt" hair="short" skin={C.skin3} look={1} mouth="o" r={[[70, -220], [84, -270]]} l={[[-66, -210], [-50, -160]]} />
          {[0, 1, 2].map((i) => <L key={i} d={`M${172 + i * 26} ${-370 - i * 14}q${26 + i * 10} ${70 + i * 14} 0 ${140 + i * 28}`} c={C.red} w={9} o={0.35 + 0.6 * clamp(Math.sin(t * 5 - i) * 2)} />)}
        </G> : <G x={px} y={g + 50} s={tall ? 1.7 : 1.36}><Person {...cast.nurse} look={1} l={[[-58, -190], [10, -186]]} r={[[74, -196], [96, -196]]}><G x={56} y={-214} s={0.62}><Bowl><Laddoos /></Bowl></G></Person></G>}
        {b === 0 ? <><Title n={n} lines={["“We are here!", "We are here!”"]} y={230} size={88} ty={230} ts={102} c={C.red} /><Note n={n} x={102} y={400} ty={480} at={1.1} size={34} ts={42}>The door stays shut.</Note></>
          : <><Title n={n} lines={["“I brought you", "something.”"]} y={230} size={88} ty={230} ts={102} c={C.geru} /><Note n={n} x={102} y={400} ty={480} at={1.5} size={34} ts={42}>The door opens.</Note></>}
      </g>
    );
  },
};

// ---------- 5. someone new in the lane
const Line = ({ y, a, b, k, c = C.leafD }: { y: number; a: string; b?: string; k: number; c?: string }) => <g opacity={k}><Words x={-122} y={y} size={21} font={TEXT} w={500} c={C.grey}>{a}</Words>{b ? <Words x={-122} y={y + 28} size={26} font={TEXT} w={700} c={c}>{b}</Words> : <path d={`M-120 ${y + 21}H112`} stroke={C.rose} strokeWidth={5} strokeDasharray="1 13" strokeLinecap="round" />}</g>;
const fresh: Scene = {
  id: "new", bg: C.sky, steps: ["Then someone new moves in.", "She looks you up. Your name is there. The rest is still at your gate."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1300 : 760;
    if (b === 0) return (
      <g><Wall c={C.sky} />
        <G x={tall ? 230 : 1010} y={g} s={tall ? 1.3 : 1.12}><House c={C.limeD} door={C.geru} w={tall ? 330 : 390} h={500} no="23" open={go(t, 1.6)} roof={1} /></G>
        {!tall && <G x={1480} y={g} s={1.12}><House c={C.ochre} door={C.teal} w={330} h={450} no="24" roof={2} win={false} /></G>}
        <Ground y={g} />
        <G x={mix(tall ? 1300 : 2100, tall ? 620 : 1330, go(t, 0.2, 1.8))} y={g + (tall ? 200 : 96)} s={tall ? 1.5 : 1.22}><G sx={-1}><Tempo /></G></G>
        <G x={tall ? 240 : 850} y={g + (tall ? 150 : 74)} s={tall ? 1.5 : 1.18} o={go(t, 1.6)}><Person {...cast.nayi} look={0.6} l={[[-56, -190], [-20, -170]]} r={[[56, -190], [20, -170]]}><path d={box(-48, -206, 96, 76, 4, 0.8)} fill={C.brassD} /><path d="M0 -206V-130M-48 -170H48" stroke={C.brassL} strokeWidth={5} /></Person></G>
        <Title n={n} lines={["Then someone", "new moves in."]} y={230} size={92} ty={240} ts={102} c={C.geru} />
      </g>
    );
    return (
      <g><Wall c={C.limeD} /><Ground y={g + 30} />
        <G x={tall ? 200 : 690} y={g + (tall ? 190 : 90)} s={tall ? 1.7 : 1.4}><Person {...cast.nayi} look={0.8} mouth="flat" eyes="down" r={[[70, -210], [58, -246]]} l={[[-62, -200], [-50, -150]]}><path d={box(46, -290, 30, 52, 6, 0.3)} fill={C.ink} /></Person></G>
        <G x={tall ? 610 : 1170} y={tall ? 960 : 450} r={tall ? 3 : 4} s={(tall ? 1.42 : 1.4) * pop(bt, 0.1)}><Phone c={C.white}>
          <rect x={-144} y={-236} width={288} height={64} fill={C.sky} /><Words y={-194} size={28} a="middle" font={TEXT} w={800} c={C.blueD}>Vaidehi Hospital</Words>
          <Line y={-138} a="Open" b="24 hours" k={go(bt, 0.7)} /><Line y={-74} a="Call" b="One number" k={go(bt, 1)} />
          <Line y={-6} a="Which doctors?" k={go(bt, 1.7)} /><Line y={56} a="What do they treat?" k={go(bt, 2)} /><Line y={118} a="What will it cost?" k={go(bt, 2.3)} /><Line y={180} a="Who is there at night?" k={go(bt, 2.6)} />
        </Phone></G>
        <Title n={n} lines={["She looks", "you up."]} tall={["She looks you up."]} y={230} size={92} ty={210} ts={92} c={C.geruD} />
        <Note n={n} x={102} y={410} ty={300} at={2.9} size={31} ts={38} tall={["Your name is there.", "The rest is still at your gate."]}>{["Your name is there.", "The rest is still", "at your gate."]}</Note>
        <Note n={n} x={102} y={764} ty={1630} at={3.2} size={21} ts={27} c={tall ? C.chalk : C.ink}>Your Google listing, seen 31 December 2026</Note>
      </g>
    );
  },
};

// ---------- 6. it's all written down already
const ready: Scene = {
  id: "written", bg: C.orange, steps: ["You have already written it all down: on your board, on your wall, in your leaflet.", "Nothing to invent. Only to carry."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1440 : 800, k = b ? smooth(bt, 0.2, 1.5) : 0, bx = tall ? 450 : 1130, by = tall ? 1080 : 540;
    const it = (x: number, y: number, s: number, at: number, i: number) => ({ x: mix(x, bx + (i - 1) * 96, k), y: mix(y, by - 60 - (i === 1 ? 40 : 0) - Math.sin(k * Math.PI) * 170, k), s: mix(s, tall ? 0.52 : 0.46, k) * pop(t, at), r: mix(0, (i - 1) * 14, k) });
    const P: [number, number, number][] = tall ? [[300, 640, 0.98], [660, 800, 1.06], [270, 1140, 1.4]] : [[760, 500, 0.96], [1160, 470, 1.04], [1430, 500, 1.34]];
    return (
      <g><Wall c={C.orange} m={C.brassL} o={0.35} /><Ground y={g} />
        {b === 1 && <ellipse cx={bx} cy={by} rx={(tall ? 1.9 : 1.6) * 104} ry={(tall ? 1.9 : 1.6) * 27} fill={C.brassD} opacity={go(bt, 0.1)} />}
        <G {...it(P[0][0], P[0][1], P[0][2], 0.5, 0)}><NameBoard /></G><G {...it(P[1][0], P[1][1], P[1][2], 1.3, 1)}><RateList /></G><G {...it(P[2][0], P[2][1], P[2][2], 2.1, 2)}><Leaflet full /></G>
        {b === 1 && <G x={bx} y={by} s={tall ? 1.9 : 1.6} o={go(bt, 0.1)}><path d="M-104 0Q-100 88 -34 102H34Q100 88 104 0Q104 27 0 27T-104 0Z" fill={C.brass} /><path d="M-92 26Q-84 78 -32 94" fill="none" stroke={C.brassL} strokeWidth={9} strokeLinecap="round" /><path d="M-98 30Q0 62 98 30" fill="none" stroke={C.brassD} strokeWidth={4} />{[-66, -33, 0, 33, 66].map((x) => <circle key={x} cx={x} cy={62 - Math.abs(x) * 0.13} r={6} fill={C.brassD} />)}<path d="M-36 100H36L46 116H-46Z" fill={C.brassD} /></G>}
        {b === 0 && <><Pill t={t} at={0.9} x={P[0][0]} y={tall ? 900 : 752} w={250}>On your board</Pill><Pill t={t} at={1.7} x={P[1][0]} y={tall ? 1024 : 690} w={230}>On your wall</Pill><Pill t={t} at={2.5} x={P[2][0]} y={tall ? 1310 : 662} w={250}>In your leaflet</Pill></>}
        {b === 0 ? <Title n={n} lines={["You’ve already", "written it", "all down."]} tall={["You’ve already", "written it all down."]} y={220} size={80} ty={220} ts={84} c={C.ink} /> : <Title n={n} lines={["Nothing to invent.", "Only to carry."]} y={200} size={82} ty={260} ts={90} c={C.ink} />}
      </g>
    );
  },
};

// ---------- 7. together
const together: Scene = {
  id: "together", bg: C.teal, steps: ["Saath means together.", "You did the walk once, on foot. Now we walk it with you."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1320 : 770, on = b === 1, st = on ? (bt < 5 ? Math.sin(bt * 6) * 0.8 : 0.4) : 0, x = (tall ? 440 : on ? mix(1060, 1130, smooth(bt, 0, 4)) : 1060);
    return (
      <g><Wall c={C.teal} m={C.tealD} o={0.5} />
        {(tall ? [130, 770] : [700, 1450]).map((q, i) => <G key={q} x={q - (on ? smooth(bt, 0, 5) * 60 : 0)} y={g} s={tall ? 1.15 : 1.02} o={on ? go(bt, 0.2) : 0}><House c={i ? C.ochre : C.rose} door={i ? C.blue : C.geru} w={tall ? 300 : 350} h={440} no={String(12 + i)} roof={i} win={false} /></G>)}
        <Ground y={g} />
        <G x={x} y={g + (tall ? 170 : 70)} s={tall ? 1.72 : 1.42}>
          <G x={-104}><Person {...cast.nurse} look={1} walk={st} r={[[62, -190], [84, -180]]} l={[[-62, -200], [-60, -146]]} /></G>
          <G x={104}><Person {...cast.saath} look={-1} walk={-st} l={[[-62, -190], [-84, -180]]} r={[[62, -200], [60, -146]]} /></G>
          <G y={-196 + sway(t, 1.6, 3)} s={0.7}><Bowl><Laddoos /></Bowl></G>
        </G>
        {on ? <Title n={n} lines={["You did the walk once, on foot.", "Now we walk it with you."]} tall={["You did the walk", "once, on foot.", "Now we walk it", "with you."]} x={800} a="middle" y={110} size={64} ty={210} ts={92} c={C.chalk} />
          : <><G x={tall ? 330 : 106} y={tall ? 150 : 150} o={go(t, 0.1)}><Logo w={tall ? 240 : 250} light /></G><Title n={n} lines={["means", "together."]} y={420} size={104} ty={430} ts={124} c={C.chalk} at={0.6} /></>}
      </g>
    );
  },
};

// ---------- 8. whose kitchen
const kitchen: Scene = {
  id: "kitchen", bg: C.cream, steps: ["Your recipe.", "We cook.", "You taste it first. Every time."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1360 : 790, z = tall ? 1.72 : 1.42, lx = tall ? 215 : 760, rx = tall ? 690 : 1370, mx = tall ? 455 : 1065, taste = b === 2 ? go(bt, 0.6, 0.8) : 0;
    return (
      <g><Wall c={[C.ochre, C.rose, C.lime][b]} />
        <G x={tall ? 455 : 1065} y={tall ? 660 : 250} o={tall && b === 0 ? 0 : 1}><path d={box(-300, 0, 600, 18, 3, 0.6)} fill={C.geruD} />{[-230, -140, -50, 50, 140, 230].map((x, i) => <G key={x} x={x} y={0}><path d={box(-34, -70 - (i % 2) * 16, 68, 70 + (i % 2) * 16, 8, 0.5)} fill={[C.blue, C.brass, C.geruL, C.leaf, C.brass, C.teal][i]} /><rect x={-34} y={-78 - (i % 2) * 16} width={68} height={12} fill={C.chalk} /></G>)}</G>
        <G x={rx} y={g} s={z}><Person {...cast.saath} look={-1} l={b >= 1 ? [[-78, -190], [-112 + sway(t, 1.3, 10), -188]] : [[-60, -206], [-54, -150]]} r={[[62, -206], [54, -150]]}>{b === 1 && <path d={`M${-112 + sway(t, 1.3, 10)} -216L${-140 + sway(t, 1.3, 14)} -130`} stroke={C.brassD} strokeWidth={8} strokeLinecap="round" />}</Person></G>
        <G x={lx} y={g} s={z}><Person {...cast.doc} look={1} mouth={b === 0 ? "o" : "smile"} eyes={b === 2 && taste > 0.9 ? "shut" : "open"} r={b === 2 ? [[80, -200], [mix(104, 34, taste), mix(-170, -286, taste)]] : [[66, -200], [94, -214]]} l={[[-62, -206], [-54, -150]]}>{b === 2 && <G x={mix(104, 34, taste)} y={mix(-170, -286, taste)} r={mix(70, -20, taste)}><path d="M0 0L-10 -4" stroke={C.brassD} strokeWidth={7} /><ellipse cx={-22} cy={-6} rx={14} ry={9} fill={C.brass} /></G>}</Person></G>
        <Ground y={g} />
        <G x={mx} y={g - (tall ? 260 : 224)} s={tall ? 1.36 : 1.16}><Pot t={t} /></G><G x={mx} y={g - (tall ? 78 : 66)} s={tall ? 1.1 : 0.94}><Stove /></G>
        {b === 0 && <G x={tall ? 330 : 910} y={tall ? 690 : 380} s={pop(bt, 0.4)}><path d={box(-30, -120, 400, 116, 26, 1)} fill={C.white} /><path d="M10 -10L-22 34L60 -10Z" fill={C.white} />{[0, 1, 2].map((i) => <path key={i} d={`M10 ${-94 + i * 30}h${[310, 260, 180][i] * go(bt, 0.8 + i * 0.4, 0.8)}`} stroke={C.blueL} strokeWidth={10} strokeLinecap="round" />)}</G>}
        <Title n={n} lines={[["Your recipe."], ["We cook."], ["You taste", "it first."]][b]} y={230} size={100} ty={240} ts={112} c={C.geru} />
        <Note n={n} x={102} y={b === 2 ? 440 : 320} ty={b === 2 ? 450 : 350} at={0.8} size={31} ts={38} tall={[["You explain it, the way", "you would to a patient."], ["We write it simply, draw it, film it."], ["Nothing leaves No. 1", "without your yes."]][b]}>{[["You explain it,", "the way you would", "to a patient."], ["We write it simply,", "draw it, film it."], ["Nothing leaves No. 1", "without your yes."]][b]}</Note>
      </g>
    );
  },
};
export const partA: Scene[] = [cover, walk, bowl, knock, fresh, ready, together, kitchen];
