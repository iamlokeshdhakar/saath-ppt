import type { ReactNode } from "react";
import { All, C, Dot, Dots, G, Hindi, I, LINE, R, T, Tube, rr } from "../kit/ink";
import { Head, Person, Puff, Say, Walker, fit } from "../kit/people";
import type { Look } from "../kit/people";
import { Cap, Chair, Lane, Note, Slats, clamp, go, pop, sway } from "../kit/things";
import { STILL, mix, smooth } from "../kit/draw";
import { Logo } from "../kit/logo";
import type { Now, Scene } from "./types";

export const aunty: Look = { wear: "saree", top: C.pink, low: C.yellow, trim: C.yellow, hair: "bun", bindi: true };
export const didi: Look = { wear: "kurta", top: C.leaf, low: C.white, hair: "veil", cheek: C.yellow, trim: C.white, skin: C.skin3 };
export const uncle: Look = { wear: "kurta", top: C.white, low: C.wood, hair: "sides", hc: C.grey, tash: true, specs: true, trim: C.woodD };
export const chai: Look = { wear: "shirt", top: C.sky2, low: C.ink, trim: C.yellow, hair: "short", tash: true, skin: C.skin2 };
export const doctor: Look = { wear: "scrub", top: C.navy, hair: "tail", skin: C.skin3 };
export const kid: Look = { wear: "frock", top: C.yellow, hair: "plait" };

// ---------- 1. the cover
const suna: Scene = {
  id: "suna", bg: "#ffd3bd", steps: ["Suna hai… I heard that… A short story for City Dental Clinic."],
  draw: (n) => {
    const { t, tall } = n, feet = tall ? 1330 : 770, k = go(t, 0.2, 1.3), run = 1;
    const big = tall ? { x: 450, s: 1.1 } : { x: 1010, s: 1.16 };
    return (
      <Fragment0>
        <Lane n={n} evening={1} feet={feet} id="lane1" />
        <G x={tall ? 150 : 200} y={feet + 40} s={tall ? 1.05 : 1.08}><Person {...aunty} look={1} eyes="sly" mouth="say" r={[[66, -196], [46, -262 + sway(t, 1.8, 3)]]} /></G>
        <G x={mix(tall ? -700 : -900, big.x, k)} y={feet + (tall ? 70 : 72)} s={big.s}><Puff t={t} x={-300} s={1.2} /><Walker t={t} run={run} w={590} h={280} f={C.white} len={88} pace={0.7}><Hindi word="suna" y={56} size={196} c={C.pink} /></Walker></G>
        <G x={tall ? 450 : 70} y={tall ? 150 : 64} o={go(t, 0.4)}><path d={rr(tall ? -104 : 0, 0, 208, 84, 42)} fill={C.white} stroke={C.ink} strokeWidth={LINE} /><Logo x={tall ? -72 : 32} y={14} w={144} /></G>
        <G y={(1 - go(t, 1.1)) * 20} o={go(t, 1.1)}>
          <G x={tall ? 450 : 70} y={tall ? 280 : 176}><path d={rr(tall ? -331 : 9, 11, 680, tall ? 300 : 178, 12)} fill={C.ink} /><I d={rr(tall ? -340 : 0, 0, 680, tall ? 300 : 178, 12)} f={C.yellow} />
            <T x={tall ? 0 : 36} y={tall ? 116 : 92} size={tall ? 90 : 88} a={tall ? "middle" : "start"}>“I heard that…”</T>
            <T x={tall ? 0 : 40} y={tall ? 190 : 144} size={tall ? 44 : 34} w={600} lh={1.15} a={tall ? "middle" : "start"}>{tall ? ["A short story for", "City Dental Clinic"] : "A short story for City Dental Clinic"}</T></G>
        </G>
      </Fragment0>
    );
  },
};
const Fragment0 = ({ children }: { children?: ReactNode }) => <g>{children}</g>;

