import type { ReactNode } from "react";
import { C, Card, Draws, Fill, G, Get, Hi, It, Note, Pen, Phone, Step, Tick, Title, Touch, Txt, Yes } from "../kit/base";
import { clamp, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Person, SKIN } from "../kit/people";
import type { Now, Scene } from "../kit/types";
import { Br, Clinic, DOC, Framed, J, Lattice, Mark, NURSE, Play, POSTS, PostArt, Window, arch } from "./jharokha";

// ---------- Japan: signs made of cloth
const Tag = ({ w = 200, h = 250, children, t = 900, i = 0, c = "#fff" }: { w?: number; h?: number; children?: ReactNode; t?: number; i?: number; c?: string }) => { const a = sway(t, 3.4, 9, i), b = sway(t, 2.8, 7, i + 1); return <g><path d={`M${-w / 2} 0H${w / 2}C${w / 2 + 6 + a * 0.4} ${h * 0.4} ${w / 2 - 6 + a} ${h * 0.7} ${w / 2 + a} ${h}C${w * 0.2 + a} ${h + 12 + b} ${-w * 0.2 + a} ${h - 10 + b} ${-w / 2 + a} ${h}C${-w / 2 - 6 + a} ${h * 0.7} ${-w / 2 + 6 + a * 0.4} ${h * 0.4} ${-w / 2} 0Z`} fill={c} /><path d={`M${-w / 2 + 14} 16C${-w / 2 + 18} ${h * 0.5} ${-w / 2 + 10 + a} ${h * 0.7} ${-w / 2 + 14 + a} ${h - 14}M${w / 2 - 14} 16C${w / 2 - 8} ${h * 0.5} ${w / 2 - 18 + a} ${h * 0.7} ${w / 2 - 14 + a} ${h - 14}`} fill="none" stroke="#c4d6db" strokeWidth={2.5} strokeDasharray="7 7" /><g transform={`translate(${a * 0.5} ${h / 2})`}>{children}</g></g>; };
const icon: ReactNode[] = [<Txt key="1" a="middle" y={34} size={100} w={800} c="#5b8794">1</Txt>, <g key="2"><circle cx={-24} cy={-30} r={17} fill="#5b8794" /><path d="M-52 40C-52 0 -38 -8 -24 -8S4 0 4 40Z" fill="#5b8794" /><circle cx={34} cy={-4} r={12} fill="#5b8794" /><path d="M14 40C14 16 24 12 34 12S54 16 54 40Z" fill="#5b8794" /></g>, <Pen key="3" d="M-40 0H40M12 -28L40 0L12 28" w={13} c="#5b8794" />, <g key="4"><path d="M0 44C-60 4 -48 -40 -20 -40C-6 -40 0 -28 0 -22C0 -28 6 -40 20 -40C48 -40 60 4 0 44Z" fill="#5b8794" /></g>];
const japan: Scene = { id: "japan", bg: "#bfd9e0", steps: ["In Japan, a maternity hospital made its signs from cloth. Cloth gets dirty.", "So they are washed, again and again. Nobody has to say “we are clean”."], draw: (n) => {
  const { t, b, bt, tall } = n, fl = tall ? 1330 : 760;
  return <g><Fill c={b ? "#a9d0dc" : "#e9efee"} />
    {b === 0 ? <g><rect x={-3000} y={fl} width={9000} height={4000} fill="#d5dfdd" />
      {(tall ? [0, 1] : [0, 1, 2]).map((i) => <G key={i} x={tall ? 230 + i * 440 : 330 + i * 470} y={fl}><rect x={-150} y={tall ? -560 : -430} width={300} height={tall ? 560 : 430} rx={8} fill="#cfdcda" /><rect x={-134} y={tall ? -544 : -414} width={268} height={tall ? 544 : 414} fill="#dfe8e6" /><circle cx={104} cy={-200} r={10} fill="#8aa3a3" /><G x={0} y={(tall ? -520 : -400)} s={pop(t, 0.4 + i * 0.3)}><rect x={-96} y={-10} width={192} height={14} rx={7} fill="#8aa3a3" /><Tag w={180} h={210} t={t} i={i}>{icon[i]}</Tag></G></G>)}</g>
      : <g><circle cx={tall ? 700 : 1330} cy={tall ? 620 : 330} r={90} fill="#fff" opacity={0.75} /><path d={tall ? "M-100 740Q450 860 1000 730" : "M-200 330Q800 470 1800 310"} fill="none" stroke="#5b7c86" strokeWidth={5} />
        {(tall ? [0, 1, 2, 3] : [0, 1, 2, 3, 0]).map((k, i) => { const x = tall ? 130 + i * 215 : 180 + i * 310, y = tall ? 740 + 58 * (1 - Math.pow((x - 450) / 560, 2)) + 2 : 330 + 72 * (1 - Math.pow((x - 800) / 1000, 2)) - (x - 800) * 0.01; return <G key={i} x={x} y={y} s={pop(bt, 0.2 + i * 0.2) * (tall ? 1.02 : 1.22)}><Tag w={186} h={230} t={t} i={i}>{icon[k]}</Tag>{[-70, 70].map((q) => <rect key={q} x={q - 6} y={-18} width={12} height={40} rx={4} fill="#c99a6b" />)}</G>; })}
        <path d={tall ? "M-2000 1240Q450 1180 3000 1260V4000H-2000Z" : "M-2000 770Q800 710 4000 780V4000H-2000Z"} fill="#8fbf9c" /></g>}
    <Title n={n} lines={[["In Japan, a maternity hospital", "made its signs *from cloth.*"], ["Cloth gets dirty. So it is washed, *again and again.*"]][b]} tall={[["In Japan, a maternity", "hospital made its signs", "*from cloth.*"], ["Cloth gets dirty.", "So it is washed,", "*again and again.*"]][b]} y={130} ty={190} size={b ? 60 : 62} ts={70} />
    {b === 1 && <Txt x={tall ? 70 : 112} y={tall ? 470 : 200} size={tall ? 38 : 32} w={500} c={C.deep} o={go(bt, 1.2)}>{tall ? ["Nobody has to say “we are clean”.", "You can see it."] : "Nobody has to say “we are clean”. You can see it."}</Txt>}
    <Note n={n} c={C.deep} o={1} y={848} ty={1560}>{tall ? ["Umeda Hospital, Hikari. Signs by Kenya Hara, 1998, not by us.", "Drawn here in our own way."] : "Umeda Hospital, Hikari. Signs by Kenya Hara, 1998, not by us. Drawn here in our own way."}</Note>
  </g>;
} };

