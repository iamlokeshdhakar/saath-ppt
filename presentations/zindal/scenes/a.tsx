import { Arrow, Box, C, Fill, G, Ground, Lift, Note, Pen, Plate, Say, Title, Words } from "../kit/sign";
import type { Now } from "../kit/sign";
import { Doc, Nurse, Person } from "../kit/people";
import type { Look } from "../kit/people";
import { Board, Car, Front, Pic, Wheel } from "../kit/things";
import type { Icon } from "../kit/things";
import { clamp, go, mix, poly, pop, smooth, sway } from "../kit/draw";
import type { Scene } from "./types";
import { Logo } from "../kit/logo";

const Skyline = ({ y, c }: { y: number; c: string }) => <g>{Array.from({ length: 22 }, (_, i) => <Box key={i} x={-600 + i * 130} y={y - 90 - ((i * 73) % 150)} w={118} h={400} c={c} />)}</g>;
const Road = ({ y }: { y: number }) => <><Ground y={y} c="#2f2342" /><Ground y={y + 34} c="#120b21" /><Pen d={`M-3000 ${y + 104}H5000`} w={8} c={C.warm2} dash="70 60" o={0.75} /></>;

// ---------- G. the road
const cover: Scene = {
  id: "upar", bg: C.night, steps: ["Up, or down? A short story for Zindal Hospital."],
  draw: (n) => {
    const { t, tall } = n, g = tall ? 1420 : 770;
    return (
      <g><Fill c={C.night} /><Skyline y={g} c={C.night2} />
        <Road y={g} />
        <G x={tall ? 450 : 1150} y={g} s={tall ? 0.98 : 0.93}><Front lit={go(t, 0.4, 2.6)} /></G>
        <G x={mix(tall ? -500 : -400, tall ? 220 : 560, go(t, 0.6, 3))} y={g + (tall ? 180 : 96)} s={tall ? 1.05 : 0.9}><Car /></G>
        <G x={tall ? 70 : 100} y={tall ? 80 : 70} o={go(t, 0.2)}><Logo w={150} light /></G>
        <Title n={n} c={C.white} lines={["Upar", "ya neeche?"]} y={330} size={124} ty={290} ts={138} at={0.3} />
        <Words x={tall ? 70 : 104} y={tall ? 520 : 556} size={tall ? 42 : 36} w={600} c={C.warm} o={go(t, 1.2)}>Up, or down?</Words>
        <Words x={tall ? 70 : 104} y={tall ? 580 : 612} size={tall ? 36 : 30} w={400} c={C.white} o={go(t, 1.5)}>A short story for Zindal Hospital</Words>
        {[0, 1].map((i) => <G key={i} x={(tall ? 730 : 138) + i * 100} y={tall ? 510 : 690} s={pop(t, 1.8 + i * 0.25)}><circle r={42} fill={C.slate} /><circle r={35} fill={C.white} /><Arrow dir={i * 180} s={0.42} /></G>)}
      </g>
    );
  },
};

const folk: Look[] = [
  { top: C.warm2, hair: "short", low: C.slateD }, { top: C.teal, wear: "saree", low: C.warm, hair: "bun", skin: C.s2 }, { top: C.red, hair: "short", skin: C.s4, tash: true, low: C.ink }, { top: C.plumL, wear: "kurta", low: C.jali, hair: "plait", skin: C.s3 },
  { top: C.white, wear: "kurta", low: C.white, hair: "grey", glasses: true, trim: C.shade }, { top: C.blue, hair: "short", low: C.slateL, skin: C.s2 }, { top: C.leaf, wear: "kurta", low: C.leaf, hair: "scarf", skin: C.s3 }, { top: C.warm, wear: "frock", hair: "plait", skin: C.s1 }, { top: C.slateL, hair: "bald", tash: true, low: C.blueD, skin: C.s1 },
];
const Crowd = ({ n, t, x0, dx, y, dy, s, look = 1, from = 0, cols }: { n: number; t: number; x0: number; dx: number; y: number; dy: number; s: number; look?: number; from?: number; cols: number }) => <g>{Array.from({ length: n }, (_, i) => { const row = Math.floor(i / cols), k = go(t, from + (i % cols) * 0.07 + row * 0.25, 0.8), p = folk[(i * 4 + row) % folk.length]; return <G key={i} x={x0 + (i % cols) * dx + (row % 2) * dx * 0.5 - (1 - k) * 160 * look} y={y + row * dy + sway(t, 1.6 + (i % 3) * 0.3, 3, i)} s={s * (p.wear === "frock" ? 0.74 : 1) * (1 + row * 0.08)} o={k}><Person {...p} look={look} mouth={i % 4 === 1 ? "o" : "smile"} r={i % 3 === 0 ? [[46, -130], [56, -166]] : undefined} /></G>; })}</g>;

