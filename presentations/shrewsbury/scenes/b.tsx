import { C, Cross, Felt, G, HAND, Pen, Rope, SANS, Thread, Words } from "../kit/thread";
import { Head, Person } from "../kit/people";
import { Flower, Glow, Hall, Moon, Patch, Phone, Play, Say, Stars, Trunk } from "../kit/things";
import { blob, box, clamp, cut, disc, go, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Base, Note, Title, ground } from "./parts";

// ---------- the questions nobody asks at the desk
const Plate = () => <><path d={disc(0, 14, 74, 16)} fill="#080d22" opacity={0.2} /><Felt d={disc(0, 0, 74, 60)} c={C.white} h="" e={C.sky} sh={4} /><circle r={0} /><Felt d={disc(-24, -8, 24, 20)} c={C.gold} sh={2} /><Felt d={disc(26, -14, 20, 17)} c={C.leaf2} sh={2} /><Felt d={disc(12, 24, 30, 17)} c={C.linen2} sh={2} /></>;
const Thermo = () => <G r={28}><Felt d={box(-13, -72, 26, 112, 13, 0.6)} c={C.white} h="" e={C.sky} /><Felt d={disc(0, 50, 25)} c={C.madder} h="" sh={3} /><Pen d="M0 44V-20" c={C.madder} w={10} />{[-52, -34, -16, 2].map((y) => <Pen key={y} d={`M20 ${y}h12`} c={C.white} w={4} />)}</G>;
const Handset = () => <><Felt d={box(-34, -66, 68, 132, 13, 0.6)} c={C.ink} h="" e={C.gold} /><rect x={-25} y={-52} width={50} height={96} rx={5} fill={C.pale} /><Pen d="M-12 -8q12 10 24 0" c={C.ink} w={4} /><circle cx={-10} cy={-24} r={3.4} fill={C.ink} /><circle cx={10} cy={-24} r={3.4} fill={C.ink} /></>;
const Pals = () => <><G x={-40} y={20} s={1.02}><Head hair="curl" skin={C.skin2} look={1} /></G><G x={42} y={24} s={1}><Head hair="plait" skin={C.skin3} look={-1} mouth="flat" /></G></>;
const Heart = () => <><Felt d={blob([[0, 58], [-58, 6], [-56, -38], [-26, -52], [0, -28], [26, -52], [56, -38], [58, 6]], 0.8)} c={C.madder} h="sb" /><Pen d="M-6 -20L10 0L-10 14L6 36" c={C.white} w={5} /></>;
const ASK: [string, string[], React.ReactNode, string][] = [["moon", ["Who is awake", "at 2 AM?"], <G key="i" s={0.9}><Moon /></G>, C.indigo], ["plate", ["What if he", "doesn’t eat?"], <Plate key="i" />, C.madder], ["ill", ["Who sits with her", "when she is ill?"], <Thermo key="i" />, C.leaf], ["fine", ["He says he’s fine.", "Is he?"], <Handset key="i" />, "#6b4a78"], ["pals", ["Has she found", "a friend yet?"], <Pals key="i" />, C.gold2], ["need", ["Does he still", "need me?"], <Heart key="i" />, C.blue]];
const patches: Scene = {
  id: "patches", bg: C.linen2, steps: ["Some worries never reach your office.", "We would find them, and answer them one by one."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cols = tall ? 2 : 3, w = tall ? 392 : 436, h = tall ? 330 : 282;
    return (
      <Base n={n} fill={C.linen2} light>
        {ASK.map(([k, q, icon, c], i) => {
          const x = tall ? 246 + (i % 2) * 408 : 342 + (i % cols) * 458, y = (tall ? 620 : 366) + Math.floor(i / cols) * (h + 20), f = b ? clamp((bt - 0.4 - i * 0.28) / 0.6) : 0, front = f < 0.5, dark = c !== C.gold2;
          return <G key={k} x={x} y={y} s={pop(t, 0.3 + i * 0.13)} sx={Math.max(0.03, Math.abs(Math.cos(f * Math.PI)))} sy={1}>
            <Patch w={w} h={h} c={front ? c : C.white} e={front ? C.white : c} hatch={i % 2 ? "sb" : "sa"} />
            {front ? <G s={tall ? 1.25 : 1.12} r={sway(t, 4, 3, i)}>{icon}</G> : <><Words x={0} y={0} size={tall ? 39 : 42} a="middle" c={C.night} lh={1.24}>{q}</Words><G x={w / 2 - 50} y={-h / 2 + 46} s={0.4}>{icon}</G></>}
            {void dark}
          </G>;
        })}
        {b === 0 ? <Title n={n} c={C.night} y={126} size={64} ts={72} ty={270} lines={["Some worries never reach your office."]} tl={["Some worries never", "reach your office."]} /> : <Title n={n} c={C.night} y={126} size={64} ts={72} ty={270} lines={["We would answer them, one by one."]} tl={["We would answer", "them, one by one."]} />}
        {b === 1 && <Note n={n} c={C.night} at={2.6} y={868} x={124} ty={1650} tl={["Our guesses, until your parents tell us.", "Asking them is where we would begin."]}>Our guesses, until your parents tell us. Asking them is where we would begin.</Note>}
      </Base>
    );
  },
};

