import { Arrow, Box, Button, C, Fill, G, Ground, Lift, Note, Pen, Say, Title, Words } from "../kit/sign";
import { Doc, Nurse, Person, Us } from "../kit/people";
import type { Look } from "../kit/people";
import { CARDS, CardArt, Cut, Phone, Pic } from "../kit/things";
import type { Icon } from "../kit/things";
import { ARROW, clamp, go, mix, poly, pop, smooth, sway } from "../kit/draw";
import { folk } from "./a";
import type { Scene } from "./types";
import { Logo } from "../kit/logo";
import { saath } from "../saath";

// ---------- 2. the floors
const loud = ["LAB", "X-RAY", "WARDS", "EYE", "DENTAL", "BONES", "DIALYSIS", "CT SCAN", "OPD", "KIDNEY", "LUNGS", "NERVES", "PHARMACY", "SKIN"];
const noise: Scene = {
  id: "noise", bg: C.warm2, steps: ["Every floor at once is only noise.", "One post. One floor."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1440 : 780, px = tall ? 450 : 800;
    return (
      <g><Fill c={b ? C.blueL : C.warm2} /><Lift n={n} floor="2" name="The floors" /><Ground y={g} c={b ? "#a9c6e6" : "#ec9f2c"} />
        {b === 0 && loud.map((w, i) => { const x = tall ? 160 + (i % 3) * 290 : 170 + (i % 7) * 212, y = tall ? 470 + Math.floor(i / 3) * 128 + (i % 3) * 24 : 280 + Math.floor(i / 7) * 130 + (i % 2) * 46, W = 40 + w.length * 27; return <G key={w} x={x} y={y} r={((i * 37) % 17) - 8 + sway(t, 0.9 + (i % 4) * 0.2, 2.4, i)} s={pop(t, 0.2 + i * 0.07)}><Box x={-W / 2} y={-40} w={W} h={80} r={12} c={[C.red, C.blue, C.plum, C.teal, C.white][i % 5]} /><Words y={15} size={42} a="middle" w={900} c={i % 5 === 4 ? C.ink : C.white}>{w}</Words></G>; })}
        {b === 0 && <G x={px} y={g + 50} s={tall ? 1.7 : 1.5}><Person {...folk[4]} mouth="o" l={[[-52, -150], [-26, -178]]} r={[[52, -150], [26, -178]]} /></G>}
        {b === 1 && <>
          <G x={tall ? 450 : 1010} y={g}><Box x={-230} y={-560} w={460} h={560} r={8} c={C.slate} /><Box x={-190} y={-440} w={380} h={440} c={C.warm} /><Box x={-190} y={-440} w={mix(190, 22, go(bt, 0.6, 1))} h={440} c={C.slateL} /><Box x={190 - mix(190, 22, go(bt, 0.6, 1))} y={-440} w={mix(190, 22, go(bt, 0.6, 1))} h={440} c={C.slateL} />
            <G y={-500}><Box x={-150} y={-38} w={300} h={76} r={10} c={C.ink} /><Arrow x={-104} dir={180} s={0.5} /><Words x={-60} y={19} size={52} c={C.warm2} w={900}>LAB</Words></G>
            <G y={-6} s={1.62} o={go(bt, 0.8)}><Doc glasses look={-1} l={[[-46, -120], [-70, -148 + sway(t, 1.6, 4)]]} /></G></G>
          <G x={tall ? 160 : 580} y={g + 40} s={tall ? 1.6 : 1.5}><Person {...folk[4]} look={1} r={[[46, -126], [66, -150]]} /></G>
        </>}
        {b === 0 ? <Title n={n} lines={["Every floor at once is only noise."]} tallLines={["Every floor at once", "is only noise."]} size={74} y={156} ty={250} ts={88} /> : <Title n={n} lines={["One post.", "One floor."]} size={108} y={300} ty={260} ts={118} />}
      </g>
    );
  },
};