const nums: [string, string][] = [["9.3 lakh", "a joke at work"], ["7.3 lakh", "a trend, done in clogs"], ["6 lakh", "tired feet"]];
const lakhs: Scene = {
  id: "lakhs", bg: C.warm, steps: ["Three small films. Lakhs of views.", "They came for your people."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1230 : 760;
    return (
      <g><Fill c={C.warm} /><Lift n={n} floor="G" name="The door" />
        <Ground y={g} c={C.warm2} />
        <G x={tall ? 640 : 1220} y={g} s={tall ? 0.62 : 0.76}><Front night={false} lit={0} /></G>
        {b === 0 && nums.map(([a, w], i) => <G key={a} x={tall ? 70 : 100} y={(tall ? 500 : 400) + i * (tall ? 160 : 136)} o={go(t, 0.6 + i * 0.45)}><Words size={tall ? 104 : 92} w={900} c={C.plum}>{a}</Words><Words y={tall ? 46 : 40} size={tall ? 34 : 29} w={600}>{w}</Words></G>)}
        {b === 1 && <Crowd n={tall ? 9 : 16} cols={tall ? 5 : 8} t={bt} x0={tall ? 90 : 90} dx={tall ? 118 : 106} y={tall ? 1450 : 740} dy={tall ? 96 : 74} s={tall ? 1.05 : 0.96} />}
        {b === 0 ? <Title n={n} lines={["Three small films.", "Lakhs of views."]} tallLines={["Three small films.", "Lakhs of views."]} size={88} ty={250} ts={88} /> : <Title n={n} lines={["They came", "for your people."]} size={96} ty={260} ts={98} />}
        <Note n={n} y={868} ty={1650} tallLines={["Your own page, as we saw it on 31 December 2026.", "Views, not patients."]} c={C.ink}>Your own page, as we saw it on 31 December 2026. Views, not patients.</Note>
      </g>
    );
  },
};