// ---------- 3. a window you can see through
const Room = ({ w, h, t }: { w: number; h: number; t: number }) => <g><rect x={-w / 2} y={-h} width={w} height={h} fill="#fdf0dc" /><rect x={-w / 2} y={-90} width={w} height={90} fill="#e7cfae" /><rect x={-w / 2 + 30} y={-h * 0.62} width={96} height={120} rx={6} fill={J.leafPale} /><Pen d={`M${-w / 2 + 50} ${-h * 0.62 + 92}l22 -34l18 20l18 -30`} w={5} c={J.leaf} /><G x={w * 0.2} y={-40} s={1.15}><Person {...NURSE} tilt={sway(t, 4, 2)} /></G><g transform={`translate(${-w * 0.24} -36)`}><path d="M-48 0V-86Q-48 -104 -30 -104H30Q48 -104 48 -86V0Z" fill={J.clay} /><rect x={-60} y={-44} width={120} height={36} rx={14} fill={J.brick} /><path d="M-46 -8V36M46 -8V36" stroke={J.wine} strokeWidth={9} strokeLinecap="round" /></g></g>;
const walk: Scene = { id: "walk", bg: J.cream, steps: ["Say your clinic is called Jharokha: a window.", "What if patients could look in, before they come?", "The window becomes your mark."], draw: (n) => {
  const { t, b, bt, tall } = n, X = tall ? 450 : b === 2 ? mix(1130, 420, go(bt, 0, 0.8)) : 1130, Y = tall ? (b === 2 ? 1010 : 1360) : 760, s = tall ? (b === 2 ? 0.72 : 1.28) : b === 2 ? 0.8 : 1;
  return <g><Fill c={J.cream} /><G o={0.13}><G x={tall ? -60 : 0} y={0}><Lattice w={tall ? 1040 : 1700} h={tall ? 1800 : 1000} id="wl" c={J.sand} o={1} step={96} /></G></G>
    <rect x={-3000} y={-3000} width={9000} height={tall ? 3520 : 3130} fill={J.cream} />
    <G x={X} y={Y} s={s * go(t, 0.1)}><Window id="wk" w={420} h={540} open={b === 0 ? 0 : b === 1 ? smooth(bt, 0.3, 1.2) : 1}><Room w={420} h={540} t={t} /></Window></G>
    {b === 2 && <><G x={tall ? 450 : 800} y={tall ? 1180 : 540} r={tall ? 90 : 0} o={go(bt, 0.7)}><Pen d="M-40 0H40M18 -22L40 0L18 22" w={9} c={J.clay} /></G><G x={tall ? 220 : 1010} y={tall ? 1390 : 530} s={pop(bt, 0.9) * (tall ? 1.35 : 1.5)}><Mark /></G><Br x={tall ? 372 : 1150} y={tall ? 1370 : 508} size={tall ? 90 : 84} o={go(bt, 1.3)}>{["Jharokha", "Clinic"]}</Br></>}
    <Step n={n} no={3} name="Your look" /><Title n={n} c={J.wine} ic={J.clay} lines={[["Say your clinic", "is called Jharokha.", "*A window.*"], ["What if patients", "could look in", "*before they come?*"], ["The window *becomes your mark.*"]][b]} tall={[["Say your clinic is called", "Jharokha. *A window.*"], ["What if patients could", "look in *before they come?*"], ["The window", "*becomes your mark.*"]][b]} y={b === 2 ? 198 : 340} ty={270} size={70} ts={b === 2 ? 78 : 66} />
    <Note n={n} c={J.brick} y={862}>Jharokha Clinic is made up, for this example.</Note>
  </g>;
} };