const FL: [number, number, number, number][] = [[-354, 70, 0, 0], [180, 60, 0, 1], [-190, 34, 1, 0], [456, 66, 1, 1], [142, 66, 3, 1]];
const floors: Scene = {
  id: "floors", bg: C.jali, steps: ["Every floor has people like that.", "And every one of them knows something a family needs."],
  draw: (n) => {
    const { t, b, bt, tall } = n, s = tall ? 0.74 : 0.79, x = tall ? 450 : 1060, y = tall ? 1420 : 840, at = b ? 3 : clamp(smooth(t, 0.8, 4) * 3, 0, 3);
    return (
      <g><Fill c={b ? "#f6dfe6" : C.jali} /><Lift n={n} floor="2" name="The floors" /><Ground y={y} c={b ? "#dba4b8" : C.shade} />
        <G x={x} y={y} s={s}><Cut t={t} at={at} lit={(f) => (b ? 1 : clamp(at - f + 1))} />
          {b === 1 && FL.map(([dx, dy, f, side], i) => <G key={i} x={dx} y={-(f + 1) * 208 + dy} s={pop(bt, 0.4 + i * 0.22) * (tall ? 1.25 : 1.1)}><circle r={33} fill={C.warm2} /><path d={ARROW} fill={C.red} transform={`rotate(${side ? 90 : -90}) scale(.42)`} /></G>)}
        </G>
        {b === 0 ? <Title n={n} lines={["Every", "floor has", "people", "like that."]} tallLines={["Every floor has", "people like that."]} size={86} y={290} ty={260} ts={98} /> : <Title n={n} lines={["Each one", "knows", "something", "a family", "needs."]} tallLines={["Each one knows", "something a family", "needs."]} size={80} y={270} ty={240} ts={88} />}
        <Note n={n} y={888} ty={1600} tallLines={["A drawing, not a floor plan."]}>A drawing, not a floor plan.</Note>
      </g>
    );
  },
};

const pairs: { who: Look; line: string[]; place: string; dir: number; bg: string; pic: Icon }[] = [
  { who: { top: C.blueL, wear: "coat", hair: "bun", glasses: true, skin: C.s3 }, line: ["“Can I eat before", "the test? Just ask.”"], place: "Lab", dir: 180, bg: C.warm, pic: "lab" },
  { who: { top: C.leaf, wear: "shirt", hair: "short", tash: true, skin: C.s4 }, line: ["“Lost? Everyone is,", "the first time.”"], place: "Wards", dir: 0, bg: C.blueL, pic: "ward" },
  { who: { top: C.teal, wear: "scrubs", hair: "bun", skin: C.s2 }, line: ["“Bring a shawl.", "It’s a long sit.”"], place: "Dialysis", dir: 180, bg: C.rose, pic: "dialysis" },
];
function Pair({ i, a = 1, k = 1, t }: { i: number; a?: number; k?: number; t: number }) {
  const p = pairs[i];
  return <g><Box x={-200} y={-290} w={400} h={580} r={26} c={C.white} /><clipPath id={`pair${i}`}><path d="M-182 -272H182V96H-182Z" /></clipPath><g clipPath={`url(#pair${i})`}><Box x={-182} y={-272} w={364} h={368} c={p.bg} /><G y={300} s={2.05} o={a}><Person {...p.who} look={i === 1 ? 1 : 0} mouth="smile" r={[[48, -120], [40, -166 + sway(t, 1.8, 4, i)]]} /></G></g>
    <G y={154} o={a}><Words size={31} a="middle" w={800}>{p.line}</Words></G>
    <G y={246} s={k}><Box x={-182} y={-34} w={364} h={64} r={14} c={C.blue} /><Words x={-150} y={10} size={34} c={C.white}>{p.place}</Words><circle cx={146} cy={-2} r={25} fill={C.white} /><Arrow x={146} y={-2} dir={p.dir} s={0.34} /></G></g>;
}
const pair: Scene = {
  id: "pair", bg: C.plum, steps: ["One face brings them in.", "One arrow takes them further.", "Like this. Every time."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    return (
      <g><Fill c={C.plum} /><Lift n={n} floor="2" name="The floors" c={C.white} />
        {b < 2 && <G x={tall ? 450 : 1080} y={tall ? 960 : 480} s={(tall ? 1.72 : 1.32) * (b ? 1 : pop(t, 0.2, 0.7))}><Pair i={0} t={t} k={b ? pop(bt, 0.3) : 0} /></G>}
        {b === 2 && pairs.map((_, i) => <G key={i} x={tall ? [240, 660, 450][i] : 350 + i * 450} y={tall ? [700, 760, 1310][i] : 540} r={[-2, 1.5, tall ? 0 : -1][i]} s={(tall ? 0.96 : 1.02) * (i ? pop(bt, 0.15 + i * 0.2) : 1)}><Pair i={i} t={t} /></G>)}
        {b === 0 ? <Title n={n} c={C.white} lines={["One face", "brings", "them in."]} tallLines={["One face", "brings them in."]} size={112} y={350} ty={250} ts={112} /> : b === 1 ? <Title n={n} c={C.white} lines={["One arrow", "takes them", "further."]} tallLines={["One arrow takes", "them further."]} size={112} y={350} ty={250} ts={106} /> : <Title n={n} c={C.white} lines={["Like this. Every time."]} size={78} y={156} ty={250} ts={84} />}
        <Note n={n} c={C.white} y={b === 2 ? 884 : 850} ty={1650}>Samples by Saath. Your team confirms every word.</Note>
      </g>
    );
  },
};

