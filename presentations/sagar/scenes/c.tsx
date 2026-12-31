import { Blocks, Bubbles, C, Fill, G, Glow, Ink, Pen, Sea, Small, Under, Words } from "../kit/print";
import { Adult, Head, Kid } from "../kit/people";
import { Boat, Buoy, Coral, Diver, Fish, Lighthouse, Pearl, Say, Shell, Sun, Weed } from "../kit/things";
import { STILL, blob, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Post, posts } from "../kit/posts";
import { Logo } from "../kit/logo";
import { saath } from "../saath";
import type { Scene } from "./types";
import { Deep, Note, Page, Room, Title, Win } from "./bits";

// ---------- why is the sea salty
const cloud = blob([[-190, 10], [-170, -60], [-100, -104], [-20, -96], [50, -122], [130, -92], [184, -36], [180, 34], [120, 84], [30, 74], [-50, 96], [-140, 74]], 1);
const salty: Scene = {
  id: "salty", bg: C.sand, steps: ["“Why is the sea salty?”", "Ask back: “What do you think?”"],
  draw: (n) => {
    const { t, b, bt, tall } = n, f = tall ? 1360 : 720, s = tall ? 1.7 : 1.45, mx = tall ? 230 : 800, kx = tall ? 650 : 1240;
    return (
      <g><Room floor={f} wall={C.pale} ground={C.coral} tall={tall} /><G x={tall ? 450 : 350} y={tall ? 640 : 450} s={1} o={tall ? 0 : 1}><Win t={t} w={270} h={250} /></G>
        <G x={mx} y={f + 56} s={s}><Adult top={C.sea} low={C.sun} trim={C.maroon} pat="bud" bindi hair="bun" look={1} tilt={b ? 5 : 0} mouth={b ? "smile" : "o"} l={[[-52, -188], [-40, -140]]} r={b ? [[58, -214], [26, -258]] : [[54, -188], [42, -138]]} /></G>
        <G x={kx} y={f + 60 - (b ? Math.abs(sway(t, 1.1, 9)) : 0)} s={s * 0.92}><Kid wear="frock" top={C.sun} pat="bud" hair="plaits" look={-0.7} mouth={b ? "big" : "o"} l={[[-44, -150], [-52, -190 + sway(t, 1.6, 5)]]} r={b ? [[48, -160], [58, -206]] : undefined} /></G>
        {b === 1 && <G x={mx + (tall ? 90 : 90)} y={f - (tall ? 620 : 500)} s={pop(bt, 0.3) * (tall ? 0.96 : 0.9)}><Say w={tall ? 470 : 500} h={118} fill={C.sun}><Words x={0} y={15} size={42} a="middle" c={C.maroon}>“What do you think?”</Words></Say></G>}
        {b === 1 && <G x={tall ? 610 : 1330} y={f - (tall ? 830 : 440)} s={pop(bt, 1.7, 0.8) * (tall ? 1.12 : 1.02)}><circle cx={-60} cy={tall ? 260 : 116} r={11} fill={C.white} stroke={C.ink} strokeWidth={4} /><Ink d={cloud} fill={C.white} /><G x={-14} y={-26} s={0.86}><Fish t={t} c={C.coral} c2={C.sun} /></G>{[0, 1, 2].map((k) => <path key={k} d="M0 -10Q10 4 0 10Q-10 4 0 -10Z" fill={C.sea} stroke={C.ink} strokeWidth={3} transform={`translate(${26 + k * 13} ${-16 + (t >= STILL ? k * 12 : (t * 30 + k * 15) % 44)})`} />)}<Words x={0} y={58} size={34} a="middle" c={C.maroon}>“The fish cry!”</Words></G>}
        {b === 0 ? <Title n={n} c={C.maroon} lines={["“Why is the sea salty?”"]} tallLines={["“Why is", "the sea salty?”"]} size={92} ts={104} /> : <Title n={n} c={C.maroon} lines={["Ask back."]} tallLines={["Ask back."]} size={110} ts={124} />}
        {b === 1 && <Page n={n} at={2.6} p="Your guide, Nursery and KG, page 4" words="“Curiosity + Intrinsic Motivation = Learning”" />}
      </g>
    );
  },
};

