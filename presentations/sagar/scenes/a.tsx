import { memo } from "react";
import { Blocks, Bubbles, C, Fill, G, Glow, Hindi, Ink, Pen, Sea, Small, Under, Words } from "../kit/print";
import { Adult, Kid } from "../kit/people";
import type { Look } from "../kit/people";
import { Boat, Campus, Coral, Fish, Palm, Speedboat, Sun, Trophy, Weed } from "../kit/things";
import { STILL, blob, box, clamp, cut, disc, go, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Logo } from "../kit/logo";
import type { Scene } from "./types";
import { Note, Title } from "./bits";

// ---------- the sea
const sea: Scene = {
  id: "sea", bg: C.sand, steps: ["Sagar means sea."],
  draw: (n) => {
    const { t, tall } = n, h = tall ? 960 : 560, up = go(t, 0.2, 2.2), bx = tall ? 470 : 1050;
    return (
      <g><Blocks /><Fill c={C.sand} /><Fill c="url(#grain)" />
        <G x={tall ? 640 : 1270} y={h - 30 + (1 - up) * 260}><Sun t={t} r={tall ? 150 : 165} /></G>
        {(tall ? [[120, h - 96, 0.42]] : []).map(([x, y, s], i) => <G key={i} x={x + sway(t, 16, 26, i)} y={y + 62} s={s}><Boat c={C.wine} sails={i ? C.sun : C.cream} stripe={C.maroon} /></G>)}
        <Sea t={t} rows={[{ y: h, L: 130, a: 17, c: C.aqua, v: 9 }, { y: h + 80, L: 190, a: 27, c: C.sea, v: 17 }]} />
        <G x={bx + sway(t, 9, 14)} y={h + 214 + sway(t, 3.6, 9)} r={sway(t, 3.6, 2.4)} s={tall ? 1.6 : 1.42}>
          <Boat c={C.maroon} sails={C.cream} stripe={C.sun} flag={C.sun}><G x={-74} y={62} s={0.94}><Kid hair="plaits" look={-0.5} mouth="big" l={[[-52, -164], [-72, -214 + sway(t, 1.3, 9)]]} r={[[44, -112], [58, -84]]} /></G></Boat>
        </G>
        <Sea t={t} rows={[{ y: h + 210, L: 270, a: 38, c: C.blue, v: 27 }, { y: h + (tall ? 420 : 330), L: 360, a: 44, c: C.deep, v: 36 }]} />
        <G x={tall ? 450 : 110} y={tall ? 120 : 76} o={go(t, 0.3)}><Logo x={tall ? -85 : 0} w={170} /></G>
        <Title n={n} c={C.maroon} lines={["Sagar", "means sea."]} y={290} size={134} ty={350} ts={148} at={0.9} />
        <Small x={tall ? 450 : 116} y={tall ? 580 : 484} size={tall ? 34 : 28} a={tall ? "middle" : "start"} c={C.ink} o={go(t, 1.9)}>A short story, for Sagar Public School</Small>
      </g>
    );
  },
};

