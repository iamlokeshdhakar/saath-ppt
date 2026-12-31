import { C, Fill, Flat, G, HAND, HIND, Ink, Note, Pen, Rosette, Stamp, TYPE, Title, Typed, Words } from "../kit/print";
import { Doctor, Hand, Person, Us } from "../kit/people";
import { BookCover, Page, Phone } from "../kit/things";
import { box, clamp, disc, go, mix, pop, smooth, sway } from "../kit/draw";
import type { Scene } from "./types";
import { Floor, Street } from "./a";
import { Logo } from "../kit/logo";
import { saath } from "../saath";

// ---------- 8. four pages, and her red pen
const Scribble = ({ d, k, w = 5 }: { d: string; k: number; w?: number }) => k > 0 ? <path d={d} fill="none" stroke={C.red} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="900" strokeDashoffset={900 * (1 - k)} /> : null;
const pages: Scene = {
  id: "pages", bg: C.mint, steps: ["A small habit on every page.", "And you correct every word."],
  draw: (n) => {
    const { t, b, bt, tall } = n, spot = tall ? [[245, 660], [655, 660], [245, 1190], [655, 1190]] : [[245, 520], [615, 520], [985, 520], [1355, 520]], s = tall ? 1.18 : 1.1;
    return (
      <g><Fill c={b ? C.cream : C.mint} /><G x={tall ? 450 : 800} y={tall ? 920 : 520}><Rosette t={t} c={b ? C.rose : C.leaf} o={0.45} s={tall ? 2 : 2.3} /></G>
        {spot.map(([x, y], i) => <G key={i} x={x} y={y + sway(t, 5, 3, i) + (1 - go(t, 0.3 + i * 0.35)) * 700} r={[-1.6, 1.2, -1, 1.8][i]} s={s}><Page i={i} t={t} />
          {b === 1 && i === 0 && <><Scribble d="M-128 -22Q-60 -50 30 -40" k={0} /><Scribble d="M-132 114Q0 120 134 111" k={go(bt, 0.6, 1)} /><Words x={-10} y={-150} size={24} font={HAND} w={700} c={C.red} a="middle" o={go(bt, 1.3)}>add: reapply outdoors</Words></>}
          {b === 1 && i === 2 && <><Scribble d="M-96 139Q0 146 98 138" k={go(bt, 1.8, 0.6)} /><Scribble d="M106 130Q152 60 128 -120M116 -106L128 -124L143 -108" k={go(bt, 2, 0.8)} w={4} /><Words x={0} y={-146} size={24} font={HAND} w={700} c={C.red} a="middle" o={go(bt, 2.4)}>put the Hindi first</Words></>}
          {b === 1 && (i === 1 || i === 3) && <G x={100} y={-6} s={0.62}><Stamp t={bt} at={2.6 + i * 0.3} lines={["OK"]} size={48} round r={-14} c={C.leaf} /></G>}
        </G>)}
        {b === 0 ? <Title n={n} a="middle" x={800} y={150} size={80} lines={["A small habit on every page."]} tallLines={["A small habit", "on every page."]} ts={98} ty={210} /> : <Title n={n} a="middle" x={800} y={150} size={80} lines={["And you correct every word."]} tallLines={["And you correct", "every word."]} ts={98} ty={210} />}
        <Note n={n} a="middle" x={800} y={836} ty={1545} tallLines={b ? ["The red notes are only an example", "of how you might correct us."] : ["Samples by Saath, from your own article.", "You confirm each one before use."]}>{b ? "The red notes are only an example of how you might correct us." : "Samples by Saath, from your own article. You confirm each one before use."}</Note>
      </g>
    );
  },
};

