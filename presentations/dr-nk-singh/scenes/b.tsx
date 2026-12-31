import type { ReactNode } from "react";
import { C, Cut, G, HAND, Pen, Words } from "../kit/paper";
import { Adult, Head, Kid } from "../kit/people";
import { Clinic, Cross, Fill, Glasses, Phone, Play, Say, Scooter, Skyline, SlipBack, Sun, Tick, Tree, Tube, Voice } from "../kit/things";
import { Mid } from "../kit/cards";
import { STILL, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now, Scene } from "./types";
import { Doc, Note, Road, Title, Us, roadY } from "./a";
import { Logo } from "../kit/logo";
import { saath } from "../saath";

// ---------- 7. the three that flew. Figures read on the clinic's own Instagram page, 30 December 2026
const kite = cut([[0, -58], [46, 0], [0, 58], [-46, 0]], 3, 0.8), tailK = cut([[-12, 54], [12, 54], [22, 78], [0, 68], [-22, 78]], 2, 0.6);
const Kite = ({ c, c2 }: { c: string; c2: string }) => <><Cut d={kite} fill={c} sh={3} /><path d={cut([[0, -58], [46, 0], [0, 58]], 3, 0.6)} fill={c2} /><Pen d="M0 -56V56M-44 0Q0 -32 44 0" c={C.white} w={3} o={0.8} /><path d={tailK} fill={c} /></>;
const kites: Scene = {
  id: "kites", bg: C.sky, steps: ["Three of your reels flew.", "Two of them asked that same question."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1500 : 760;
    const low: [number, number][] = tall ? [[90, 1180], [240, 1250], [395, 1160], [560, 1240], [700, 1170], [830, 1260]] : [[90, 590], [250, 640], [420, 585], [590, 650], [1010, 640], [1180, 585], [1350, 640], [1510, 590]];
    const high: { x: number; y: number; v: string; c: string; c2: string; ask: boolean }[] = [
      { x: tall ? 190 : 330, y: tall ? 520 : 330, v: "58.1K", c: C.brick, c2: C.dusk, ask: true }, { x: tall ? 590 : 800, y: tall ? 640 : 380, v: "45.5K", c: C.gold, c2: C.sun, ask: false }, { x: tall ? 330 : 1270, y: tall ? 880 : 350, v: "31.3K", c: C.leaf, c2: C.leaf2, ask: true }];
    const flyer: P = tall ? [450, 1420] : [830, 700];
    return (
      <g>
        <Fill c={C.sky} /><G x={tall ? 800 : 1500} y={tall ? 330 : 236}><Sun s={0.36} /></G>
        <G y={base}><Skyline c="#6fb3cc" /></G><path d={roadY} transform={`translate(0 ${base})`} fill={C.leaf} />
        {low.map(([x, y], i) => <G key={i} x={x + sway(t, 3 + i * 0.3, 8, i)} y={y + (1 - go(t, 0.1 + i * 0.08)) * 160 + sway(t, 2.6, 5, i)} r={sway(t, 3, 9, i)} s={0.42}><Pen d={line([[0, 60], [30, 220], [0, 420]])} c={C.white} w={4} o={0.5} /><Kite c={["#dfeef4", "#cfe3ec", "#e6d9f2", "#f4e3d3"][i % 4]} c2="#ffffff" /></G>)}
        {high.map((k, i) => { const up = go(t, 0.6 + i * 0.45, 1.3), x = k.x + sway(t, 5, 12, i), y = mix(base - 80, k.y, up) + sway(t, 3.4, 7, i), dim = b && !k.ask ? 0.35 : 1, s = (tall ? 1.5 : 1.45) * (b && k.ask ? 1 + 0.06 * go(bt, 0.1) : 1); return <G key={i} o={dim}><Pen d={line([[x, y + 70], [mix(x, flyer[0], 0.4), mix(y, flyer[1], 0.62)], [flyer[0] + (i - 1) * 8, flyer[1] - 190]])} c={C.white} w={3} /><G x={x} y={y} r={sway(t, 3.2, 6, i)} s={s}><Kite c={k.c} c2={k.c2} /></G><G o={go(t, 1.4 + i * 0.45)}><Words x={x + 92} y={y + 14} size={58} c={C.ink}>{k.v}</Words></G></G>; })}
        <G x={flyer[0]} y={flyer[1] + (tall ? 150 : 118)} s={1}><Kid top={C.brick} low={C.ink} hair="crop" back skin={C.skin2} wear="frock" l={[[-40, -160], [-14, -206]]} r={[[40, -160], [12, -214 + sway(t, 1.4, 5)]]} legs="pants" /></G>
        <Words x={tall ? 64 : 112} y={tall ? 1330 : 716} size={tall ? 28 : 24} w={700} c={C.ink} o={go(t, 1) * (b ? 0 : 1)}>{tall ? ["Most of the others:", "under 2,500 views"] : "Most of the others: under 2,500 views"}</Words>
        {b === 1 && high.filter((k) => k.ask).map((k, i) => <G key={i} x={k.x + (tall ? (i ? 250 : 260) : i ? -40 : 50)} y={k.y + (tall ? 150 : 176) + sway(t, 4, 4, i)} s={pop(bt, 0.5 + i * 0.5)}><Say w={320} h={104} tip={tall ? [-130, -96] : [i ? 30 : -40, -82]}><Words x={0} y={17} size={50} a="middle" font={HAND} w={700} c={C.brick}>Yeh kya hai?</Words></Say></G>)}
        {b === 0 ? <Title n={n} lines={["Three of your reels flew."]} tall={["Three of your", "reels flew."]} y={128} /> : <Title n={n} lines={["Two of them asked that same question."]} tall={["Two of them asked", "that same question."]} y={128} ts={70} />}
        <Note n={n} c={C.white} o={0.95} tall={["Views on your Instagram page, 30 December.", "Views are not patients."]} ty={1622}>Views on your Instagram page, 30 December. Views are not patients.</Note>
      </g>
    );
  },
};