// ---------- the shirt
const collar = cut([[-150, -330], [0, -170], [150, -330], [196, -236], [44, -86], [0, -30], [-44, -86], [-196, -236]], 14, 2), chest = blob([[-300, -330], [-150, -372], [150, -372], [300, -330], [420, -180], [440, 700], [-440, 700], [-420, -180]], 2), sleeveSeam = "M-300 -120Q-318 160 -306 700M300 -120Q318 160 306 700";
const badge: Scene = {
  id: "shirt", bg: C.maroon, steps: ["The sea is on every child’s shirt.", "Next to it, your motto. Learning makes us humble."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 1.1) : 0, r = mix(tall ? 150 : 138, tall ? 250 : 235, k), cx = tall ? 450 : mix(1215, 1130, k), cy = tall ? mix(1130, 520, k) : mix(560, 470, k);
    return (
      <g><Blocks /><Fill c={C.cream} /><Fill c="url(#grain)" />
        <G x={tall ? 450 : mix(1140, 1020, k)} y={tall ? mix(1110, 420, k) : mix(640, 700, k)} s={mix(tall ? 1.02 : 0.98, tall ? 2.1 : 2.3, k)} r={b ? 0 : sway(t, 4, 0.8)}>
          <Pen d="M0 -340V-420Q2 -446 28 -452Q62 -460 58 -494Q52 -524 20 -522Q0 -520 -8 -502" w={13} /><path d="M-128 -346Q0 -300 128 -346Q0 -396 -128 -346Z" fill={C.wine} stroke={C.ink} strokeWidth={6} />
          <Ink d={chest} fill={C.maroon} w={7} off={8} /><Pen d={sleeveSeam} w={5} o={0.6} /><Ink d={collar} fill={C.coral} w={7} off={0} /><Pen d="M0 -30V700" w={4} o={0.4} /><circle cx={0} cy={40} r={11} fill={C.sun} stroke={C.ink} strokeWidth={4} />
        </G>
        <defs><clipPath id="bdg"><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
        <circle cx={cx + 6} cy={cy + 5} r={r + 15} fill={C.sun} /><circle cx={cx} cy={cy} r={r + 15} fill={C.sun} stroke={C.ink} strokeWidth={7} />
        <g clipPath="url(#bdg)"><circle cx={cx} cy={cy} r={r} fill={C.foam} /><Sea t={t} pat={0.7} rows={[{ y: cy - r * 0.18, L: 96, a: 15, c: C.aqua, v: 16, bob: 3 }, { y: cy + r * 0.16, L: 130, a: 20, c: C.sea, v: 24, bob: 4 }, { y: cy + r * 0.54, L: 170, a: 24, c: C.blue, v: 32, bob: 4 }]} /></g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.ink} strokeWidth={6} />
        {b === 0 ? <Title n={n} c={C.maroon} lines={["The sea is on", "every child’s", "shirt."]} tallLines={["The sea is on", "every child’s shirt."]} y={340} size={92} ty={230} ts={84} />
          : <><Title n={n} c={tall ? C.cream : C.cream} lines={["Learning", "makes us", "humble."]} tallLines={["Learning makes", "us humble."]} y={270} size={104} ty={960} ts={96} />
            <Hindi word="motto" x={tall ? 450 : 114} y={tall ? 1200 : 600} size={tall ? 88 : 82} c={C.sun} a={tall ? "middle" : "start"} o={go(bt, 1)} />
            <Small x={tall ? 450 : 116} y={tall ? 1330 : 676} size={tall ? 36 : 29} w={700} a={tall ? "middle" : "start"} c={C.cream} o={go(bt, 1.8)}>{tall ? ["Maybe that is why your best", "stories are never told."] : ["Maybe that is why your best", "stories are never told."]}</Small></>}
        <Note n={n} c={b || tall ? C.cream : C.ink} x={110} y={852}>Our drawing. Your real crest stays as it is.</Note>
      </g>
    );
  },
};