// ---------- 9. first on paper
const give: Scene = {
  id: "paper", bg: C.blush, steps: ["First on paper, for your own patients.", "Later on the phone, if you are comfortable."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1430 : 800, dx = tall ? 200 : 480, px = tall ? 700 : 1120, k = smooth(t, 0.8, 1.4), mid = mix(dx + 150, px - 130, k);
    return (
      <g><Fill c={b ? C.sky : C.blush} /><G x={tall ? 450 : 800} y={tall ? 900 : 480}><Rosette t={t} c={b ? C.blue : C.red} o={0.3} s={1.8} /></G><Floor y={g} c={b ? "#93b2dd" : C.rose} />
        {b === 0 ? <>
          <G x={dx} y={g + 24} s={tall ? 1.7 : 1.42}><Doctor look={1} r={[[78, -216], [k < 0.98 ? 126 : 96, -226]]} /></G>
          <G x={px} y={g + 24} s={tall ? 1.7 : 1.42}><Person top={C.leaf} low={C.cream} hair="plait" look={-1} mouth="big" l={[[-74, -214], [-104, -226]]} /></G>
          <G x={mid} y={g - (tall ? 380 : 312) - Math.sin(k * Math.PI) * 60} r={mix(-8, 6, k)}><BookCover s={tall ? 0.52 : 0.46} /></G>
        </> : <>
          <G x={tall ? 450 : 800} y={(tall ? 960 : 510) + (1 - go(bt, 0.1)) * 700} r={-3}><Phone w={tall ? 520 : 330} h={tall ? 900 : 580}><path d={tall ? "M-247 -437H247V-350H-247Z" : "M-152 -277H152V-226H-152Z"} fill={C.leaf} /><Words x={tall ? -210 : -134} y={tall ? -380 : -242} size={tall ? 38 : 24} font={HIND} w={700} c={C.white}>A patient who asked</Words><G y={tall ? 40 : 24} s={pop(bt, 0.8) * (tall ? 1.42 : 0.88)}><Page i={3} t={t} /></G></Phone></G>
          {!tall && <><G x={330} y={g + 24} s={1.42}><Person top={C.leaf} low={C.cream} hair="plait" look={1} mouth="smile" r={[[72, -214], [100, -230]]} /></G><G x={1290} y={g + 24} s={1.42}><Doctor look={-1} eyes="open" l={[[-66, -204], [-40, -170]]} /></G></>}
        </>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={150} size={78} lines={["First on paper, for your own patients."]} tallLines={["First on paper,", "for your own", "patients."]} ts={98} ty={190} /> : <Title n={n} a="middle" x={800} y={150} size={70} lines={["Later on the phone, if you’re comfortable."]} tallLines={["Later on the phone,", "if you’re comfortable."]} ts={80} ty={220} />}
      </g>
    );
  },
};