// ---------- three manners, one choice: three doors
const doors: { name: string; feel: string; wall: string; art: ReactNode }[] = [
  { name: "Formal", feel: "“We are in safe hands.”", wall: "#e3e8ef", art: <g><rect x={-110} y={-380} width={220} height={380} rx={4} fill="#24364f" /><rect x={-92} y={-362} width={184} height={150} fill="#31496a" /><rect x={-92} y={-194} width={184} height={176} fill="#31496a" /><circle cx={78} cy={-190} r={9} fill="#d8c08a" /><rect x={-120} y={-470} width={240} height={58} rx={4} fill="#24364f" /><Br a="middle" y={-431} size={30} c="#f0e6cc">JHAROKHA</Br></g> },
  { name: "Open and calm", feel: "“They will explain.”", wall: J.blush, art: <g><path d={arch(268, 420)} fill={J.clay} /><path d={arch(214, 372)} fill={J.cream} /><path d="M-107 0V-240L-50 -216V26Z" fill={J.brick} /><circle cx={-62} cy={-100} r={7} fill={J.sand} /><G x={36} y={0} s={0.62}><Person {...NURSE} /></G><G x={0} y={-462}><Br a="middle" size={40} c={J.wine}>Jharokha</Br></G></g> },
  { name: "Bright and playful", feel: "“Not scary at all.”", wall: "#fbe9b8", art: <g><rect x={-110} y={-380} width={220} height={380} rx={110} fill="#e2725b" /><circle cy={-266} r={58} fill="#fff" /><circle cx={-18} cy={-272} r={8} fill={J.night} /><circle cx={18} cy={-272} r={8} fill={J.night} /><Pen d="M-22 -250Q0 -230 22 -250" w={7} c={J.night} /><circle cx={70} cy={-150} r={12} fill="#fbe9b8" /><Br a="middle" y={-424} size={44} c="#3f8f8a">jharokha</Br></g> },
];
const pick: Scene = { id: "pick", bg: C.paper, steps: ["A look is a manner. We draw three.", "You choose the door. Only then do we go on."], draw: (n) => {
  const { t, b, bt, tall } = n, k = b ? go(bt, 1, 0.7) : 0, at: P[] = tall ? [[235, 940], [665, 940], [450, 1530]] : [[360, 730], [800, 730], [1240, 730]];
  return <g><Fill c={C.paper} />{doors.map((d, i) => { const me = i === 1, [x, y] = at[i], z = go(t, 0.3 + i * 0.25); return <G key={i} x={x} y={y + (1 - z) * 60} s={(tall ? 0.9 : 0.9) * (me ? mix(1, tall ? 1.04 : 1.08, k) : mix(1, 0.92, k))} o={z * (me ? 1 : 1 - k * 0.7)}><rect x={-210} y={-510} width={420} height={510} rx={28} fill={d.wall} /><rect x={-210} y={-40} width={420} height={40} fill="#0a2b2a" opacity={0.07} /><G y={-26} s={0.92}>{d.art}</G><Txt a="middle" y={46} size={30} w={800}>{d.name}</Txt><It a="middle" y={86} size={36} c={C.mid}>{d.feel}</It></G>; })}
    {b === 1 && <><Touch t={bt} at={0.4} x={at[1][0] + 30} y={at[1][1] - 160} s={1.4} /><G x={at[1][0] + (tall ? 160 : 190)} y={at[1][1] - (tall ? 480 : 420)}><Yes k={pop(bt, 1)} s={0.95} /></G></>}
    <Step n={n} no={3} name="Your look" /><Title n={n} lines={[["A look is *a manner.* We draw three."], ["You choose the door. *Only then do we go on.*"]][b]} tall={[["A look is *a manner.*", "We draw three."], ["You choose the door.", "*Only then do we go on.*"]][b]} y={194} ty={270} size={64} ts={72} />
  </g>;
} };