// ---------- the waves everyone sees
const curl = "M-330 220C-200 210 -150 60 -50 -50C30 -138 150 -134 184 -48C200 4 164 44 118 28C150 6 132 -44 82 -34C24 -22 6 64 46 130C84 190 200 218 330 220Z", foamLine = "M-268 200C-160 176 -112 52 -26 -40C44 -112 138 -104 160 -44M-196 208C-108 178 -80 92 -16 16C6 -8 20 -22 40 -34M-118 212C-60 180 -48 120 -10 62";
const Curl = ({ c }: { c: string }) => <g><path d={curl} fill={c} transform="translate(8 6)" /><path d={curl} fill={c} /><path d={curl} fill="url(#scale)" opacity={0.3} /><Pen d={foamLine} c={C.foam} w={10} /><Pen d={curl} w={6.5} />{[[196, 58, 9], [214, 16, 12], [222, -36, 8], [186, -96, 10]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={C.foam} stroke={C.ink} strokeWidth={4} />)}</g>;
const Stagelet = ({ t }: { t: number }) => <g><Ink d={box(-150, -18, 300, 26, 5, 1)} fill={C.amber} /><Ink d={cut([[-150, -210], [-92, -210], [-112, -18], [-150, -18]], 5)} fill={C.maroon} off={0} /><Ink d={cut([[150, -210], [92, -210], [112, -18], [150, -18]], 5)} fill={C.maroon} off={0} /><Ink d={cut([[-160, -236], [160, -236], [160, -196], [80, -178], [0, -196], [-80, -178], [-160, -196]], 6)} fill={C.maroon} off={0} />{[-46, 46].map((x, i) => <G key={x} x={x} y={-16} s={0.66}><Kid wear="frock" top={i ? C.sun : C.coral} pat="bud" hair="plaits" skin={i ? C.skin2 : C.skin1} mouth="big" l={[[-48, -168], [-34, -220 + sway(t, 0.9, 8, i)]]} r={[[48, -168], [34 + sway(t, 0.9, 6), -220]]} /></G>)}</g>;
const waves: Scene = {
  id: "waves", bg: C.sand, steps: ["Everyone sees the waves.", "They are good waves. They earned the claps."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at: P[] = tall ? [[260, 760], [640, 1090], [280, 1400]] : [[330, 610], [810, 640], [1290, 600]], s = tall ? 1.02 : 1.02;
    const fact = [["26 annual functions"], ["85,000 views on", "your 25-year film"], ["100%, your top", "score in Class X"]];
    return (
      <g><Blocks /><Fill c={C.sand} /><Fill c="url(#grain)" />
        <Sea t={t} rows={[{ y: tall ? 640 : 620, L: 170, a: 22, c: C.aqua, v: 14 }, ...(tall ? [{ y: 980, L: 210, a: 26, c: C.sea, v: 20 }, { y: 1300, L: 230, a: 28, c: C.blue, v: 24 }] : [])]} />
        {at.map(([x, y], i) => { const k = pop(t, 0.3 + i * 0.45, 0.8), bob = sway(t, 3.4, 13, i * 1.4); return (
          <G key={i} x={x} y={y + (1 - k) * 420 + bob} s={s}><Curl c={[C.sea, C.blue, C.sea][i]} />
            <G x={i === 0 ? 20 : 42} y={i === 0 ? -112 : -120} r={sway(t, 3.4, 3, i * 1.4)}>{i === 0 ? <Stagelet t={t} /> : i === 1 ? <G><Ink d={box(-128, -176, 256, 172, 14, 1.5)} fill={C.ink} /><path d={box(-114, -162, 228, 144, 5, 1)} fill={C.maroon} /><circle cx={0} cy={-90} r={38} fill={C.cream} stroke={C.ink} strokeWidth={5} /><path d="M-12 -110L22 -90L-12 -70Z" fill={C.maroon} /></G> : <G s={1.16}><Trophy /><Small x={0} y={-84} size={29} w={800} a="middle" c={C.ink}>100%</Small></G>}</G>
          </G>); })}
        <Sea t={t} rows={tall ? [{ y: 1560, L: 280, a: 34, c: C.deep, v: 34 }] : [{ y: 756, L: 250, a: 30, c: C.blue, v: 26 }, { y: 830, L: 330, a: 34, c: C.deep, v: 34 }]} />
        {b === 1 && at.map(([x, y], i) => <G key={i} x={x} y={tall ? y + 156 : 800} s={pop(bt, 0.3 + i * 0.35)}><Ink d={box(tall ? -165 : -196, -46, tall ? 330 : 392, 92, 16, 2)} fill={C.cream} /><Words x={0} y={fact[i].length > 1 ? -4 : 13} size={fact[i].length > 1 ? 31 : tall ? 31 : 37} a="middle" c={C.maroon} lh={1.12}>{fact[i]}</Words></G>)}
        {b === 1 && Array.from({ length: 22 }, (_, i) => { const q = t >= STILL ? 0.35 : clamp(bt / 2.6 - (i % 7) * 0.05); return <G key={i} x={(tall ? 40 : 60) + i * (tall ? 39 : 70)} y={mix(tall ? 420 : 190, tall ? 1500 : 760, q) + ((i * 67) % 130)} r={i * 37 + q * 300} o={q > 0 && q < 1 ? 1 - q : 0}><rect x={-10} y={-6} width={20} height={12} fill={[C.maroon, C.coral, C.white, C.sea][i % 4]} stroke={C.ink} strokeWidth={3} /></G>; })}
        {b === 0 ? <Title n={n} c={C.maroon} lines={["Everyone sees the waves."]} tallLines={["Everyone sees", "the waves."]} y={130} /> : <Title n={n} c={C.maroon} lines={["They are good waves."]} tallLines={["They are", "good waves."]} y={130} />}
        {b === 1 && <Note n={n} c={tall ? C.cream : C.ink} y={196} x={114} ty={1652} tall={["From your website and YouTube, 30 December 2026."]} at={1.6}>From your website and YouTube, 30 December 2026.</Note>}
      </g>
    );
  },
};