// ---------- 10. Holi
const splash = [[-40, 260, C.red, 190], [260, 720, C.blue, 170], [1500, 240, C.sun, 210], [1360, 720, C.mint, 190], [1010, 180, C.rose, 120], [640, 860, C.sun, 130]];
const holi: Scene = {
  id: "holi", bg: C.cream, steps: ["On Holi, everyone sends the same card.", "Yours could help on Holi morning."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 0.8) : 0, sp = tall ? [[250, 640], [650, 640], [250, 1010], [650, 1010], [250, 1380], [650, 1380]] : [[270, 420], [620, 420], [980, 420], [1330, 420], [450, 690], [1150, 690], [800, 690]];
    return (
      <g><Fill c={C.cream} />
        {splash.map(([x, y, c, r], i) => <G key={i} x={tall ? ((x as number) * 0.6) : x as number} y={tall ? (y as number) * 1.75 : y as number} s={b ? pop(bt, 0.1 + i * 0.12, 0.7) : 0.001}><path d={disc(0, 0, r as number, r as number, 9, 0.13)} fill={c as string} /><path d={disc((r as number) * 1.15, (r as number) * 0.4, (r as number) * 0.17)} fill={c as string} /><path d={disc(-(r as number) * 0.5, (r as number) * 1.16, (r as number) * 0.12)} fill={c as string} /></G>)}
        {sp.map(([x, y], i) => <G key={i} x={x} y={y} s={pop(t, 0.3 + i * 0.13) * (1 - k)} r={(i % 3) * 3 - 3}><Ink d={box(-150, -112, 300, 224, 8, 0.8)} fill={C.paper} />{[[-90, -58, C.red], [84, -62, C.sun], [98, 56, C.blue], [-96, 62, C.mint]].map(([a, d, c], q) => <path key={q} d={disc(a as number, d as number, 30, 30, 8, 0.12)} fill={c as string} />)}<Words y={6} size={50} a="middle">Happy Holi</Words><Pen d="M-54 40H54" c={C.grey} w={7} /></G>)}
        {b === 1 && <>
          <G x={tall ? 450 : 800} y={tall ? 880 : 510} s={pop(bt, 0.5, 0.8) * (tall ? 2.15 : 1.42)} r={-2}><Page i={4} t={t} /></G>
          {!tall && <G x={330} y={860} s={1.3}><Person top={C.white} low={C.white} trim={C.rose} hair="long" look={1} mouth="big" r={[[66, -230], [84, -290]]} l={[[-66, -230], [-84, -286 + sway(t, 1.4, 8)]]} /></G>}
          {!tall && <G x={1290} y={860} s={1.3}><Person top={C.white} low={C.white} trim={C.sun} wear="shirt" hair="short" skin={C.skin2} look={-1} mouth="big" l={[[-66, -230], [-84, -290]]} r={[[66, -230], [84, -286 + sway(t, 1.2, 8)]]} /></G>}
        </>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={150} size={76} lines={["On Holi, everyone sends the same card."]} tallLines={["On Holi, everyone", "sends the same card."]} ts={86} ty={220} /> : <Title n={n} a="middle" x={800} y={150} size={78} lines={["Yours could help on Holi morning."]} tallLines={["Yours could help", "on Holi morning."]} ts={94} ty={220} />}
        {b === 1 && <Note n={n} a="middle" x={800} y={852} ty={1490} o={1} tallLines={["Sample by Saath. You confirm it before use."]}>Sample by Saath. You confirm it before use.</Note>}
      </g>
    );
  },
};

