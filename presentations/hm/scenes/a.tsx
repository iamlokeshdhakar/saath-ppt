import { Block, C, Floor, G, Hindi, HindiBlock, Words, hindi } from "../kit/wood";
import { At } from "../kit/people";
import { Logo } from "../kit/logo";
import { box, cube, drop, go, half, hop, mix, oval, pop, smooth, sway } from "../kit/draw";
import type { Scene } from "./types";
import { Around, Curve, Gate, House, LEG, Note, Phone, Pillars, Pin, R0, R1, Say, Tick, Title, wide } from "./parts";

const gate: Scene = {
  id: "gate", bg: "#cfeafa", steps: ["A blue arch in Maholi. A short story for HM Higher Secondary School."],
  draw: (n) => {
    const { t, tall } = n, fy = wide(n, 742, 1240), order = [0, 8, 1, 7, 2, 6, 3, 5, 4];
    const walk = smooth(t, 3.6, 2);
    return (
      <g>
        <Floor y={fy - 46} c="#f3d6a4" /><rect x={-3000} y={fy - 46} width={8000} height={5} fill="#e2bb7e" />
        <G x={wide(n, 1090, 450)} y={fy} s={wide(n, 1.32, 1.42)}>
          <path d={oval(0, 2, 270 * go(t, 0.3), 13)} fill={C.navy} opacity={0.14} />
          <Pillars y={[drop(t, 0.2), drop(t, 0.5), drop(t, 0.32), drop(t, 0.62)].map((q) => q)} paint={go(t, 3)} />
          <G y={-LEG}>
            <Curve place={(i) => { const d = drop(t, 0.95 + order.indexOf(i) * 0.17); return d >= 700 ? null : { y: -d }; }} />
            <Around text="HM HIGHER SECONDARY SCHOOL" r={(R0 + R1) / 2} size={34} o={go(t, 2.7)} />
          </G>
          <At x={mix(-420, -78, walk)} y={hop(t, 3.6, 0.5, 18) + hop(t, 4.1, 0.5, 18) + hop(t, 4.6, 0.5, 18) + hop(t, 5.1, 0.5, 18) + 6} o={go(t, 3.6, 0.3)} s={0.9} hair="plaits" skin={1} look={0.7} bag={C.red} mouth="big" />
          <At x={mix(430, 74, walk)} y={hop(t, 3.8, 0.5, 18) + hop(t, 4.3, 0.5, 18) + hop(t, 4.8, 0.5, 18) + 6} o={go(t, 3.6, 0.3)} s={0.9} hair="crop" skin={2} look={-0.7} bag={C.yellow} />
        </G>
        {tall
          ? <><Title n={n} at={0.4} ty={210} ts={104} lines={["A blue arch", "in Maholi."]} /><Words x={450} y={1392} a="middle" size={38} w={500} c={C.navy} o={go(t, 2.6)}>{["A short story for", "HM Higher Secondary School"]}</Words><G o={go(t, 3)}><Logo x={360} y={1476} w={180} /></G></>
          : <><Title n={n} at={0.4} y={300} size={108} lines={["A blue arch", "in Maholi."]} /><Words x={114} y={510} size={36} w={500} c={C.navy} o={go(t, 2.6)}>{["A short story for", "HM Higher Secondary School"]}</Words><G o={go(t, 3)}><Logo x={110} y={770} w={170} /></G></>}
      </g>
    );
  },
};