// ---------- bedtime
const bedQ = blob([[-150, 0], [-146, -46], [-90, -66], [20, -58], [120, -64], [196, -48], [206, 0], [206, 34], [-150, 34]], 1.2);
const Bed = ({ c, look, awake, t }: { c: string; look: { skin: string; hair: "curl" | "crop" | "bob" }; awake?: boolean; t: number }) => <><Felt d={box(-226, -128, 26, 200, 9, 1)} c={C.bark} h="sv" /><Felt d={box(196, -58, 24, 130, 9, 1)} c={C.bark} h="sv" /><Felt d={box(-210, -8, 420, 46, 8, 1)} c={C.linen} h="sh" sh={3} /><Felt d={blob([[-206, -6], [-202, -40], [-150, -52], [-100, -40], [-100, -6], [-150, 0]], 0.8)} c={C.white} sh={2} /><G x={-152} y={-56 + (awake ? 0 : sway(t, 4.4, 1.6))} r={awake ? -58 : -76} s={0.96}><Head {...look} eyes={awake ? "open" : "closed"} mouth={awake ? "flat" : "small"} /></G><Felt d={bedQ} c={c} h="sb" /><Pen d="M-126 -30H186M-130 4H190" c="#fff" w={3} o={0.4} /><Felt d={box(-218, 24, 436, 26, 6, 1)} c={C.bark} h="sh" /></>;
const bedtime: Scene = {
  id: "bedtime", bg: C.deep, steps: ["The hardest hour is often bedtime.", "First, someone says: of course you miss home.", "Then, let a parent meet that someone."],
  draw: (n) => {
    const { t, b, bt, tall } = n, fl = tall ? 1330 : 772, door = tall ? 730 : 1410, me = tall ? { x: 330, y: 1290, s: 1.25 } : { x: 480, y: 738, s: 1.28 };
    return (
      <Base n={n} fill={b === 2 ? "#2d3f7c" : C.deep}>
        {b < 2 && <>
          <path d={`M-2600 ${fl}H4400V4600H-2600Z`} fill="#5b3a34" /><path d={`M-2600 ${fl}H4400V4600H-2600Z`} fill="url(#sh)" />
          {b === 0 && <G x={tall ? 640 : 1400} y={tall ? 640 : 330} s={tall ? 1 : 0.9}><Felt d={cut([[-120, 120], [-120, -60], [-70, -130], [0, -154], [70, -130], [120, -60], [120, 120]], 10)} c="#1b2c66" e={C.gold} /><G x={26} y={-46} s={0.8}><Moon /></G><Pen d="M0 -150V118M-118 -6H118" c={C.bark} w={8} />{[[-70, 50], [-50, -70], [70, 66]].map(([x, y], i) => <Pen key={i} d={`M${x - 6} ${y}h12M${x} ${y - 6}v12`} c="#f6ecd0" w={2.4} o={0.7} />)}</G>}
          
          {tall && b === 0 && <G x={600} y={1000} s={0.9}><Bed c={C.madder} look={{ skin: C.skin3, hair: "crop" }} t={t} /></G>}
          {b === 1 && <><G x={door} y={fl - 230} o={go(bt, 0.1, 1.2)}><Glow id="care" r={tall ? 520 : 560} /></G><G x={door} y={fl} s={tall ? 1.14 : 1}>
            <Felt d={cut([[-126, 0], [-126, -488], [126, -488], [126, 0]], 6)} c={C.bark} h="sv" /><rect x={-106} y={-470} width={212} height={470} fill="#f0cf8d" /><rect x={-106} y={-60} width={212} height={60} fill="#b98a5b" />
            <G x={mix(80, 0, go(bt, 0.2, 1.1))} y={-6} s={1.16} o={go(bt, 0.1, 0.5)}><Person wear="cardigan" low="#454b63" hair="bun" skin={C.skin3} look={-1} l={[[-78, -150], [-104, -196 + sway(t, 2.4, 7)]]} r={[[62, -160], [44, -108]]} /></G>
            <Felt d={cut([[106, 0], [106, -470], [186, -500], [186, 34]], 5)} c="#7a5238" h="sv" /><circle cx={170} cy={-232} r={8} fill={C.gold} /></G></>}
          {!tall && <G x={1070} y={738} s={1.16}><Bed c={C.madder} look={{ skin: C.skin3, hair: "crop" }} t={t} /></G>}
          <G {...me}><Bed c={C.blue} look={{ skin: C.skin1, hair: "curl" }} awake t={t} /></G>
          {b === 0 && <G x={tall ? 250 : 330} y={tall ? 960 : 420} s={pop(t, 1.3)} r={sway(t, 6, 1.5)}><Patch w={210} h={150} c={C.white} e={C.gold2} r={50} hatch="sh" /><G y={48} s={0.36}><Felt d={cut([[-140, 0], [-140, -150], [0, -250], [140, -150], [140, 0]], 6)} c={C.rose} e={C.madder} sh={0} /><Felt d={box(-32, -96, 64, 96, 4)} c={C.bark} sh={0} /><Felt d={box(-110, -140, 56, 50, 4)} c="#ffe39a" sh={0} h="" /><Felt d={box(54, -140, 56, 50, 4)} c="#ffe39a" sh={0} h="" /></G><circle cx={4} cy={98} r={11} fill={C.white} /><circle cx={10} cy={126} r={7} fill={C.white} /></G>}
          {b === 1 && <G x={tall ? 420 : 1010} y={tall ? 560 : 340} s={pop(bt, 0.9)}><Say w={tall ? 640 : 500} h={180} tail="right"><Words x={0} y={-8} size={tall ? 48 : 44} a="middle" c={C.night} lh={1.3}>{["“Of course", "you miss home.”"]}</Words></Say></G>}
        </>}
        {b === 2 && <><G x={tall ? 450 : 1130} y={tall ? 1000 : 466} s={(tall ? 1.18 : 1.08) * mix(0.9, 1, go(bt, 0.1))} r={tall ? 0 : 2}><Phone id="film" w={400} h={720} bg="#46305a">
            <G y={-60}><Glow id="film" r={330} /></G><G x={0} y={330} s={1.5}><Person wear="cardigan" low="#454b63" hair="bun" skin={C.skin3} mouth={bt % 1.2 < 0.6 && bt < 900 ? "smile" : "big"} l={[[-60, -170], [-20, -140]]} r={[[60, -170], [24, -140]]} /><G x={2} y={-134} s={0.8}><Felt d={cut([[-24, -30], [24, -30], [18, 8], [-18, 8]], 6, 0.6)} c={C.madder} sh={2} /></G></G>
            <rect x={-200} y={196} width={400} height={170} fill={C.night} fillOpacity={0.86} /><Words x={0} y={246} size={32} a="middle" lh={1.25}>{["Who is awake", "at 2 AM? She is."]}</Words><Cross text="FROM WITHIN" x={0} y={-318} s={4.6} c={C.gold} /></Phone><G x={150} y={-250}><Play r={34} /></G></G>
          <Note n={n} y={520} x={114} ty={1560} at={1.4} o={0.9} tl={["A sample by Saath. We film the grown-up,", "never a child at bedtime."]}>{["A sample by Saath.", "We film the grown-up,", "never a child at bedtime."]}</Note></>}
        {b === 0 && <Title n={n} lines={["The hardest hour is often bedtime."]} tl={["The hardest hour", "is often bedtime."]} size={66} y={140} ts={76} ty={240} />}
        {b === 1 && <Title n={n} lines={["First, someone", "says it’s normal."]} tl={["First, someone", "says it’s normal."]} size={66} y={140} ts={76} ty={240} />}{b === 1 && <Note n={n} at={2} y={866} ty={1550} x={112} o={0.85}>Your Houseparents live in. Let a parent meet one.</Note>}
        {b === 2 && <Title n={n} lines={["Then, let a", "parent meet", "that someone."]} tl={["Then, let a parent", "meet that someone."]} size={78} y={250} ts={74} ty={240} />}
      </Base>
    );
  },
};