// ---------- a line inside a caption
const bigFish = blob([[-250, 0], [-150, -120], [40, -140], [200, -60], [250, 0], [200, 62], [40, 130], [-150, 112]], 2), bigTail = cut([[-232, 0], [-360, -110], [-320, 0], [-360, 110]], 16);
const Mural = ({ t }: { t: number }) => <g><Ink d={bigTail} fill={C.coral} /><Ink d={bigFish} fill={C.sun} /><Pen d="M-20 96V-10M-20 40Q-80 10 -104 -44M-20 20Q40 -6 62 -62M-20 -4Q-34 -50 -20 -96M-60 14Q-110 14 -140 -6M20 8Q80 14 108 -10" c={C.leaf} w={11} />{([[-104, -50], [62, -68], [-20, -100], [-142, -8], [110, -12], [-70, -30], [30, -34]] as P[]).map(([x, y], i) => <path key={i} d={disc(x, y, 19, 14)} fill={i % 2 ? C.leaf : C.maroon} stroke={C.ink} strokeWidth={3.5} />)}{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 212} cy={Math.sin(a) * 100} r={6} fill={C.maroon} />; })}<circle cx={186} cy={-22} r={17} fill={C.cream} stroke={C.ink} strokeWidth={5} /><circle cx={188 + sway(t, 4, 4)} cy={-22} r={7} fill={C.ink} /></g>;
const museum: Scene = {
  id: "museum", bg: C.sand, steps: ["One pearl was hiding in your own caption: “often pausing in wonder at what they saw”.", "So ask them: “What made you stop?”"],
  draw: (n) => {
    const { t, b, bt, tall } = n, f = tall ? 1420 : 740, s = tall ? 1.35 : 1.3, lit = go(bt, 1.5, 0.8);
    if (b === 0) { const w = tall ? 740 : 1080, y0 = tall ? 560 : 270, rows = tall ? [1, 0.9, 1, 0.84, 0, 0, 1, 0.92, 1, 0.5] : [1, 0.94, 0, 1, 0.9, 0.55], gap = tall ? 86 : 84; return (
      <g><Deep n={n} bed={false} />
        <G x={tall ? 450 : 800} y={y0 - 60 + (1 - go(bt, 0.1)) * 400}><Ink d={box(-w / 2, 0, w, rows.length * gap + 60, 10, 3)} fill={C.cream} off={10} w={6} />
          {rows.map((k, i) => k > 0 && <path key={i} d={`M${-w / 2 + 60} ${70 + i * gap}H${-w / 2 + 60 + (w - 120) * k * go(bt, 0.3 + i * 0.12, 0.5)}`} stroke={C.ink} strokeWidth={13} strokeLinecap="round" strokeDasharray={["90 22 150 22 60 22", "140 22 70 22 110 22", "60 22 190 22"][i % 3]} opacity={0.28} />)}
          {lit > 0 && <g opacity={lit}><path d={tall ? box(-w / 2 + 34, 4 * gap + 24, w - 68, 2 * gap + 4, 12, 2) : box(-w / 2 + 40, 2 * gap + 26, w - 80, 82, 12, 2)} fill={C.sun} stroke={C.ink} strokeWidth={5} /><Words x={0} y={tall ? 4 * gap + 88 : 2 * gap + 82} size={tall ? 47 : 44} a="middle" c={C.maroon}>{tall ? ["“often pausing in wonder", "at what they saw”"] : "“often pausing in wonder at what they saw”"}</Words></g>}
          {lit > 0 && <G x={w / 2 - 10} y={tall ? 4 * gap + 24 : 2 * gap + 26} s={pop(bt, 1.7)}><Pearl id="cap" r={34} /></G>}</G>
        <Title n={n} lines={["A pearl was hiding in your caption."]} tallLines={["A pearl was hiding", "in your caption."]} size={78} />
        <Note n={n} at={2.2} ty={1560} o={0.95} tall={["Saket Nagar on Instagram, the museum trip,", "Classes IX and X. Read on 31 December 2026"]}>Saket Nagar on Instagram, the museum trip, Classes IX and X. Read on 31 December 2026.</Note>
      </g>); }
    return (
      <g><Blocks /><Fill c="#b4552f" /><Fill c="url(#grain)" /><rect x={-2600} y={f} width={7000} height={3000} fill={C.wine} /><Pen d={`M-2600 ${f}H4400`} w={5} />
        <G x={tall ? 450 : 1050} y={tall ? 780 : 350} s={pop(t, 0.1, 0.8) * (tall ? 1.1 : 1.08)}><Ink d={box(-390, -170, 780, 340, 10, 3)} fill={C.cream} w={7} /><Mural t={t} /></G>
        {(tall ? [130, 330, 590, 780] : [700, 880, 1240, 1430]).map((x, i) => <G key={x} x={x} y={f + 90 + (i % 2) * 16} s={s * (i === 1 ? 1.12 : 1)}><Kid back hair={i % 2 ? "crop" : "plaits"} skin={[C.skin1, C.skin2, C.skin3, C.skin1][i]} r={i === 1 ? [[52, -170], [84, -214 + sway(t, 1.4, 8)]] : undefined} /></G>)}
        <G x={tall ? 520 : 480} y={tall ? 480 : 420} s={pop(bt, 1.3)}><Say w={tall ? 620 : 500} h={tall ? 120 : 170} tail="right"><Words x={0} y={tall ? 16 : -14} size={tall ? 44 : 46} a="middle" c={C.maroon}>{tall ? "“The fish has a tree inside!”" : ["“The fish has", "a tree inside!”"]}</Words></Say></G>
        <Title n={n} lines={["“What made you stop?”"]} tallLines={["“What made", "you stop?”"]} size={92} ts={108} ty={200} />
        <Note n={n} at={1.8} o={0.95} ty={1650} tall={["Our drawing and our example"]}>Our drawing and our example</Note>
      </g>);
  },
};