// H and M, cut from wood
const H = "M-70 -200H-24V-126A24 24 0 0 1 24 -126V-200H70V0H24V-54A24 24 0 0 0 -24 -54V0H-70Z";
const M = "M-104 0V-122A56 78 0 0 1 0 -158A56 78 0 0 1 104 -122V0H62V-116A22 34 0 0 0 21 -116V0H-21V-116A22 34 0 0 0 -62 -116V0Z";
const hum: Scene = {
  id: "hum", bg: C.red, steps: ["H and M.", "Read them in Hindi. हम. We.", "What do H and M stand for? Tell us first."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cx = wide(n, 800, 450), fy = wide(n, 640, 980), s = wide(n, 1.5, 1.3), S = wide(n, 470, 440), up = -0.1 * wide(n, 470, 440);
    const turn = b === 0 ? 0 : b === 1 ? smooth(bt, 0.3, 0.7) : 1, near = b === 0 ? 0 : b === 1 ? smooth(bt, 1.5, 0.7) : 1, away = b === 2 ? smooth(bt, 0, 0.8) : 0;
    const flip = Math.abs(Math.cos(turn * Math.PI)), hin = turn > 0.5;
    const wh = hindi("h", S), wm = hindi("m", S), full = hindi("hum", S);
    const xh = mix(-170 * s, -full / 2 + wh / 2, near), xm = mix(160 * s, full / 2 - wm / 2, near);
    const small = 1 - away * wide(n, 0.2, 0.3), gx = mix(cx, wide(n, 1240, 450), away), gy = mix(fy, wide(n, 640, 1230), away);
    return (
      <g>
        <Floor y={fy - 30} c="#c93423" />
        <G x={gx} y={gy} s={small}>
          <path d={oval(0, 6, 330, 16)} fill="#7c1a10" opacity={0.35} />
          <G x={xh} y={(hin ? up : 0) - drop(t, 0.2)} sx={Math.max(0.04, flip)}>{hin ? <HindiBlock k="h" size={S} c={C.yellow} dep={34} /> : <G s={s}><Block d={H} c={C.yellow} dep={26} /></G>}</G>
          <G x={xm} y={(hin ? up : 0) - drop(t, 0.45)} sx={Math.max(0.04, flip)}>{hin ? <HindiBlock k="m" size={S} c={C.sky} dep={34} /> : <G s={s}><Block d={M} c={C.sky} dep={26} /></G>}</G>
        </G>
        {b === 0 && <Title n={n} c={C.white} x={800} a="middle" lines={["Two letters on your gate."]} tall={["Two letters", "on your gate."]} y={150} />}
        {b === 1 && <><Title n={n} at={0.8} c={C.white} x={800} a="middle" y={150} lines={["Read them in Hindi."]} tall={["Read them", "in Hindi."]} /><Words x={cx} y={wide(n, 790, 1190)} a="middle" size={wide(n, 104, 120)} c={C.white} o={go(bt, 2.3)}>We.</Words></>}
        {b === 2 && <>
          <Title n={n} c={C.white} y={230} size={92} lines={["But what do they", "stand for?"]} tall={["But what do", "they stand for?"]} ts={92} ty={230} />
          <Words x={wide(n, 112, 450)} y={wide(n, 470, 470)} a={wide(n, "start", "middle") as "start"} size={wide(n, 46, 48)} w={500} c="#ffe3c4" o={go(bt, 0.8)}>{["Only you know.", "Please tell us first."]}</Words>
          <G x={wide(n, 250, 300)} y={wide(n, 830, 1610)} s={wide(n, 1.15, 1.35)} o={go(bt, 0.5)}><At x={0} y={0} hair="grey" wear="kurta" glasses skin={1} mouth="big" look={0.6} r={[[40, -120], [78, -150]]} /><At x={150} y={0} s={0.95} hair="crop" skin={2} mouth="smile" eyes="open" look={-0.7} /><At x={wide(n, 262, 250)} y={0} s={0.95} hair="plaits" skin={0} mouth="o" look={-0.8} /></G>
        </>}
      </g>
    );
  },
};