// ---------- 8. the empty chair
const tile = box(-58, -58, 116, 116, 5, 1.4), tints = [C.sky, "#f0a07a", "#f2b8a4", C.leaf2, C.sun, "#c9cdf0"];
const Mark = ({ i }: { i: number }) => i % 5 === 0 ? <circle r={20} fill={C.white} /> : i % 5 === 1 ? <Pen d="M-30 -14H30M-30 6H18M-30 26H26" c={C.white} w={8} /> : i % 5 === 2 ? <G s={0.42}><Tube c={C.white} band={C.ink} /></G> : i % 5 === 3 ? <path d={box(-28, -20, 56, 44, 4, 1)} fill={C.white} /> : <Pen d="M-26 20Q-10 -28 6 4T30 -18" c={C.white} w={9} />;
const back = cut([[-96, -330], [96, -330], [104, -150], [-104, -150]], 26), seat = cut([[-116, -150], [116, -150], [124, -112], [-124, -112]], 12);
const Chair = () => <g><Pen d="M0 -112V-40M0 -40L-84 -6M0 -40L84 -6M0 -40V-4" c={C.ink} w={14} />{[-84, 0, 84].map((x) => <circle key={x} cx={x} cy={-4} r={11} fill={C.ink} />)}<Cut d={back} fill={C.night} /><Cut d={seat} fill={C.ink} /><Pen d="M-112 -128V-206H-132M112 -128V-206H132" c={C.ink} w={13} />
  {/* the coat, hung on the back */}<Cut d={cut([[-88, -336], [-20, -350], [20, -350], [88, -336], [104, -190], [78, -120], [44, -128], [0, -290], [-44, -128], [-78, -120], [-104, -190]], 12)} fill={C.white} /><Pen d="M-20 -346Q-34 -262 0 -240Q34 -262 20 -346" c={C.brick} w={7} /><circle cx={0} cy={-232} r={12} fill={C.brick} /></g>;
const chair: Scene = {
  id: "chair", bg: C.peach, steps: ["Your page teaches, every other day.", "Only you are missing."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cols = tall ? 5 : 8, gap = tall ? 156 : 152, x0 = tall ? 138 : 268, y0 = tall ? 500 : 270, dim = b ? 1 - 0.62 * go(bt, 0, 0.8) : 1, base = tall ? 1440 : 790;
    return (
      <g>
        <Fill c={C.peach} /><rect x={-3000} y={base - 30} width={8000} height={4000} fill="#eeb472" />
        <G o={dim}>{Array.from({ length: 16 }, (_, i) => <G key={i} x={x0 + (i % cols) * gap} y={y0 + Math.floor(i / cols) * gap} s={pop(t, 0.2 + i * 0.1, 0.45)} r={(i % 3) - 1}><Cut d={tile} fill={tints[(i * 5) % 6]} sh={4} /><Mark i={i} /></G>)}</G>
        {b === 0 && <G x={tall ? 660 : 1290} y={base + 20} s={tall ? 1.35 : 1.02} o={go(t, 1.6)}><G x={tall ? 0 : 0}><Us look={-0.7} hair="bun" mouth="big" l={[[-60, -194], [-92, -236 + sway(t, 1.5, 5)]]} /></G></G>}
        {b === 0 && <Words x={tall ? 64 : 272} y={tall ? 1160 : 590} size={tall ? 40 : 34} w={700} c={C.ink} o={go(t, 1.9)}>{tall ? ["16 posts from", "26 November to", "28 December."] : "16 posts from 26 November to 28 December."}</Words>}
        {b === 1 && <G x={tall ? 450 : 800} y={base + (1 - go(bt, 0.1, 0.9)) * -80 + (tall ? 60 : 40)} s={(tall ? 1.9 : 1.62) * Math.min(1, 0.6 + go(bt, 0.1) * 0.4)} o={go(bt, 0.1, 0.5)}><path d={disc(0, 4, 170, 22, 14, 0.01)} fill="#1a1440" opacity={0.14} /><Chair /></G>}
        {b === 0 ? <Title n={n} lines={["Your page teaches, every other day."]} tall={["Your page teaches,", "every other day."]} y={128} ts={74} /> : <Title n={n} lines={["Only you are missing."]} tall={["Only you", "are missing."]} y={128} />}
        <Note n={n} tall={["Tiles drawn by us. They are not your posts."]} ty={1650} y={880}>Tiles drawn by us. They are not your posts.</Note>
      </g>
    );
  },
};