// ---------- 2. how news travels
const talk: { a: Look; b: Look; say: string[]; size: number; bg: string; dots: string }[] = [
  { a: { ...uncle, tash: false, mouth: "smile" }, b: aunty, say: ["Daant nikla."], size: 34, bg: C.sky, dots: C.sky2 },
  { a: aunty, b: didi, say: ["Aankh", "kamzor!"], size: 46, bg: C.yellowL, dots: C.yellow },
  { a: didi, b: chai, say: ["Chashma", "lag gaya!!"], size: 52, bg: C.pinkL, dots: C.pink },
  { a: chai, b: { ...uncle, top: C.dusk, hair: "sides", hc: C.hair }, say: ["Operation", "hua hai!!!"], size: 55, bg: C.lilac, dots: C.lilacD },
];
const pass: Scene = {
  id: "pass", bg: C.sky, steps: ["One tooth comes out.", "By evening, the lane has news."],
  draw: (n) => {
    const { t, b, bt, tall } = n, feet = tall ? 1360 : 800;
    if (!b) return (
      <g><Lane n={n} feet={feet} id="lane2" />
        <G x={tall ? 330 : 700} y={feet} s={tall ? 1.7 : 1.5}><Person {...uncle} specs={false} tash={false} cheek={C.pink} mouth="smile" eyes="open" look={0.6} lookY={-0.5} r={[[74, -222], [84, -290 + sway(t, 2, 4)]]} l={[[-62, -166], [-40, -120]]} />
          <G y={-272}><I d="M-50 14Q0 74 50 12M-46 8Q-56 -60 0 -64Q56 -60 46 8" c={C.ink} w={22} /><I d="M-50 14Q0 74 50 12M-46 8Q-56 -60 0 -64Q56 -60 46 8" c={C.white} w={12} /><I d="M-6 -70q-26 -26 -34 -2q14 14 34 2q22 -26 34 -4q-12 16 -34 4Z" f={C.white} w={5} /></G>
          <G x={86} y={-332 + sway(t, 2, 4)} s={pop(t, 0.6)}><I d="M-40 -34C-42 -62 -18 -66 0 -56C18 -66 42 -62 40 -34C40 -10 30 0 28 26C26 52 10 54 8 30C6 12 -6 12 -8 30C-10 54 -26 52 -28 26C-30 0 -40 -10 -40 -34Z" f={C.white} w={9} /></G></G>
        <G x={tall ? 740 : 1190} y={feet - 30} s={tall ? 1.35 : 1.2} o={go(t, 1.2)}><Person {...aunty} look={-1} eyes="wide" mouth="o" brow={1} l={[[-58, -170], [-30, -226]]} /></G>
        <Cap n={n} lines={["One tooth comes out."]} tallLines={["One tooth", "comes out."]} /></g>
    );
    const W = tall ? 400 : 352, H = tall ? 640 : 610;
    return (
      <g><All c={C.ink} /><Dots id="d2" x={-3000} y={-3000} w={8000} h={8000} c={C.navy} r={5} o={0.8} />
        {talk.map((p, i) => {
          const x = tall ? 36 + (i % 2) * 428 : 54 + i * 380, y = tall ? 300 + Math.floor(i / 2) * 668 : 212, k = pop(bt, 0.15 + i * 0.75, 0.5);
          return (
            <G key={i} x={x + W / 2} y={y + H / 2} s={k} r={(1 - k) * 8}><G x={-W / 2} y={-H / 2}>
              <defs><clipPath id={"p" + i}><path d={rr(0, 0, W, H, 16)} /></clipPath></defs>
              <g clipPath={`url(#p${i})`}><rect width={W} height={H} fill={p.bg} /><Dots id={"pd" + i} x={0} y={0} w={W} h={H} c={p.dots} r={6} o={0.6} />
                <G x={W * 0.27} y={H + 96} s={1.22}><Person {...p.a} look={1} eyes={i ? "sly" : "open"} mouth="say" legs={false} r={[[50, -196], [40, -252 + sway(t, 1.3, 3, i)]]} /></G>
                <G x={W * 0.77} y={H + 110} s={1.14}><Person {...p.b} look={-1} eyes="wide" mouth="o" brow={1} legs={false} specs={false} tash={p.b.tash} /></G></g>
              <path d={rr(0, 0, W, H, 16)} fill="none" stroke={C.ink} strokeWidth={LINE + 2} />
              <G x={W / 2} y={tall ? 128 : 118} s={pop(bt, 0.45 + i * 0.75, 0.4)} r={i % 2 ? 2 : -2}><Say w={fit(p.say, p.size, 56)} h={p.say.length * p.size + 50} tail={[-W * 0.12, tall ? 164 : 150]}><T y={p.say.length > 1 ? -p.size * 0.16 : p.size * 0.32} size={p.size} lh={1}>{p.say}</T></Say></G>
            </G></G>
          );
        })}
        <Cap n={n} lines={["By evening, the lane has news."]} tallLines={["By evening,", "the lane has news."]} f={C.yellow} /></g>
    );
  },
};

