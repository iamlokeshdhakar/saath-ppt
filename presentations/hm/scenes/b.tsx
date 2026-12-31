import { Block, C, Floor, G, Hindi, Words } from "../kit/wood";
import type { Hin } from "../kit/wood";
import { At } from "../kit/people";
import { box, cube, drop, go, half, hop, mix, oval, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now, Scene } from "./types";
import { Curve, Gate, Note, Pillars, Say, Title, wide } from "./parts";
import { School } from "./a";

/** The four things a mother wonders. The next scenes answer them one by one. */
export const ASKS = [["Will anyone", "know his name?"], ["What if he", "can’t do it?"], ["Who will help", "if he falls behind?"], ["We speak Hindi", "at home. Is it ok?"]];
const ACOL = [C.red, C.yellow, C.green, C.sky];
const Ask = ({ i, w = 330, h = 118 }: { i: number; w?: number; h?: number }) => <g><Block d={box(-w / 2, -h / 2, w, h, 14)} c={ACOL[i]} dep={18} /><Words y={-8} a="middle" size={33} lh={1.18} c={i === 1 || i === 3 ? C.navy : C.white}>{ASKS[i]}</Words></g>;
/** The small question this scene answers. */
const Tab = ({ n, i }: { n: Now; i: number }) => <G x={wide(n, 262, 450)} y={wide(n, 96, 110)} s={wide(n, 0.92, 1.05)} o={go(n.t, 0)}><Ask i={i} w={318} h={106} /></G>;

const Banner = ({ s = 1 }: { s?: number }) => <G s={s}><Block d={box(-132, -84, 264, 168, 12)} c={C.paper} dep={12} /><Words y={-14} a="middle" size={46} c={C.navy}>ADMISSION</Words><Words y={42} a="middle" size={58} c={C.red}>OPEN</Words></G>;
const board: Scene = {
  id: "board", bg: "#ffe3de", steps: ["Your board says: Admission Open.", "At the gate, she is asking something else.", "The answers are inside. Nobody has told her yet."],
  draw: (n) => {
    const { t, b, bt, tall } = n, fy = wide(n, 800, 1330), gx = wide(n, 1240, 450), gs = wide(n, 1.12, 1.16), k = b === 0 ? 0 : b === 1 ? go(bt, 0.1) : 1, inn = b === 2 ? go(bt, 0.3, 0.9) : 0;
    const spot = (i: number): P => (tall ? [230 + (i % 2) * 440, 560 + Math.floor(i / 2) * 170] : [240 + (i % 2) * 366, 432 + Math.floor(i / 2) * 154]);
    return (
      <g>
        <Floor y={fy - 40} c="#f6b9b0" />
        {b === 2 && <G x={gx} y={fy - 26} s={wide(n, 1.62, 1.5) * mix(0.86, 1, inn)} o={inn}><School /></G>}
        <G x={gx} y={fy} s={gs}><Gate /><G y={-140} o={b === 2 ? 1 - inn : 1} s={1.05}><Banner /></G></G>
        {b === 2 && <G x={gx} y={fy + 6} s={gs * 0.86} o={inn}><At x={-52} y={0} hair="bun" wear="saree" skin={1} look={0.8} mouth="big" r={[[40, -104], [64, -92]]} /><At x={52} y={0} s={0.94} hair="crop" skin={2} look={-0.8} mouth="big" /></G>}
        {b > 0 && <G x={mix(wide(n, 760, 60), wide(n, 880, 170), k)} y={fy + 24} s={wide(n, 1.14, 1.2)} o={k}><At x={0} y={0} hair="bob" wear="saree" top={C.pink} trim={C.red} skin={1} look={0.7} mouth="flat" r={[[38, -86], [58, -66]]} /><At x={92} y={0} s={0.9} wear="little" hair="crop" skin={1} look={0.7} mouth="flat" /></G>}
        {b > 0 && ASKS.map((_, i) => { const d = b === 1 ? drop(bt, 0.5 + i * 0.35, 800) : 0; const [x, y] = spot(i); return d >= 800 ? null : <G key={i} x={x} y={y - d} o={b === 2 ? 0.45 : 1}><Ask i={i} w={wide(n, 346, 400)} h={wide(n, 128, 144)} /></G>; })}
        {b === 0 && <Title n={n} lines={["Your board says", "admission is open."]} tall={["Your board says", "admission is open."]} y={300} size={90} ts={86} ty={330} />}
        {b === 1 && <Title n={n} lines={["At the gate, she is", "asking something else."]} tall={["At the gate, she is", "asking something else."]} y={160} size={80} ts={76} />}
        {b === 2 && <Title n={n} lines={["The answers are inside.", "Nobody has told her yet."]} tall={["The answers are inside.", "Nobody has told her yet."]} y={160} size={76} ts={74} ty={210} />}
      </g>
    );
  },
};