// ---------- crew
const basket = cut([[-54, -52], [54, -52], [40, 4], [-40, 4]], 10);
const Cam = () => <g><Ink d={box(-26, -20, 52, 38, 6, 0.8)} fill={C.ink} off={0} w={3} /><circle cx={2} cy={-1} r={11} fill={C.aqua} stroke={C.cream} strokeWidth={3} /></g>;
const crew: Scene = {
  id: "crew", bg: C.abyss, steps: ["You already have a good crew.", "They show the waves. We go below."],
  draw: (n) => {
    const { t, b, bt, tall } = n, h = tall ? 760 : 470, x = tall ? 300 : 420, by = h + 14 + sway(t, 3.4, 8), s = tall ? 1.25 : 1.04, k = b ? go(bt, 0.1, 1.6) : 0, dx = tall ? 520 : 960, dy = tall ? 1320 : 715, q = t >= STILL ? 0.55 : ((bt * 0.13) % 1);
    return (
      <g><Blocks /><Fill c={C.sand} /><Fill c="url(#grain)" /><G x={tall ? 730 : 1310} y={h - 40}><Sun t={t} r={90} /></G>
        <G x={x} y={by} r={sway(t, 3.4, 1.6)} s={s}><Boat c={C.maroon} sails={C.cream} flag={C.sun}>
          <G x={-92} y={22} s={0.46}><Adult wear="shirt" top={C.sun} low={C.ink} trim={C.white} hair="short" look={1} r={[[60, -216], [70, -262]]} l={[[20, -216], [44, -262]]} /><G x={60} y={-284} s={1.5}><Cam /></G></G>
          <G x={-32} y={20} s={0.46}><Adult wear="kurta" top={C.coral} low={C.cream} trim={C.sun} hair="plait" look={0.6} mouth="big" r={[[60, -230], [84, -290 + sway(t, 1.2, 14)]]} /></G>
          <G x={66} y={18} s={0.46}><Adult wear="shirt" top={C.leaf} low={C.ink} trim={C.white} hair="crop" look={-0.6} glasses l={[[-30, -190], [0, -160]]} r={[[44, -186], [16, -158]]} /></G></Boat></G>
        <Under t={t} surface top={h + 34} step={tall ? 330 : 190} colours={[C.sea, C.blue, C.deep, C.abyss]} />
        <G x={tall ? 90 : 90} y={tall ? 1690 : 930} s={0.9}><Weed t={t} /></G><G x={tall ? 800 : 1480} y={tall ? 1700 : 920}><Weed t={t} i={2} c={C.teal} /></G><G x={tall ? 250 : 640} y={tall ? 1710 : 930} s={0.8}><Coral /></G>
        {b === 1 && <g><path d={`M${x + 90 * s} ${h + 24}Q${mix(x, dx, 0.4)} ${mix(h, dy, 0.7)} ${dx + 100} ${dy + 26}`} fill="none" stroke={C.cream} strokeWidth={6} strokeDasharray="16 10" opacity={k} />
          <G x={mix(dx + 100, x + 90 * s, q) - Math.sin(q * Math.PI) * (tall ? 40 : 110)} y={mix(dy + 6, h + 70, q) + Math.sin(q * Math.PI) * 30} s={1.1 * k}>{[-26, 0, 26].map((v, i) => <G key={v} x={v} y={-56 - (i % 2) * 14}><Pearl id={`bk${i}`} r={18} glow={0} /></G>)}<Ink d={basket} fill={C.amber} /><Pen d="M-46 -32H46M-42 -12H42" w={3.4} o={0.6} /></G>
          <G x={mix(tall ? 1100 : 1800, dx, k)} y={mix(h + 160, dy, k) + sway(t, 3.2, 9)} s={tall ? 1.15 : 1.1} r={-4}><Diver t={t} reach={1} mouth="big" /><Bubbles t={t} x={70} y={-70} w={40} h={260} n={6} /></G></g>}
        {b === 0 ? <Title n={n} c={C.maroon} lines={["You already have a good crew."]} tallLines={["You already have", "a good crew."]} size={78} y={120} ty={190} /> : <Title n={n} c={C.maroon} lines={["They show the waves. We go below."]} tallLines={["They show the", "waves. We go", "below."]} size={74} y={120} ty={170} ts={80} />}
      </g>
    );
  },
};

// ---------- three checks
const Tick = ({ s = 1 }: { s?: number }) => <G s={s}><circle r={34} fill={C.leaf} stroke={C.ink} strokeWidth={5} /><Pen d="M-15 1L-4 13L17 -12" c={C.white} w={9} /></G>;
const asks = [["Is it still", "true today?"], ["Does your", "teacher agree?"], ["Can a parent", "use it tonight?"]];
const check: Scene = {
  id: "check", bg: C.abyss, steps: ["Every pearl is checked. Is it still true today? Does your teacher agree? Can a parent use it tonight?", "If one answer is no, it goes back to the sea."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at: P[] = tall ? [[270, 560], [270, 930], [270, 1300]] : [[330, 430], [800, 430], [1270, 430]], still = bt >= STILL, q = b ? 0 : still ? 3 : clamp((bt - 0.7) / 1.35, 0, 3), R = tall ? 118 : 126;
    const pos = (u: number): P => { const a = u - 0.5; return tall ? [at[0][0], mix(at[0][1], at[1][1], a)] : [mix(at[0][0], at[1][0], a), at[0][1]]; };
    const [px, py] = b === 0 ? pos(q + 0.1) : at[0], fall = b ? smooth(bt, 0.9, 1.6) : 0;
    return (
      <g><Deep n={n} bed={!tall} />
        <Pen d={tall ? `M${at[0][0]} 330V1660` : "M-60 430H1700"} c={C.sand} w={7} o={0.7} />
        {at.map(([x, y], i) => { const done = b === 0 ? pop(bt, 1.1 + i * 1.35) : i ? 0.001 : 0, no = b === 1 && i === 0 ? pop(bt, 0.5) : 0; return <G key={i} x={x} y={y + sway(t, 4, 6, i)}><circle r={R} fill={C.foam} fillOpacity={0.14} /><circle r={R} fill="none" stroke={C.ink} strokeWidth={30} /><circle r={R} fill="none" stroke={C.sun} strokeWidth={19} />{Array.from({ length: 8 }, (_, k) => <G key={k} r={k * 45}><circle cx={0} cy={-R} r={6} fill={C.maroon} /></G>)}
          <G x={R * 0.72} y={-R * 0.72}><Tick s={done} />{no > 0 && <G s={no}><circle r={34} fill={C.coral} stroke={C.ink} strokeWidth={5} /><Pen d="M-13 0H13" c={C.white} w={9} /></G>}</G>
          {tall ? <Words x={180} y={-14} size={60} c={C.cream}>{asks[i]}</Words> : <Words x={0} y={R + 92} size={54} a="middle" c={C.cream}>{asks[i]}</Words>}</G>; })}
        {b === 0 ? (q < 3 || still) && <G x={still ? at[1][0] : px} y={still ? at[1][1] : py}><Pearl id="chk" r={54} /></G> : <G x={px + (tall ? -90 : -215) * Math.sin(fall * Math.PI)} y={py + fall * (tall ? 1010 : 380)} o={1}><Pearl id="chk2" r={50} glow={0} /></G>}
        {b === 0 ? <Title n={n} lines={["Every pearl is checked."]} tallLines={["Every pearl", "is checked."]} size={92} ty={190} ts={100} /> : <Title n={n} lines={["One “no”, and it goes back."]} tallLines={["One “no”,", "and it goes back."]} size={92} ty={190} ts={96} />}
      </g>
    );
  },
};