// ---------- 3. five boards
const HEAD = [["At night,", "one arrow."], ["For Nani,", "the ramp."], ["Before a test,", "one answer."], ["For a long day,", "a small bag."], ["On the way", "home,", "four stops."]];
const GROUND = ["#3d2a5e", C.blueD, C.warm2, "#8cc8be", C.plumD], BACK = [C.night, "#7fb0e6", C.jali, "#e6f4f1", C.rose];
const five: Scene = {
  id: "five", bg: C.night, steps: HEAD.map((h) => h.join(" ")),
  draw: (n) => {
    const { t, b, bt, tall } = n, c = b === 0 ? C.white : C.ink;
    return (
      <g><Fill c={BACK[b]} /><Lift n={n} floor="3" name="Five we could draw" c={c} /><Ground y={tall ? 1440 : 760} c={GROUND[b]} />
        <G x={tall ? 500 : 1010} y={tall ? 960 : 474}><G y={(1 - go(bt, 0, 0.6)) * 120} o={go(bt, 0, 0.4)}><CardArt i={b} t={bt} s={tall ? 1.36 : 1.14} /></G></G>
        <G x={tall ? 76 : 1450} y={tall ? 960 : 474}><Box x={-50} y={-270} w={100} h={540} r={50} c={C.slate} />{CARDS.map((_, i) => <G key={i} y={204 - i * 102} s={0.86}><Button label={String(i + 1)} on={i === b} t={bt} /></G>)}</G>
        <Title n={n} c={c} lines={HEAD[b]} size={84} y={330} ty={260} ts={104} />
        <Note n={n} c={b === 0 || b === 1 || b === 4 ? C.white : C.ink} y={850} ty={1610} tallLines={["Samples by Saath.", "Your team confirms every word."]}>Samples by Saath. Your team confirms every word.</Note>
        <rect width={0} height={0} opacity={t * 0} />
      </g>
    );
  },
};