const NAMES = ["Mother", "Teacher", "Friend", "Child", "Driver", "Dadi", "Principal"];
const PAINT = [C.red, C.blue, C.yellow, C.cream, C.green, C.sky, C.navy];
const lean: Scene = {
  id: "lean", bg: C.yellow, steps: ["One piece can’t stand alone.", "Lean on each other, and you can carry a school."],
  draw: (n) => {
    const { t, b, bt } = n, cx = wide(n, 1060, 440), fy = wide(n, 800, 1330), s = wide(n, 1.3, 1.08 + (n.b ? 0.42 * smooth(n.bt, 0, 1) : 0)), r0 = 170, r1 = 268, N = 7, step = 180 / N, mid = (i: number) => 180 - (i + 0.5) * step, rm = (r0 + r1) / 2;
    const place = (i: number) => {
      const a = (mid(i) * Math.PI) / 180, home = [Math.cos(a) * rm, -Math.sin(a) * rm], lie = [-345 + i * 115, -36 - (i % 2) * 6], lr = 90 - mid(i), rest = -lr + (i % 2 ? 6 : -5);
      if (b === 0) { // each tries to stand, then falls flat
        const d = drop(t, 0.2 + i * 0.12, 700); if (d >= 700) return null;
        if (i === 3) { const up = go(t, 1.6, 0.5), fall = smooth(t, 3, 0.45), k = up * (1 - fall); return { x: lie[0] - home[0], y: lie[1] - home[1] - k * 26 - d, r: rest + k * 88 + (k > 0.9 ? sway(t, 0.5, 5) : 0) + fall * -8 }; }
        return { x: lie[0] - home[0], y: lie[1] - home[1] - d, r: rest };
      }
      const k = smooth(bt, 0.2 + Math.min(i, N - 1 - i) * 0.35, 0.7);
      return { x: (lie[0] - home[0]) * (1 - k), y: (lie[1] - home[1]) * (1 - k) - Math.sin(k * Math.PI) * 120, r: rest * (1 - k) };
    };
    const land = b ? drop(bt, 2.3, 700) : 700;
    return (
      <g>
        <Floor y={fy - 26} c="#e9a51d" />
        <G x={cx} y={fy} s={s}>
          <path d={oval(0, 2, 330, 14)} fill={C.navy} opacity={0.14} />
          <Curve n={N} r0={r0} r1={r1} cs={PAINT} dep={24} place={place} inside={(i) => <G r={b ? (i < 3 ? 90 - mid(i) : 90 - mid(i)) : 90 - mid(i)}><Words y={8} a="middle" size={NAMES[i].length > 8 ? 21 : 24} c={[C.yellow, C.cream, C.sky].includes(PAINT[i]) ? C.navy : C.white}>{NAMES[i]}</Words></G>} />
          {b > 0 && <G y={-r1 - 16 - land}><School /></G>}
          {b > 0 && <G o={go(bt, 2.9)}><At x={-60} y={0} s={0.82} hair="plaits" skin={2} mouth="big" /><At x={40} y={0} s={0.82} wear="little" hair="bob" skin={0} mouth="big" /></G>}
        </G>
        {b === 0 ? <Title n={n} lines={["One piece", "can’t stand", "alone."]} tall={["One piece can’t", "stand alone."]} y={250} size={96} ts={88} ty={250} /> : <Title n={n} lines={["Lean on", "each other,", "and you carry", "a school."]} tall={["Lean on each other,", "and you can", "carry a school."]} y={250} size={92} ts={80} ty={190} />}
        {b > 0 && <Hindi k="hum" x={wide(n, 112, 450)} y={wide(n, 740, 1530)} size={wide(n, 130, 130)} c={C.red} a={wide(n, "start", "middle") as "start"} />}
      </g>
    );
  },
};
const School = () => <g><Block d={cube(190, 76)} c={C.cream} dep={20} />{[-70, -36, 36, 70].map((x) => <path key={x} d={`M${x - 11} -20V-46A11 11 0 0 1 ${x + 11} -46V-20Z`} fill={C.sky} />)}<path d="M-15 0V-32A15 15 0 0 1 15 -32V0Z" fill={C.blue} /><G y={-76}><Block d={cube(210, 14)} c={C.blue} dep={20} /></G><G y={-90}><Block d={half(34)} c={C.red} dep={16} /></G><Words y={-98} a="middle" size={19} c={C.white}>HM</Words></g>;