// ---------- 9. borrowed glasses
const wall = box(-34, -190, 68, 190, 4, 2);
const glasses: Scene = {
  id: "glasses", bg: C.sky2, steps: ["Would you wear your neighbour’s glasses?", "Then why use her cream?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1380 : 780, s = tall ? 1.5 : 1.62, X = tall ? [235, 660] : [470, 1130], hx = X[0], bump = t >= STILL ? 0 : Math.sin(t * 2.2) * 4, k = b ? pop(bt, 0.3, 0.5) : 1;
    return (
      <g>
        <Fill c={b ? C.gold : C.sky2} /><G y={base - 120}><Skyline c={b ? "#f2984a" : "#a9d3e0"} /></G><rect x={-3000} y={base - 120} width={8000} height={5000} fill={b ? "#e08a3c" : C.leaf2} />
        <G x={(X[0] + X[1]) / 2 + (tall ? 6 : 0)} y={base - 6} s={s}><Cut d={wall} fill={C.brick} /><Pen d="M-32 -150H32M-32 -108H32M-32 -66H32M-32 -26H32M0 -188V-150M-14 -150V-108M12 -108V-66M-10 -66V-26M8 -26V-2" c={C.cream} w={3} o={0.5} /></G>
        <G x={hx} y={base} s={s} r={b ? 0 : bump * 0.5}><Adult top={C.white} low={C.night} trim={C.sky} wear="kurta" hair="short" skin={C.skin2} mouth={b ? "flat" : "o"} eyes={b ? "open" : "closed"} look={b ? 0.9 : 0} l={b ? [[-50, -186], [-40, -140]] : [[-64, -196], [-92, -226 + bump]]} r={b ? [[58, -186], [70, -214]] : [[64, -196], [96, -214 - bump]]} />
          {b === 0 && <G y={-289} r={bump * 0.4}><Glasses s={0.62} w={12} c={C.brick} tint={0.7} /><Pen d="M-42 -4q10 -12 18 0q6 10 -6 10M16 -4q10 -12 18 0q6 10 -6 10" c={C.ink} w={3} o={0.6} /></G>}</G>
        <G x={X[1]} y={base} s={s}><Adult top={C.leaf} low={C.sun} trim={C.gold} hair="greybun" bindi skin={C.skin3} mouth="big" look={-0.9} l={[[-60, -190], [-84, -222 + sway(t, 1.6, 5)]]} />
          {b === 1 && <G x={-92} y={-258 + sway(t, 1.6, 5)} s={0.78 * k} r={-14}><Tube band={C.brick} /></G>}</G>
        {b === 0 && !tall && [0, 1, 2].map((i) => <G key={i} x={hx + (i - 1) * 74} y={230 + (i % 2) * -16 + sway(t, 2, 6, i)} o={0.9}><Pen d={cut([[0, -16], [5, -5], [16, 0], [5, 5], [0, 16], [-5, 5], [-16, 0], [-5, -5]], 1, 0)} c={C.brick} w={5} /></G>)}
        {b === 0 ? <Title n={n} size={66} lines={["Would you wear your neighbour’s glasses?"]} tall={["Would you wear", "your neighbour’s", "glasses?"]} y={128} /> : <Title n={n} lines={["Then why use her cream?"]} tall={["Then why use", "her cream?"]} y={128} />}
        {b === 1 && <Note n={n} tall={["An Indian dermatology study describes it too:", "creams passed between relatives and friends."]} ty={1620}>An Indian dermatology study describes it too: creams passed between relatives and friends.</Note>}
      </g>
    );
  },
};