// ---------- 11. two counters
const shutLines = Array.from({ length: 15 }, (_, i) => `M-228 ${-430 + i * 28}H228`).join("");
const rules: Scene = {
  id: "counters", bg: C.sky, steps: ["New guidelines for doctors came in October 2026.", "Selling stays shut. Teaching stays open."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1450 : 800, s = tall ? 1.02 : 1, k = b ? clamp((bt - 0.2) / 0.5) ** 2 : 0;
    const things: [string[], number, number, string, number][] = [[["“Best”"], -110, -330, C.sun, -6], [["Before,", "after"], 95, -335, C.paper, 5], [["Offers"], -105, -215, C.rose, 4], [["Patient", "stories"], 100, -205, C.mint, -4]];
    return (
      <g><Fill c={C.sky} />{(b === 0 || !tall) && <Floor y={g} c="#93b2dd" />}
        {b === 0 && <><G x={tall ? 450 : 800} y={tall ? 860 : 500} s={tall ? 1.1 : 1}><Rosette t={t} c={C.blue} o={0.4} s={1.5} />
          <G r={-2 + sway(t, 5, 0.6)} s={pop(t, 0.4)}><Ink d={box(-250, -280, 500, 560, 6, 1)} fill={C.paper} off={9} /><path d="M-243 -273H243V-190H-243Z" fill={C.blue} /><Words y={-216} size={40} a="middle" c={C.white} font={HIND} w={700}>What a doctor may say</Words>
            <Words y={-112} size={44} a="middle" font={TYPE} w={700}>6 October 2026</Words>{[-60, -24, 12, 48, 84].map((y, i) => <Pen key={y} d={`M-190 ${y}H${[190, 150, 180, 120, 170][i]}`} c={C.grey} w={11} />)}
            <G x={70} y={190}><Stamp t={t} at={1.5} lines={["WE READ IT"]} size={40} r={-7} c={C.blue} /></G></G>
          </G>
          {!tall && <><G x={260} y={g + 24} s={1.42}><Us look={1} r={[[70, -206], [96, -240 + sway(t, 2, 6)]]} /></G><G x={1340} y={g + 24} s={1.42}><Doctor look={-1} l={[[-62, -206], [-30, -176]]} /></G></>}</>}
        {b === 1 && [0, 1].map((i) => <G key={i} x={tall ? 450 : i ? 1130 : 470} y={tall ? (i ? 1530 : 930) : g} s={s}>
          <Ink d={box(-250, -520, 500, 520, 6, 1)} fill={i ? C.sun : C.grey} off={8} /><path d="M-230 -440H230V-150H-230Z" fill={i ? C.cream : "#7d6a86"} stroke={C.ink} strokeWidth={4} />
          <Words y={-462} size={i ? 46 : 46} a="middle" c={C.ink}>{i ? "Teaching" : "Selling"}</Words>
          {i === 1 ? <><G x={-110} y={-20} s={0.82}><Doctor look={1} r={[[70, -214], [104, -250 + sway(t, 1.6, 6)]]} /></G><G x={110} y={-292} s={0.62} r={3}><Page i={1} t={t} /></G></>
            : <>{things.map(([l, a, d, c, r], q) => <G key={q} x={a} y={d} r={r}><Ink d={box(-84, -44, 168, 88, 5, 0.6)} fill={c} /><Words y={l.length > 1 ? -4 : 11} size={32} a="middle" lh={1}>{l}</Words></G>)}</>}
          <Ink d={box(-262, -152, 524, 152, 4, 1)} fill={C.wood} /><Pen d="M-262 -112H262" w={3} o={0.5} />
          {i === 0 && k > 0 && <><clipPath id="sh"><rect x={-228} y={-438} width={456} height={290 * k} /></clipPath><g clipPath="url(#sh)"><rect x={-228} y={-438} width={456} height={290} fill="#b9c3d6" /><Pen d={shutLines} w={3} o={0.55} /></g><path d={`M-228 ${-438 + 290 * k}H228`} stroke={C.ink} strokeWidth={10} />
            <G y={-292}><Stamp t={bt} at={1.1} lines={["CLOSED"]} size={62} r={-8} /></G></>}
        </G>)}
        {b === 0 ? <Title n={n} a="middle" x={800} y={140} size={62} lines={["New guidelines for doctors came in October 2026."]} tallLines={["New guidelines", "for doctors came in", "October 2026."]} ts={92} ty={180} /> : <Title n={n} a="middle" x={800} y={150} size={74} lines={["Selling stays shut. Teaching stays open."]} tallLines={["Selling stays shut.", "Teaching stays open."]} ts={84} ty={170} />}
        {b === 1 && <Note n={n} a="middle" x={800} y={858} ty={1590} tallLines={["This is our reading of the rules.", "Please check it with your own adviser."]}>This is our reading of the rules. Please check it with your own adviser.</Note>}
      </g>
    );
  },
};