// ---------- 3. legs
export const heard = [["Aankh kamzor", "ho jaayegi!"], ["Safai se", "daant hilte hain!"], ["Doodh ke daant?", "Gir hi jaayenge!"], ["Khoon aaya?", "Brush band!"]];
const legs: Scene = {
  id: "legs", bg: C.sky, steps: ["A rumour has legs.", "No name. No proof. Just legs."],
  draw: (n) => {
    const { t, b, bt, tall } = n, feet = tall ? 1200 : 700, live = t < STILL, stop = b ? go(bt, 0, 0.6) : 0;
    const spots = tall ? [[270, 860, 0.86], [640, 1080, 0.9], [270, 1290, 0.98], [630, 1500, 1.02]] : [[1090, 640, 0.96], [610, 650, 0.98], [360, 868, 1.06], [930, 862, 1.06]];
    return (
      <g><Lane n={n} feet={feet} id="lane3" move={live && !b ? -t * 190 : -60} />
        {spots.map(([x, y, s], i) => { const k = go(t, 0.1 + i * 0.22, 1); return (
          <G key={i} x={mix(-700, x, k) + sway(t, 3 + i * 0.4, 16, i)} y={y} s={s}>{!b && <Puff t={t} x={-250} />}
            <Walker t={t} ph={i * 1.3} pace={0.5 + i * 0.05} run={1 - stop * 0.88} w={fit(heard[i], 46, 70)} h={150} f={[C.lilac, C.pinkL, C.white, C.lilacD][i]} lines={heard[i]} size={46} look={1} mood={b ? "sad" : "sly"} /></G>
        ); })}
        {b === 1 && <G x={tall ? 196 : 1410} y={tall ? 1668 : 872} s={(tall ? 0.8 : 0.98) * pop(bt, 0.5)}><Person {...kid} look={0} lookY={-0.8} eyes="wide" mouth="say" brow={1} /><G x={-4} y={-416}><Say w={330} h={96} f={C.yellow} tail={[20, 90]}><T y={14} size={44}>“Kisne kaha?”</T></Say></G></G>}
        {b === 0 ? <Cap n={n} lines={["A rumour has legs."]} tallLines={["A rumour", "has legs."]} /> : <Cap n={n} lines={["No name. No proof. Just legs."]} tallLines={["No name. No proof.", "Just legs."]} f={C.yellow} />}</g>
    );
  },
};