// ---------- 10. how it is made
const how: Scene = {
  id: "how", bg: C.cream, steps: ["You say it, the way you always do.", "We draw it, on the empty side.", "You check every word. Then it goes home."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1500 : 812, bg = [C.cream, C.leaf2, C.sky][b];
    const s = tall ? { x: 480, y: 820, k: 1.85 } : { x: 1120, y: 494, k: 1.62 };
    return (
      <g>
        <Fill c={bg} /><rect x={-3000} y={base - 26} width={8000} height={4000} fill={["#f0dcb4", "#6fb581", "#79bcd3"][b]} />
        {b === 0 && <>
          <G x={tall ? 330 : 430} y={base} s={tall ? 1.75 : 1.8}><Doc look={0.6} mouth="big" l={[[-50, -186], [-40, -140]]} r={[[62, -198], [44, -252]]} /><G x={48} y={-262} r={-14}><Cut d={box(-15, -28, 30, 56, 6, 0.5)} fill={C.ink} sh={2} /></G></G>
          <G x={tall ? 560 : 1060} y={(tall ? 660 : 400) + sway(t, 4, 4)} s={pop(t, 0.5)}><Say w={tall ? 620 : 740} h={tall ? 340 : 300} tip={tall ? [-90, 240] : [-440, -20]}><Words x={0} y={tall ? -72 : -44} size={tall ? 52 : 56} a="middle" font={HAND} w={700} c={C.ink} lh={1.1}>{tall ? ["“Kisi aur ki cream", "mat lagaiye.”"] : ["“Kisi aur ki cream", "mat lagaiye.”"]}</Words><G y={tall ? 106 : 92}><Voice t={t} n={tall ? 19 : 23} h={76} /></G></Say></G>
          <Words x={tall ? 64 : 700} y={tall ? 400 : 640} size={tall ? 36 : 32} w={700} c={C.brick} o={go(t, 1.2)}>{tall ? "One minute. No camera needed." : "One minute, on your phone. No camera needed."}</Words></>}
        {b === 1 && <>
          <G x={s.x} y={s.y} s={s.k * 0.72} r={-2}><SlipBack /></G>
          <G x={s.x} y={s.y} r={-2} s={s.k * (0.94 + 0.06 * go(bt, 0.4)) * 0.94} o={go(bt, 0.7, 1.2)}><Mid i={0} id="how1" /></G>
          <G x={tall ? 160 : 520} y={base + (tall ? 90 : 0)} s={tall ? 1.35 : 1.8}><Us look={0.8} mouth="smile" r={[[62, -196], [104, -218 + sway(t, 0.8, 7)]]} /><G x={120} y={-232 + sway(t, 0.8, 7)} r={34}><Cut d={cut([[-6, -54], [6, -54], [6, 20], [0, 36], [-6, 20]], 1, 0.4)} fill={C.brick} sh={2} /><path d={cut([[-6, 20], [6, 20], [0, 36]], 1, 0.2)} fill={C.ink} /></G></G></>}
        {b === 2 && <>
          <G x={s.x} y={s.y} r={2} s={s.k * 0.94}><Mid i={0} id="how2" t={t >= STILL ? STILL : t} /></G>
          <G x={s.x + (tall ? 260 : 236)} y={s.y + (tall ? 330 : 290)}><Tick k={pop(bt, 1, 0.6)} r={tall ? 74 : 68} /></G>
          <G x={tall ? 180 : 480} y={base + (tall ? 90 : 0)} s={tall ? 1.35 : 1.8}><Doc look={0.8} mouth="smile" r={[[64, -200], [108, -232 + (bt < 1.4 ? sway(bt, 0.6, 6) : 0)]]} /><G x={116} y={-250} r={32}><Cut d={cut([[-6, -50], [6, -50], [6, 22], [0, 36], [-6, 22]], 1, 0.4)} fill="#2b3a8f" sh={2} /></G></G></>}
        <Title n={n} size={66} lines={[["You say it, the way you always do."], ["We draw it, on the empty side."], ["You check every word. Then it goes home."]][b]} tall={[["You say it, the way", "you always do."], ["We draw it, on", "the empty side."], ["You check every word.", "Then it goes home."]][b]} y={120} ty={170} ts={68} />
        {b > 0 && <Note n={n} tall={["A sample by Saath. The doctor confirms every word."]} ty={1660}>A sample by Saath. The doctor confirms every word.</Note>}
      </g>
    );
  },
};

// ---------- 11. one answer a week
const set: Scene = {
  id: "set", bg: C.leaf, steps: ["One answer a week."],
  draw: (n) => {
    const { t, tall } = n, spots: [number, number, number][] = tall ? [[240, 660, -3], [660, 700, 2.5], [240, 1270, 2], [660, 1310, -2.5]] : [[245, 510, -3], [615, 530, 2], [985, 510, -2], [1355, 530, 3]];
    return (
      <g>
        <Fill c={C.leaf} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={box(-1200 + i * 420, -900, 210, 3600, 3, 2)} fill={C.moss} opacity={0.3} />)}
        {spots.map(([x, y, r], i) => { const k = pop(t, 0.4 + i * 0.35); return <G key={i} x={x} y={y + (1 - k) * 120} r={r + sway(t, 5, 0.6, i)} s={k * (tall ? 1.3 : 1.18)}><Mid i={i} id={"set" + i} t={t >= STILL ? STILL : t > 2.4 ? t - 2.4 + i * 0.4 : STILL} /></G>; })}
        <Title n={n} c={C.white} lines={["One answer a week."]} tall={["One answer", "a week."]} y={150} size={84} />
        <Note n={n} c={C.white} o={0.95} tall={["Samples by Saath. You decide the medical words."]}>Samples by Saath. You decide the medical words.</Note>
      </g>
    );
  },
};