const Street = ({ t }: { t: number }) => <g>{[[-560, C.pink, C.red, "tri", 150, 150], [-385, C.cream, C.green, "flat", 130, 210], [-225, C.mint, C.navy, "half", 140, 120], [320, C.yellow, C.red, "flat", 150, 190], [500, C.cream, C.blue, "tri", 150, 130]].map(([x, c, r, k, w, h], i) => { const d = drop(t, 0.1 + i * 0.1); return d >= 700 ? null : <G key={i} x={x as number} y={-d}><House c={c as string} roof={r as string} kind={k as "tri"} w={w as number} h={h as number} /></G>; })}</g>;
const ask: Scene = {
  id: "ask", bg: "#d9f0dd", steps: ["Before, a new family asked anyone.", "Now they ask a phone."],
  draw: (n) => {
    const { t, b, bt, tall } = n, fy = wide(n, 770, 1240);
    return (
      <g>
        <Floor y={fy - 40} c="#9ccfa6" />
        <G x={wide(n, 1000, 450)} y={fy - 20} s={wide(n, 0.98, 0.74)}><Street t={t} /><G x={70} s={0.62}><Gate /></G></G>
        <G x={wide(n, 600, 280)} y={fy + 60} s={wide(n, 1.16, 1.35)} o={go(t, 0.7)}>
          <G o={b ? 0.001 : 1}><At x={0} y={0} hair="grey" wear="kurta" tash skin={2} look={0.9} mouth="big" r={[[40, -118], [92, -158 + sway(t, 1.4, 5)]]} /></G>
          {b > 0 && <G x={mix(0, wide(n, -300, -150), smooth(bt, 0, 0.8))} o={1 - 0.55 * go(bt, 0.2)}><At x={0} y={0} hair="grey" wear="kurta" tash skin={2} look={0.6} mouth="flat" /></G>}
        </G>
        <G x={wide(n, 880, 610)} y={fy + 64} s={wide(n, 1.16, 1.35)} o={go(t, 0.5)}>
          <At x={0} y={0} hair="bob" wear="saree" top={C.pink} trim={C.red} skin={1} look={b ? 0.4 : -0.7} mouth={b ? "flat" : "smile"} eyes={b ? "closed" : "open"} r={b ? [[38, -108], [44, -126]] : undefined} />
          {b > 0 && <G x={48} y={-140}><Block d={box(-15, -26, 30, 52, 6)} c={C.navy} dep={6} /></G>}
          <At x={wide(n, 118, 96)} y={0} s={0.95} wear="little" hair="crop" skin={1} look={-0.6} mouth={b ? "flat" : "big"} />
        </G>
        {b === 0 && <G o={pop(t, 1.3)} s={1}><Say x={wide(n, 640, 380)} y={wide(n, 360, 760)} w={wide(n, 430, 560)} h={wide(n, 130, 160)} tx={wide(n, -60, -70)}><Words y={wide(n, -8, -10)} a="middle" size={wide(n, 38, 48)} lh={1.16}>{["“HM school?", "There, the blue arch!”"]}</Words></Say></G>}
        {b > 0 && <G x={wide(n, 1376, 450)} y={wide(n, 430, 640) + (1 - go(bt, 0.3)) * 300} s={wide(n, 1, 0.98)} o={go(bt, 0.3, 0.4)}><Phone w={wide(n, 330, 440)} h={wide(n, 440, 400)}><path d={box(wide(n, -145, -190), -60, wide(n, 290, 380), 76, 38)} fill="#fff" stroke="#cdd6ee" strokeWidth={3} /><Words x={wide(n, -118, -160)} y={-10} size={wide(n, 32, 38)} w={500}>{"HM school Maholi".slice(0, Math.floor(Math.max(0, bt - 0.8) * 14))}</Words><Words y={-110} a="middle" size={wide(n, 30, 34)} c={C.blue}>Where is it?</Words><G y={95}>{[-1, 0, 1].map((q) => <circle key={q} cx={q * 34} cy={-Math.max(0, sway(t, 0.9, 12, q))} r={10} fill={C.sky} />)}</G></Phone></G>}
        {b === 0 ? <Title n={n} lines={["Before, a new family", "asked anyone."]} tall={["Before, a new", "family asked anyone."]} ts={78} y={140} size={76} /> : <Title n={n} lines={["Now they", "ask a phone."]} y={150} size={88} />}
      </g>
    );
  },
};