const Advice = ({ n, c }: { n: Now; c?: string }) => <Note n={n} c={c} lines={["A sample by Saath, from advice we have read. Your teacher has the last word."]} tall={["A sample by Saath, from advice", "we have read. Your teacher has the last word."]} ty={1630} />;

const name: Scene = {
  id: "name", bg: "#cdebd6", steps: ["Some mornings, a child walks in and nobody looks up.", "Say his name at the door. Now he belongs."],
  draw: (n) => {
    const { t, b, bt } = n, cx = wide(n, 1090, 450), fy = wide(n, 800, 1370), s = wide(n, 1.36, 1.4), w = b ? 1 : smooth(t, 0.4, 2.2);
    return (
      <g>
        <Floor y={fy - 30} c="#96cfa7" /><Tab n={n} i={0} />
        <G x={cx} y={fy} s={s}>
          <path d={oval(0, 2, 250, 12)} fill={C.navy} opacity={0.14} />
          <G s={0.98}><Pillars paint={0} /><G y={-236}><Curve n={7} cs={[C.green, "#2f9159"]} /></G></G>
          <At x={-196} y={10} hair="bun" wear="saree" top={C.red} trim={C.yellow} skin={1} look={b ? 0.9 : -0.8} mouth={b ? "big" : "flat"} eyes={b ? "open" : "closed"} r={b ? [[40, -120], [74, -156 + sway(t, 0.8, 6)]] : [[34, -92], [18, -78]]} l={b ? undefined : [[-36, -92], [-14, -76]]} />
          {!b && <G x={-198} y={-76}><Block d={box(-34, -22, 68, 42, 5)} c={C.paper} dep={8} /></G>}
          <At x={mix(300, 24, w)} y={(b ? hop(bt, 0.7, 0.45, 40) : hop(t, 0.5, 0.5, 9) + hop(t, 1, 0.5, 9) + hop(t, 1.5, 0.5, 9) + hop(t, 2, 0.5, 9)) + 12} hair="crop" skin={2} look={b ? -0.8 : 0} mouth={b ? "big" : "flat"} bag={C.yellow} />
          {b > 0 && <G x={24} y={-300 - drop(bt, 0.9, 300)} s={pop(bt, 0.9)}><Block d={box(-104, -36, 208, 72, 14)} c={C.yellow} dep={16} /><Words y={18} a="middle" size={54} c={C.navy}>Aarav</Words></G>}
        </G>
        {b > 0 && <G o={pop(bt, 0.3)}><Say x={wide(n, 730, 330)} y={wide(n, 400, 660)} w={wide(n, 320, 420)} h={wide(n, 130, 150)} tx={wide(n, 70, -60)}><Words y={-6} a="middle" size={wide(n, 38, 46)} lh={1.15}>{["“Good morning,", "Aarav.”"]}</Words></Say></G>}
        {b === 0 ? <Title n={n} lines={["Some mornings,", "a child walks in", "and nobody", "looks up."]} tall={["Some mornings, a child", "walks in and nobody", "looks up."]} y={300} size={72} ts={74} ty={290} /> : <Title n={n} lines={["Say his name", "at the door."]} y={290} size={80} ts={92} ty={310} />}
        {b > 0 && <Words x={wide(n, 112, 450)} y={wide(n, 560, 508)} a={wide(n, "start", "middle") as "start"} size={wide(n, 44, 46)} w={500} c={C.navy} o={go(bt, 1.4)}>{wide(n, ["Now he is", "one of us."], ["Now he is one of us."])}</Words>}
        <Advice n={n} />
      </g>
    );
  },
};

const Tiffin = ({ open }: { open: number }) => <g>
  <path d={oval(0, 2, 150, 10)} fill={C.navy} opacity={0.16} />
  <Block d={cube(230, 92, 20)} c={C.red} dep={34} />
  {open > 0.15 && <g opacity={Math.min(1, open * 1.6)}><path d={oval(12, -106, 104, 17)} fill="#8f2417" /><path d={oval(-30, -112, 48, 13)} fill="#efc77f" /><path d={oval(-26, -118, 44, 11)} fill="#f8dba2" /><path d={oval(56, -112, 36, 11)} fill={C.green} /><path d={oval(54, -117, 9, 6)} fill={C.yellow} /></g>}
  <G x={mix(0, 26, open)} y={-92 - open * 118} r={open * 24}><Block d={cube(244, 30, 13)} c={C.yellow} dep={34} /></G>