// ---------- the sheet
const Tile = ({ q, fill, k, children }: { q: number[]; fill: string; k: number; children?: ReactNode }) => <G x={q[0] + q[2] / 2} y={q[1] + q[3] / 2} s={mix(0.8, 1, k)} o={clamp(k * 1.4)}><G x={-q[2] / 2} y={-q[3] / 2}><rect width={q[2]} height={q[3]} rx={18} fill={fill} />{children}</G></G>;
const sheet: Scene = { id: "sheet", bg: C.pale, steps: ["One sheet. Your look, written down.", "Now everything opens the same window."], draw: (n) => {
  const { t, b, bt, tall } = n, k = (i: number) => go(t, 0.4 + i * 0.25, 0.6), z = (i: number) => pop(bt, 0.2 + i * 0.3);
  const m = tall ? [[70, 450, 760, 280], [70, 750, 250, 330], [340, 750, 490, 330], [70, 1100, 490, 200], [580, 1100, 250, 200], [70, 1320, 760, 180]] : [[110, 270, 520, 290], [650, 270, 210, 290], [880, 270, 330, 290], [110, 580, 420, 190], [1230, 270, 260, 290], [550, 580, 940, 190]];
  const col = [J.clay, J.wine, J.sand, J.leaf, J.cream];
  return <g><Fill c={b ? J.blush : C.pale} />
    {b === 0 ? <g><Tile q={m[0]} fill={J.cream} k={k(0)}><Clinic x={tall ? 220 : 130} y={tall ? 146 : 150} s={tall ? 1.65 : 1.35} /></Tile>
      <Tile q={m[1]} fill="#fff" k={k(1)}><clipPath id="shc"><rect width={m[1][2]} height={m[1][3]} rx={18} /></clipPath><g clipPath="url(#shc)">{col.map((c, i) => <rect key={c} y={(m[1][3] / 5) * i} width={m[1][2]} height={m[1][3] / 5 + 1} fill={c} />)}</g></Tile>
      <Tile q={m[2]} fill={J.wine} k={k(2)}><Br x={26} y={150} size={150} c={J.cream}>Aa</Br><Txt x={30} y={m[2][3] - 62} size={24} c={J.blush} lh={1.3}>{["Big enough for", "your oldest patient."]}</Txt></Tile>
      <Tile q={m[3]} fill={J.sand} k={k(3)}><Lattice w={m[3][2]} h={m[3][3]} id="shl" c={J.clay} o={0.65} step={62} /></Tile>
      <Tile q={m[4]} fill={J.leafPale} k={k(4)}><G x={m[4][2] / 2} y={m[4][3]} s={tall ? 0.72 : 1}><Person {...NURSE} /></G></Tile>
      <Tile q={m[5]} fill={J.clay} k={k(5)}><Br x={34} y={tall ? 78 : 84} size={tall ? 38 : 42} c="#fff">{tall ? "We speak like a doctor sitting down." : "We speak like a doctor who has sat down."}</Br><Txt x={36} y={tall ? 130 : 136} size={29} c={J.blush}>Calm. Plain. Never in a hurry.</Txt></Tile></g>
      : <g>
        <G x={tall ? 220 : 230} y={tall ? 750 : 520} r={-3} s={z(0) * 1.02}><G x={-150} y={-220}><Framed i={0} id="sf0" /></G></G>
        <G x={tall ? 650 : 620} y={tall ? 850 : 530} s={z(1) * (tall ? 0.92 : 0.8)}><Phone id="spf" w={360} h={690} bg="#fff"><G y={-226}><circle r={62} fill={J.cream} stroke={J.sand} strokeWidth={4} /><Mark s={0.52} /></G><Br a="middle" y={-122} size={30}>Jharokha Clinic</Br><Txt a="middle" y={-90} size={18} w={500} c={C.mid}>Look in, before you come.</Txt>{Array.from({ length: 9 }, (_, i) => <G key={i} x={-166 + (i % 3) * 111} y={-60 + Math.floor(i / 3) * 140} s={0.366}><PostArt i={[0, 1, 5, 4, 2, 6, 3, 9, 10][i]} id={"spp" + i} /></G>)}</Phone></G>
        <G x={tall ? 230 : 1010} y={tall ? 1310 : 520} r={2} s={z(2) * (tall ? 0.96 : 1.06)}><rect x={-134} y={-222} width={268} height={460} rx={26} fill="#0a2b2a" opacity={0.12} /><clipPath id="fc"><rect x={-134} y={-232} width={268} height={460} rx={26} /></clipPath><g clipPath="url(#fc)"><rect x={-134} y={-232} width={268} height={460} fill={J.leaf} /><path d={arch(230, 330)} fill={J.cream} transform="translate(0 230)" /><G y={230} s={1.02}><Person {...DOC} mouth="talk" /></G></g><Br a="middle" y={-168} size={30} c="#fff">Ask the doctor</Br><G x={96} y={190}><Play r={24} /></G></G>
        <G x={tall ? 650 : 1370} y={tall ? 1370 : 420} r={-3} s={z(3) * (tall ? 0.92 : 0.9)}><Card w={350} h={220} r={18} fill={J.cream} /><G x={-112} y={-30} s={0.5}><Mark /></G><Br x={-52} y={-34} size={30}>{["Jharokha", "Clinic"]}</Br><Pen d="M-140 34H140" w={2.5} c={J.sand} /><Txt x={-140} y={70} size={20} c={J.brick}>Next visit</Txt><Txt x={140} y={70} a="end" size={20} c={J.brick}>_ _ / _ _</Txt></G>
        {!tall && <G x={1370} y={675} r={2} s={z(4) * 0.9}><rect x={-150} y={-80} width={300} height={160} rx={14} fill={J.clay} /><Br a="middle" y={-6} size={44} c="#fff">Room 2</Br><Txt a="middle" y={40} size={22} c={J.blush}>Please come in</Txt></G>}
        {!tall && ["a post", "your profile", "a film", "a visit card, a door"].map((w, i) => <It key={w} a="middle" x={[230, 620, 1010, 1370][i]} y={[826, 846, 822, 806][i]} size={36} c={J.wine} o={go(bt, 0.5 + i * 0.3)}>{w}</It>)}</g>}
    <Step n={n} no={3} name="Your look" /><Title n={n} c={b ? J.wine : undefined} ic={b ? J.clay : undefined} lines={[["One sheet. *Your look, written down.*"], ["Now everything *opens the same window.*"]][b]} tall={[["One sheet. *Your look,*", "*written down.*"], ["Now everything *opens*", "*the same window.*"]][b]} y={198} ty={270} size={64} ts={70} />
    {b === 0 ? <Get n={n} at={2} y={828} ty={1580}>Your brand sheet</Get> : <Note n={n} c={J.wine} a="end" y={870}>Samples by Saath, for a made-up clinic.</Note>}
  </g>;
} };