// ---------- the buoys
const Sign = ({ w, children, k }: { w: number; children: string[]; k: number }) => <G s={k}><Pen d="M0 0V-70" w={9} /><Ink d={box(-w / 2, -76 - children.length * 46, w, children.length * 46 + 22, 12, 1.5)} fill={C.cream} /><Words x={0} y={-34 - children.length * 46} size={36} a="middle" c={C.maroon} lh={1.2}>{children}</Words></G>;
const rules = [["A parent", "says yes first."], ["Hands,", "not faces."], ["Every number", "has a source."], ["No borrowed", "songs."]];
const buoys: Scene = {
  id: "buoys", bg: C.night, steps: ["We stay inside the buoys. A parent says yes first. Hands, not faces. Every number has a source. No borrowed songs.", "From May 2027, the data law asks for a parent’s consent. We begin now."],
  draw: (n) => {
    const { t, b, bt, tall } = n, h = tall ? 700 : 440, at: P[] = tall ? [[240, 960], [660, 1090], [240, 1330], [660, 1460]] : [[230, 640], [600, 760], [950, 640], [1300, 780]], sg = b ? smooth(bt, 1.3, 1.6) : 0;
    const mum = { top: C.coral, low: C.leaf, trim: C.sun, pat: "bud" };
    return (
      <g><Blocks /><Fill c={C.night} />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 313) % (tall ? 900 : 1600)} cy={(i * 97) % h} r={2 + (i % 3)} fill={C.foam} opacity={0.6} />)}
        <G x={tall ? 740 : 1440} y={h + 30} s={tall ? 0.72 : 0.7}><Lighthouse t={t} on={0.45} /></G>
        <Sea t={t} rows={[{ y: h, L: 160, a: 18, c: C.blue, v: 10 }, { y: h + (tall ? 330 : 170), L: 230, a: 26, c: C.deep, v: 18 }, { y: h + (tall ? 760 : 360), L: 300, a: 30, c: C.abyss, v: 24 }]} />
        {b === 0 && at.map(([x, y], i) => <G key={i} x={x} y={y + sway(t, 3.2, 9, i * 1.3)} r={sway(t, 3.2, 3, i * 1.3)}><G y={-112}><Sign w={tall ? 350 : 326} k={pop(bt, 0.6 + i * 0.6)}>{rules[i]}</Sign></G><Buoy c={[C.maroon, C.leaf, C.coral, C.blue][i]} /><path d="M-90 6q22 -16 45 0t45 0t45 0t45 0V40H-90Z" fill={i % 2 ? C.abyss : C.deep} opacity={0.85} /></G>)}
        {b === 0 && !tall && <Pen d={line([[-60, 640], [230, 656], [600, 776], [950, 656], [1300, 796], [1700, 700]])} c={C.sand} w={4} o={0.4} />}
        {b === 1 && <G x={tall ? 450 : 1010} y={tall ? 1080 : 560}><G s={pop(bt, 0.3, 0.8)} r={-2}><Ink d={box(-250, -220, 500, 440, 8, 3)} fill={C.cream} off={10} w={6} /><Words x={0} y={-138} size={50} a="middle" c={C.maroon}>May we?</Words>{[["Which photo or film", 0], ["Where it will go", 1], ["How to say no later", 2]].map(([w, i]) => <g key={w as string}><path d={box(-206, -88 + (i as number) * 58, 32, 32, 5, 0.8)} fill={C.white} stroke={C.ink} strokeWidth={4} /><Small x={-156} y={-62 + (i as number) * 58} size={29} w={700} c={C.ink}>{w as string}</Small>{go(bt, 0.8 + (i as number) * 0.25) > 0.5 && <Pen d={`M-200 ${-72 + (i as number) * 58}l9 11l20 -24`} c={C.leaf} w={7} />}</g>)}
          <Pen d="M-206 160H60" w={3.4} /><path d="M-190 150c14 -50 30 -50 26 -14s22 10 30 -14s14 -4 10 16s26 2 40 -12s18 20 36 4s28 -4 62 2" fill="none" stroke={C.blue} strokeWidth={6} strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - sg)} /><Small x={-206} y={194} size={22} w={700} c={C.blue}>A parent signs</Small></G>
          <G x={tall ? 180 : 380} y={tall ? 560 : 330} s={tall ? 1.5 : 1.3} o={go(bt, 0.5)}><Adult {...mum} bindi hair="bun" look={-1} eyes="down" l={[[-70, -190], [-116 + sg * 16, -186]]} r={[[50, -186], [34, -140]]} /></G></G>}
        {b === 0 ? <Title n={n} lines={["We stay inside the buoys."]} tallLines={["We stay inside", "the buoys."]} size={88} /> : <Title n={n} lines={["We begin", "with a yes."]} tallLines={["We begin", "with a yes."]} size={104} y={170} ts={112} />}
        {b === 1 && <Small x={tall ? 450 : 114} y={tall ? 430 : 360} size={tall ? 36 : 32} a={tall ? "middle" : "start"} c={C.sun} o={go(bt, 1.2)}>{tall ? ["From May 2027, the data law", "asks for a parent’s consent."] : ["From May 2027,", "the data law asks for", "a parent’s consent."]}</Small>}
        {b === 1 && <Note n={n} at={2} x={114} y={500} ty={530} tall={["Digital Personal Data", "Protection Rules, 2025"]}>Digital Personal Data Protection Rules, 2025</Note>}
      </g>
    );
  },
};