const pins: Scene = {
  id: "pins", bg: "#e4e9fa", steps: ["This is what the phone says.", "Two pins, four kilometres apart. Which one is yours?", "Fix this first. With us or without us."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    if (b === 0) {
      const fall = smooth(bt, 2.4, 0.5);
      const card = (y: number, name: string, k: "wrong1" | "wrong2", mean: string, at: number) => <G y={y} o={go(bt, at)}><Block d={box(-300, -105, 600, 210, 24)} c={C.paper} dep={14} /><circle cx={-244} cy={-54} r={24} fill={C.red} /><circle cx={-244} cy={-54} r={9} fill={C.white} /><Words x={-200} y={-42} size={34} c={C.navy}>{name}</Words><Hindi k={k} x={-268} y={38} size={k === "wrong1" ? 62 : 52} c={C.red} /><Words x={-268} y={84} size={27} w={500} c="#59648c">{mean}</Words></G>;
      return (
        <g>
          <Floor y={wide(n, 790, 1430)} c="#c3cdf0" />
          <G x={wide(n, 1150, 450)} y={wide(n, 0, 250)} s={wide(n, 1, 1.24)}>{card(wide(n, 250, 240), "H.M.H.S School", "wrong1", "Read aloud: “is, in, is, from school”", 0.5)}{card(wide(n, 510, 510), "H M Higher Secondary School", "wrong2", "Read aloud: “M Higher Secondary School”", 1.3)}</G>
          <Title n={n} lines={["This is what", "the phone says."]} y={240} size={88} />
          <Words x={wide(n, 112, 450)} y={wide(n, 450, 1330)} a={wide(n, "start", "middle") as "start"} size={wide(n, 44, 46)} w={500} c={C.navy} o={go(bt, 3)}>{wide(n, ["On one, your name", "becomes nonsense.", "On the other,", "the H fell off."], ["One is nonsense. On one, the H fell off."])}</Words>
          <G x={wide(n, 730, 450)} y={wide(n, 800, 1500) - (1 - fall * fall) * 420} r={fall * 78} o={go(bt, 2.3, 0.15)} s={0.62}><Block d={H} c={C.yellow} dep={24} /></G>
          <Note n={n} lines={["Read on Google Maps, 31 December 2026."]} />
        </g>
      );
    }
    const k = b === 2 ? smooth(bt, 0.4, 1.1) : 0, ox = wide(n, 1056, 450), oy = wide(n, 480, 960), z = wide(n, 1, 0.94);
    const A = wide(n, [-290, 90], [-230, -150]), B = wide(n, [250, 200], [210, 370]), W = wide(n, 930, 860), Hh = wide(n, 600, 1000);
    return (
      <g>
        <G x={ox} y={oy} s={z}>
          <Block d={box(-W / 2, -Hh / 2, W, Hh, 40)} c="#f4ddb1" dep={34} side="#c79a5b" />
          <path d={tall ? "M-360 -470Q-300 0 -80 180T300 470" : "M-456 200Q-220 230 -90 60T180 -30T456 -230"} stroke="#fff" strokeWidth={46} fill="none" /><path d={tall ? "M-360 -470Q-300 0 -80 180T300 470" : "M-456 200Q-220 230 -90 60T180 -30T456 -230"} stroke="#dfc38d" strokeWidth={4} strokeDasharray="22 18" fill="none" />
          {(tall ? [[120, -330], [270, -250], [310, -20], [90, -10], [-300, 330], [-150, 430]] : [[-50, -170], [80, -190], [210, -170], [-40, 270], [400, 280], [400, -70]]).map(([x, y], i) => <G key={i} x={x} y={y} s={0.52}><House c={[C.pink, C.mint, C.cream, C.yellow, C.sky, C.cream][i]} roof={[C.red, C.navy, C.green, C.red, C.navy, C.blue][i]} kind={(["tri", "half", "flat"] as const)[i % 3]} /></G>)}
          <G x={A[0] - 10} y={A[1] - 24} s={0.42}><Gate /></G>
          <G x={B[0] + wide(n, 74, 80)} y={B[1] + 20} s={0.56}><House c={C.sky} roof={C.red} /></G><G x={B[0] - 84} y={B[1] + 24} s={0.56}><House c={C.pink} roof={C.navy} kind="flat" /></G>
          <path d={`M${A[0] + 40} ${A[1] + 6}Q${(A[0] + B[0]) / 2} ${(A[1] + B[1]) / 2 + 90} ${B[0] - 30} ${B[1]}`} stroke={C.red} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" fill="none" opacity={go(bt, 1) * (1 - k)} />
          {b === 1 && <G x={(A[0] + B[0]) / 2} y={(A[1] + B[1]) / 2 + 48} o={go(bt, 1.2)}><Block d={box(-92, -30, 184, 60, 30)} c={C.red} dep={10} /><Words y={14} a="middle" size={38} c={C.white}>4 km</Words></G>}
          <G x={A[0] - 4} y={A[1] - 222 - (b === 1 ? drop(bt, 0.3, 400) : 0)}><Pin q={b === 1 ? "?" : undefined} c={b === 2 && k > 0.9 ? C.green : C.red} /></G>
          {k < 0.98 && <G x={mix(B[0] - 4, A[0] - 4, k)} y={mix(B[1] + 14, A[1] - 222, k) - Math.sin(k * Math.PI) * 170 - (b === 1 ? drop(bt, 0.7, 400) : 0)}><Pin q={b === 1 ? "?" : undefined} /></G>}
          {b === 1 && <><G x={A[0] + wide(n, 210, 230)} y={A[1] - wide(n, 262, 270)} o={go(bt, 1.6)}><Tag lines={["Your gate is here.", "No phone number."]} /></G><G x={B[0] - wide(n, -20, 0)} y={B[1] - wide(n, 168, 180)} o={go(bt, 2)}><Tag lines={["A lane of homes.", "A phone number."]} /></G></>}
          {b === 2 && <G x={A[0] + wide(n, 250, 260)} y={A[1] - wide(n, 262, 280)} o={go(bt, 1.6)}><Block d={box(-172, -56, 344, 112, 18)} c={C.paper} dep={12} /><Hindi k="right" y={6} size={66} c={C.blue} a="middle" /><Words y={40} a="middle" size={24} w={500}>HM Higher Secondary School</Words><G x={170} y={-52}><Tick r={24} /></G></G>}
        </G>
        {b === 1 ? <Title n={n} lines={["Two pins.", "Which one", "is yours?"]} tall={["Two pins.", "Which one is yours?"]} y={250} size={88} ts={82} /> : <><Title n={n} lines={["Fix this", "first."]} tall={["Fix this first."]} ts={100} y={250} size={100} /><Words x={wide(n, 112, 450)} y={wide(n, 480, 300)} a={wide(n, "start", "middle") as "start"} size={46} w={500} c={C.blue} o={go(bt, 0.9)}>{wide(n, ["With us,", "or without us."], ["With us, or without us."])}</Words></>}
        <Note n={n} lines={["Our drawing, not to scale.", "Google Maps, 31 December 2026."]} tall={["Our drawing, not to scale. Google Maps, 31 December 2026."]} ty={1600} />
      </g>
    );
  },
};
const Tag = ({ lines }: { lines: string[] }) => <g><Block d={box(-140, -46, 280, 92, 16)} c={C.paper} dep={10} /><Words y={-8} a="middle" size={27} w={500} lh={1.2}>{lines}</Words></g>;
export const partA = { gate, hum, lean, ask, pins };
export { School, H, M };
