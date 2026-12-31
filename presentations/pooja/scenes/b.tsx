import { C, G, Ink, Page, Pen, Sheet, W, Wire } from "../kit/chart";
import { Bulb, Cell, Crow, Home, Orange, Rubber, Say, School } from "../kit/things";
import { At } from "../kit/people";
import { box, clamp, disc, f, flick, go, line, mix, pop, shape, smooth, STILL, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Asked, Small, Tick, Title, wide } from "./parts";

/** How children learn, each explained by the same bulb. */
const water = (t: number, y: number, x0: number, x1: number, low: number) => { const w = Array.from({ length: 9 }, (_, i): P => [mix(x0, x1, i / 8), y + sway(t, 3, 5, i * 1.3)]); return line(w) + `L${x1 - 18} ${low}Q${(x0 + x1) / 2} ${low + 20} ${x0 + 18} ${low}Z`; };
const guess: Scene = {
  id: "guess", bg: C.orange, steps: ["First, everyone guesses. Will the orange float?", "And without its coat?", "It sank! A wrong guess makes a child want to know why."],
  draw: (n) => {
    const { t, b, bt } = n, X = wide(n, 900, 450), Y = wide(n, 640, 1010), s = wide(n, 1.12, 1.12);
    const fall = b === 2 ? go(bt, 0.7, 0.9) : 0, hang = b === 1 ? go(bt, 0.2, 0.6) : 1, bob = sway(t, 2.4, 6);
    const face = b === 2 && fall > 0.6;
    return (
      <Sheet c={C.orange}>
        <G x={X} y={Y} s={s}>
          <path d={disc(0, 196, 270, 20)} fill={C.ink} opacity={0.14} />
          <path d={shape([[-230, -120], [230, -120], [200, 190], [-200, 190]], 26)} fill="#eaf8ff" opacity={0.75} />
          <G x={-90} y={-62 + bob}><G y={-(1 - go(b ? 9 : t, 1.3, 0.5)) * 380}><Orange /></G></G>
          {b > 0 && <G x={90} y={mix(-250 - (1 - hang) * 200, 132, fall)} r={fall * 40}><Orange bare /></G>}
          <path d={water(t, -52, -226, 226, 186)} fill={C.blue} opacity={0.42} />
          <path d={shape([[-230, -120], [230, -120], [200, 190], [-200, 190]], 26)} fill="none" stroke={C.ink} strokeWidth={6} />
          {b === 2 && fall > 0.3 && fall < 1 && [0, 1, 2].map((i) => <circle key={i} cx={70 + i * 20} cy={90 - ((bt * 160 + i * 40) % 130)} r={6 + i} fill="none" stroke={C.white} strokeWidth={4} />)}
        </G>
        {([[-352, "plaits", "skirt", 1], [372, "crop", "school", 2], [506, "bob", "skirt", 0]] as const).map(([dx, hair, wear, skin], i) => { const x = n.tall ? [170, 450, 720][i] : X + dx, y = n.tall ? 1530 : 852, jump = face ? -Math.abs(sway(t, 0.7, 16, i)) * clamp(3 - bt, 0, 1) : 0, floats = i !== 1;
          return <G key={i} o={go(t, 0.5 + i * 0.15)}><At x={x} y={y + jump} s={wide(n, 0.98, 1.05)} hair={hair} wear={wear} skin={skin} look={i === 0 ? 1 : n.tall ? 0 : -1} mouth={face ? "o" : b === 1 ? "smile" : "smile"} eyes={n.tall ? "up" : "open"} {...(face ? { l: [[-30, -118], [-62, -132], [-52, -176]] as P[], r: [[30, -118], [62, -132], [52, -176]] as P[] } : {})} />
            {b < 2 && <G x={x} y={y - wide(n, 262, 282) + sway(t, 3, 3, i)} s={pop(b === 1 ? bt : t, 0.7 + i * 0.25)}><Say w={118} h={58} tail={[0, 48]}><W y={11} size={29} a="middle" c={(b === 0 ? floats : i !== 2) ? C.blue : C.red}>{(b === 0 ? floats : i !== 2) ? "floats" : "sinks"}</W></Say></G>}</G>; })}
        <Asked n={n} lines={["“Is she scared to be wrong?”"]} tall={["“Is she scared to be wrong?”"]} w={480} tw={580} />
        {b === 0 && <Title n={n} lines={["First,", "everyone", "guesses."]} tall={["First, everyone guesses."]} y={220} size={92} ts={70} ty={330} o={go(t, 0.3)} />}
        {b === 1 && <Title n={n} lines={["And without", "its coat?"]} tall={["And without its coat?"]} y={250} size={92} ts={74} ty={330} />}
        {b === 2 && <><Title n={n} lines={["It sank!", "Now they want", "to know why."]} tall={["It sank! Now they", "want to know why."]} y={210} size={78} ts={74} ty={310} /></>}
      </Sheet>
    );
  },
};