// ---------- 12. the locker
const locker: Scene = {
  id: "locker", bg: C.plum2, steps: ["What patients show you stays in the locker.", "Only you hold the key."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cols = tall ? 4 : 7, rows = tall ? 5 : 3, w = tall ? 200 : 190, h = tall ? 172 : 176, x0 = tall ? 50 : 135, y0 = tall ? 450 : 230, oi = tall ? 9 : 10, close = b ? 1 : smooth(t, 2.4, 1);
    return (
      <g><Fill c={C.plum2} />
        {Array.from({ length: cols * rows }, (_, i) => { const x = x0 + (i % cols) * w, y = y0 + Math.floor(i / cols) * h, open = i === oi; return <G key={i} x={x} y={y}>
          <Flat d={box(0, 0, w, h, 2, 0.2)} fill={open ? C.ink : "#8b94b4"} />{(!open || close > 0.02) && <G sx={open ? close : 1}><Flat d={box(9, 9, w - 18, h - 18, 7, 0.4)} fill={open ? C.sun : "#a7b1ce"} w={3.5} /><circle cx={w / 2} cy={h / 2 + 8} r={13} fill={C.ink} /><path d={`M${w / 2 - 4} ${h / 2 + 8}h8v24h-8z`} fill={C.ink} /><Words x={w / 2} y={46} size={21} a="middle" font={TYPE} w={700}>{String(101 + i)}</Words></G>}
          {open && close < 0.98 && <G x={w * 0.6} y={h / 2 + 12} o={1 - close}><Flat d={box(-52, -50, 96, 96, 4, 0.4)} fill={C.paper} w={3.5} /><path d="M-30 -22a22 22 0 1 1 44 0q0 20 -22 22q-22 -2 -22 -22" fill={C.grey} transform="translate(-0 -4)" /><Pen d="M-30 18H20M-30 32H4" c={C.grey} w={6} /></G>}
        </G>; })}
        {b === 1 && <>
          <G x={tall ? 450 : 1380} y={tall ? 1660 : 880} s={tall ? 1.75 : 1.5}><Doctor low={C.blue} look={tall ? 0 : -1} mouth="smile" l={[[-76, -214], [-98, -268 + sway(t, 2.4, 4)]]} /></G>
          <G x={(tall ? 450 : 1380) + (tall ? -172 : -147)} y={(tall ? 1660 : 880) - (tall ? 530 : 446) + sway(t, 2.4, 6)} s={pop(bt, 0.3) * (tall ? 1.5 : 1.35)} r={-24}><path d="M0 24V126M0 96H28M0 122H24" stroke={C.ink} strokeWidth={21} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle r={28} fill="none" stroke={C.ink} strokeWidth={24} /><path d="M0 24V126M0 96H28M0 122H24" stroke={C.sun} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle r={28} fill="none" stroke={C.sun} strokeWidth={13} /></G>
          <G x={tall ? 450 : 560} y={tall ? 800 : 500}><rect x={tall ? -330 : -390} y={-140} width={tall ? 660 : 780} height={250} fill={C.paper} stroke={C.ink} strokeWidth={6} opacity={go(bt, 0.6)} /><Words y={-52} size={tall ? 44 : 50} a="middle" lh={1.35} o={go(bt, 0.8)}>{["No patient’s face. No name.", "No story. Even with a yes."]}</Words></G>
        </>}
        {b === 0 ? <Title n={n} a="middle" x={800} c={C.cream} y={150} size={68} lines={["What patients show you stays in the locker."]} tallLines={["What patients", "show you stays", "in the locker."]} ts={92} ty={170} /> : <Title n={n} a="middle" x={800} c={C.cream} y={150} size={80} lines={["Only you hold the key."]} tallLines={["Only you", "hold the key."]} ts={98} ty={210} />}
      </g>
    );
  },
};