// ---------- 4. the rules
const never: Scene = {
  id: "never", bg: C.slateD, steps: ["Some buttons we never press. Even if you ask."],
  draw: (n) => {
    const { t, tall } = n, w = ["Best", "No. 1", "Guaranteed", "Patient’s face", "Before / after", "Star doctor"], cols = tall ? 2 : 2, W = tall ? 370 : 330, H = tall ? 230 : 176;
    return (
      <g><Fill c={C.slateD} /><Lift n={n} floor="4" name="The rules" c={C.white} />
        <G x={tall ? 450 : 1100} y={tall ? 900 : 490}><Box x={-W - 46} y={-H * 1.5 - 60} w={W * 2 + 92} h={H * 3 + 120} r={34} c={C.slateL} /><Box x={-W - 32} y={-H * 1.5 - 46} w={W * 2 + 64} h={H * 3 + 92} r={24} c="#c3c8d0" />
          {w.map((l, i) => { const x = (i % cols - 0.5) * (W + 8), y = (Math.floor(i / cols) - 1) * (H + 4), off = smooth(t, 1 + i * 0.35, 0.3); return <G key={l} x={x} y={y}><Box x={-W / 2 + 12} y={-H / 2 + 12} w={W - 24} h={H - 24} r={22} c={C.slate} /><Box x={-W / 2 + 20} y={-H / 2 + 18} w={W - 40} h={H - 40} r={18} c={off > 0.5 ? "#aeb4be" : C.warm} /><Words y={13} size={tall ? 42 : 38} a="middle" c={off > 0.5 ? C.ink : C.plumD}>{l}</Words>{off > 0 && <Pen d={`M${-W / 2 + 40} ${34}H${mix(-W / 2 + 40, W / 2 - 40, off)}`} w={11} c={C.red} />}</G>; })}
        </G>
        <Title n={n} c={C.white} lines={["Some", "buttons", "we never", "press."]} tallLines={["Some buttons", "we never press."]} size={104} y={280} ty={260} ts={108} />
        <Words x={tall ? 70 : 104} y={tall ? 1420 : 700} size={tall ? 46 : 38} w={600} c={C.warm} o={go(t, 3.2)}>Even if you ask.</Words>
      </g>
    );
  },
};

const docs: Look[] = [{ hair: "short", skin: C.s2 }, { hair: "bun", skin: C.s3, top: C.rose }, { hair: "grey", glasses: true, skin: C.s1 }, { hair: "scarf", skin: C.s3, top: C.tealL }, { hair: "short", tash: true, skin: C.s4 }];
const list: Scene = {
  id: "list", bg: C.night, steps: ["A spotlight leaves someone in the dark.", "So, one clear list. Every name the same size."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1370 : 780;
    return (
      <g><Fill c={b ? C.warm : C.night} /><Lift n={n} floor="4" name="The rules" c={b ? C.ink : C.white} /><Ground y={g} c={b ? C.warm2 : C.night2} />
        {b === 0 && <>
          <path d={tall ? "M450 -60L200 1430H700Z" : "M800 -60L590 840H1010Z"} fill={C.warm} opacity={0.24} /><ellipse cx={tall ? 450 : 800} cy={g + 46} rx={tall ? 250 : 210} ry={34} fill={C.warm} opacity={0.5} />
          {docs.map((d, i) => { const m = i === 2, x = tall ? [120, 270, 450, 630, 780][i] : 300 + i * 250; return <G key={i} x={x} y={g + 46 - (tall && !m ? 24 : 0)} s={(tall ? 1.24 : 1.55) * (m ? 1.1 : 1)}><Doc {...d} mouth={m ? "smile" : "flat"} look={m ? 0 : i < 2 ? 1 : -1} />{!m && <path d="M-60 -220H60V8H-60Z" fill={C.night} opacity={0.74} />}</G>; })}
        </>}
        {b === 1 && <G x={tall ? 450 : 1060} y={tall ? 880 : 470} s={tall ? 1.06 : 1}><Box x={-400} y={-300} w={800} h={600} r={20} c={C.ink} /><Box x={-384} y={-284} w={768} h={568} r={12} c="#2f2342" />
          <Words x={-350} y={-226} size={32} c={C.warm2}>Our doctors</Words><Words x={350} y={-226} size={24} w={600} a="end" c={C.slateL}>A to Z</Words>
          {docs.map((d, i) => <G key={i} y={-168 + i * 94} o={go(bt, 0.3 + i * 0.16)}><Pen d="M-350 -32H350" w={2} c={C.slate} /><circle cx={-314} cy={16} r={34} fill={C.blueL} /><clipPath id={`doc${i}`}><circle cx={-314} cy={16} r={34} /></clipPath><g clipPath={`url(#doc${i})`}><G x={-314} y={122} s={0.62}><Doc {...d} /></G></g>
            <Words x={-258} y={10} size={34} c={C.white}>Dr. ____________</Words><Words x={-258} y={42} size={21} w={600} c={C.slateL}>Qualification, registration number</Words><Words x={350} y={24} size={24} w={600} a="end" c={C.warm}>{["Mon, Wed", "Daily", "Tue, Fri", "Daily", "On call"][i]}</Words></G>)}
        </G>}
        {b === 0 ? <Title n={n} c={C.white} lines={["A spotlight leaves someone in the dark."]} tallLines={["A spotlight", "leaves someone", "in the dark."]} size={66} y={156} ty={240} ts={98} /> : <Title n={n} lines={["One list.", "Every name", "the same", "size."]} tallLines={["One list. Every", "name the same size."]} size={90} y={300} ty={250} ts={88} />}
        {b === 1 && <Note n={n} y={850} ty={1610} tallLines={["A sample. Your own details go in,", "after each doctor confirms."]}>A sample. Your own details go in, after each doctor confirms.</Note>}
      </g>
    );
  },
};