// ---------- 4. how many had heard
const crowd: Look[] = [
  { hair: "bun", bindi: true, skin: C.skin1 }, { hair: "short", skin: C.skin2 }, { hair: "sides", hc: C.grey, tash: true, skin: C.skin3 }, { hair: "plait", skin: C.skin1 }, { hair: "veil", cheek: C.pink, skin: C.skin3 }, { hair: "short", tash: true, skin: C.skin1 },
  { hair: "tail", skin: C.skin2 }, { hair: "short", specs: true, skin: C.skin3 }, { hair: "long", skin: C.skin1 }, { hair: "veil", cheek: C.leaf, skin: C.skin2 }, { hair: "sides", skin: C.skin1 }, { hair: "bob", skin: C.skin3 },
];
const order = [0, 7, 2, 9, 4, 11, 6, 1, 3, 5, 8, 10];
const half: Scene = {
  id: "half", bg: C.yellowL, steps: ["In one survey, half believed that taking out an upper tooth affects the eyes.", "Two in three believed that cleaning loosens teeth."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cols = tall ? 4 : 6, gx = tall ? 205 : 232, gy = tall ? 290 : 262, x0 = tall ? 142 : 220, y0 = tall ? 760 : 440, count = b ? 8 : 6;
    return (
      <g><All c={C.yellowL} /><Dots id="d4" x={-3000} y={-3000} w={8000} h={8000} c={C.yellow} r={6} gap={34} o={0.55} />
        {crowd.map((k, i) => {
          const rank = order.indexOf(i), yes = rank < count, x = x0 + (i % cols) * gx, y = y0 + Math.floor(i / cols) * gy, p = yes ? pop(rank < 6 && b ? 9 : b ? bt : t, 0.7 + (b ? rank - 6 : rank) * 0.16) : 0;
          return <G key={i} x={x} y={y + (1 - go(t, i * 0.04)) * 60} s={1.24}><I d="M-62 84Q-58 48 0 46Q58 48 62 84Z" f={yes ? C.pink : C.white} /><Head {...k} alone look={yes ? 0 : i % 2 ? 0.7 : -0.7} mouth={yes ? "o" : "smile"} eyes={yes ? "wide" : "open"} brow={yes ? 1 : 0} />{yes && <G x={52} y={-64} s={p * 0.5}><Walker t={t} ph={i} run={0.25} legs={0.6} w={120} h={76} f={C.lilac}><T y={18} size={56}>!</T></Walker></G>}</G>;
        })}
        {b === 0 ? <Cap n={n} lines={["In one survey, half believed it:", "upper tooth out, weaker eyes."]} tallLines={["In one survey,", "half believed it:", "upper tooth out,", "weaker eyes."]} size={54} y={44} /> : <Cap n={n} lines={["Two in three believed", "that cleaning loosens teeth."]} tallLines={["Two in three", "believed that", "cleaning", "loosens teeth."]} size={54} y={44} f={C.white} />}
        <Note n={n}>{["Survey of 1,664 adults in Sunam, Punjab.", "Journal of Dental Health, Oral Disorders & Therapy, 2014."]}</Note></g>
    );
  },
};