const Clog = ({ c = C.teal, flip }: { c?: string; flip?: boolean }) => <G sx={flip ? -1 : 1}><path d="M-104 0Q-112 -46 -70 -50L-22 -54Q10 -84 62 -72Q112 -60 116 -20L116 0Z" fill={c} /><path d="M-104 0H116V14H-104Z" fill={C.ink} opacity={0.25} /><ellipse cx={-52} cy={-50} rx={38} ry={11} fill={C.ink} opacity={0.35} />{[20, 46, 72].map((x) => <circle key={x} cx={x} cy={-50 + (x - 46) * 0.12} r={6} fill={C.ink} opacity={0.3} />)}</G>;
/** A bare foot from the side, with the trouser leg above it. */
const Foot = ({ c, trouser, wig }: { c: string; trouser: string; wig: number }) => <g><path d="M-36 -190L34 -190L36 -74Q92 -62 128 -40Q138 -20 128 0H-22Q-52 -4 -46 -40Q-36 -90 -36 -190Z" fill={c} /><G x={118} y={-14} r={wig * 2.4}><path d="M-22 -22Q14 -30 36 -14Q48 2 34 14H-22Z" fill={c} /><path d="M20 -16Q34 -14 37 -4Q26 -2 20 -16Z" fill="#fff" opacity={0.55} /></G><path d="M-8 -34Q-20 -30 -22 -18" stroke={C.ink} strokeWidth={4} opacity={0.18} fill="none" strokeLinecap="round" /><path d="M-62 -1000H60V-166Q0 -150 -62 -166Z" fill={trouser} /><path d="M-62 -196Q0 -180 60 -196" stroke="#fff" strokeWidth={5} opacity={0.25} fill="none" /></g>;
const feet: Scene = {
  id: "feet", bg: "#23404a", steps: ["One of them is only a pair of tired feet.", "Everyone who works standing knows them."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1330 : 740, sit: Look[] = [{ top: C.teal, low: C.teal, wear: "scrubs", hair: "cap", skin: C.s2 }, { top: C.warm2, low: C.slateD, hair: "short", tash: true, skin: C.s4 }, { top: C.plumL, wear: "kurta", low: C.jali, hair: "bun", skin: C.s3 }, { top: C.blue, low: C.slateL, hair: "grey", glasses: true, skin: C.s1 }];
    const tilt = sway(t, 3.4, 3);
    return (
      <g><Fill c="#23404a" /><Lift n={n} floor="G" name="The door" c={C.white} /><Ground y={tall && b ? 1500 : g} c="#1a313a" />
        {b === 0 && <G x={tall ? 450 : 1000} y={g + 70} s={tall ? 1.16 : 1.24}>
          <G x={-250} y={-34} s={0.92}><Clog c="#17726c" /></G><G x={-215} y={18}><Clog /></G>
          <G x={150} y={-22}><Foot c="#935b37" trouser="#17726c" wig={-tilt} /></G><G x={40} y={10}><Foot c={C.s2} trouser={C.teal} wig={tilt} /></G>
          {tall && <><Box x={-800} y={-1040} w={1600} h={380} c="#23404a" /><Box x={-800} y={-664} w={1600} h={46} c={C.wood} /><Box x={-800} y={-618} w={1600} h={12} c="#8d5330" /></>}
        </G>}
        {b === 1 && tall && [0, 1].map((q) => <G key={q} x={450} y={q ? 1500 : 960} s={2}><Box x={-200} y={-78} w={400} h={16} r={6} c={C.wood} /><Pen d="M-176 -60V0M176 -60V0" w={11} c="#8d5330" />{[0, 1].map((i) => <G key={i} x={-112 + i * 200} o={go(bt, 0.15 + (q * 2 + i) * 0.18)}><Person sit {...sit[q * 2 + i]} look={1} l={[[-34, -112], [4, -84]]} r={[[32, -112], [26, -82]]} /><Words x={10} y={26} size={17} a="middle" w={600} c={C.warm}>{["Nurse", "Driver", "Teacher", "Shopkeeper"][q * 2 + i]}</Words></G>)}</G>)}
        {b === 1 && !tall && <G x={800} y={g + 4} s={1.5}><Box x={-400} y={-78} w={800} h={18} r={6} c={C.wood} /><Pen d="M-360 -60V0M0 -60V0M360 -60V0" w={12} c="#8d5330" />
          {sit.map((p, i) => <G key={i} x={-320 + i * 200} y={0} o={go(bt, 0.15 + i * 0.18)}><Person sit {...p} look={1} mouth="smile" l={[[-34, -112], [4, -84]]} r={[[32, -112], [26, -82]]} /></G>)}</G>}
        {b === 1 && !tall && sit.map((_, i) => <Words key={i} x={335 + i * 300} y={g + 56} size={30} a="middle" w={600} c={C.warm} o={go(bt, 0.6 + i * 0.18)}>{["Nurse", "Driver", "Teacher", "Shopkeeper"][i]}</Words>)}
        {b === 0 ? <Title n={n} c={C.white} lines={["One of them", "is only", "a pair of", "tired feet."]} tallLines={["One of them is only", "a pair of tired feet."]} size={88} ty={260} ts={86} /> : <Title n={n} c={C.white} lines={["Everyone who works", "standing knows them."]} tallLines={["Everyone who works", "standing knows", "them."]} size={88} ty={250} ts={86} />}
      </g>
    );
  },
};