const atonce: Scene = {
  id: "atonce", bg: C.pink, steps: ["The bulb answers at once. And it never scolds.", "So, not “careless”. “Carry the one.”"],
  draw: (n) => {
    const { t, b, bt } = n, cx = wide(n, 1080, 450), cy = wide(n, 500, 930), strike = go(bt, 0.9, 0.5), help = go(bt, 1.6, 0.4), right = go(bt, 2.8, 0.4), on = b ? flick(bt, 3) : 0;
    return (
      <Sheet c={C.pink}>
        {b === 0 && <G x={wide(n, 1190, 450)} y={cy + wide(n, 60, 160)} s={wide(n, 1.2, 1.25)}>
          <Wire pts={[[-104, 200], [-210, 200], [-230, 110], [-112, 98]]} c={C.red} k={go(t, 0.3)} /><Wire pts={[[110, 200], [220, 200], [240, 90], [150, -20], [30, -34]]} c={C.blue} k={go(t, 0.3)} /><Wire pts={[[116, 98], [124, 56], [60, 30], [6, 2]]} c={C.green} k={go(t, 0.5)} />
          <G y={200}><Cell /></G><G y={100} x={0} s={pop(t, 0.9)}><Rubber /></G><Bulb y={0} s={1.5} />
          <G x={wide(n, -258, 60)} y={wide(n, -150, -330)} s={pop(t, 1.7)}><Say w={270} h={104} tail={wide(n, [180, 6] as P, [-34, 96] as P)}><W y={-6} size={33} a="middle" lh={1.2}>{["Not this one.", "Try another."]}</W></Say></G></G>}
        {b === 1 && <><G x={cx} y={cy} s={wide(n, 1, 1.1)} r={-1.5}><Page w={560} h={600} ruled />
          <W x={96} y={-150} size={76} a="end">{"27"}</W><W x={96} y={-62} size={76} a="end">{"+ 15"}</W><path d="M-60 -34H124" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
          <G o={1 - right}><W x={96} y={52} size={76} a="end" c={C.blue}>32</W></G><G o={right}><W x={96} y={52} size={76} a="end" c={C.green}>42</W><G x={150} y={24}><Tick /></G></G>
          <G o={help}><W x={24} y={-222} size={44} c={C.green} a="middle">1</W><circle cx={24} cy={-238} r={32} fill="none" stroke={C.green} strokeWidth={5} /></G>
          <G o={go(bt, 0.1)}><W x={0} y={156} size={52} a="middle" c={C.red}>Careless!</W><path d={line([[-140, 140], [-40, 136], [60, 144], [mix(-130, 142, strike), 138]])} stroke={C.ink} strokeWidth={8} strokeLinecap="round" fill="none" opacity={strike > 0 ? 1 : 0} /></G>
          <G o={help}><W y={236} size={52} a="middle" c={C.green}>Carry the one.</W></G></G>
          <G x={wide(n, 1430, 740)} y={wide(n, 770, 1530)}><Bulb s={1.05} on={on} halo={250} /></G></>}
        <Asked n={n} lines={["“Her answer is wrong. What happens then?”"]} tall={["“Her answer is wrong.", "What happens then?”"]} w={650} tw={470} />
        {b === 0 ? <Title n={n} lines={["The bulb", "answers", "at once.", "And it never", "scolds."]} tall={["The bulb answers at once.", "And it never scolds."]} y={250} size={84} ts={64} ty={350} o={go(t, 0.2)} />
          : <><Title n={n} lines={["Say what", "to fix."]} tall={["Say what to fix."]} y={360} size={104} ts={88} ty={390} /><Small n={n} y={580} ty={480} lines={["Today, not next week."]} size={38} ts={40} /></>}
      </Sheet>
    );
  },
};