// ---------- words at the gate
const gate: Scene = {
  id: "gate", bg: "#d9a86a", steps: ["Kind words can make goodbye harder.", "A small change. A softer goodbye."],
  draw: (n) => {
    const { b, bt, tall } = n, y = tall ? 1450 : 800, m = tall ? 250 : 610, k = tall ? 640 : 980;
    return (
      <Base n={n} fill={b ? "#8fae86" : "#dba877"} light>
        <path d={ground(y - 40, 40)} fill={b ? "#6f9267" : "#c08254"} /><path d={ground(y - 40, 40)} fill="url(#sb)" />
        <G x={tall ? 450 : 1290} y={y - 34} s={tall ? 0.8 : 0.86}><Hall /></G>
        <G x={m} y={y + (tall ? 40 : 76)} s={tall ? 1.36 : 1.3}><Person wear="sari" hair="bun" bindi look={1} tilt={b ? 3 : 0} eyes={b ? "open" : "down"} mouth={b ? "smile" : "flat"} r={[[74, -196], [mix(108, 116, b), -176]]} l={[[-54, -172], [-40, -124]]} /></G>
        <G x={k} y={y + (tall ? 44 : 70)} s={tall ? 1.16 : 1.1}><Person wear="blazer" hair="curl" head={1.2} look={-1} mouth={b ? "smile" : "flat"} eyes={b ? "open" : "down"} l={[[-60, -186], [-80, -166]]} r={[[54, -172], [58, -122]]} /></G>
        <G x={k + (tall ? 130 : 160)} y={y + 6} s={0.44}><Trunk /></G>
        {b === 0 ? <G x={tall ? 450 : 540} y={tall ? 720 : 292} s={pop(bt, 0.8)}><Say w={tall ? 760 : 700} h={tall ? 220 : 170} tail="left" c={C.white}><Words x={0} y={-6} size={tall ? 46 : 42} a="middle" c={C.madder} lh={1.3}>{["“If you don’t like it,", "I’ll bring you home.”"]}</Words></Say></G>
          : <G x={tall ? 450 : 560} y={tall ? 720 : 292} s={pop(bt, 0.6)}><Say w={tall ? 760 : 740} h={tall ? 220 : 170} tail="left" c={C.gold}><Words x={0} y={-6} size={tall ? 46 : 42} a="middle" c={C.night} lh={1.3}>{["“It may feel hard at first.", "I’ll write on Sunday.”"]}</Words></Say></G>}
        {b === 0 ? <Title n={n} c={C.night} lines={["Kind words can make goodbye harder."]} tl={["Kind words can make", "goodbye harder."]} size={62} y={140} ts={70} ty={250} /> : <Title n={n} c={C.night} lines={["A small change. A softer goodbye."]} tl={["A small change.", "A softer goodbye."]} size={62} y={140} ts={76} ty={250} />}
        {b === 1 && <Note n={n} c={C.night} o={0.85} at={1.6} x={112} y={786} ty={1650} tl="A sample note. Your House staff have the last word.">{["A sample note for parents.", "Your House staff", "have the last word."]}</Note>}
      </Base>
    );
  },
};