// ---------- below
const Air = ({ id, r, children, t, i }: { id: string; r: number; children: React.ReactNode; t: number; i: number }) => <G y={sway(t, 5, 9, i)}><defs><clipPath id={id}><circle r={r} /></clipPath></defs><circle r={r} fill="#dff1f8" /><g clipPath={`url(#${id})`}><path d={`M${-r} ${r * 0.56}H${r}V${r}H${-r}Z`} fill={C.sand} />{children}</g><circle r={r} fill="none" stroke={C.ink} strokeWidth={6} /><circle r={r - 11} fill="none" stroke={C.white} strokeWidth={5} strokeDasharray={`${r * 1.1} ${r * 5}`} strokeLinecap="round" transform="rotate(200)" /></G>;
const below: Scene = {
  id: "below", bg: C.abyss, steps: ["But a sea is deep.", "Down here is where your teachers work."],
  draw: (n) => {
    const { t, b, bt, tall } = n, sink = b ? 1 : smooth(t, 1, 3.2), H = tall ? 1700 : 900, dy = -sink * H * 1.02;
    const at: P[] = tall ? [[250, 640], [650, 800], [240, 1080], [650, 1260]] : [[250, 610], [612, 680], [980, 600], [1345, 670]], r = tall ? 178 : 172;
    const inside = (i: number) => [
      <g key={0}><G x={-58} y={128} s={0.98}><Adult kneel look={1} bindi pat="buti" r={[[74, -96], [92, -50]]} l={[[-14, -128], [40, -104]]} eyes="down" /></G><G x={74} y={124} s={0.98}><Kid hair="crop" look={-1} mouth="smile" skin={C.skin2} /></G></g>,
      <g key={1}><G x={-60} y={136} s={0.92}><Kid hair="plaits" eyes="down" mouth="sad" r={[[34, -110], [16, -92]]} /></G><G x={62} y={136} s={0.86}><Adult top={C.leaf} low={C.maroon} trim={C.coral} look={-1} hair="plait" l={[[-70, -196], [-112, -160]]} tilt={-8} /></G></g>,
      <g key={2}><G x={-62} y={138} s={0.78}><Adult wear="shirt" top={C.aqua} low={C.ink} trim={C.white} hair="short" tash look={1} r={[[60, -210], [86, -238 + sway(t, 2, 5)]]} /></G><G x={74} y={134} s={0.98}><Kid hair="bob" look={-1} mouth="o" r={[[44, -160], [54, -208]]} /></G></g>,
      <g key={3}><G x={-4} y={140} s={0.86}><Adult top={C.blue} low={C.coral} trim={C.sun} glasses hair="greybun" pat="bud" l={[[-66, -190], [-86, -132]]} r={[[66, -190], [86, -132]]} mouth="big" /></G><G x={-94} y={136} s={0.8}><Kid hair="crop" look={0.8} /></G><G x={94} y={136} s={0.8}><Kid hair="plaits" skin={C.skin3} look={-0.8} /></G></g>,
    ][i];
    return (
      <g><Blocks />
        <G y={dy}><Fill c={C.sand} /><Fill c="url(#grain)" />
          <G x={tall ? 640 : 1200} y={(tall ? 620 : 390) + sway(t, 3.4, 8)} r={sway(t, 3.4, 2)} s={1.1}><Boat c={C.maroon} sails={C.cream} flag={C.sun} /></G>
          <Under t={t} surface top={tall ? 640 : 410} step={tall ? 520 : 300} />
          <G y={H * 1.02}>
            <G x={tall ? 90 : 90} y={H + 20} s={1.1}><Weed t={t} /></G><G x={tall ? 820 : 1530} y={H + 10} s={1.2}><Weed t={t} i={2} c={C.teal} /></G><G x={tall ? 480 : 800} y={H + 30}><Coral /></G>
            <G x={(tall ? 460 : 1180) + sway(t, 11, 70)} y={tall ? 460 : 270} s={0.8}><Fish t={t} /></G>
            <Bubbles t={t} x={tall ? 450 : 800} y={H} h={H} w={300} n={10} />
            {b === 1 && at.map(([x, y], i) => <G key={i} x={x} y={y} s={pop(bt, 0.3 + i * 0.4, 0.7)}><Air id={"air" + i} r={r} t={t} i={i}>{inside(i)}</Air></G>)}
          </G></G>
        {b === 0 ? <G o={go(t, 2.6)}><Words x={tall ? 450 : 110} y={tall ? 780 : 430} size={tall ? 116 : 128} a={tall ? "middle" : "start"} c={C.cream}>{tall ? ["But a sea", "is deep."] : ["But a sea", "is deep."]}</Words></G> : <Title n={n} lines={["Down here is where", "your teachers work."]} tallLines={["Down here is", "where your", "teachers work."]} y={140} size={78} />}
      </g>
    );
  },
};