const back: Scene = {
  id: "back", bg: C.sky, steps: ["A bulb needs two wires. One goes. One comes back.", "He points. The first wire.", "“Kauwa! A black crow.” It comes back, and a word lights up."],
  draw: (n) => {
    const { t, b, bt } = n, L: P = wide(n, [560, 800] as P, [200, 1430] as P), R: P = wide(n, [1230, 800] as P, [680, 1430] as P), on = b === 2 ? flick(bt, 0.9) : 0, one = b === 1 ? go(bt, 0.6) : b === 2 ? 1 : 0;
    const go1: P[] = wide(n, [[640, 560], [800, 500], [1000, 500], [1120, 560]] as P[], [[290, 1230], [370, 1180], [500, 1180], [580, 1220]] as P[]), ret: P[] = wide(n, [[1130, 690], [1000, 740], [800, 740], [650, 690]] as P[], [[590, 1330], [500, 1380], [380, 1380], [290, 1330]] as P[]);
    return (
      <Sheet c={C.sky}>
        <path d={`M-2000 ${wide(n, 800, 1430)}H4000V3000H-2000Z`} fill="#8ed39a" /><path d={`M-2000 ${wide(n, 800, 1430)}H4000V3000H-2000Z`} fill="url(#pkS)" /><Pen d={`M-2000 ${wide(n, 800, 1430)}H4000`} w={5} />
        {b === 0 ? <G x={wide(n, 960, 450)} y={wide(n, 640, 1160)} s={wide(n, 1.1, 1.25)}><Wire pts={[[-104, 90], [-230, 70], [-220, -60], [-60, -96], [-26, -80]]} c={C.red} k={go(t, 0.4)} on={flick(t, 2)} t={t} /><Wire pts={[[112, 90], [240, 70], [220, -40], [80, -54], [6, -52]]} c={C.blue} k={go(t, 1)} on={flick(t, 2)} t={t} rev /><G y={90}><Cell /></G><Bulb y={-50} s={1.5} on={flick(t, 2)} halo={280} />
            <W x={wide(n, -262, -200)} y={wide(n, 10, 190)} size={36} a={wide(n, "end", "middle") as "end"} c={C.red} o={go(t, 0.7)}>goes</W><W x={wide(n, 262, 196)} y={wide(n, 10, 190)} size={36} a={wide(n, "start", "middle") as "start"} c={C.blue} o={go(t, 1.3)}>comes back</W></G>
          : <>
            <G x={wide(n, 900, 440)} y={wide(n, 372, 860)}><Pen d="M-1600 2Q0 26 1600 2" w={6} /><G y={14} x={sway(t, 5, 6)}><Crow /></G></G>
            <At x={L[0]} y={L[1]} s={wide(n, 1.22, 1.25)} hair="crop" top={C.yellow} low={C.red} look={1} eyes="up" mouth={b === 2 ? "big" : "o"} r={[[30, -118], [66, -150], [92 + sway(t, 1.2, 3), -194]]} />
            <At x={R[0]} y={R[1]} s={wide(n, 1.2, 1.12)} wear="saree" hair="bun" look={-1} skin={0} mouth={b === 2 ? "big" : "smile"} l={b === 2 ? [[-30, -118], [-66, -150], [-92, -190]] : undefined} />
            <Wire pts={go1} c={C.red} k={one} on={one} t={t} w={11} />{b === 2 && <Wire pts={ret} c={C.blue} k={go(bt, 0.3)} on={go(bt, 0.6)} t={t} w={11} />}
            {b === 2 && <><G x={L[0] - wide(n, 10, 0)} y={L[1] - wide(n, 290, 292)} s={wide(n, 0.86, 0.8)}><Bulb on={on} halo={260} /></G><G x={wide(n, 1416, 620)} y={wide(n, 392, 1000)} s={pop(bt, 0.4)}><Say w={wide(n, 300, 400)} h={wide(n, 120, 116)} tail={wide(n, [-80, 90] as P, [50, 86] as P)}><W y={-8} size={38} a="middle">{["Kauwa!", "A black crow."]}</W></Say></G></>}</>}
        <Asked n={n} lines={["“He’s only in nursery. What is he learning?”"]} tall={["“He’s only in nursery.", "What is he learning?”"]} w={690} tw={480} />
        {b === 0 && <Title n={n} lines={["A bulb needs", "two wires."]} tall={["A bulb needs", "two wires."]} y={280} size={90} ts={88} ty={370} o={go(t, 0.2)} />}
        {b === 1 && <Title n={n} lines={["He points."]} tall={["He points."]} y={280} size={90} ts={92} ty={400} />}
        {b === 2 && <Title n={n} lines={["You answer.", "A word lights up."]} tall={["You answer.", "A word lights up."]} y={160} size={72} ts={80} ty={370} />}
      </Sheet>
    );
  },
};