// ---------- tides
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], level = [0.62, 1, 0.94, 0.42, 0.1, 0.36, 0.5, 0.46, 0.7, 0.44, 0.6, 0.78];
const days: { d: string; w: string; p: string[]; m: number }[] = [{ d: "11 January", w: "Pre-board II", p: ["“Phone away.", "Sleep.”"], m: 0.35 }, { d: "15 February", w: "Finals, IX and XI", p: ["“Eat together.", "Ask less.”"], m: 1.5 }, { d: "15 March", w: "New session", p: ["“The first bye", "at the gate.”"], m: 2.5 }];
const tide: Scene = {
  id: "tide", bg: C.deep, steps: ["A school year has tides.", "Right pearl, right day."],
  draw: (n) => {
    const { t, b, bt, tall } = n, X = (m: number) => (tall ? 60 : 90) + m * (tall ? 71 : 129), Y = (m: number) => { const i = clamp(Math.floor(m), 0, 10), k = m - i; return (tall ? 1190 : 690) - (tall ? 380 : 290) * (b ? mix(1, 0.6, go(bt, 0, 0.8)) : 1) * mix(level[i], level[i + 1], (1 - Math.cos(clamp(k) * Math.PI)) / 2); };
    const pts: P[] = Array.from({ length: 45 }, (_, i) => [X(i / 4), Y(i / 4) + sway(t, 3, 7, i * 0.5)]), rise = go(t, 0.2, 1.8), body = `M-3000 ${pts[0][1]}L${line(pts).slice(1)}L4400 ${pts[44][1]}V2600H-3000Z`, bm = t >= STILL ? 7.4 : (t * 0.42) % 11;
    return (
      <g><Blocks /><Fill c={C.night} />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 313) % (tall ? 900 : 1600)} cy={(i * 131) % 520} r={2 + (i % 3)} fill={C.foam} opacity={0.6} />)}
        <G x={tall ? 730 : 1400} y={tall ? 480 : 150} o={tall && b ? 0 : 1}><Glow id="moon" r={230} c={C.cream} o={0.7} /><circle r={72} fill={C.cream} stroke={C.ink} strokeWidth={5} /><circle cx={-20} cy={-14} r={13} fill={C.sand} /><circle cx={24} cy={22} r={9} fill={C.sand} /><circle cx={16} cy={-30} r={7} fill={C.sand} /></G>
        <G y={(1 - rise) * 420}>{b === 0 && <G x={X(bm)} y={Y(bm) + 6 + sway(t, 2, 4)} s={0.42}><Boat c={C.maroon} sails={C.cream} flag={C.sun} /></G>}<path d={body} fill={C.blue} /><path d={body} fill="url(#scale)" opacity={0.28} /><path d={body} fill="none" stroke={C.foam} strokeWidth={10} transform="translate(0 9)" /><path d={body} fill="none" stroke={C.ink} strokeWidth={5} /></G>
        <rect x={-2600} y={tall ? 1290 : 780} width={7000} height={3000} fill={C.abyss} /><Pen d={`M-2600 ${tall ? 1290 : 780}H4400`} w={5} />
        {months.map((m, i) => <Small key={m} x={X(i)} y={tall ? 1346 : 836} size={tall ? 27 : 30} a="middle" c={i < 3 && b ? C.sun : C.cream}>{m}</Small>)}
        {b === 1 && days.map(({ d, w, p, m }, i) => { const cx = tall ? 450 : [330, 760, 1190][i], cy = tall ? 450 + i * 200 : 316, k = pop(bt, 0.4 + i * 0.7); return <g key={d}>{!tall && <path d={`M${X(m)} ${Y(m)}Q${X(m)} ${Y(m) - 60} ${cx} ${cy + 100}`} fill="none" stroke={C.sun} strokeWidth={5} strokeDasharray="12 10" opacity={k} />}<G x={X(m)} y={Y(m)} s={k}><Pearl id={`tp${i}`} r={26} /></G><G x={cx} y={cy + sway(t, 4, 5, i)} s={k}><Ink d={tall ? box(-340, -88, 680, 170, 12, 2) : box(-200, -140, 400, 270, 12, 2)} fill={C.cream} w={6} />{tall ? <><Small x={-300} y={-22} size={34} w={800} c={C.maroon}>{d}</Small><Small x={-300} y={28} size={28} w={700} c={C.blue}>{w}</Small><Words x={310} y={-10} size={44} a="end" c={C.ink}>{p}</Words></> : <><Small x={0} y={-86} size={32} w={800} a="middle" c={C.maroon}>{d}</Small><Small x={0} y={-46} size={25} w={700} a="middle" c={C.blue}>{w}</Small><Words x={0} y={30} size={48} a="middle" c={C.ink}>{p}</Words></>}</G></g>; })}
        {b === 0 ? <Title n={n} lines={["A school year has tides."]} tallLines={["A school year", "has tides."]} size={92} ts={104} /> : <Title n={n} lines={["Right pearl. Right day."]} tallLines={["Right pearl.", "Right day."]} size={92} ts={96} ty={170} />}
        {b === 1 && <Note n={n} at={2.4} x={1490} a="end" y={884} ty={1450} tall={["Dates from the Saket Nagar planner"]}>Dates from the Saket Nagar planner</Note>}
      </g>
    );
  },
};