const hold: Scene = {
  id: "hold", bg: C.tealL, steps: ["The department checks the facts.", "The doors stay open until you say go."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1410 : 790, X = tall ? 370 : 1020;
    return (
      <g><Fill c={C.tealL} /><Lift n={n} floor="4" name="The rules" /><Ground y={g} c="#94cfc5" />
        <G x={X} y={g} s={tall ? 0.98 : 1}><Box x={-300} y={-640} w={600} h={640} r={8} c={C.slate} /><Box x={-250} y={-520} w={500} h={520} c={C.warm} />
          <G y={-268} s={0.72}><CardArt i={2} /></G>
          <Box x={-250} y={-520} w={36} h={520} c={C.slateL} /><Box x={214} y={-520} w={36} h={520} c={C.slateL} />
          <Box x={-170} y={-606} w={340} h={64} r={10} c={C.ink} /><Words y={-560} size={36} a="middle" c={C.warm2} w={900}>{b ? "WAITING FOR YOU" : "DOORS OPEN"}</Words>
          <G x={388} y={-330}><Box x={-60} y={-104} w={120} h={208} r={18} c={C.slateL} />{b === 1 ? <G s={1 + sway(bt, 1.4, 0.05)}><circle r={49} fill={C.red} opacity={0.3} /><circle r={42} fill={C.red} /><Words y={12} size={34} a="middle" c={C.white} w={900}>GO</Words></G> : <><circle r={42} fill={C.white} /><Words y={12} size={34} a="middle" c={C.slate} w={900}>GO</Words></>}</G>
        </G>
        {b === 0 && <><G x={X - (tall ? 250 : 240)} y={g + 50} s={tall ? 1.95 : 1.75}><Doc glasses hair="bun" look={1} r={[[48, -136], [78, -152 + sway(t, 1.1, 5)]]} /></G><G x={X - (tall ? 96 : 100)} y={g - (tall ? 252 : 232) + sway(t, 1.1, 8)} r={24}><path d="M-6 -70H8V-6L1 12L-6 -6Z" fill={C.red} /></G><G x={X + (tall ? 156 : 160)} y={g - (tall ? 432 : 440)} s={pop(t, 1.6)}><circle r={46} fill={C.leaf} /><Pen d="M-20 2L-6 18L22 -16" w={11} c={C.white} /></G></>}
        {b === 1 && <G x={X + (tall ? 445 : 500)} y={g + 50} s={tall ? 1.8 : 1.75}><Person top={C.plum} wear="shirt" low={C.ink} hair="grey" glasses skin={C.s3} look={-1} l={[[-44, -140], [-56, -198]]} /></G>}
        {b === 0 ? <Title n={n} lines={["The", "department", "checks", "the facts."]} tallLines={["The department", "checks the facts."]} size={88} y={300} ty={250} ts={98} /> : <Title n={n} lines={["The doors", "stay open", "until you", "say go."]} tallLines={["The doors stay open", "until you say go."]} size={92} y={300} ty={250} ts={88} />}
      </g>
    );
  },
};