// ---------- a line in the margin
const sheetD = box(-300, -330, 600, 660, 6, 1.6), scribble = (y: number, w: number) => `M-230 ${y}q14 -12 28 0t28 0t28 0H${-146 + w}`;
const steps: P[] = [[0, 0], [0, -90], [170, -90], [170, -190], [340, -190], [340, -300], [520, -300]];
const note: Scene = {
  id: "note", bg: "#7d4766", steps: ["A page full of red says: stop.", "One line can say: I know you can.", "He began with Ds and Cs. Now he is your top academic pupil."],
  draw: (n) => {
    const { t, b, bt, tall } = n, S = tall ? { x: 450, y: 980, s: 1.12 } : { x: 1080, y: 470, s: 1.12 };
    return (
      <Base n={n} fill={["#7d4766", "#2f5a66", C.night][b]}>
        {b < 2 && <G {...S} r={sway(t, 8, 0.6) + (b ? -1 : 2)}><Felt d={sheetD} c={C.white} h="" e={C.sky} sh={12} />{Array.from({ length: 8 }, (_, i) => <Pen key={i} d={scribble(-236 + i * 58, [330, 300, 340, 260, 320, 340, 290, 210][i])} c="#6b7ab0" w={6} o={0.55} />)}
          {b === 0 && [[-230, -236, 110], [40, -178, 120], [-160, -120, 150], [-20, -62, 160], [-230, -4, 180], [30, 54, 130], [-130, 112, 170]].map(([x, y, w], i) => <Thread key={i} pts={[[x, y], [x + w * 0.5, y + 7], [x + w, y - 5]]} c={C.madder} w={8} len={20} gap={9} k={go(bt, 0.4 + i * 0.16, 0.4)} />)}
          {b === 0 && <G x={214} y={-258} s={pop(bt, 1.8)} r={8}><Felt d={disc(0, 0, 58)} c={C.white} h="" e={C.madder} w={5} sh={0} /><Cross text="D" x={0} y={-31} s={9} c={C.madder} /></G>}
          {b === 1 && <G y={262} o={go(bt, 0.5)}><Felt d={box(-268, -62, 536, 116, 12)} c={C.gold} h="sh" e={C.gold2} /><Words x={0} y={-12} size={33} a="middle" font={HAND} w={700} c={C.night} lh={1.25}>{["I’m asking for more because", "I know you can reach it."]}</Words></G>}</G>}
        {b === 2 && <><Stars w={tall ? 900 : 2600} n={26} h={tall ? 1500 : 800} clear={tall ? 480 : 560} /><G x={tall ? 170 : 760} y={tall ? 1420 : 780} s={tall ? 1.1 : 1.25}>
            <Felt d={cut([...steps, [520, 40], [0, 40]], 5, 1)} c="#3a57a8" h="sh" e={C.gold} />
            {[["D", 85, -76], ["C", 255, -176]].map(([ch, x, y], i) => <Cross key={i} text={ch as string} x={x as number} y={(y as number) + 28} s={8} c={C.sky} k={go(bt, 0.4 + i * 0.5)} />)}
            <G x={mix(60, 430, smooth(bt, 0.6, 2.8))} y={bt > 3 ? -302 : [-92, -192, -302][Math.min(2, Math.floor(smooth(bt, 0.6, 2.8) * 2.99))]} s={0.66}><Person wear="blazer" top="#4d6bbd" hair="crop" head={1.1} mouth="big" r={bt > 3 ? [[62, -240], [66, -300]] : undefined} /></G>
            <G x={492} y={-540} s={0.8 * pop(bt, 3.1)} r={sway(t, 4, 4)}><Flower c={C.gold} mid={C.madder} n={8} /></G></G></>}
        {b === 0 && <Title n={n} lines={["A page full", "of red says:", "stop."]} tl={["A page full of red", "says: stop."]} size={82} y={260} ts={76} ty={250} />}
        {b === 1 && <Title n={n} lines={["One line can", "say: I know", "you can."]} tl={["One line can say:", "I know you can."]} size={82} y={260} ts={76} ty={250} />}
        {b === 2 && <><Title n={n} lines={["He began with", "Ds and Cs.", "Now he is your", "top academic", "pupil."]} tl={["He began with Ds and", "Cs. Now he is your", "top academic pupil."]} size={66} y={230} ts={66} ty={240} /><Note n={n} c={C.gold} o={1} x={114} y={650} ty={1570} at={2} tl={["He thanked his teachers in your newsletter.", "Their side of the story would be the next film."]}>{["He thanked his teachers in", "your newsletter. Their side of", "it would be the next film."]}</Note></>}
        {b === 1 && <Note n={n} x={114} y={560} ty={1560} at={1.4}>High hopes, and trust, in one line.</Note>}
      </Base>
    );
  },
};