// ---------- your flag
const Quay = ({ x, y, w }: { x: number; y: number; w: number }) => <g>{Array.from({ length: Math.floor(w / 110) }, (_, i) => <Ink key={i} d={box(x + 30 + i * 110, y, 24, 700, 4, 1)} fill={C.wine} off={0} />)}<Ink d={box(x, y - 16, w, 40, 5, 1.5)} fill={C.amber} /></g>;
const logRows = ["Watched to the end", "Saved for later", "Questions to your counsellors"];
const flag: Scene = {
  id: "flag", bg: C.sea, steps: ["Nothing sails without your flag.", "Each month, we open the log together. What worked, and what did not."],
  draw: (n) => {
    const { t, b, bt, tall } = n, h = tall ? 900 : 470, up = go(bt, 1.1, 1.1), sail = smooth(bt, 2.2, 5), px = tall ? 210 : 420, qy = h + (tall ? 210 : 130), s = tall ? 1.5 : 1.25, pole = tall ? 620 : 440;
    if (b === 1) return (
      <g><Blocks /><Fill c={C.maroon} /><rect x={-2600} y={-2600} width={7000} height={7000} fill="url(#scale)" opacity={0.12} />
        <G x={tall ? 450 : 800} y={tall ? 1000 : 520} s={pop(bt, 0.1, 0.8)} r={-1}>
          <Ink d={tall ? box(-410, -560, 820, 1120, 14, 4) : box(-680, -310, 1360, 620, 14, 4)} fill={C.blue} off={10} w={6} /><Ink d={tall ? box(-380, -530, 760, 1060, 8, 3) : box(-650, -284, 1300, 568, 8, 3)} fill={C.cream} off={0} />
          {!tall && <Pen d="M0 -284V284" w={5} o={0.5} />}
          <G x={tall ? -330 : -600} y={tall ? -460 : -214}><Words x={0} y={16} size={52} c={C.maroon}>What we count</Words>{logRows.map((w, i) => <G key={w} y={86 + i * (tall ? 104 : 116)} o={go(bt, 0.8 + i * 0.4)}><G x={24} y={6} s={0.5}><Shell c={[C.coral, C.sun, C.sea][i]} /></G><Small x={68} y={14} size={tall ? 34 : 31} c={C.ink}>{w}</Small><Pen d={`M68 48H${tall ? 640 : 530}`} c={C.aqua} w={4} /></G>)}</G>
          <G x={tall ? -330 : 60} y={tall ? 60 : -214}><Words x={0} y={16} size={52} c={C.maroon}>What we say</Words>{[["“This one helped.”", C.leaf], ["“This one did not.”", C.coral], ["“Next month, we try…”", C.sea]].map(([w, c], i) => <G key={w} x={tall ? 330 : 270} y={96 + i * (tall ? 118 : 122)} s={pop(bt, 1.8 + i * 0.5)}><Ink d={box(-270, -42, 540, 84, 24, 1.5)} fill={c} off={4} /><Words x={0} y={14} size={42} a="middle" c={C.white}>{w}</Words></G>)}</G>
        </G>
        <Title n={n} lines={["Each month, we open the log."]} tallLines={["Each month, we", "open the log."]} y={130} />
      </g>);
    return (
      <g><Blocks /><Fill c={C.sand} /><Fill c="url(#grain)" /><G x={tall ? 720 : 1330} y={h - 30}><Sun t={t} r={96} /></G>
        <Sea t={t} rows={[{ y: h, L: 150, a: 18, c: C.aqua, v: 11 }]} />
        <G x={mix(tall ? 560 : 940, tall ? 700 : 1330, sail)} y={h + (tall ? 210 : 130) + sway(t, 3, 8)} r={sway(t, 3, 2)} s={tall ? 1.1 : 1.05}><Boat c={C.blue} sails={C.cream} stripe={C.coral}><G x={-4} y={-150} s={0.36} r={3}><Post i={2} t={t} id="fp" /></G></Boat></G>
        <Sea t={t} rows={[{ y: h + (tall ? 250 : 160), L: 220, a: 26, c: C.sea, v: 18 }, { y: h + (tall ? 470 : 300), L: 300, a: 32, c: C.blue, v: 26 }]} />
        <Quay x={-200} y={qy} w={tall ? 640 : 900} />
        <Pen d={`M${px + 150} ${qy - 14}V${qy - pole}`} w={15} /><Pen d={`M${px + 150} ${qy - 14}V${qy - pole}`} c={C.cream} w={6} /><circle cx={px + 150} cy={qy - pole - 8} r={12} fill={C.sun} stroke={C.ink} strokeWidth={4.5} />
        <G x={px + 156} y={mix(qy - 190, qy - pole + 66, up)}><Ink d={blob([[0, -56], [70, -70 + sway(t, 1.2, 8)], [150, -50 + sway(t, 1.2, 8, 1)], [156, 20 + sway(t, 1.2, 8, 1)], [70, 12 + sway(t, 1.2, 8)], [0, 24]], 0)} fill={C.maroon} /><Words x={74} y={-6} size={46} a="middle" c={C.sun}>Yes</Words></G>
        <G x={px} y={qy - 14} s={s}><Adult top={C.teal} low={C.sun} trim={C.coral} pat="buti" bindi glasses look={1} hair="bun" mouth="smile" r={[[74, -222], [112, -250 + sway(bt, 0.5, up < 1 && up > 0 ? 18 : 0)]]} l={[[50, -196], [106, -200 - sway(bt, 0.5, up < 1 && up > 0 ? 18 : 0)]]} /></G>
        <Title n={n} c={C.maroon} lines={["Nothing sails without your flag."]} tallLines={["Nothing sails", "without your flag."]} size={78} y={110} ts={92} ty={200} />
      </g>
    );
  },
};