</g>;
const tiffin: Scene = {
  id: "tiffin", bg: "#ffe8b8", steps: ["The lid is stuck. First, I do.", "Then, we do.", "Now, you do."],
  draw: (n) => {
    const { t, b, bt } = n, cx = wide(n, 1090, 450), fy = wide(n, 790, 1330), s = wide(n, 1.5, 1.34);
    const lift = b === 0 ? smooth(bt, 1.4, 0.8) : smooth(bt, 1.5, 0.8), shake = lift === 0 && bt > 0.5 ? sway(t, 0.28, 3) : 0, up = lift * 100;
    const word = (["ido", "wedo", "youdo"] as Hin[])[b], en = ["I do. You watch.", "We do. Together.", "You do. I watch."][b];
    const teach: P[] | undefined = b < 2 ? [[60, -96], [112, -106 - up * 1.02]] : undefined, kid: P[] | undefined = b > 0 ? [[-50, -86], [-88, -104 - up]] : undefined;
    return (
      <g>
        <Floor y={fy - 26} c="#f0bd5b" /><Tab n={n} i={1} />
        <G x={cx} y={fy} s={s}>
          <At x={mix(-206, -262, b === 2 ? go(bt, 0) : 0)} y={-8} hair="bun" wear="saree" skin={1} top={C.blue} trim={C.sky} look={0.9} mouth={b === 2 && lift > 0.5 ? "big" : "smile"} r={teach} l={b === 2 ? [[-42, -90], [-16, -70]] : undefined} />
          <At x={202} y={-8 + (b === 2 ? hop(bt, 2.4, 0.45, 26) : 0)} hair="plaits" wear="little" skin={2} look={-0.9} mouth={b === 0 ? "o" : lift > 0.6 ? "big" : "smile"} l={kid} />
          <G x={shake}><Tiffin open={lift} /></G>
        </G>
        <G key={b} x={wide(n, 110, 450)} y={wide(n, 380, 420)} o={go(bt, 0.1)}><Hindi k={word} size={wide(n, 150, 190)} c={b === 1 ? C.red : C.navy} a={wide(n, "start", "middle") as "start"} /></G>
        <Words x={wide(n, 114, 450)} y={wide(n, 486, 552)} a={wide(n, "start", "middle") as "start"} size={wide(n, 54, 62)} w={500} c={C.navy} o={go(bt, 0.5)}>{en}</Words>
        <G x={wide(n, 114, 300)} y={wide(n, 570, 630)}>{[0, 1, 2].map((i) => <G key={i} x={i * wide(n, 128, 128)}><Block d={arc3(i)} c={i <= b ? [C.navy, C.red, C.navy][i] : "#f3d08a"} dep={12} /></G>)}</G>
        <Advice n={n} />
      </g>
    );
  },
};
const arc3 = (i: number) => [box(0, 0, 90, 44, 9), "M0 44A45 45 0 0 1 90 44Z", box(0, 0, 90, 44, 9)][i];