// ---------- eleven is not seventeen
const TEAL = "#1d6a63";
const Camera = () => <><Rope d="M0 0L-44 150M0 0L44 150M0 0V150" c={C.ink} w={7} /><Felt d={box(-44, -70, 88, 64, 10, 0.8)} c={C.ink} h="" e={C.gold} /><circle cx={0} cy={-38} r={20} fill={C.sky} /><circle cx={0} cy={-38} r={20} fill="none" stroke={C.white} strokeWidth={4} /></>;
const ask: Scene = {
  id: "ask", bg: C.blue, steps: ["At eleven, he wants a hand.", "At seventeen, he wants a say.", "So before we film him, we ask him too."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1440 : 800, cx = tall ? 450 : 800, s = tall ? 1.36 : 1.42, grow = b === 0 ? 0 : b === 1 ? smooth(bt, 0.3, 1.3) : 1;
    const g = tall ? mix(76, 185, grow) : mix(80, 250, grow), kid = mix(0.72, 1, grow);
    return (
      <Base n={n} fill={["#4f74a8", "#3f6a6a", "#6b4a78"][b]}>
        <path d={ground(y - 30, 30)} fill={["#3c5c8b", "#315656", "#543a60"][b]} /><path d={ground(y - 30, 30)} fill="url(#sa)" />
        {b < 2 && <><G x={cx - g} y={y} s={s}><Person wear="cardigan" top={C.madder} low={C.linen2} hair="grey" skin={C.skin2} tash look={1} l={[[-54, -174], [-44, -126]]} r={b === 0 ? [[56, -170], [68, -128]] : [[58, -176], [50, -130]]} /></G>
          <G x={cx + g} y={y} s={s * kid}><Person wear="blazer" hair="curl" head={mix(1.28, 1.02, grow)} look={-1} mouth={b === 1 && bt > 1.6 ? "big" : "smile"} l={b === 0 ? [[-54, -176], [-60 - 6, -166]] : [[-66, -196], [-86, -232 + sway(t, 1.8, 6)]]} r={[[54, -174], [46, -128]]} /></G>
          {b === 0 && <G x={cx + (tall ? 300 : 420)} y={y - (tall ? 420 : 380)} s={pop(t, 0.8)}><Cross text="11" x={0} y={-60} s={20} c={C.gold} /></G>}
          {b === 1 && <><G x={cx + (tall ? 0 : 480)} y={y - (tall ? 660 : 420)} s={pop(bt, 1)}><Cross text="17" x={0} y={-60} s={20} c={C.gold} /></G><G x={cx - g + (tall ? 20 : 0)} y={y - 330 * s - 66} s={pop(bt, 1.6)}><Say w={440} h={104} tail="down"><Words x={0} y={14} size={tall ? 38 : 40} a="middle" c={C.night}>What do you think?</Words></Say></G></>}</>}
        {b === 2 && <><G x={tall ? 200 : 480} y={y} s={s * 0.95}><Person wear="kurta" top={TEAL} trim={C.white} low={C.linen2} hair="bob" skin={C.skin3} look={1} r={[[64, -190], [88, -224]]} /></G><G x={tall ? 420 : 720} y={y - 200} s={tall ? 1.3 : 1.35}><Camera /></G><G x={tall ? 690 : 1130} y={y} s={s * 0.98}><Person wear="blazer" hair="curl" look={-1} mouth="big" l={[[-64, -184], [-84, -216]]} /></G>
          <G x={tall ? 330 : 470} y={tall ? 640 : 262} s={pop(bt, 0.6)}><Say w={tall ? 480 : 440} h={104} tail="left"><Words x={0} y={14} size={40} a="middle" c={C.night}>May we show this?</Words></Say></G><G x={tall ? 560 : 1130} y={tall ? 830 : 262} s={pop(bt, 1.6)}><Say w={tall ? 590 : 560} h={104} tail={tall ? "right" : "down"} c={C.gold}><Words x={0} y={14} size={40} a="middle" c={C.night}>Yes. Not the singing part.</Words></Say></G></>}
        {b === 0 && <Title n={n} lines={["At eleven, he wants a hand."]} tl={["At eleven,", "he wants a hand."]} size={70} y={140} ts={80} ty={250} />}
        {b === 1 && <Title n={n} lines={["At seventeen, he wants a say."]} tl={["At seventeen,", "he wants a say."]} size={70} y={140} ts={80} ty={250} />}
        {b === 2 && <Title n={n} lines={["So we ask him too, not only his parents."]} tl={["So we ask him too,", "not only his parents."]} size={60} y={130} ts={72} ty={250} />}
      </Base>
    );
  },
};