const noArrow: Scene = {
  id: "inside", bg: C.jali, steps: ["Many looked in. Few stayed.", "No arrow told them where to go next."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1420 : 760, L = tall ? 10 : 330, R = tall ? 890 : 1590;
    const asks: [Icon, number, number][] = tall ? [["lab", 190, 700], ["doctor", 450, 620], ["dialysis", 710, 700]] : [["lab", 660, 350], ["doctor", 960, 330], ["dialysis", 1250, 350]];
    return (
      <g><Fill c={b ? C.rose : C.jali} /><Lift n={n} floor="G" name="The door" /><Ground y={g} c={b ? "#dba4b8" : C.shade} />
        {[0, 1, 2].map((i) => { const x = tall ? 180 + i * 270 : 690 + i * 330; return <G key={i} x={x} y={g}><Box x={-92} y={-300} w={184} h={300} c={b ? C.plum : C.slateL} /><Box x={-80} y={-288} w={160} h={288} c={b ? C.plumD : C.slate} /><circle cx={54} cy={-140} r={8} fill={C.warm} /></G>; })}
        {b === 0 && <>
          <Crowd n={tall ? 5 : 7} cols={7} t={t} x0={tall ? 100 : 560} dx={tall ? 170 : 150} y={g + 30} dy={0} s={tall ? 1.35 : 1.3} look={-1} />
          <G x={tall ? 70 : 100} y={tall ? 660 : 480} o={go(t, 0.7)}><Words size={tall ? 150 : 116} w={900} c={C.plum}>2,463</Words><Words y={50} size={tall ? 36 : 30} w={600}>people follow the page</Words></G>
        </>}
        {b === 1 && <>
          {asks.map(([k, x, y], i) => <G key={k} x={x} y={y + sway(t, 2.6, 5, i)} s={pop(bt, 0.5 + i * 0.25)}><Say w={150} h={140} tail={i === 2 ? 1 : -1}><Pic k={k} s={0.95} /></Say></G>)}
          <G x={tall ? 210 : 720} y={g + 30} s={tall ? 1.55 : 1.42}><Person {...folk[1]} look={1} mouth="flat" r={[[44, -128], [40, -166]]} /></G><G x={tall ? 460 : 960} y={g + 30} s={tall ? 1.55 : 1.42}><Person {...folk[5]} look={-1} mouth="o" bag={C.wood} /></G><G x={tall ? 700 : 1200} y={g + 30} s={tall ? 1.55 : 1.42}><Person {...folk[4]} look={-1} mouth="flat" l={[[-46, -128], [-30, -164]]} /></G>
        </>}
        {b === 0 ? <Title n={n} lines={["Many looked in.", "Few stayed."]} size={92} ty={260} ts={104} /> : <Title n={n} lines={["No arrow told them", "where to go next."]} size={80} y={150} ty={260} ts={88} />}
        {b === 0 && <Note n={n} y={850} ty={1640}>As we saw it on 31 December 2026.</Note>}
        <rect x={L} y={R} width={0} height={0} />
      </g>
    );
  },
};