// ---------- new boats
const years = [["2001", "Saket Nagar"], ["2005", "Gandhi Nagar"], ["2014", "Rohit Nagar"], ["2018", "Ratibad"], ["2019", "Katara Extension"], ["2022", "Dwarka Dham"]];
const boats: Scene = {
  id: "depth", bg: C.sand, steps: ["New boats come fast.", "Depth takes 25 years."],
  draw: (n) => {
    const { t, b, bt, tall } = n, h = mix(tall ? 900 : 520, tall ? 720 : 310, b ? go(bt, 0, 1.2) : 0), zoom = (i: number) => { const q = t >= STILL ? 0.32 + i * 0.22 : ((t * 0.16 + i * 0.36) % 1); return mix(-300, tall ? 1200 : 1950, q); };
    const x0 = tall ? 260 : 800, step = tall ? 132 : 84;
    return (
      <g><Blocks /><Fill c={C.sand} /><Fill c="url(#grain)" />
        <G x={tall ? 120 : 1500} y={h + 30} s={1.1} o={b ? 1 - go(bt, 0, 0.3) : 1}><Palm /></G><G x={tall ? 700 : 1240} y={h + 4} s={tall ? 0.7 : 0.8} o={b ? 1 - go(bt, 0, 0.3) : 1}><Campus /></G>
        <Sea t={t} rows={[{ y: h, L: 150, a: 20, c: C.aqua, v: 12 }]} />
        {b === 0 && [0, 1, 2].map((i) => <G key={i} x={zoom(i)} y={h + 70 + i * (tall ? 170 : 96) + sway(t, 1.1, 7, i)} s={0.9 + i * 0.16} r={-4 + sway(t, 1.1, 2, i)}><Pen d="M-190 20H-300M-180 -8H-262M-196 44H-350" c={C.foam} w={9} /><Speedboat c={[C.coral, C.leaf, C.sun][i]} />{[0, 1, 2, 3].map((q) => <G key={q} x={-46 - q * 34} y={-124 - (q % 2) * 12 + sway(t, 0.8, 6, q)} ><Ink d={cut([[-14, -10], [14, -10], [0, 18]], 3)} fill={[C.maroon, C.sun, C.blue, C.white][q]} off={0} w={3.5} /></G>)}</G>)}
        {b === 0 && <Sea t={t} rows={[{ y: h + (tall ? 470 : 250), L: 240, a: 34, c: C.sea, v: 26 }, { y: h + (tall ? 620 : 330), L: 320, a: 38, c: C.blue, v: 34 }]} />}
        {b === 1 && <g><G y={0} o={go(bt, 0.1, 0.7)}><Under t={t} top={h} step={tall ? 300 : 190} surface /></G>
          <G x={x0} y={h - 6 + sway(t, 3.4, 6)} r={sway(t, 3.4, 1.5)} s={tall ? 1.05 : 0.92}><Boat c={C.maroon} sails={C.cream} flag={C.sun} /></G>
          <path d={`M${x0} ${h + 30}V${h + 30 + go(bt, 0.6, 2.4) * (step * 6 + 6)}`} stroke={C.cream} strokeWidth={7} strokeDasharray="16 10" fill="none" />
          {years.map(([y, p], i) => { const k = pop(bt, 0.9 + i * 0.34); return <G key={y} x={x0} y={h + 84 + i * step + (tall ? 30 : 6)}><circle r={15 * k} fill={C.sun} stroke={C.ink} strokeWidth={4.5} /><G o={go(bt, 1 + i * 0.34)}><Words x={-40} y={17} size={tall ? 60 : 50} a="end" c={C.sun}>{y}</Words><Small x={40} y={13} size={tall ? 38 : 31} c={C.cream}>{p}</Small></G></G>; })}
          <G x={tall ? 800 : 1330 + sway(t, 12, 60)} y={h + (tall ? 900 : 380)} s={0.8}><Fish t={t} c={C.coral} c2={C.sun} /></G></g>}
        {b === 0 ? <Title n={n} c={C.maroon} lines={["New boats come fast."]} tallLines={["New boats", "come fast."]} /> : <Title n={n} c={tall ? C.maroon : C.cream} lines={["Depth", "takes", "25 years."]} tallLines={["Depth takes", "25 years."]} y={tall ? 0 : 520} size={92} ty={180} />}
      </g>
    );
  },
};