// ---------- fear is loud
const tone: Scene = { id: "tone", bg: C.white, steps: ["Fear is loud. And India’s new guidelines bar it.", "So we speak the way a good doctor does."], draw: (n) => {
  const { t, b, bt, tall } = n, k = b ? smooth(bt, 0, 1.3) : 0, W = tall ? 1000 : 1700, Y = tall ? 1090 : 610, A = mix(tall ? 190 : 170, 26, k);
  const pts: P[] = Array.from({ length: 61 }, (_, i) => { const x = (i / 60) * W - 50, j = [0, 0.1, -0.25, 1, -0.9, 0.35, 0, -0.1, 0.05, 0][i % 10]; return [x, Y - mix(j * A, Math.sin(i / 60 * Math.PI * 6 + (t >= 900 ? 0 : t * 1.2)) * A, k) + (k < 1 ? sway(t, 0.13, 3 * (1 - k), i) : 0)]; });
  return <g><Fill c={b ? J.leafPale : "#fbe3de"} /><path d={k < 0.5 ? "M" + pts.map((p) => p.map((q) => q.toFixed(1)).join(" ")).join("L") : line(pts)} fill="none" stroke={k < 0.5 ? C.red : J.leaf} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
    {b === 0 ? <G x={tall ? 450 : 800} y={(tall ? 720 : 410) + sway(t, 0.12, 2)} s={pop(t, 0.3)} r={-1.5}><Card w={tall ? 760 : 1220} h={tall ? 290 : 220} r={10} fill={C.red} /><Txt a="middle" y={tall ? -34 : -8} size={tall ? 66 : 72} w={800} c="#fff">{tall ? ["DON’T IGNORE", "THIS KNEE PAIN!"] : "DON’T IGNORE THIS KNEE PAIN!"}</Txt><Txt a="middle" y={tall ? 112 : 62} size={36} w={700} c="#ffd9d2">It could be too late.</Txt></G>
      : <G x={tall ? 450 : 1080} y={tall ? 850 : 436} s={pop(bt, 0.8) * (tall ? 1.1 : 1)}><rect x={-370} y={-140} width={740} height={250} rx={36} fill="#0a2b2a" opacity={0.08} /><rect x={-370} y={-150} width={740} height={250} rx={36} fill="#fff" /><path d={tall ? "M-240 90H-160L-250 150Z" : "M-360 20L-360 -40L-430 20Z"} fill="#fff" /><Br x={-326} y={-76} size={39} lh={1.3}>{["Do your knees hurt on the stairs?", "Note when it starts, and what helps.", "Bring that note when you come."]}</Br></G>}
    {b === 1 && <G x={tall ? 210 : 440} y={tall ? 1720 : 900} s={go(bt, 0.4) * (tall ? 1.9 : 1.75)}><Person {...DOC} hair="grey" mouth="talk" look={1} /></G>}
    <Step n={n} no={3} name="Your look" /><Title n={n} lines={[["Fear is loud. *The new guidelines bar it.*"], ["So we speak *like a good doctor does.*"]][b]} tall={[["Fear is loud. *The new*", "*guidelines bar it.*"], ["So we speak *like*", "*a good doctor does.*"]][b]} y={198} ty={270} size={66} ts={70} />
    <Note n={n} c={C.deep} o={1} y={b ? 220 : 862} ty={b ? 450 : 1500} x={b ? -999 : undefined}>{b ? "" : tall ? ["National Medical Commission, October 2026:", "no fear-based marketing by doctors (clause 8.1)."] : "National Medical Commission, October 2026: no fear-based marketing by doctors (clause 8.1)."}</Note>
    {b === 1 && <Note n={n} c={C.deep} o={1} a="end" ty={450}>A sample line. Your doctor has the last word.</Note>}
  </g>;
} };
export const B = { japan, walk, pick, sheet, tone };
void [Draws, Tick, Hi, POSTS, SKIN]; export type { Now };