// ---------- 13. small deposits, on fixed days
const week = ["Week 1", "Week 2", "Week 3", "Week 4"], kinds: [string, number][] = [["Page", 0], ["Your hands", -1], ["Page", 1], ["Page", 2], ["Page", 3], ["Your hands", -1], ["Page", 4], ["Page", 0]];
const HandsClip = ({ t }: { t: number }) => <g><Flat d={box(-74, -74, 148, 148, 10, 0.5)} fill={C.sky} /><g transform="translate(-22 62) rotate(14) scale(.52)"><Hand /></g><G x={34} y={-14 + sway(t, 1.8, 3)} s={0.7}><path d="M-9 -30Q14 -18 6 0T14 26" fill="none" stroke={C.ink} strokeWidth={17} strokeLinecap="round" /><path d="M-9 -30Q14 -18 6 0T14 26" fill="none" stroke={C.white} strokeWidth={10} strokeLinecap="round" /></G><circle cx={48} cy={48} r={20} fill={C.red} stroke={C.ink} strokeWidth={3.5} /><path d="M43 38L58 48L43 58Z" fill={C.white} /></g>;
const month: Scene = {
  id: "days", bg: C.cream, steps: ["When deposits stop, an account goes quiet.", "So: small deposits, on fixed days.", "No face. No dancing. Only your hands."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    const w = tall ? 200 : 316, h = tall ? 330 : 250, x0 = tall ? 50 : 168, y0 = tall ? 480 : 236;
    return (
      <g><Fill c={[C.cream, C.leaf, C.blush][b]} />
        {b === 0 && <><G x={tall ? 450 : 800} y={tall ? 960 : 510}><Rosette t={t} c={C.mint} o={0.8} s={1.8} /><Ink d={box(tall ? -390 : -520, tall ? -440 : -270, tall ? 780 : 1040, tall ? 900 : 540, 10, 1)} fill={C.paper} off={9} /><path d={tall ? "M-383 -433H383V-350H-383Z" : "M-513 -263H513V-196H-513Z"} fill={C.plum} /><Words x={tall ? -350 : -480} y={tall ? -376 : -216} size={tall ? 40 : 36} c={C.sun}>An Instagram page</Words>
          {Array.from({ length: tall ? 10 : 7 }, (_, i) => { const y = (tall ? -276 : -140) + i * (tall ? 76 : 58), x = tall ? -350 : -480; return <g key={i}><Pen d={`M${x} ${y + 16}H${-x}`} c={C.rule} w={3} />{i < 4 ? <><Typed t={t} at={0.4 + i * 0.35} x={x} y={y} size={tall ? 32 : 30}>{["a festival card", "a teaching poster", "a clip from the clinic", "a list of services"][i]}</Typed><Typed t={t} at={0.6 + i * 0.35} x={-x} y={y} a="end" size={tall ? 32 : 30} c={C.leaf}>+ 1</Typed></> : null}</g>; })}
          <G x={0} y={tall ? 250 : 130} o={go(t, 2.6)}><Words size={tall ? 42 : 40} a="middle" font={HAND} w={700} c={C.grey}>( quiet )</Words></G></G></>}
        {b === 1 && <>
          {tall ? week.map((wk, r) => <Words key={r} x={64} y={y0 + r * 270 - 8} size={32} font={HIND} w={700} c={C.sun}>{wk}</Words>) : week.map((wk, i) => <Words key={i} x={x0 + w * (i + 0.5)} y={y0 - 12} size={30} a="middle" font={HIND} w={700} c={C.sun}>{wk}</Words>)}
          {kinds.map(([k, p], i) => { const r = Math.floor(i / 2), c = i % 2, x = tall ? 275 + c * 350 : x0 + w * (r + 0.5), y = tall ? y0 + r * 270 + 118 : y0 + h * (c + 0.5) + c * 26 + 8; return <G key={i} x={x} y={y} s={pop(bt, 0.4 + i * 0.16)}><Ink d={box(-138, -110, 276, 220, 8, 0.7)} fill={C.paper} /><G x={-62} y={0} s={p < 0 ? 0.78 : 0.44}>{p < 0 ? <HandsClip t={t} /> : <Page i={p} t={900} note={false} />}</G><Words x={18} y={p < 0 ? -10 : 0} size={27} lh={1.05}>{p < 0 ? ["Your", "hands"] : [k]}</Words><Words x={18} y={p < 0 ? 56 : 32} size={21} font={HIND} w={500}>{p < 0 ? "a short clip" : "one habit"}</Words></G>; })}
        </>}
        {b === 2 && <><Floor y={tall ? 1430 : 800} c={C.rose} />
          <G x={tall ? 260 : 500} y={tall ? 1454 : 824} s={tall ? 1.8 : 1.5}><Doctor look={1} mouth="big" r={[[74, -206], [96, -196]]} /></G><G x={tall ? 640 : 1020} y={tall ? 960 : 480} s={tall ? 2.4 : 2.5} r={2}><HandsClip t={t} /></G>
          <G x={tall ? 460 : 740} y={tall ? 1090 : 560}><path d="M0 0" /></G></>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={150} size={72} lines={["When deposits stop, an account goes quiet."]} tallLines={["When deposits stop,", "an account goes quiet."]} ts={78} ty={230} /> : b === 1 ? <Title n={n} a="middle" x={800} y={140} size={76} c={C.cream} lines={["So: small deposits, on fixed days."]} tallLines={["So: small deposits,", "on fixed days."]} ts={88} ty={200} /> : <Title n={n} a="middle" x={800} y={150} size={76} lines={["No face. No dancing. Only your hands."]} tallLines={["No face.", "No dancing.", "Only your hands."]} ts={98} ty={200} />}
        {b === 1 && <Note n={n} a="middle" x={800} y={852} c={C.cream} ty={1600} o={0.95}>A sample month: two a week. Our proposal, you decide.</Note>}
      </g>
    );
  },
};