// ---------- 1. the board
const board: Scene = {
  id: "board", bg: C.blueL, steps: ["You already know how to do this.", "It is on your own wall. One arrow up. One arrow down."],
  draw: (n) => {
    const { t, b, bt, tall } = n, r = (1 - go(t, 0.2, 1.4)) * 8 + sway(t, 5, 0.6);
    return (
      <g><Fill c={C.blueL} /><Lift n={n} floor="1" name="The board" /><Ground y={tall ? 1460 : 800} c="#a9c6e6" />
        <G x={tall ? 450 : 960} y={tall ? 380 : -60} r={r}><G y={tall ? 470 : 590}><Pen d={tall ? "M-250 -190V-330M250 -190V-330M-420 -334H420" : "M-330 -240V-310M330 -240V-310M-470 -314H470"} w={10} c={C.slate} /><Board s={tall ? 0.98 : 1.16} up={b ? 1 : go(t, 0.8)} down={b ? 1 : go(t, 1.1)} glow={b ? (bt < 1.6 ? "up" : bt < 3.2 ? "down" : undefined) : undefined} /></G></G>
        {!tall && <G x={230} y={830} s={1.62}><Person {...folk[1]} look={1} mouth={b ? "smile" : "flat"} r={b ? [[52, -132], [84, -166]] : undefined} /></G>}
        {tall && <><G x={300} y={1500} s={1.6}><Person {...folk[1]} look={1} mouth="smile" r={[[48, -134], [66, -176]]} /></G><G x={560} y={1500} s={1.6}><Person {...folk[4]} look={-1} /></G></>}
        {b === 0 ? <Title n={n} lines={["You already know how to do this."]} tallLines={["You already know", "how to do this."]} size={72} y={156} ty={250} ts={86} /> : <Title n={n} lines={["It’s on your own wall."]} tallLines={["It’s on your", "own wall."]} size={72} y={156} ty={250} ts={98} />}
        <Note n={n} x={1500} a="end" y={858} ty={1630} tallLines={["Redrawn from your own photo of 2021.", "Please correct us."]}>Redrawn from your own photo of 2021. Please correct us.</Note>
      </g>
    );
  },
};

const Bulbs = ({ x0, x1, y, t }: { x0: number; x1: number; y: number; t: number }) => { const N = Math.round((x1 - x0) / 46); return <g><path d={`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 90} ${x1} ${y}`} stroke={C.ink} strokeWidth={3} fill="none" />{Array.from({ length: N + 1 }, (_, i) => { const k = i / N; return <circle key={i} cx={mix(x0, x1, k)} cy={y + 180 * k * (1 - k) + 9} r={9} fill={[C.warm, C.red, C.white][i % 3]} opacity={0.75 + sway(t, 1.2, 0.25, i * 2)} />; })}</g>; };
const wedding: Scene = {
  id: "wedding", bg: "#3b1540", steps: ["Every big wedding does it too.", "One cousin at the gate. Food left, mandap right."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1400 : 770, cx = tall ? 450 : 900;
    return (
      <g><Fill c="#3b1540" /><Lift n={n} floor="1" name="The board" c={C.white} /><Ground y={g} c="#56205a" />
        <G x={cx} y={g}>
          <Bulbs x0={tall ? -470 : -900} x1={tall ? -190 : -300} y={tall ? -560 : -500} t={t} /><Bulbs x0={tall ? 190 : 300} x1={tall ? 470 : 900} y={tall ? -560 : -500} t={t} />
          <path d={`M-320 0V-420Q-320 -600 0 -620Q320 -600 320 -420V0H238V-400Q236 -520 0 -536Q-236 -520 -238 -400V0Z`} fill={C.red} />{Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (1 - i / 14); return <circle key={i} cx={Math.cos(a) * 282} cy={-400 - Math.sin(a) * 178} r={21} fill={i % 2 ? C.warm2 : "#f08a24"} />; })}{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><circle cx={-280} cy={-30 - i * 62} r={21} fill={i % 2 ? "#f08a24" : C.warm2} /><circle cx={280} cy={-30 - i * 62} r={21} fill={i % 2 ? "#f08a24" : C.warm2} /></g>)}
          <G x={0} y={0} s={tall ? 1.62 : 1.68}><Person top={C.warm2} low={C.white} wear="kurta" trim={C.red} hair="short" tash skin={C.s1} look={b ? (bt < 1.6 ? -1 : 1) : 0} mouth="smile" l={b ? [[-50, -138], [-96, -146 + sway(t, 1.4, 4)]] : undefined} r={b ? [[50, -138], [96, -146 + sway(t, 1.4, 4, 2)]] : undefined} /></G>
          {b === 1 && <><G x={tall ? -222 : -560} y={tall ? -740 : -370} s={pop(bt, 0.4)}><Plate w={tall ? 370 : 330} h={120} c={C.white} hang={0}><Arrow dir={-90} x={tall ? -130 : -112} s={0.62} /><Words x={tall ? -74 : -56} y={19} size={tall ? 60 : 56} c={C.plumD}>Khaana</Words></Plate></G>
            <G x={tall ? 222 : 520} y={tall ? -740 : -370} s={pop(bt, 1.1)}><Plate w={tall ? 370 : 330} h={120} c={C.white} hang={0}><Arrow dir={90} x={tall ? 132 : 116} s={0.62} /><Words x={tall ? -150 : -142} y={19} size={tall ? 58 : 52} c={C.plumD}>Mandap</Words></Plate></G></>}
          {!tall && <><G x={-700} y={50} s={1.25}><Person {...folk[3]} look={1} r={[[46, -130], [66, -150]]} /></G><G x={-820} y={50} s={1.25}><Person {...folk[8]} look={1} /></G></>}
        </G>
        {b === 0 ? <Title n={n} c={C.white} lines={["Every big wedding", "does it too."]} tallLines={["Every big wedding", "does it too."]} size={72} y={140} ty={260} ts={94} /> : <Title n={n} c={C.white} lines={["One cousin", "at the gate."]} size={72} y={140} ty={260} ts={104} />}
      </g>
    );
  },
};