// ---------- six boats
const fleet = [["Pearls", "Saket Nagar", C.maroon, C.cream], ["Oyster", "Gandhi Nagar", C.blue, C.sun], ["Waves", "Rohit Nagar", C.teal, C.cream], ["Coral", "Ratibad", C.coral, C.cream], ["Zale", "Katara Extension", C.wine, C.sun], ["Fides", "Dwarka Dham", C.leaf, C.cream]];
const six: Scene = {
  id: "six", bg: C.sea, steps: ["Six campuses, six little boats, named after your e-magazines.", "One pearl, told in six voices. Each campus has its own teacher to tell it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, h = tall ? 520 : 300, at: P[] = tall ? [[240, 760], [660, 820], [240, 1150], [660, 1210], [240, 1530], [660, 1590]] : [[300, 452], [790, 438], [1290, 452], [310, 780], [800, 792], [1290, 780]], u = b ? (bt >= STILL ? 5 : clamp((bt - 0.4) / 0.75, 0, 5)) : 0, i0 = Math.min(4, Math.floor(u)), k = u - i0;
    const top = (i: number): P => [at[i][0], at[i][1] - 150];
    const boat = (i: number) => { const [nm, pl, c, sl] = fleet[i], lit = b ? pop(bt, 0.4 + i * 0.75) : 0; return <G key={nm} x={at[i][0]} y={at[i][1] + sway(t, 3.4, 8, i)} s={pop(t, 0.2 + i * 0.16, 0.8)}><G r={sway(t, 3.4, 1.8, i)} s={tall ? 0.98 : 0.76}>{lit > 0 && <G y={-130}><Glow id={`lit${i}`} r={230} o={0.8 * lit} /></G>}<Boat c={c} sails={sl} stripe={sl === C.sun ? C.cream : C.sun} name={nm} flag={lit > 0.5 ? C.sun : undefined}>{lit > 0 && <G x={-66} y={30} s={0.5 * lit}><Adult wear={i % 3 === 2 ? "kurta" : "saree"} top={[C.leaf, C.maroon, C.coral, C.blue, C.teal, C.maroon][i]} low={C.sun} hair={i % 3 === 2 ? "short" : i % 2 ? "plait" : "bun"} skin={[C.skin1, C.skin2, C.skin3][i % 3]} mouth="big" l={[[-56, -210], [-78, -262 + sway(t, 1.2, 10, i)]]} /></G>}</Boat></G><Small x={0} y={tall ? 78 : 66} size={tall ? 30 : 28} a="middle" c={C.white}>{pl}</Small></G>; };
    return (
      <g><Blocks /><Fill c={C.sand} /><Fill c="url(#grain)" />
        <Sea t={t} rows={[{ y: h, L: 150, a: 18, c: C.aqua, v: 10 }]} /><Sea t={t} pat={0.4} rows={[{ y: h + (tall ? 120 : 60), L: 210, a: 24, c: C.sea, v: 16 }]} />
        {(tall ? [0, 1] : [0, 1, 2]).map(boat)}<Sea t={t} pat={0.4} rows={[{ y: tall ? 960 : 610, L: 260, a: 26, c: C.blue, v: 22 }]} />{(tall ? [2, 3] : [3, 4, 5]).map(boat)}{tall && <><Sea t={t} pat={0.4} rows={[{ y: 1350, L: 300, a: 28, c: C.deep, v: 26 }]} />{[4, 5].map(boat)}</>}
        {b === 0 && <Small x={tall ? 450 : 114} y={tall ? 380 : 192} size={tall ? 31 : 27} a={tall ? "middle" : "start"} c={C.ink} o={go(bt, 1.4)}>{tall ? ["Named after your own e-magazines.", "The seventh, Misrod, is on its way."] : "Named after your own e-magazines. The seventh, Misrod, is on its way."}</Small>}
        {b === 1 && <G x={mix(top(i0)[0], top(i0 + 1)[0], k)} y={mix(top(i0)[1], top(i0 + 1)[1], k) - Math.sin(k * Math.PI) * 110}><Pearl id="hop" r={30} /></G>}
        {b === 0 ? <Title n={n} c={C.maroon} lines={["Six campuses, six boats."]} tallLines={["Six campuses,", "six boats."]} size={84} ts={96} ty={200} /> : <Title n={n} c={C.maroon} lines={["One pearl, told in six voices."]} tallLines={["One pearl,", "told in six voices."]} size={84} ts={96} ty={200} />}
      </g>
    );
  },
};

// ---------- a month
const string: Scene = {
  id: "string", bg: C.deep, steps: ["This is how they could look. Samples by Saath.", "One month, eight pearls. Four small films and four cards."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at: P[] = Array.from({ length: 8 }, (_, i) => tall ? [i % 2 ? 660 : 240, 500 + Math.floor(i / 2) * 330] : [235 + (i % 4) * 377, 370 + Math.floor(i / 4) * 348]), s = tall ? 0.9 : 0.93;
    return (
      <g><Blocks /><Fill c={C.blue} /><rect x={-2600} y={-2600} width={7000} height={7000} fill="url(#scale)" opacity={0.2} />
        {!tall && [198, 546].map((y) => <g key={y}><Pen d={`M-60 ${y - 6}Q800 ${y + 34} 1700 ${y - 6}`} c={C.ink} w={12} /><Pen d={`M-60 ${y - 6}Q800 ${y + 34} 1700 ${y - 6}`} c={C.sand} w={5} /></g>)}
        {at.map(([x, y], i) => { const film = posts[i].film, k = pop(t, 0.3 + i * 0.16), lift = b ? pop(bt, 0.4 + (film ? 0 : 0.9) + Math.floor(i / 2) * 0.14) : 0; return <G key={i} x={x} y={y + (1 - k) * -80 - Math.sin(clamp(lift) * Math.PI) * 26} r={sway(t, 4 + (i % 3), 1.6, i) + (i % 2 ? 1.2 : -1.2)} s={s * k}><Post i={i} t={t} id={`ps${i}`} /><G y={-172}><Pearl id={`pn${i}`} r={14} glow={0} /></G></G>; })}
        {b === 0 ? <Title n={n} lines={["This is how they could look."]} tallLines={["This is how", "they could look."]} y={104} size={72} ty={160} ts={82} /> : <Title n={n} lines={["One month. Four films, four cards."]} tallLines={["One month. Four", "films, four cards."]} y={104} size={72} ty={160} ts={82} />}
        {b === 1 && <Small x={tall ? 450 : 1500} y={tall ? 1672 : 100} size={tall ? 28 : 26} a={tall ? "middle" : "end"} c={C.sun} o={go(bt, 1)}>Our proposal</Small>}
      </g>
    );
  },
};