// ---------- 12. which clinic, what time
const pin = "M0 0C-34 -44 -46 -64 -46 -88A46 46 0 1 1 46 -88C46 -64 34 -44 0 0Z", armR = cut([[-190, -58], [250, -58], [306, 0], [250, 58], [-190, 58]], 7, 2), armL = cut([[190, -58], [-250, -58], [-306, 0], [-250, 58], [190, 58]], 7, 2), post = box(-13, -560, 26, 560, 4, 1.5);
const boardS: Scene = {
  id: "board", bg: C.sky, steps: ["Which clinic? What time?", "One board answers."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1420 : 760, who = tall ? 210 : 330, P0 = tall ? { x: 560, s: 1.02 } : { x: 1010, s: 1.16 };
    return (
      <g>
        <Fill c={C.sky} /><G y={base - 80}><Skyline c="#79bcd3" /></G><path d={roadY} transform={`translate(0 ${base - 80})`} fill={C.leaf} /><path d={cut([[0, 0], [110, 0], [900, 900], [-900, 900]], 2)} transform={`translate(${tall ? 420 : 760} ${base - 80})`} fill={C.road} opacity={0.9} />
        <G x={tall ? 60 : 120} y={base - 50}><Tree /></G><G x={tall ? 860 : 1540} y={base - 50} s={1.2}><Tree /></G>
        {b === 0 && [[tall ? 420 : 700, tall ? 800 : 520, C.gold], [tall ? 600 : 980, tall ? 640 : 420, C.brick], [tall ? 760 : 1250, tall ? 860 : 540, C.night]].map(([x, y, c], i) => <G key={i} x={x as number} y={(y as number) + sway(t, 2.6, 8, i)} s={pop(t, 0.5 + i * 0.35) * (tall ? 1.5 : 1.55)}><path d={pin} fill="#1a1440" opacity={0.16} transform="translate(5 7)" /><path d={pin} fill={c as string} /><Words x={0} y={-68} size={56} a="middle">?</Words></G>)}
        {b === 1 && <G x={P0.x} y={base + 40} s={P0.s}><Cut d={post} fill={C.wood2} />
          <G y={-480} r={(1 - go(bt, 0.3)) * -40} o={go(bt, 0.3, 0.3)}><Cut d={armL} fill={C.gold} sh={8} /><Words x={-232} y={-2} size={48} c={C.ink}>Minal Mall</Words><Words x={-232} y={38} size={31} w={700} c={C.ink}>Subah 10:30 to 12:30</Words></G>
          <G y={-330} r={(1 - go(bt, 0.8)) * 40} o={go(bt, 0.8, 0.3)}><Cut d={armR} fill={C.brick} sh={8} /><Words x={-160} y={-2} size={48}>Awadhpuri</Words><Words x={-160} y={38} size={31} w={700}>Shaam 6 to 9</Words></G>
          <G y={-218} o={go(bt, 1.4)}><Cut d={box(-150, -26, 300, 54, 5, 1.5)} fill={C.cream} sh={4} /><Words x={0} y={11} size={28} w={700} a="middle" c={C.ink}>Monday to Saturday</Words></G></G>}
        <G x={who} y={base + (tall ? 130 : 62)} s={1.45}><Adult top={C.dusk} low={C.night} trim={C.white} wear="kurti" hair="plait" skin={C.skin2} look={0.9} mouth={b ? "smile" : "flat"} l={[[-52, -186], [-24, -168]]} r={b ? [[52, -186], [40, -140]] : [[54, -196], [28, -262 + sway(t, 1.6, 4)]]} /><G x={-14} y={-176} r={-8}><Cut d={box(-15, -28, 30, 54, 6, 0.5)} fill={C.ink} sh={2} /></G></G>
        {b === 0 ? <Title n={n} lines={["Which clinic? What time?"]} tall={["Which clinic?", "What time?"]} y={128} /> : <Title n={n} lines={["One board answers."]} tall={["One board", "answers."]} y={128} />}
        <Note n={n} c={C.white} o={0.95} tall={["Google Maps shows three pages for you.", "Which are right today?"]} ty={1622}>Google Maps shows three pages for you. Which are right today?</Note>
      </g>
    );
  },
};