// ---------- 5. who sits in the chair
export const Patient = ({ t, worry = 1, bib = C.pink }: { t: number; worry?: number; bib?: string }) => (
  <g>
    <Tube d="M-222 -150L-110 -168L-40 -168" c={C.navyL} w={30} l={5} /><I d="M-256 -178q-8 34 4 46h28v-46Z" f={C.ink} />
    <I d="M-50 -196L20 -196L118 -330L160 -300L70 -152H-46Z" f={C.sky2} />
    <I d="M22 -200L104 -318Q124 -330 140 -306L84 -176Q50 -160 22 -200Z" f={bib} /><I d="M104 -318L128 -348" w={5} />
    <Tube d="M112 -286L60 -218L16 -204" c={C.skin1} w={15} l={5} /><Dot x={10} y={-203} r={11} f={C.skin1} w={5} />
    <G x={178} y={-364 + sway(t, 2.6, 2)} r={24} s={0.98}><Head hair="short" look={-0.8} mouth={worry ? "worry" : "smile"} eyes={worry ? "wide" : "open"} brow={worry ? 1 : 0} /></G>
  </g>
);
const chair: Scene = {
  id: "chair", bg: C.wood, steps: ["A patient sits in your chair.", "So does everyone they listened to."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1330 : 790, cx = tall ? 430 : 760, s = tall ? 1.24 : 1.18;
    const sit = (x: number, y: number, i: number, z = 0.8, look = 1) => <G x={x} y={y + (1 - pop(bt, 0.2 + i * 0.28, 0.55)) * -260} s={z} o={clamp((bt - 0.2 - i * 0.28) * 6)}><Walker t={t} ph={i} run={0.18} legs={0.62} pace={1.6} w={fit(heard[i], 40, 56)} h={128} f={[C.lilac, C.pinkL, C.white, C.lilacD][i]} lines={heard[i]} size={40} look={look} /></G>;
    return (
      <g><Slats x={-3000} y={-3000} w={8000} h={3000 + floor - 60} /><rect x={-3000} y={floor - 60} width={8000} height={3000} fill={C.sky} /><path d={`M-3000 ${floor - 60}H5000`} stroke={C.ink} strokeWidth={LINE} />
                <G x={cx} y={floor} s={s}><Chair><Patient t={t} /></Chair></G>
        <G x={tall ? 130 : 330} y={floor + (tall ? 280 : 40)} s={tall ? 1.2 : 1.14}><Person {...doctor} look={b ? 1 : 0.9} lookY={b ? -0.6 : 0} eyes={b ? "wide" : "open"} mouth={b ? "flat" : "smile"} brow={b ? 1 : 0} r={[[62, -176], [70, -132]]} /></G>
        {b === 1 && <G x={cx} y={floor} s={s}>{sit(tall ? -120 : -168, -148, 0, 0.8)}{tall ? <>{sit(30, -544, 3, 0.86)}{sit(214, 236, 1, 0.84, -1)}{sit(-190, -372, 2, 0.84)}</> : <>{sit(446, 36, 3, 0.9, -1)}{sit(438, -168, 1, 0.9, -1)}{sit(450, -372, 2, 0.9, -1)}</>}</G>}
        {b === 0 ? <Cap n={n} lines={["A patient sits in your chair."]} tallLines={["A patient sits", "in your chair."]} /> : <Cap n={n} lines={["So does everyone they listened to."]} tallLines={["So does everyone", "they listened to."]} size={54} y={44} f={C.yellow} />}</g>
    );
  },
};