// ---------- begin
const steps3 = [["Ask", "The ten questions your", "counsellors hear most."], ["Make", "Four small films", "and four cards."], ["Look", "Open the log.", "Then you decide."]];
const begin: Scene = {
  id: "begin", bg: C.sand, steps: ["Begin with one campus, one month.", "Sagar means sea. Saath means together."],
  draw: (n) => {
    const { t, b, bt, tall } = n, h = tall ? 1000 : 560;
    if (b === 0) { const at: P[] = tall ? [[450, 560], [450, 940], [450, 1320]] : [[320, 520], [800, 520], [1280, 520]]; return (
      <g><Blocks /><Fill c={C.cream} /><Fill c="url(#grain)" /><Sea t={t} rows={[{ y: tall ? 1560 : 790, L: 190, a: 22, c: C.aqua, v: 14 }, { y: tall ? 1630 : 846, L: 240, a: 26, c: C.sea, v: 20 }]} />
        <Pen d={tall ? "M450 420V1500" : "M200 520H1400"} c={C.sand} w={16} />
        {steps3.map(([w, ...p], i) => <G key={w} x={at[i][0]} y={at[i][1]} s={pop(bt, 0.4 + i * 0.6)}><Ink d={box(-210, -180, 420, 340, 18, 2)} fill={[C.maroon, C.blue, C.teal][i]} w={6} /><G y={-168}><Pearl id={`st${i}`} r={42} glow={0} /><Words x={0} y={16} size={44} a="middle" c={C.maroon}>{String(i + 1)}</Words></G><Words x={0} y={-24} size={82} a="middle" c={C.sun}>{w}</Words><Small x={0} y={52} size={29} a="middle" c={C.white}>{p}</Small></G>)}
        <Title n={n} c={C.maroon} lines={["Begin with one campus. One month."]} tallLines={["Begin with one", "campus. One month."]} size={76} ts={88} ty={200} />
      </g>); }
    const bx = tall ? 560 : 1130;
    return (
      <g><Blocks /><Fill c={C.sand} /><Fill c="url(#grain)" /><G x={tall ? 690 : 1330} y={h - 50 + (1 - go(bt, 0, 1.6)) * 200}><Sun t={t} r={tall ? 130 : 145} /></G>
        <Sea t={t} rows={[{ y: h, L: 130, a: 17, c: C.aqua, v: 9 }, { y: h + 70, L: 190, a: 25, c: C.sea, v: 17 }]} />
        <G x={bx + sway(t, 9, 12)} y={h + (tall ? 280 : 196) + sway(t, 3.6, 8)} r={sway(t, 3.6, 2.2)} s={1.3}><Boat c={C.maroon} sails={C.cream} stripe={C.sun} flag={C.sun}><G x={-74} y={62} s={0.94}><Kid hair="plaits" look={-0.7} mouth="big" l={[[-52, -164], [-72, -214 + sway(t, 1.1, 10)]]} r={[[44, -112], [58, -84]]} /></G></Boat></G>
        <G x={tall ? 200 : 690} y={h + (tall ? 270 : 206) + sway(t, 3, 8, 1) + (1 - go(bt, 0.7, 0.9)) * 220}><path d={blob([[-52, 150], [-56, 74], [0, 56], [56, 74], [52, 150]], 0.6)} fill={C.teal} stroke={C.ink} strokeWidth={5} /><path d={`M42 92L84 40L${98 + sway(t, 1, 8)} -14`} fill="none" stroke={C.ink} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" /><path d={`M42 92L84 40L${98 + sway(t, 1, 8)} -14`} fill="none" stroke={C.teal} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /><circle cx={98 + sway(t, 1, 8)} cy={-24} r={14} fill={C.skin3} stroke={C.ink} strokeWidth={4.5} /><G s={1.1}><Head hair="bob" skin={C.skin3} mouth="big" look={0.7} /><circle r={57} cy={-4} fill={C.foam} fillOpacity={0.2} stroke={C.ink} strokeWidth={6} /></G></G>
        <Sea t={t} rows={[{ y: h + (tall ? 296 : 222), L: 270, a: 34, c: C.blue, v: 27 }, { y: h + (tall ? 520 : 330), L: 360, a: 40, c: C.deep, v: 36 }]} />
        <Title n={n} c={C.maroon} lines={["Sagar means sea.", "Saath means together."]} tallLines={["Sagar means sea.", "Saath means", "together."]} size={86} y={140} ts={100} ty={200} />
        <G o={go(bt, 1.4)}><G x={tall ? 340 : 114} y={tall ? 500 : 290}><Logo w={tall ? 220 : 200} /></G><Small x={tall ? 450 : 114} y={tall ? 650 : 424} size={tall ? 36 : 30} a={tall ? "middle" : "start"} c={C.ink}>{`WhatsApp ${saath.whatsappShown}`}</Small></G>
      </g>
    );
  },
};
export const partC = { salty, museum, crew, check, buoys, tide, flag, six, string, begin };
void [disc];