// ---------- 13. first, your own patients
const house = box(-230, -330, 460, 330, 4, 2), roof = cut([[-270, -320], [0, -470], [270, -320]], 8), sofa = cut([[-190, -110], [190, -110], [204, 0], [-204, 0]], 16);
const path: Scene = {
  id: "path", bg: C.peach, steps: ["First, your own patient’s hand.", "Then, the family at home.", "Your page comes last, if you want it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1360 : 760;
    return (
      <g>
        <Fill c={[C.peach, C.night, C.sky2][b]} />
        {b === 0 && <><rect x={-3000} y={base + 20} width={8000} height={4000} fill="#eeb472" />
          <G x={tall ? 190 : 420} y={base + 60} s={tall ? 1.55 : 1.7}><Doc look={0.8} mouth="smile" r={[[66, -196], [112, -206]]} /></G>
          <G x={tall ? 720 : 1180} y={base + 60} s={tall ? 1.55 : 1.7}><Adult top={C.brick} low={C.cream} trim={C.sun} hair="bun" bindi skin={C.skin3} look={-0.8} mouth="big" l={[[-64, -192], [tall ? -84 : -104, -204]]} /></G>
          <G x={tall ? 456 : 800} y={(tall ? 930 : 400) + sway(t, 3.4, 5)} r={-3} s={go(t, 0.3) * (tall ? 1.2 : 1.05)}><Mid i={1} id="pt" /></G></>}
        {b === 1 && <><rect x={-3000} y={base + 60} width={8000} height={4000} fill={C.night2} /><G x={tall ? 740 : 1390} y={tall ? 520 : 240}><path d="M6 -46A46 46 0 1 0 44 18A40 40 0 0 1 6 -46Z" fill={C.cream} /></G>
          <G x={tall ? 450 : 800} y={base + 66} s={tall ? 1.72 : 1.42}><Cut d={roof} fill={C.brick} /><Cut d={house} fill={C.sun} />
            <G x={-104} y={6} s={0.86}><Adult top={C.brick} low={C.cream} trim={C.gold} hair="bun" bindi skin={C.skin3} look={0.7} mouth="big" r={[[58, -196], [74, -208]]} /></G><G x={104} y={6} s={0.86}><Adult top={C.leaf} low={C.sun} trim={C.gold} hair="greybun" glasses skin={C.skin2} look={-0.7} mouth="smile" l={[[-56, -194], [-70, -210]]} /></G><G x={178} y={8} s={0.86}><Kid top={C.sky} low={C.ink} hair="crop" skin={C.skin2} look={-1} legs="pants" mouth="smile" wear="frock" /></G>
            <Cut d={sofa} fill={C.leaf} /><G y={-196} r={2} s={0.5}><Mid i={1} id="pt2" /></G></G></>}
        {b === 2 && <><G y={base - 60}><Skyline c="#b4dbe6" /></G><path d={roadY} transform={`translate(0 ${base - 60})`} fill={C.leaf2} />
          <G x={tall ? 590 : 1080} y={(tall ? 900 : 480) + (1 - go(bt, 0.1)) * 300} r={3} s={tall ? 1.24 : 1.1}><Phone id="pg" w={380} h={660} bg={C.white}><circle cx={-116} cy={-226} r={36} fill={C.gold} /><Words x={-64} y={-224} size={25} c={C.ink}>Dr. N. K. Singh</Words><path d={box(-64, -210, 160, 12, 5, 0.5)} fill="#dcdfe8" />
            {[0, 1, 2, 3].map((i) => <G key={i} x={-88 + (i % 2) * 178} y={-46 + Math.floor(i / 2) * 236} s={pop(bt, 0.6 + i * 0.2) * 0.56}><Mid i={i} id={"pg" + i} />{i % 2 === 0 && <G x={108} y={-156}><Play r={30} /></G>}</G>)}</Phone></G>
          <G x={tall ? 170 : 470} y={base + 60} s={tall ? 1.5 : 1.75}><Doc look={0.8} mouth="smile" l={[[-54, -186], [-10, -176]]} r={[[54, -186], [10, -170]]} /></G></>}
        <Title n={n} c={b === 1 ? C.white : C.ink} size={70} lines={[["First, your own patient’s hand."], ["Then, the family at home."], ["Your page comes last,", "if you want it."]][b]} tall={[["First, your own", "patient’s hand."], ["Then, the", "family at home."], ["Your page", "comes last, if", "you want it."]][b]} y={128} ty={b === 2 ? 170 : 200} ts={b === 2 ? 70 : 78} />
        {b === 0 && <Note n={n} tall={["The new NMC guidelines allow health leaflets", "for a doctor’s own patients."]} ty={1622}>The new NMC guidelines allow health leaflets for a doctor’s own patients.</Note>}
      </g>
    );
  },
};