// ---------- 6. later
const Post = ({ s = 1, f = C.yellow, r = 0 }: { s?: number; f?: string; r?: number }) => <G s={s} r={r}><path d={rr(-66, -56, 144, 124, 4)} fill={C.ink} opacity={0.25} /><I d="M-72 -62H72V50L52 66H-72Z" f={f} /><T y={-4} size={42} lh={0.95}>{["Baad", "me"]}</T></G>;
const later: Scene = {
  id: "later", bg: C.sky, steps: ["So they say, baad me. Later.", "The drip doesn’t wait."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1400 : 800, up = b ? smooth(bt, 0.3, 1.8) : 0, drop = t >= STILL ? 0.55 : (t * (b ? 2.6 : 0.9)) % 1;
    const sx = tall ? 560 : 1000, sy = floor - 250, wl = floor + 60 - up * (tall ? 250 : 190), stool = up * (tall ? 150 : 124);
    const notes = tall ? [[180, 620, -6], [370, 560, 5], [560, 630, -4], [730, 560, 6], [330, 740, 4], [90, 790, -5], [500, 800, -7]] : [[250, 330, -6], [440, 280, 5], [880, 330, -4], [330, 500, 4], [470, 520, -7], [1400, 320, 6], [1440, 500, -5]];
    return (
      <g><All c={C.sky} /><Dots id="d6" x={-3000} y={-3000} w={8000} h={8000} c={C.white} r={7} gap={44} o={0.7} />
        <rect x={-3000} y={floor} width={8000} height={3000} fill={C.wood} /><path d={`M-3000 ${floor}H5000`} stroke={C.ink} strokeWidth={LINE} />
        {/* the sink */}
        <R x={sx - 60} y={sy} w={460} h={250} r={8} f={C.white} /><path d={`M${sx + 170} ${sy + 34}V${floor}`} stroke={C.ink} strokeWidth={5} /><circle cx={sx + 148} cy={sy + 130} r={8} fill={C.ink} /><circle cx={sx + 192} cy={sy + 130} r={8} fill={C.ink} /><R x={sx - 84} y={sy - 26} w={508} h={34} r={10} f={C.sky2} />
        <Tube d={`M${sx + 210} ${sy - 30}V${sy - 190}Q${sx + 206} ${sy - 236} ${sx + 150} ${sy - 236}H${sx + 116}V${sy - 206}`} c={C.grey} w={30} /><I d={`M${sx + 180} ${sy - 150}h60M${sx + 210} ${sy - 180}v60`} w={14} /><I d={`M${sx + 180} ${sy - 150}h60M${sx + 210} ${sy - 180}v60`} w={5} c={C.pink} />
        {b === 1 && <G o={up}><Tube d={`M${sx + 116} ${sy - 186}V${sy - 22}`} c={C.sky2} w={16} l={5} /><I d={`M${sx - 70} ${sy - 22}Q${sx + 100} ${sy - 58} ${sx + 400} ${sy - 22}Z`} f={C.sky2} /><I d={`M${sx - 84} ${sy - 10}Q${sx - 118} ${sy + 40} ${sx - 108} ${wl}H${sx - 40}Q${sx - 50} ${sy + 20} ${sx - 20} ${sy + 8}Z`} f={C.sky2} /></G>}
        {b === 0 && <G x={sx + 116} y={mix(sy - 186, sy - 40, drop * drop)} s={1.3}><I d="M0 -22Q17 4 0 14Q-17 4 0 -22Z" f={C.navyL} w={5} /></G>}
        {/* the person who waits */}
        <G x={tall ? 260 : 660} y={floor + 34 - stool} s={tall ? 1.42 : 1.3}>{b === 1 && <G y={2} o={up}><R x={-70} y={0} w={140} h={22} r={6} f={C.brick} /><Tube d="M-50 22L-62 130M50 22L62 130" c={C.brick} w={12} /></G>}
          <Person wear="kurta" top={C.dusk} low={C.white} trim={C.white} hair="short" skin={C.skin1} look={1} mouth={b ? "worry" : "smile"} eyes={b ? "wide" : "open"} brow={b ? 1 : 0} r={b ? [[66, -200], [60, -262]] : [[70, -186], [98, -226]]} l={b ? [[-66, -200], [-60, -262]] : undefined} />
          {b === 0 && <G x={106} y={-262} s={0.5 * pop(t, 0.7)}><Post r={4 + sway(t, 2.4, 3)} /></G>}</G>
        {b === 1 && notes.map(([x, y, r], i) => <G key={i} x={x} y={y}><Post s={pop(bt, 0.1 + i * 0.13, 0.4) * (tall ? 1.02 : 0.94)} r={r} f={[C.yellow, C.pinkL, C.white][i % 3]} /></G>)}
        {b === 1 && <g><path d={`M-3000 ${wl}` + Array.from({ length: 100 }, (_, i) => `q20 ${i % 2 ? 12 : -12} 40 0t40 0`).join("") + "V4000H-3000Z"} transform={`translate(${sway(t, 3, 24)} 0)`} fill={C.sky2} fillOpacity={0.9} stroke={C.ink} strokeWidth={LINE} />
          <G x={tall ? 690 : 330} y={wl - 4 + sway(t, 2.4, 6)} r={sway(t, 3.2, 6) - 6} s={1.3}><path d="M-60 0H60" stroke={C.ink} strokeWidth={34} strokeLinecap="round" /><path d="M-60 0H60" stroke="#fff" strokeWidth={21} strokeLinecap="round" /><I d="M-20 -8L16 -36L46 -8" c={C.pink} w={11} /></G>
          <G x={tall ? 480 : 1290} y={wl + 6 + sway(t, 2.8, 6, 1)} r={sway(t, 3, 5, 1) + 9} s={1.1}><I d="M-44 -60H44L34 14H-34Z" f={C.yellow} /><I d="M-44 -60Q0 -112 44 -60" w={6} /></G></g>}
        {b === 0 ? <Cap n={n} lines={["So they say, “Baad me.”"]} tallLines={["So they say,", "“Baad me.”"]} /> : <Cap n={n} lines={["The drip doesn’t wait."]} tallLines={["The drip", "doesn’t wait."]} f={C.yellow} />}</g>
    );
  },
};
export const partA: Scene[] = [suna, pass, legs, half, chair, later];