// ---------- 14. the deposit slip
const get = ["The Skin Passbook, ready to print", "Eight small pieces for the phone", "A slip for the first visit", "A register with your yes on each"], ask = ["One hour to talk", "Your corrections", "Your signature"];
const slip: Scene = {
  id: "slip", bg: C.blue, steps: ["In one month, you get this.", "From you, only this."],
  draw: (n) => {
    const { t, b, bt, tall } = n, W = tall ? 800 : 900, H = tall ? 980 : 590, X = tall ? 450 : 1050, Y = tall ? 940 : 470, list = b ? ask : get, z = tall ? 46 : 42, T0 = b ? bt : t;
    return (
      <g><Fill c={b ? C.red : C.blue} /><G x={tall ? 450 : 330} y={tall ? 1450 : 640}><Rosette t={t} c={b ? C.sun : C.sky} o={0.4} s={1.5} /></G>
        <G x={X} y={Y} r={b ? 1 : -1}><Ink d={box(-W / 2, -H / 2, W, H, 8, 1)} fill={C.paper} off={10} /><path d={`M${W / 2 - 40} ${-H / 2 + 20}V${H / 2 - 20}`} stroke={C.ink} strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" /><Words x={-W / 2 + 44} y={-H / 2 + 84} size={tall ? 54 : 48}>{b ? "Withdrawal slip" : "Deposit slip"}</Words><Pen d={`M${-W / 2 + 44} ${-H / 2 + 112}H${W / 2 - 84}`} w={4} />
          {list.map((l, i) => { const y = -H / 2 + (tall ? 230 : 196) + i * (tall ? 170 : b ? 122 : 98), k = go(T0, 0.4 + i * 0.4); const two = tall && l.length > 24; return <G key={i} x={-W / 2 + 44} y={y} o={k}><Pen d={cutTick(clamp((T0 - 0.7 - i * 0.4) / 0.4))} c={b ? C.red : C.leaf} w={9} /><path d="M0 -34H42V8H0Z" fill="none" stroke={C.ink} strokeWidth={4.5} strokeLinejoin="round" /><Words x={70} y={two ? -14 : 2} size={z} font={HIND} w={700} lh={1.15}>{two ? split(l) : l}</Words></G>; })}
        </G>
        {!tall && <G x={280} y={880} s={1.45}>{b ? <Doctor low={C.plum} look={1} mouth="smile" top={C.blue} r={[[72, -206], [92, -232]]} /> : <Us top={C.sun} low={C.cream} trim={C.red} look={1} r={[[72, -206], [104, -236 + sway(t, 2, 6)]]} />}</G>}
        {b === 0 ? <Title n={n} c={C.cream} lines={["In one month,", "you get this."]} tallLines={["In one month,", "you get this."]} y={150} size={60} ts={98} ty={210} /> : <Title n={n} c={C.cream} lines={["From you,", "only this."]} tallLines={["From you,", "only this."]} y={150} size={70} ts={98} ty={210} />}
        <Note n={n} c={C.cream} x={1500} a="end" y={838} ty={1560} o={0.95} tallLines={b ? ["And an adviser of your choice", "may read the agreement first."] : ["If you stop after a month,", "what we made stays yours."]}>{b ? "And an adviser of your choice may read the agreement first." : "If you stop after a month, what we made stays yours."}</Note>
      </g>
    );
  },
};
const cutTick = (k: number) => { const p = [[8, -14], [18, -2], [44, -40]]; const a = clamp(k * 2), b = clamp(k * 2 - 1); return k <= 0 ? "M0 0" : `M8 -14L${mix(8, 18, a)} ${mix(-14, -2, a)}${b ? `L${mix(p[1][0], p[2][0], b)} ${mix(p[1][1], p[2][1], b)}` : ""}`; };
const split = (l: string): string[] => { const w = l.split(" "); let a = ""; while (w.length && (a + " " + w[0]).trim().length <= l.length / 2 + 3) a = (a + " " + w.shift()).trim(); return [a, w.join(" ")]; };