// ---------- 14. the lane
const sign = box(-140, -44, 300, 88, 8, 2);
const lane: Scene = {
  id: "lane", bg: C.leaf, steps: ["The rules draw a lane.", "We stay inside it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, top = tall ? 420 : 210, cx = tall ? 450 : 800, wide = tall ? (b ? go(bt, 0, 0.7) : 0) : 1, w0 = tall ? mix(110, 300, wide) : 250, w1 = tall ? mix(170, 420, wide) : 430, H = tall ? 1300 : 700;
    const inn = ["A health fact you confirm", "Your timings and address", "Your name and registration"], out = ["Patient praise", "Before and after", "“Best doctor”", "Offers"];
    const op: P[] = tall ? [] : [[270, 340], [1330, 340], [230, 600], [1370, 600]];
    return (
      <g>
        <Fill c={C.leaf} />
        <path d={`M${cx - w0} ${top}L${cx + w0} ${top}L${cx + w1} ${top + H + 900}L${cx - w1} ${top + H + 900}Z`} fill={C.road} />
        <Pen d={`M${cx - w0 + 16} ${top}L${cx - w1 + 16} ${top + H + 900}`} c={C.white} w={10} /><Pen d={`M${cx + w0 - 16} ${top}L${cx + w1 - 16} ${top + H + 900}`} c={C.white} w={10} />
        {!tall && op.map(([x, y], i) => <G key={i} x={x} y={y} s={pop(t, 0.7 + i * 0.25)} o={b ? 0.55 : 1}><Pen d="M0 40V150" c={C.wood2} w={14} /><Cut d={sign} fill={C.cream} /><G x={-104}><Cross r={22} /></G><Words x={-70} y={10} size={27} w={700} c={C.ink}>{out[i]}</Words></G>)}
        {tall && out.map((o, i) => <G key={i} x={(i % 2 ? 728 : 152)} y={640 + Math.floor(i / 2) * 420 + (i % 2) * 90} s={pop(t, 0.6 + i * 0.25) * 0.94} o={1 - wide}><Pen d="M0 40V170" c={C.wood2} w={14} /><Cut d={sign} fill={C.cream} /><G x={-104}><Cross r={22} /></G><Words x={-70} y={10} size={27} w={700} c={C.ink}>{o}</Words></G>)}
        {(b === 1 || !tall) && inn.map((o, i) => { const k = b ? pop(bt, 0.3 + i * 0.4) : 0; return <G key={i} x={cx} y={(tall ? 620 : 282) + i * (tall ? 190 : 112)} s={k * (tall ? 1.3 : 1)}><Cut d={box(-210, -44, 420, 88, 8, 2)} fill={C.white} /><G x={-168}><Tick r={24} /></G><Words x={-130} y={9} size={24} w={700} c={C.ink}>{o}</Words></G>; })}
        <G x={cx - 10} y={(tall ? 1530 : 850) + sway(t, 0.7, 1)} s={tall ? 1.02 : b ? 0.86 : 1.1}><G x={-32} y={-6}><Us hair="bun" look={0.4} mouth="smile" l={[[-52, -186], [-20, -150]]} r={[[56, -196], [64, -184]]} /></G><Scooter c={C.gold} /><Pen d="M66 -150L52 -186M38 -190H70" c={C.ink} w={8} /></G>
        {tall && <rect x={-3000} y={1575} width={8000} height={3000} fill={C.moss} />}
        {b === 0 ? <Title n={n} c={C.white} lines={["The rules draw a lane."]} tall={["The rules", "draw a lane."]} y={128} /> : <Title n={n} c={C.white} lines={["We stay inside it."]} tall={["We stay", "inside it."]} y={128} />}
        <Note n={n} c={C.white} o={0.95} tall={["Our reading of the NMC guidelines of 6 October 2026.", "Not legal advice."]} ty={1630} y={808} wide={["Our reading of the NMC", "guidelines, 6 October 2026.", "Not legal advice."]}>Our reading of the NMC guidelines, 6 October 2026. Not legal advice.</Note>
      </g>
    );
  },
};