const Wheel = ({ x, a }: { x: number; a: number }) => <G x={x} y={-62} r={a}><circle r={60} fill="none" stroke={C.white} strokeWidth={9} />{[0, 45, 90, 135].map((q) => <path key={q} d={`M${f(Math.cos((q * Math.PI) / 180) * 56)} ${f(Math.sin((q * Math.PI) / 180) * 56)}L${f(-Math.cos((q * Math.PI) / 180) * 56)} ${f(-Math.sin((q * Math.PI) / 180) * 56)}`} stroke="#aab4e6" strokeWidth={3} />)}<circle r={9} fill={C.yellow} /></G>;
const pedal: Scene = {
  id: "pedal", bg: C.deep, steps: ["An old cycle lamp. No pedalling, no light.", "Close the book and say it aloud. Now he is pedalling."],
  draw: (n) => {
    const { t, b, bt } = n, ride = b ? smooth(bt, 0.6, 1.2) : 0, on = b ? clamp((bt - 0.8) / 1.2) : 0, spin = t >= STILL ? 0 : b ? bt * 160 * ride : 0, ped = t >= STILL ? 0.6 : (spin * Math.PI) / 180, x = wide(n, 640, 330), y = wide(n, 806, 1330), s = wide(n, 1.16, 1.2), roll = t >= STILL ? 0 : spin * 1.4;
    const foot: P = [-6 + Math.cos(ped) * 24, -62 + Math.sin(ped) * 24], foot2: P = [-6 - Math.cos(ped) * 24, -62 - Math.sin(ped) * 24];
    return (
      <Sheet c={C.deep}>
        {[[120, 90], [420, 60], [980, 120], [1450, 330], [760, 210], [60, 420]].map(([a, c], i) => <circle key={i} cx={a * wide(n, 1, 0.56)} cy={c + wide(n, 0, 520)} r={4} fill={C.lamp} opacity={0.7 + sway(t, 3 + i, 0.3, i)} />)}
        <path d={`M-2000 ${y + 6}H4000V3000H-2000Z`} fill="#242d6b" /><path d={`M-2000 ${y + 6}H4000`} stroke="#5a66ad" strokeWidth={5} /><path d={`M-2000 ${y + 52}H4000`} stroke={C.yellow} strokeWidth={7} strokeDasharray="70 60" strokeDashoffset={f(roll % 130)} opacity={0.75} />
        <G x={x} y={y} s={s}>
          <path d={`M190 -214L${wide(n, 940, 480)} -330V4H330L190 -180Z`} fill="url(#pkB)" opacity={on} /><circle cx={176} cy={-196} r={90} fill="url(#pkG)" opacity={on} />
          {b === 0 && <path d="M-20 -60L-52 2" stroke={C.steel} strokeWidth={8} strokeLinecap="round" />}<Wheel x={-136} a={spin} /><Wheel x={136} a={spin} />
          <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-40 -168L-136 -62L-6 -62L-46 -178M-6 -62L108 -176L-40 -152M136 -62L104 -200" stroke={C.red} strokeWidth={11} /><path d="M104 -200L84 -222L120 -226" stroke={C.steel} strokeWidth={9} /><path d="M-72 -184H-18" stroke={C.white} strokeWidth={14} /><path d="M104 -200L160 -196" stroke={C.steel} strokeWidth={9} /><path d="M-136 -62L-150 -142M-206 -146H-84" stroke={C.steel} strokeWidth={8} /></g>
          <path d={`M${foot2}L-24 -118L-44 -176`} stroke={C.ink} strokeWidth={24} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${foot2}L-24 -118L-44 -176`} stroke="#3a4796" strokeWidth={17} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <Ink d={shape([[156, -212], [186, -218], [190, -176], [158, -178]], 6)} fill={C.steel} off={1} /><path d="M188 -216V-178" stroke={C.yellow} strokeWidth={9} opacity={0.3 + 0.7 * on} />
          <Ink d={shape([[-70, -286], [-14, -292], [-16, -178], [-68, -178]], 14)} fill={C.white} off={2} />
          <path d={`M${foot}L16 -128L-44 -176`} stroke={C.ink} strokeWidth={24} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${foot}L16 -128L-44 -176`} stroke="#4c5ab4" strokeWidth={17} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={-38} cy={-334} r={43} fill="#c98a5a" stroke={C.ink} strokeWidth={4.5} /><path d="M-82 -338Q-78 -384 -36 -382Q4 -382 6 -346Q-20 -362 -44 -356Q-54 -330 -72 -318Z" fill="#2a2342" />
          {b ? <><circle cx={-14} cy={-332} r={5} fill={C.ink} /><path d={`M-18 -314q10 ${12 + sway(t, 0.7, 5)} 20 -2Z`} fill="#9c2a34" stroke={C.ink} strokeWidth={3} /></> : <><path d="M-22 -330q7 6 14 0" stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M-18 -312h14" stroke={C.ink} strokeWidth={4} strokeLinecap="round" /></>}
          <path d="M-42 -262L20 -224L92 -222" stroke={C.ink} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-42 -262L20 -224L92 -222" stroke={C.white} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={94} cy={-222} r={12} fill="#c98a5a" stroke={C.ink} strokeWidth={4} />
          {b === 0 ? <G x={76} y={-266} r={-8}><Ink d={shape([[-64, -34], [0, -22], [64, -34], [64, 26], [0, 38], [-64, 26]], 5)} fill={C.paper} off={1} /><path d="M0 -22V38M-50 -14L-14 -6M-50 2L-14 10M14 -6L50 -14M14 10L50 2" stroke="#8b94b8" strokeWidth={3.4} fill="none" /></G>
            : <G x={-136} y={-142} s={pop(bt, 0.1)}><Ink d={box(-52, -34, 84, 26, 5)} fill={C.green} off={1} /></G>}
        </G>
        {b === 1 && <G x={wide(n, 1010, 610)} y={wide(n, 420, 800)} s={pop(bt, 1.4)}><Say w={wide(n, 500, 460)} h={120} tail={wide(n, [-330, 40] as P, [-250, 84] as P)}><W y={-8} size={wide(n, 36, 34)} a="middle">{["“Leaves make food", "with sunlight…”"]}</W></Say></G>}
        <Asked n={n} lines={["“He read it all night. Why did he forget?”"]} tall={["“He read it all night.", "Why did he forget?”"]} w={640} tw={470} />
        {b === 0 ? <Title n={n} lines={["No pedalling,", "no light."]} tall={["No pedalling,", "no light."]} y={210} size={88} ts={92} ty={370} c={C.white} o={go(t, 0.2)} />
          : <><Title n={n} lines={["Close the book.", "Say it aloud."]} tall={["Close the book.", "Say it aloud."]} y={210} size={88} ts={90} ty={370} c={C.yellow} /></>}
      </Sheet>
    );
  },
};