const frame: Scene = {
  id: "frame", bg: "#d5e8fb", steps: ["An arch is built on a wooden frame.", "Then the frame comes away. Good help does too."],
  draw: (n) => {
    const { t, b, bt } = n, cx = wide(n, 1090, 450), fy = wide(n, 800, 1330), s = wide(n, 1.42, 1.5), N = 7, away = b ? smooth(bt, 0.5, 1.5) : 0, ord = [0, 6, 1, 5, 2, 4, 3];
    return (
      <g>
        <Floor y={fy - 26} c="#a3c8ec" />
        <G x={cx} y={fy} s={s}>
          <path d={oval(0, 2, 270, 13)} fill={C.navy} opacity={0.14} />
          <G x={away * wide(n, 80, 60)} y={away * 10} o={1 - go(bt, 1.5, 0.5) * (b ? 1 : 0)}>
            <G y={-120 - drop(t, 0.2)}><Block d={half(148)} c={C.wood} dep={26} /><g stroke={C.bark} strokeWidth={3} opacity={0.35} fill="none"><path d="M-120 -22H120M-104 -58H104M-78 -96H78" /></g></G>
            {[-1, 1].map((q) => <G key={q} x={q * 104} y={-drop(t, 0.1)}><Block d={cube(38, 118, 6)} c={C.bark} dep={18} /></G>)}
            <Words y={-150} a="middle" size={42} c="#6f4419" o={go(t, 0.8)}>help</Words>
          </G>
          <G x={-186} y={-drop(t, 0.6)}><Block d={cube(74, 118)} c={C.navy} /></G><G x={186} y={-drop(t, 0.7)}><Block d={cube(74, 118)} c={C.navy} /></G>
          <G y={-120}><Curve n={N} place={(i) => { const d = b ? 0 : drop(t, 1 + ord.indexOf(i) * 0.22); return d >= 700 ? null : { y: -d + (b ? sway(Math.min(bt, 3), 0.24, bt > 1 && bt < 1.9 ? 2 : 0, i) : 0) }; }} /></G>
          {b > 0 && <G o={go(bt, 1.8)}><At x={mix(-320, -20, smooth(bt, 1.8, 1.6))} y={8 + hop(bt, 1.9, 0.4, 14) + hop(bt, 2.3, 0.4, 14) + hop(bt, 2.7, 0.4, 14) + hop(bt, 3.1, 0.4, 14)} s={1.1} hair="plaits" wear="little" skin={2} look={0.6} mouth="big" /></G>}
        </G>
        {b === 0 ? <Title n={n} lines={["An arch", "is built on", "a frame."]} tall={["An arch is", "built on a frame."]} y={290} size={96} ts={90} ty={260} /> : <><Title n={n} at={0.2} lines={["Then the frame", "comes away."]} y={290} size={82} ts={90} ty={260} /><Words x={wide(n, 112, 450)} y={wide(n, 510, 470)} a={wide(n, "start", "middle") as "start"} size={wide(n, 50, 52)} w={500} c={C.blue} o={go(bt, 2.4)}>{["Good help does too."]}</Words></>}
      </g>
    );
  },
};

const Roti = ({ gone }: { gone: number }) => <g>{[0, 1, 2, 3].map((i) => { const a = i * 90, c = Math.cos(((a - 45) * Math.PI) / 180), s = Math.sin(((a - 45) * Math.PI) / 180), away = i === 0 ? gone * 74 : 5; return <G key={i} x={c * away} y={s * away - (i === 0 ? gone * 26 : 0)}><g transform={`rotate(${a})`}><Block d="M0 0V-96A96 96 0 0 1 96 0Z" c={i === 0 ? "#f3c777" : "#eeb96a"} dep={i === 0 ? 1 : 1} /><g fill="#b97431" opacity={0.6}><circle cx={26} cy={-52} r={7} /><circle cx={58} cy={-24} r={5} /><circle cx={50} cy={-62} r={4} /></g></g></G>; })}</g>;
const roti: Scene = {
  id: "roti", bg: "#ffd9c7", steps: ["Class 7 explains. Class 5 listens.", "Both of them learn."],
  draw: (n) => {
    const { t, b, bt } = n, cx = wide(n, 1080, 450), fy = wide(n, 800, 1330), s = wide(n, 1.5, 1.34), gone = b ? 1 : smooth(bt, 1.6, 0.7);
    return (
      <g>
        <Floor y={fy - 26} c="#f0a583" /><Tab n={n} i={2} />
        <G x={cx} y={fy} s={s}>
          <G y={10}><path d={oval(0, 4, 190, 14)} fill={C.navy} opacity={0.14} /><Block d={cube(300, 46, 10)} c={C.wood} dep={30} /></G>
          <G y={-130}><path d={oval(8, 6, 122, 122)} fill="#c9d4e6" /><path d={oval(0, 0, 122, 122)} fill={C.white} /><Roti gone={gone} /></G>
          <At x={-222} y={-6} tall={136} hair="plaits" skin={1} look={0.9} mouth="big" r={[[44, -104], [100, -128]]} />
          <At x={226} y={-6 + (b ? hop(bt, 0.7, 0.45, 26) : 0)} hair="crop" skin={2} look={-0.9} mouth={b ? "big" : "o"} l={b ? [[-44, -100], [-62, -142]] : undefined} />
          {b > 0 && [[-222, 224], [226, 200]].map(([x, h], i) => <G key={i} x={x} y={-h - 60} s={pop(bt, 0.9 + i * 0.4)}><Block d="M-26 6A34 34 0 1 1 26 6V26H-26Z" c={C.yellow} dep={8} /><path d={box(-22, 28, 44, 12, 5)} fill={C.navy} /></G>)}
        </G>
        {b === 0 && <><G o={pop(bt, 0.5)}><Say x={wide(n, 720, 236)} y={wide(n, 366, 740)} w={wide(n, 376, 436)} h={wide(n, 122, 146)} tx={60}><Words y={-8} a="middle" size={wide(n, 34, 42)} lh={1.18}>{["“One roti. Four parts.", "I eat one.”"]}</Words></Say></G><G o={pop(bt, 2.6)}><Say x={wide(n, 1430, 690)} y={wide(n, 330, 700)} w={wide(n, 250, 330)} h={wide(n, 122, 146)} tx={wide(n, 0, 40)}><Words y={-8} a="middle" size={wide(n, 34, 42)} lh={1.18}>{["“Three out of", "four left!”"]}</Words></Say></G></>}
        {b === 0 ? <Title n={n} lines={["Class 7", "explains.", "Class 5", "listens."]} tall={["Class 7 explains.", "Class 5 listens."]} y={300} size={80} ts={86} ty={310} /> : <><Title n={n} lines={["Both of", "them learn."]} tall={["Both of them learn."]} y={320} size={92} ts={90} ty={310} /><Words x={wide(n, 112, 450)} y={wide(n, 520, 390)} a={wide(n, "start", "middle") as "start"} size={wide(n, 42, 46)} w={500} c={C.navy} o={go(bt, 1.6)}>{wide(n, ["The older one", "learns it twice."], ["The older one learns it twice."])}</Words></>}
        <Advice n={n} />
      </g>
    );
  },
};