// ---------- six fine words
const V: [string, string[]][] = [["WISDOM", ["She asked why.", "Then asked again."]], ["KINDNESS", ["He kept a seat", "for the new boy."]], ["COURAGE", ["Her voice shook.", "She sang on."]], ["INTEGRITY", ["Nobody saw.", "He gave it back."]], ["SELF-MASTERY", ["He lost. He shook", "hands first."]], ["SPIRIT", ["An empty nest.", "Now a flower basket."]]];
const VC = [C.indigo, C.madder, C.leaf, "#6b4a78", C.gold2, C.blue];
const virtues: Scene = {
  id: "virtues", bg: "#e6cfa0", steps: ["Six fine words.", "“Our ethos is not found in fine words but in the thousands of small decisions.”", "So show the small decisions."],
  draw: (n) => {
    const { t, b, bt, tall } = n, bw = tall ? 800 : 1180, bh = tall ? 1080 : 600, by = tall ? 960 : 520, bx = tall ? 450 : 800;
    return (
      <Base n={n} fill={b === 1 ? C.night : "#e2c893"} light={b !== 1}>
        {b === 0 && <G x={bx} y={by}><Patch w={bw} h={bh} c={C.linen} e={C.gold2} hatch="" sh={12} />
          <Pen d={Array.from({ length: Math.floor((bw - 70) / 40) }, (_, i) => `M${-bw / 2 + 40 + i * 40} ${-bh / 2 + 44}l20 -20l20 20M${-bw / 2 + 40 + i * 40} ${bh / 2 - 24}l20 -20l20 20`).join("")} c={C.madder} w={4.4} />
          {[-1, 1].map((s) => <G key={s} x={s * (bw / 2 - 92)} y={bh / 2 - 108} s={0.7}><Flower c={C.madder} /></G>)}{[-1, 1].map((s) => <G key={s} x={s * (bw / 2 - 92)} y={-bh / 2 + 116} s={0.7}><Flower c={C.blue} /></G>)}
          {V.map(([w], i) => { const c = tall ? 0 : i % 2 ? 235 : -235, y = tall ? -400 + i * 140 : -160 + Math.floor(i / 2) * 130; return <Cross key={w} text={w} x={c} y={y} s={tall ? 8.6 : w.length > 9 ? 6.2 : 7.4} c={VC[i]} k={clamp((t - 0.6 - i * 0.35) / 1.1)} />; })}</G>}
        {b === 1 && <><Words x={tall ? 450 : 800} y={tall ? 560 : 270} size={tall ? 66 : 68} a="middle" lh={1.26} o={go(bt, 0.2)}>{tall ? ["“Our ethos is not", "found in fine words", "but in the thousands", "of small decisions", "made across our", "community.”"] : ["“Our ethos is not found in", "fine words but in the thousands", "of small decisions made", "across our community.”"]}</Words>
          <Thread pts={tall ? [[150, 1060], [450, 1090], [750, 1060]] : [[420, 640], [800, 664], [1180, 640]]} k={go(bt, 1, 1.6)} c={C.gold} w={7} needle /><Words x={tall ? 450 : 800} y={tall ? 1180 : 736} size={tall ? 32 : 28} a="middle" w={500} font={SANS} c={C.gold} o={go(bt, 1.8)}>{tall ? ["Your Headmaster,", "in the September newsletter"] : "Your Headmaster, in the September newsletter"}</Words></>}
        {b === 2 && V.map(([w, m], i) => { const pw = tall ? 396 : 436, ph = tall ? 300 : 262, x = tall ? 244 + (i % 2) * 412 : 342 + (i % 3) * 458, y = (tall ? 590 : 372) + Math.floor(i / (tall ? 2 : 3)) * (ph + 24); return <G key={w} x={x} y={y} s={pop(bt, 0.3 + i * 0.32)}><Patch w={pw} h={ph} c={C.white} e={VC[i]} hatch="sh" /><Cross text={w} x={0} y={-ph / 2 + 34} s={4.8} c={VC[i]} /><Words x={0} y={i === 5 && !tall ? 24 : 26} size={tall ? 35 : 38} a="middle" c={C.night} lh={1.28}>{m}</Words></G>; })}
        {b === 0 && <Title n={n} c={C.night} lines={["Six fine words."]} size={72} y={140} ts={86} ty={260} />}
        {b === 2 && <><Title n={n} c={C.night} lines={["So show the small decisions."]} tl={["So show the", "small decisions."]} size={68} y={140} ts={80} ty={240} /><Note n={n} c={C.night} at={2.8} x={124} y={866} ty={1650}>Five are samples by Saath. The nest is true.</Note></>}
      </Base>
    );
  },
};
export const partB = { patches, bedtime, gate, note, ask, virtues };