const study: Scene = {
  id: "seven", bg: C.white, steps: ["In one Bhopal hospital, about 7 in 10 relied on a person to find the way."],
  draw: (n) => {
    const { t, tall } = n;
    return (
      <g><Fill c={C.white} /><Lift n={n} floor="1" name="The board" /><Ground y={tall ? 1390 : 720} c={C.blueL} />
        {Array.from({ length: 10 }, (_, i) => { const col = tall ? i % 5 : i, row = tall ? Math.floor(i / 5) : 0, ask = i < 7, k = go(t, 0.3 + i * 0.09), up = ask ? pop(t, 1.4 + i * 0.16) : 0; return <G key={i} x={tall ? 110 + col * 170 : 146 + col * 145} y={tall ? 1000 + row * 390 : 720} s={tall ? 1.24 : 1.16} o={k}><Person {...(ask ? { ...folk[i], top: folk[i].top === C.white ? C.slateL : folk[i].top } : { top: C.grey, low: C.grey, hair: "short" as const, skin: C.shade })} look={0} mouth={ask ? "o" : "flat"} r={ask ? [[48, -134], [mix(38, 52, up), mix(-80, -200, up)]] : undefined} />{up > 0 && <G x={30} y={-250} s={up * 0.62}><Say w={100} h={90} c={C.red}><Pic k="question" c={C.white} s={0.72} /></Say></G>}</G>; })}
        <Title n={n} lines={["About 7 in 10 relied on", "a person to find the way."]} tallLines={["About 7 in 10", "relied on a person", "to find the way."]} size={78} y={180} ty={260} ts={88} />
        <Note n={n} y={810} ty={1500} tallLines={["336 first-time visitors to the outpatient", "department at Gandhi Medical College, Bhopal.", "Published June 2026. Not your hospital."]}>336 first-time visitors, outpatient department, Gandhi Medical College, Bhopal. Published June 2026. Not your hospital.</Note>
      </g>
    );
  },
};
export const partA = { cover, lakhs, feet, noArrow, board, wedding, study };
export { Crowd, folk, Skyline, Doc, Nurse, Wheel, clamp, smooth };
export type { Now };