const Cloud = ({ s = 1, c = C.white }: { s?: number; c?: string }) => <G s={s}><Block d="M-60 26A28 28 0 0 1 -58 -28A40 40 0 0 1 14 -44A32 32 0 0 1 62 -16A22 22 0 0 1 62 26Z" c={c} dep={10} /></G>;
const badal: Scene = {
  id: "badal", bg: "#cfe6fb", steps: ["He knows the answer. Not the English word.", "Let Hindi come first. English will follow."],
  draw: (n) => {
    const { t, b, bt } = n, cx = wide(n, 1100, 450), fy = wide(n, 800, 1350), s = wide(n, 1.5, 1.4);
    return (
      <g>
        <Floor y={fy - 26} c="#9cc7ea" /><Tab n={n} i={3} />
        <G x={cx} y={fy} s={s}>
          <At x={-170} y={0} hair="bun" wear="saree" top={C.yellow} trim={C.red} skin={1} look={0.9} mouth={b ? "big" : "smile"} r={[[52, -104], [92, -124]]} />
          <G x={-56} y={-150} r={sway(t, 2.6, 2)}><Block d={box(-70, -56, 140, 112, 12)} c={C.blue} dep={12} /><Cloud s={0.78} /></G>
          <At x={170} y={b ? hop(bt, 1.1, 0.45, 26) : 0} hair="crop" wear="little" top={C.red} trim={C.navy} skin={2} look={-0.9} mouth={b ? "big" : "flat"} l={b ? [[-44, -98], [-70, -136]] : undefined} />
          {b === 0 && <G o={go(bt, 0.9)}><circle cx={196} cy={-200} r={7} fill={C.paper} /><circle cx={204} cy={-222} r={11} fill={C.paper} /><Block d="M110 -262A34 34 0 0 1 128 -322A44 44 0 0 1 206 -346A40 40 0 0 1 276 -318A32 32 0 0 1 272 -256Q200 -240 110 -262Z" c={C.paper} dep={8} /><Hindi k="badal" x={194} y={-280} size={50} a="middle" c={C.navy} /></G>}
        </G>
        {b > 0 && <><G o={pop(bt, 0.8)}><Say x={wide(n, 1330, 640)} y={wide(n, 316, 700)} w={wide(n, 240, 300)} h={wide(n, 110, 130)} tx={wide(n, 30, 20)}><Hindi k="badal" y={wide(n, 16, 20)} size={wide(n, 66, 84)} a="middle" c={C.red} /></Say></G><G o={pop(bt, 2)}><Say x={wide(n, 1330, 640)} y={wide(n, 176, 540)} w={wide(n, 240, 300)} h={wide(n, 100, 120)} tx={wide(n, 30, 20)} c={C.sky}><Words y={wide(n, 16, 20)} a="middle" size={wide(n, 50, 60)} c={C.navy}>Cloud!</Words></Say></G></>}
        {b === 0 ? <Title n={n} lines={["He knows", "the answer.", "Not the", "English word."]} tall={["He knows the answer.", "Not the English word."]} y={300} size={78} ts={80} ty={300} /> : <Title n={n} lines={["Let Hindi", "come first.", "English will", "follow."]} tall={["Let Hindi come first.", "English will follow."]} y={300} size={82} ts={82} ty={300} />}
        <Advice n={n} />
      </g>
    );
  },
};
export const partB = { board, name, tiffin, frame, roti, badal };
export { Tiffin, Roti, Cloud };