// ---------- 15. one month
const month: Scene = {
  id: "month", bg: C.gold, steps: ["In one month, you get this.", "From you, three small things."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    const need: [ReactNode, string[], string[]][] = [
      [<G key="a" s={1}><Cut d={box(-34, -62, 68, 124, 12, 0.8)} fill={C.ink} sh={4} /><Voice t={t} n={5} w={6} h={56} c={C.gold} /></G>, ["Four minutes", "of your voice"], ["One minute for each answer."]],
      [<G key="b" s={0.62} y={6}><Say w={190} h={130} tip={[-50, 100]}><Words x={0} y={34} size={96} a="middle" c={C.brick}>?</Words></Say></G>, ["One evening at", "your front desk"], ["We only listen and count."]],
      [<Tick key="c" r={58} />, ["Your yes", "on each one"], ["No yes, no card."]]];
    return (
      <g>
        <Fill c={b ? C.night : C.gold} />
        {b === 0 && <>
          <G x={tall ? 240 : 330} y={tall ? 720 : 480}>{[3, 2, 1, 0].map((i, q) => <G key={i} x={(q - 1.5) * (tall ? 34 : 46)} y={(q - 1.5) * 8} r={-9 + q * 6} s={pop(t, 0.3 + q * 0.12) * (tall ? 0.98 : 1.06)}><Mid i={i} id={"m" + i} /></G>)}</G>
          <G x={tall ? 660 : 830} y={tall ? 730 : 470} s={pop(t, 1) * (tall ? 0.86 : 0.86)} r={3}><Phone id="mf" w={300} h={520} bg={C.night}><G y={-10}><Mid i={3} id="mf3" s={0.92} /></G><G y={210}><Voice t={t} n={15} w={7} h={34} c={C.gold} /></G></Phone><G x={120} y={-220}><Play r={34} /></G></G>
          <G x={tall ? 450 : 1290} y={tall ? 1490 : 716} s={pop(t, 1.6) * (tall ? 0.7 : 0.7)}><Cut d={post} fill={C.wood2} /><G y={-480}><Cut d={armL} fill={C.leaf} sh={6} /><Words x={-220} y={16} size={50}>Minal Mall</Words></G><G y={-340}><Cut d={armR} fill={C.brick} sh={6} /><Words x={-150} y={16} size={50}>Awadhpuri</Words></G></G>
          {(tall ? [[240, 1010, "4 cards", "for the empty side"], [660, 1010, "4 short films", "in your voice"], [450, 1548, "1 clear board", "both clinics, same everywhere"]] : [[330, 770, "4 cards", "for the empty side"], [830, 770, "4 short films", "in your voice"], [1290, 770, "1 clear board", "both clinics, same everywhere"]]).map(([x, y, a, z], i) => <G key={i} x={x as number} y={y as number} o={go(t, 0.7 + i * 0.6)}><Words x={0} y={0} size={tall ? 46 : 44} a="middle" c={C.ink}>{a as string}</Words><Words x={0} y={38} size={tall ? 27 : 25} w={500} a="middle" c={C.ink}>{z as string}</Words></G>)}</>}
        {b === 1 && need.map(([d, a, z], i) => <G key={i} x={tall ? 190 : 330 + i * 470} y={tall ? 620 + i * 340 : 380} o={go(bt, 0.3 + i * 0.4)}><path d={disc(0, 0, 118, 118, 14, 0.012)} fill={[C.brick, C.gold, C.cream][i]} />{d}<Words x={tall ? 170 : 0} y={tall ? -22 : 196} size={tall ? 48 : 46} a={tall ? "start" : "middle"}>{a}</Words><Words x={tall ? 170 : 0} y={tall ? 86 : 306} size={tall ? 29 : 28} w={500} a={tall ? "start" : "middle"} c="#c3c9f5">{z}</Words></G>)}
        {b === 0 ? <Title n={n} lines={["In one month, you get this."]} tall={["In one month,", "you get this."]} y={128} /> : <Title n={n} c={C.white} lines={["From you, three small things."]} tall={["From you, three", "small things."]} y={128} />}
        <Note n={n} c={b ? C.white : C.ink} tall={["A proposal. We change it with you."]} ty={1650}>A proposal. We change it with you.</Note>
      </g>
    );
  },
};

// ---------- 16. begin
const begin: Scene = {
  id: "begin", bg: C.sky, steps: ["Let’s begin with one card."],
  draw: (n) => {
    const { t, tall } = n, base = tall ? 1260 : 660, k = smooth(t, 0.2, 3), rise = go(t, 0.1, 2.4);
    return (
      <g>
        <Fill c={C.sky} /><G x={tall ? 640 : 1220} y={mix(base + 60, tall ? 800 : 330, rise)}><Sun s={tall ? 1.5 : 1.5} o={0.42} /></G><G y={base}><Skyline c="#79bcd3" /></G>
        <G x={tall ? 190 : 1400} y={base} s={tall ? 0.9 : 0.94}><Clinic name="Minal Mall" time="10:30 to 12:30" trim={C.leaf} /></G>
        <G x={tall ? 850 : 80} y={base}><Tree /></G><Road y={base} h={tall ? 240 : 200} />
        <G x={mix(tall ? 100 : 250, tall ? 560 : 1040, k)} y={base + (tall ? 170 : 126) + sway(t, 0.7, t < 3.2 ? 1.6 : 0)} s={tall ? 1.4 : 1.32}><G x={-32} y={-6}><Adult top={C.brick} low={C.cream} trim={C.sun} hair="plait" skin={C.skin2} look={-0.6} mouth="big" l={[[-60, -200], [-84, -252 + sway(t, 1.7, 4)]]} r={[[56, -196], [66, -184]]} /></G><Scooter roll={t >= STILL ? 0 : k * 1300} /><Pen d="M66 -150L52 -186M38 -190H70" c={C.ink} w={8} /><G x={-122} y={-322 + sway(t, 1.7, 4)} r={-8} s={0.5}><Mid i={0} id="bg" /></G></G>
        <Title n={n} lines={["Let’s begin", "with one card."]} tall={["Let’s begin", "with one card."]} y={170} size={92} ts={92} at={0.4} />
        <G o={go(t, 1.4)}><Words x={tall ? 66 : 114} y={tall ? 380 : 340} size={tall ? 36 : 31} w={700} lh={1.3} c={C.ink}>{tall ? ["Which answer do you give", "ten times a day?"] : ["Which answer do you give", "ten times a day?"]}</Words></G>
        <G o={go(t, 2)}><Logo x={tall ? 66 : 112} y={tall ? 1560 : 800} w={tall ? 160 : 130} light /><Words x={tall ? 836 : 1490} y={tall ? 1610 : 836} size={tall ? 32 : 24} w={700} a="end" c={C.white}>{saath.whatsappShown}</Words></G>
      </g>
    );
  },
};
export const partB: Scene[] = [kites, chair, glasses, how, set, boardS, path, lane, month, begin];
void [clamp, Head]; void (0 as unknown as Now);