const wires: Scene = {
  id: "wires", bg: C.yellow, steps: ["So every post carries two wires. One: what the child found out.", "Two: what you can try tonight.", "Now school and home are one circuit."],
  draw: (n) => {
    const { t, b, bt } = n, S: P = wide(n, [270, 800] as P, [450, 760] as P), Hm: P = wide(n, [1330, 800] as P, [450, 1590] as P), card: P = wide(n, [800, 560] as P, [450, 1010] as P), on = b === 2 ? flick(bt, 0.8) : 0;
    const a: P[] = wide(n, [[500, 600], [560, 480], [640, 480]] as P[], [[660, 700], [790, 780], [770, 920], [700, 930]] as P[]), a2: P[] = wide(n, [[960, 480], [1080, 480], [1180, 560], [1240, 640]] as P[], [[700, 950], [820, 1010], [800, 1260], [600, 1380]] as P[]);
    const c: P[] = wide(n, [[1240, 740], [1140, 700], [1060, 650], [960, 650]] as P[], [[310, 1390], [110, 1280], [90, 1110], [200, 1090]] as P[]), c2: P[] = wide(n, [[640, 650], [580, 660], [540, 700], [500, 720]] as P[], [[200, 1070], [80, 1000], [100, 780], [240, 710]] as P[]);
    return (
      <Sheet c={C.yellow}>
        <path d={`M-2000 ${Hm[1]}H4000V3000H-2000Z`} fill="#8ed39a" /><path d={`M-2000 ${Hm[1]}H4000V3000H-2000Z`} fill="url(#pkS)" /><Pen d={`M-2000 ${Hm[1]}H4000`} w={5} />
        {b === 2 && <><circle cx={Hm[0]} cy={Hm[1] - 300} r={360 * on} fill="url(#pkG)" /></>}
        <G x={S[0]} y={S[1]} s={wide(n, 0.98, 0.9)}><School /></G>{n.tall && <Pen d="M160 760H740" w={5} />}
        <G x={Hm[0]} y={Hm[1]} s={wide(n, 1.5, 1.15)}><Home c={C.pink} lit={on} tank /><Bulb x={-14} y={-184} s={0.86} on={on} halo={0} /></G>
        <Wire pts={a} c={C.red} on={1} t={t} w={11} k={b ? 1 : go(t, 0.7)} /><Wire pts={a2} c={C.red} on={1} t={t} w={11} k={b ? 1 : go(t, 1.7)} />
        {b > 0 && <><Wire pts={c} c={C.blue} on={b === 2 ? 1 : 0} t={t} w={11} k={b === 2 ? 1 : go(bt, 0.7)} /></>}{b === 2 && <Wire pts={c2} c={C.blue} on={1} t={t} w={11} k={go(bt, 0.2, 0.5)} />}
        <G x={card[0]} y={card[1]} s={pop(b ? 9 : t, 0.9) * wide(n, 1, 1.35)}>
          <Page w={350} h={330} tape={false} />
          <G y={-84}><W y={-26} size={23} w={600} a="middle" c={C.red}>what the child found out</W><W y={14} size={32} a="middle">A pin lights it.</W><path d={line([[-120, 34], [0, 30], [120, 36]])} stroke={C.red} strokeWidth={5} fill="none" strokeLinecap="round" /></G>
          <G y={76} o={b ? go(b > 1 ? 9 : bt, 0.3) : 0.0}><W y={-26} size={23} w={600} a="middle" c={C.blue}>try tonight</W><W y={14} size={32} a="middle">Spoon or comb?</W><W y={52} size={32} a="middle">Guess first.</W></G>
          {b === 0 && <path d={box(-130, 34, 260, 90, 8)} fill="none" stroke={C.grey} strokeWidth={4} strokeDasharray="12 10" />}
        </G>
        {b === 0 && <Title n={n} mid lines={["One wire: what the child found out."]} tall={["One wire: what", "the child found out."]} y={160} size={74} ts={78} ty={170} o={go(t, 0.2)} />}
        {b === 1 && <Title n={n} mid lines={["Second wire: what you can try tonight."]} tall={["Second wire: what", "you can try tonight."]} y={160} size={72} ts={78} ty={170} />}
        {b === 2 && <Title n={n} mid lines={["Now school and home are one circuit."]} tall={["Now school and home", "are one circuit."]} y={160} size={74} ts={74} ty={170} />}
      </Sheet>
    );
  },
};
export const partB = { guess, atonce, back, pedal, wires };