// ---------- 5. the start
const month: Scene = {
  id: "month", bg: C.rose, steps: ["You set out to climb 100. We could see 48.", "So take the lift. Eight stops a month."],
  draw: (n) => {
    const { t, b, bt, tall } = n, N = 25, x0 = tall ? 20 : 60, x1 = tall ? 880 : 1540, yb = tall ? 1480 : 830, H = tall ? 760 : 520, dw = (x1 - x0) / N, dh = H / N, up = 12 * smooth(t, 0.4, 2.6), done = Math.round(up);
    const kinds: ("face" | "arrow" | "list")[] = ["arrow", "face", "arrow", "face", "arrow", "face", "arrow", "list"], kc = { face: C.warm2, arrow: C.blue, list: C.teal };
    return (
      <g><Fill c={b ? C.blueL : C.rose} /><Lift n={n} floor="5" name="The start" />
        {b === 0 && <>{Array.from({ length: N }, (_, i) => <Box key={i} x={x0 + i * dw} y={yb - (i + 1) * dh} w={dw + 1} h={(i + 1) * dh + 400} c={i < done ? C.plum : i % 2 ? "#e7b0c1" : "#e2a6b9"} />)}
          <G x={x0 + (up - 0.6) * dw + 4} y={yb - done * dh + (tall ? 104 : 88)} s={tall ? 1.4 : 1.2}><Person sit top={C.teal} low={C.teal} wear="scrubs" hair="cap" skin={C.s2} look={1} mouth="flat" l={[[-34, -112], [4, -84]]} r={[[40, -118], [18, -158]]} /></G>
          <G x={x0 + 11.6 * dw} y={yb - 12 * dh - (tall ? 270 : 240)} s={pop(t, 2.6)}><Say w={150} h={78} tail={1}><Words y={16} size={44} a="middle" c={C.plum} w={900}>48</Words></Say></G><Words x={x1 - 8} y={yb - H - 26} size={tall ? 60 : 52} a="end" c={C.plum} w={900} o={go(t, 1)}>100</Words></>}
        {b === 1 && <G x={tall ? 450 : 1080} y={tall ? 1500 : 850}>
          {(() => { const h = tall ? 132 : 88, at = clamp(smooth(bt, 0.6, 4) * 7, 0, 7); return <><Box x={-60} y={-h * 8 - 14} w={120} h={h * 8 + 14} c={C.ink} />{kinds.map((k, i) => <G key={i} y={-(i + 0.5) * h - 6} o={go(bt, 0.3 + i * 0.08)}><G x={i % 2 ? 230 : -230}><Box x={-150} y={-h * 0.4} w={300} h={h * 0.8} r={12} c={at >= i - 0.3 ? kc[k] : C.white} /><Words x={-54} y={11} size={tall ? 36 : 30} c={at >= i - 0.3 ? (k === "face" ? C.ink : C.white) : C.slate}>{k === "face" ? "One face" : k === "arrow" ? "One arrow" : "The list"}</Words><G x={-104} s={tall ? 0.6 : 0.5}>{k === "arrow" ? <Arrow dir={i % 4 ? 0 : 180} c={at >= i - 0.3 ? C.white : C.slate} s={0.9} /> : <Pic k={k === "face" ? "doctor" : "file"} c={at >= i - 0.3 ? (k === "face" ? C.plum : C.white) : C.slate} hole={kc[k]} />}</G></G></G>)}
            <G y={-at * h - 6}><Box x={-50} y={-h + 6} w={100} h={h - 10} r={4} c={C.warm} /><G y={-6} s={h / 235}><Us look={at % 2 > 1 ? 1 : -1} /></G></G></>; })()}
        </G>}
        {b === 0 ? <Title n={n} lines={["You set out to climb 100.", "We could see 48."]} tallLines={["You set out to", "climb 100.", "We could see 48."]} size={78} y={160} ty={240} ts={96} /> : <Title n={n} lines={["So take", "the lift.", "Eight stops", "a month."]} tallLines={["So take the lift.", "Eight stops a month."]} size={96} y={300} ty={240} ts={86} />}
        <Note n={n} at={b || tall ? 0.9 : 2.5} y={b ? 850 : 876} ty={b ? 1620 : 540} c={!tall && !b ? C.white : C.ink} tallLines={b ? ["Eight is our suggestion. You decide."] : ["Your daily series, as far as we scrolled.", "Please correct us."]}>{b ? "Eight is our suggestion. You decide." : "Your daily series, as far as we scrolled. Please correct us."}</Note>
      </g>
    );
  },
};