// ---------- 15,000 children
const Tiny = memo(({ i }: { i: number }) => { const sk = [C.skin1, C.skin2, C.skin3][i % 3], girl = i % 2; return <g>{girl ? <><circle cx={-25} cy={16} r={10} fill={C.hair} stroke={C.ink} strokeWidth={3} /><circle cx={25} cy={16} r={10} fill={C.hair} stroke={C.ink} strokeWidth={3} /></> : null}<path d="M-36 76Q-36 32 0 32T36 76Z" fill={C.maroon} stroke={C.ink} strokeWidth={4} /><path d="M-10 34L0 48L10 34" fill={C.coral} stroke={C.ink} strokeWidth={3} /><circle r={26} fill={sk} stroke={C.ink} strokeWidth={4} /><path d="M-27 -2Q-30 -31 0 -32T27 -2Q16 -18 0 -17T-27 -2Z" fill={C.hair} stroke={C.ink} strokeWidth={3} /><circle cx={-9} cy={3} r={3} fill={C.ink} /><circle cx={9} cy={3} r={3} fill={C.ink} /><path d="M-6 12q6 6 12 0" stroke={C.ink} strokeWidth={2.6} fill="none" strokeLinecap="round" /></g>; });
Tiny.displayName = "Tiny";
const wonder: Scene = {
  id: "wonder", bg: C.blue, steps: ["A new parent sees 15,000 children.", "And wonders: will anyone know mine?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, rows = tall ? 8 : 6, cols = tall ? 11 : 19, gx = tall ? 96 : 96, y0 = tall ? 640 : 330, gy = tall ? 108 : 88, k = b ? go(bt, 0.1, 0.9) : 0, me: P = tall ? [450, 1000] : [980, 520];
    const mum: Look = { top: C.leaf, low: C.sun, trim: C.sun, pat: "buti", back: true, bindi: true };
    return (
      <g><Blocks /><Fill c={C.aqua} /><Fill c="url(#scale)" />
        {Array.from({ length: rows }, (_, r) => <G key={r} x={sway(t, 5 + r * 0.4, 12, r)} y={y0 + r * gy + sway(t, 3, 9, r * 0.8) + (1 - go(t, 0.1 + r * 0.12, 0.8)) * 500}>{Array.from({ length: cols }, (_, c) => <G key={c} x={(tall ? -40 : -60) + c * gx + (r % 2) * (gx / 2)}><Tiny i={r * 3 + c * 5} /></G>)}</G>)}
        {b === 1 && <><Fill c={C.night} />{null}</>}
        {b === 1 && <G o={0.3}>{Array.from({ length: rows }, (_, r) => <G key={r} x={sway(t, 5 + r * 0.4, 12, r)} y={y0 + r * gy + sway(t, 3, 9, r * 0.8)}>{Array.from({ length: cols }, (_, c) => <G key={c} x={(tall ? -40 : -60) + c * gx + (r % 2) * (gx / 2)}><Tiny i={r * 3 + c * 5} /></G>)}</G>)}</G>}
        {b === 1 && <G x={me[0]} y={me[1]}><Glow id="me" r={tall ? 460 : 400} o={k} /><G y={150 + sway(t, 2.6, 3)} s={mix(0.6, tall ? 1.9 : 1.6, k)}><Kid hair="crop" skin={C.skin2} eyes="open" look={-0.6} mouth="flat" bag={C.sun} l={[[-40, -118], [-30, -100]]} r={[[40, -118], [30, -100]]} /></G></G>}
        <G x={tall ? 200 : 250} y={tall ? 1660 : 960} s={tall ? 1.75 : 1.6}><Adult {...mum} /></G>
        {b === 1 && <G x={tall ? 560 : 560} y={tall ? 1380 : 690} s={pop(bt, 1.1)}>{null}</G>}
        <G>{b === 0 ? <><path d={box(-2600, -2600, 7000, 2600 + (tall ? 480 : 238), 0, 0)} fill={C.sand} /><Pen d={`M-2600 ${tall ? 480 : 238}H4400`} w={6} /><Title n={n} c={C.maroon} lines={["A new parent sees 15,000 children."]} tallLines={["A new parent sees", "15,000 children."]} y={144} size={78} ty={240} ts={86} /></> : <Title n={n} lines={["“Will anyone know mine?”"]} tallLines={["“Will anyone", "know mine?”"]} y={150} size={96} ty={230} ts={104} />}</G>
        <Note n={n} c={C.cream} a="end" x={1490} y={870} o={b ? 0.7 : 0}>We think every big school hears this one.</Note>
      </g>
    );
  },
};
export const partA = { sea, badge, waves, below, boats, wonder };
void disc;