// ---------- 15. begin
const begin: Scene = {
  id: "begin", bg: C.mint, steps: ["Let’s open with ten questions.", "One hour, before the evening begins."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    const qs = ["Will it leave a mark?", "Which soap?", "Can I go in the sun?", "How long will it take?", "Is it contagious?"];
    return (
      <g><Fill c={b ? C.sky : C.mint} />
        {b === 0 ? <>
          <G x={tall ? 450 : 1010} y={tall ? 930 : 470}><Rosette t={t} c={C.leaf} o={0.45} s={1.7} />
            <G s={tall ? 1.25 : 1.1} r={-2}><Ink d={box(-300, -290, 600, 580, 12, 1)} fill={C.paper} off={9} /><path d="M-293 -283H293V-206H-293Z" fill={C.plum} /><Words y={-230} size={38} a="middle" c={C.sun}>What patients ask most</Words>
              {Array.from({ length: 10 }, (_, i) => <g key={i}><Words x={-262} y={-150 + i * 45} size={26} font={TYPE} w={700} c={C.red}>{`${i + 1}.`}</Words><Pen d={`M-210 ${-144 + i * 45}H262`} c={C.rule} w={3} />{i < 5 && <Words x={-206} y={-152 + i * 45} size={29} font={HAND} w={700} c={C.blue} o={go(t, 0.7 + i * 0.4)}>{qs[i]}</Words>}</g>)}</G></G>
          {!tall && <G x={330} y={905} s={1.25}><Us look={1} r={[[70, -206], [90, -230 + sway(t, 1, 5)]]} /></G>}
          <Title n={n} lines={["Let’s open", "with ten", "questions."]} tallLines={["Let’s open with", "ten questions."]} y={150} size={78} ts={96} ty={220} />
          <Note n={n} x={1370} a="end" y={852} ty={1520}>Five guesses from us. The real ten come from you.</Note>
        </> : <>
          <Street t={t} tall={tall} climb={smooth(bt, 0.6, 3)} busy={false}>
            <Title n={n} lines={["One hour,", "before the", "evening begins."]} tallLines={["One hour, before the", "evening begins."]} y={260} size={74} ty={250} ts={82} />
            <Words x={tall ? 450 : 106} y={tall ? 440 : 540} size={tall ? 44 : 36} font={HIND} w={700} a={tall ? "middle" : "start"} c={C.red} o={go(bt, 1.2)}>Which day suits you?</Words>
            <G x={tall ? 370 : 104} y={tall ? 76 : 70}><Logo w={150} /></G>
            <Words x={tall ? 450 : 106} y={tall ? 500 : 590} size={tall ? 32 : 26} font={HIND} w={500} a={tall ? "middle" : "start"} o={go(bt, 1.6)}>{saath.whatsappShown}</Words>
          </Street>
        </>}
      </g>
    );
  },
};
export const partB = [pages, give, holi, rules, locker, month, slip, begin];