const doors: [Icon, string, string][] = [["lab", "Lab", C.warm], ["dialysis", "Dialysis", C.tealL], ["ward", "Wards", C.rose], ["home", "Going home", C.blueL]];
const begin: Scene = {
  id: "begin", bg: C.jali, steps: ["We start with one walk. From the gate to one door.", "Which door should we draw first?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1360 : 770, k = b ? 1 : smooth(t, 0.5, 4), x = tall ? mix(180, 560, k) : mix(330, 1080, k);
    return (
      <g><Fill c={b ? C.plum : C.jali} /><Lift n={n} floor="5" name="The start" c={b ? C.white : C.ink} />
        {b === 0 && <><Ground y={g} c={C.shade} />
          <path d={`M${tall ? 0 : 120} ${g + 40}H${mix(tall ? 60 : 160, tall ? 760 : 1360, k)}`} stroke={C.red} strokeWidth={20} />
          {k > 0.97 && <path d={ARROW} fill={C.red} transform={`translate(${tall ? 770 : 1370} ${g + 40}) rotate(90) scale(.62)`} />}
          <G x={tall ? 90 : 190} y={g}><Pen d="M-60 0V-300M60 0V-300" w={18} c={C.slate} /><Box x={-90} y={-330} w={180} h={62} r={8} c={C.plum} /><Words y={-286} size={34} a="middle" c={C.white}>Gate</Words></G>
          <G x={tall ? 770 : 1380} y={g}><Box x={-110} y={-400} w={220} h={400} c={C.blue} /><Box x={-92} y={-382} w={184} h={382} c={C.blueD} /><circle cx={-62} cy={-180} r={10} fill={C.warm} /><G y={-290}><circle r={48} fill={C.white} /><Pic k="question" s={0.7} c={C.red} /></G></G>
          <G x={x} y={g + 34} s={tall ? 1.5 : 1.55}><Us look={1} walk={k < 1 ? Math.sin(t * 6) * 0.8 : 0} /></G><G x={x - (tall ? 150 : 170)} y={g + 34} s={tall ? 1.5 : 1.55}><Person top={C.plum} wear="shirt" low={C.ink} hair="grey" glasses skin={C.s3} look={1} walk={k < 1 ? -Math.sin(t * 6) * 0.8 : 0}/></G>
        </>}
        {b === 1 && <>{doors.map(([p, w, c], i) => <G key={w} x={tall ? 245 + (i % 2) * 410 : 235 + i * 377} y={tall ? 780 + Math.floor(i / 2) * 440 : 660} s={pop(bt, 0.3 + i * 0.15) * (tall ? 1.05 : 1)}><Box x={-140} y={tall ? -200 : -330} w={280} h={tall ? 390 : 400} r={10} c={C.white} /><Box x={-122} y={tall ? -182 : -312} w={244} h={tall ? 354 : 364} c={c} /><G y={tall ? -70 : -180}><Pic k={p} s={1.35} c={C.plum} hole={c} /></G><Words y={tall ? 80 : -10} size={42} a="middle" c={C.plumD}>{w}</Words><circle cx={92} cy={tall ? 130 : 20} r={9} fill={C.plum} /></G>)}
          <G x={tall ? 70 : 100} y={tall ? 1480 : 780} o={go(bt, 1)}><Logo w={tall ? 190 : 160} light /></G><Words x={tall ? 830 : 1500} y={tall ? 1520 : 808} size={tall ? 32 : 28} a="end" w={600} c={C.white} o={go(bt, 1.1)}>{["WhatsApp " + saath.whatsappShown, saath.site.replace("https://", "").replace("/", "")]}</Words></>}
        {b === 0 ? <Title n={n} lines={["We start with one walk.", "From the gate to one door."]} tallLines={["We start with", "one walk. Gate", "to one door."]} size={80} y={170} ty={250} ts={104} /> : <Title n={n} c={C.white} lines={["Which door should we draw first?"]} tallLines={["Which door should", "we draw first?"]} size={78} y={180} ty={260} ts={96} />}
      </g>
    );
  },
};
export const partB = { noise, floors, pair, five, never, list, hold, month, begin };
void Nurse; void Phone; void poly;
