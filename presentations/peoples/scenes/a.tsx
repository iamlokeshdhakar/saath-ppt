import type { ReactNode } from "react";
import { C, G, HAND, Ink, Pen, TYPE, Words } from "../kit/ink";
import { Child, Grown, Head } from "../kit/folk";
import { Horse } from "../kit/horse";
import { Back, Carrot, Corners, Envelope, Handset, Hospital, Hostel, Mark, Moon, Pole, Postbox, Phone, Say, School, Scribble, Stable, Thump, Tree, blend, wire } from "../kit/things";
import { Post, Stamp } from "../kit/stamps";
import { blob, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Logo } from "../kit/logo";
import type { Now, Scene } from "./types";

/** The one sentence of a step, written into place. */
export function Title({ n, lines, tall, x = 100, y = 140, size = 74, a = "start", c = C.ink, at = 0.1, ty = 190, ts = 76, ta = "middle" }: { n: Now; lines: string[]; tall?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle" | "end"; c?: string; at?: number; ty?: number; ts?: number; ta?: "start" | "middle" }) {
  const k = go(n.bt, at, 0.7), an = n.tall ? ta : a;
  return <G x={(1 - k) * -22} o={k}><Words x={n.tall ? (ta === "middle" ? 450 : 64) : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={an} c={c}>{n.tall ? tall ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, c = C.ink, o = 0.75, x = 100, y = 862, a = "start", ty = 1640, two, step = 1 }: { n: Now; children: string; two?: string[]; step?: number; c?: string; o?: number; x?: number; y?: number; a?: "start" | "middle" | "end"; ty?: number }) => <Words x={n.tall ? 450 : x} y={n.tall ? ty : y} size={n.tall ? 26 : 22} font={TYPE} a={n.tall ? "middle" : a} c={c} o={o * go(n.t, 0.8)}>{n.tall && two && step ? two : children}</Words>;
export const Fill = ({ c }: { c: string }) => <rect x={-3000} y={-3000} width={8000} height={8000} fill={c} />;
export const Land = ({ y, c, w = 0 }: { y: number; c: string; w?: number }) => <g><path d={`M-3000 ${y}Q-1200 ${y - w} 400 ${y}T4000 ${y}V5000H-3000Z`} fill={c} />{<path d={`M-3000 ${y}Q-1200 ${y - w} 400 ${y}T4000 ${y}`} fill="none" stroke={C.ink} strokeWidth={3} />}</g>;
export const still = (t: number) => t >= 900;
const STARS = Array.from({ length: 60 }, (_, i) => [((i * 397) % 2900) - 650, ((i * 211) % 1500) - 200, 1.8 + (i % 3)]);
export const Stars = ({ t, max = 520, o = 1 }: { t: number; max?: number; o?: number }) => <g opacity={o}>{STARS.filter(([, y]) => y < max).map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={C.moon} fillOpacity={0.6 + sway(t, 3 + (i % 4), 0.3, i)} />)}</g>;
export const mum = { wear: "saree", top: C.gold, low: C.red, trim: C.red, hair: "bun", bindi: true } as const;
export const son = { hair: "crop", skin: C.skin2 } as const;
export const coachLook = { wear: "kurta", top: C.gold, low: C.white, trim: C.redD, hat: "cap", hair: "short", skin: C.skin1, tash: true } as const;
/** Handwriting that appears as if someone is writing. */
export const Written = ({ k, id, x = 0, y = 0, w, h, children }: { k: number; id: string; x?: number; y?: number; w: number; h: number; children: ReactNode }) => <g><defs><clipPath id={id}><rect x={x} y={y - h} width={Math.max(0.1, w * clamp(k))} height={h * 1.5} /></clipPath></defs><g clipPath={`url(#${id})`}>{children}</g></g>;

// ---------- 1. the letter
const letter: Scene = {
  id: "letter", bg: C.red, steps: ["A letter home. A short story for People’s Public School."],
  draw: (n) => {
    const { t, tall } = n, at = tall ? { x: 450, y: 960, s: 1.42 } : { x: 1035, y: 470, s: 1.72 }, k = pop(t, 0.1, 0.8);
    return (
      <g>
        <Fill c={C.red} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-1400 + i * 520} 3000L${-300 + i * 520} -2000h120L${-1280 + i * 520} 3000Z`} fill={C.redD} fillOpacity={0.32} />)}
        {/* the wavy lines of a postmark, very large and faint */}
        {Array.from({ length: 10 }, (_, i) => <path key={"w" + i} d={"M-1500 " + ((tall ? 1290 : 612) + i * 46) + Array.from({ length: 60 }, (_, j) => "q45 " + (j % 2 ? 34 : -34) + " 90 0").join("")} fill="none" stroke={C.redD} strokeOpacity={0.55} strokeWidth={7} strokeLinecap="round" transform={`translate(${sway(t, 9, 8)} 0)`} />)}
        <G x={at.x} y={at.y + (1 - k) * 500} r={tall ? -3.6 : 5 + sway(t, 7, 0.5)} s={at.s}>
          <path d={box(-250, -160, 500, 320, 10, 2)} fill={C.ink} opacity={0.25} transform="translate(10 14)" />
          <Envelope id="cv" />
          <Written k={smooth(t, 0.9, 0.7)} id="w1" x={-215} y={-24} w={260} h={50}><Words x={-206} y={-24} size={40} font={HAND} c={C.blue}>To: Maa,</Words></Written>
          <Written k={smooth(t, 1.5, 0.8)} id="w2" x={-215} y={24} w={320} h={50}><Words x={-206} y={24} size={34} font={HAND} c={C.blue}>so far away</Words></Written>
          <Written k={smooth(t, 2.3, 1)} id="w3" x={-215} y={104} w={400} h={60}><Words x={-206} y={92} size={19} font={HAND} c={C.ink} lh={1.3}>{["From: the hostel,", "People’s Public School, Bhopal"]}</Words></Written>
          <G x={166} y={-62} r={3} s={0.44 * pop(t, 0.7, 0.6)}><Stamp id="cvs" bg="#f6c27a" words={["A letter", "home."]}><circle cx={70} cy={-90} r={36} fill={C.white} opacity={0.7} /><rect x={-140} y={70} width={280} height={80} fill={C.grass} /><G x={-52} y={112} s={0.62}><Horse nod={0.06 + sway(t, 3, 0.05)} /></G></Stamp></G>
          <G x={84} y={-80}><Thump k={go(t, 3, 0.22)} r={-14}><Mark time="8:00 PM" /></Thump></G>
        </G>
        <Title n={n} lines={["A letter", "home."]} x={90} y={300} size={128} c={C.white} at={0.4} ty={290} ts={132} />
        <Words x={tall ? 450 : 96} y={tall ? 520 : 520} size={tall ? 34 : 28} font={HAND} w={400} c={C.paper} a={tall ? "middle" : "start"} o={go(t, 1.4)}>{["A short story", "for People’s Public School"]}</Words>
        <G x={tall ? 368 : 96} y={tall ? 1500 : 772} o={go(t, 1.8)}><Logo light w={164} /></G>
      </g>
    );
  },
};

// ---------- 2. the call
const dial = (w: number, h: number) => box(-w / 2, -h / 2, w, h, 18, 3);
/** Two rooms and the line between them. */
export function Two({ n, left, right, busy = 0, day = 0, moon = true }: { moon?: boolean; n: Now; left: ReactNode; right: ReactNode; busy?: number; day?: number }) {
  const { t, tall } = n, w = tall ? 700 : 520, h = tall ? 500 : 560;
  const L: P = tall ? [450, 640] : [370, 520], R: P = tall ? [450, 1310] : [1230, 520];
  const a: P = tall ? [150, 880] : [628, 470], z: P = tall ? [150, 1070] : [972, 470];
  return (
    <g>
      <Fill c={blend(C.night, "#7b84c4", day)} /><Stars t={t} max={tall ? 1600 : 640} />
      {!tall && <><path d="M-3000 720Q200 640 700 700T1700 690T5000 700V4000H-3000Z" fill={C.night2} /><G x={800} y={690}><Pole h={240} c="#7a6a72" /></G>{moon && <G x={800} y={300}><Moon s={0.75} /></G>}</>}
      {tall ? <Pen d={`M150 880Q40 975 150 1070`} c={C.mauve} w={5} /> : <><Pen d={wire(a, [764, 468], 46)} c={C.mauve} w={5} /><Pen d={wire([836, 468], z, 46)} c={C.mauve} w={5} /></>}
      {busy > 0 && [0, 1, 2, 3, 4].map((i) => { const q = still(t) ? (i + 0.5) / 5 : (t * 0.22 + i / 5) % 1, x = tall ? 150 - Math.sin(q * Math.PI) * 55 : mix(a[0], z[0], 1 - q), y = tall ? mix(1070, 880, q) : 480 + Math.sin(q * Math.PI) * 6 - 16; return <G key={i} x={x} y={y} s={0.36 * busy} r={sway(t, 1.5, 8, i)} o={Math.sin(q * Math.PI) * 2 > 1 ? 1 : Math.sin(q * Math.PI) * 2}><Back /></G>; })}
      {[[L, left, "tl", "#a5567a"], [R, right, "tr", "#5a6fb0"]].map(([p, kids, id, c]) => (
        <G key={id as string} x={(p as P)[0]} y={(p as P)[1]}>
          <defs><clipPath id={id as string}><path d={dial(w, h)} /></clipPath></defs>
          <g clipPath={`url(#${id})`}><rect x={-w} y={-h} width={w * 2} height={h * 2} fill={c as string} />{kids as ReactNode}</g><path d={dial(w, h)} fill="none" stroke={C.paper} strokeWidth={9} />
        </G>
      ))}
    </g>
  );
}
export const HomeRoom = ({ children }: { children: ReactNode }) => <g><rect x={-420} y={150} width={840} height={200} fill="#7d3d5e" /><G x={150} y={-110}><Ink d={box(-70, -70, 140, 120, 4, 1)} fill={C.night2} /><Pen d="M0 -68V48M-68 -10H68" c={C.paper} w={6} /></G><G x={-170} y={-60}><Ink d={box(-64, 0, 128, 12, 3, 0.6)} fill={C.brown} w={2.6} />{[-40, -6, 30].map((x, i) => <Ink key={x} d={box(x - 13, -44 + i * 6, 26, 44 - i * 6, 5, 0.6)} fill={[C.gold, C.grass, C.sky][i]} w={2.4} />)}</G>{children}</g>;
export const HostelRoom = ({ children }: { children: ReactNode }) => <g><rect x={-420} y={150} width={840} height={200} fill="#3d4d86" />{[-150, 160].map((x) => <G key={x} x={x} y={150}><Ink d={box(-54, -270, 108, 270, 4, 1)} fill="#4a5c9c" /><circle cx={36} cy={-130} r={6} fill={C.gold} /></G>)}{children}</g>;
const onEar = (up = 0): [P, P] => [[62, -202 - up], [40, -286]];
const call: Scene = {
  id: "call", bg: C.night, steps: ["8 PM. She calls.", "“Khana khaya?” “Haan.” The same four lines.", "And then, both go quiet."],
  draw: (n) => {
    const { t, b, bt, tall } = n, s = tall ? 1.02 : 1.08, feet = tall ? 330 : 370;
    const quiet = b === 2;
    const lines = [["“Khana khaya?”", 0.3, 0], ["“Haan.”", 1.5, 1], ["“Aur?”", 2.9, 0], ["“Kuch nahi.”", 4.1, 1]] as const;
    const spot = (who: number, k: number): P => tall ? (who ? [640, 1160 + k * 118] : [640, 500 + k * 118]) : (who ? [1050, 330 + k * 128] : [600, 330 + k * 128]);
    return (
      <g>
        <Two n={n} left={<HomeRoom><G x={tall ? -150 : -90} y={feet} s={s * 1.12}><Grown {...mum} look={quiet ? 0.2 : 0.8} eyes={quiet ? "down" : "open"} mouth={quiet ? "flat" : "smile"} r={onEar()} l={[[-56, -196], [-24, -156]]} tilt={quiet ? 5 : 0} /><G x={42} y={-300}><Handset c={C.red} /></G></G></HomeRoom>}
          right={<HostelRoom><G x={tall ? -150 : 90} y={feet - 20} s={s * 1.3}><Child {...son} look={quiet ? -0.2 : tall ? 0.8 : -0.8} eyes={quiet ? "down" : "open"} mouth={quiet ? "flat" : "smile"} l={tall ? undefined : [[-52, -140], [-36, -196]]} r={tall ? [[52, -140], [36, -196]] : undefined} /><G x={tall ? 38 : -38} y={-206} s={0.9} sx={tall ? 1 : -1}><Handset c={C.gold} /></G></G></HostelRoom>} />
        {b === 1 && lines.map(([w, at, who], i) => { const p = spot(who, i > 1 ? 1 : 0); return <G key={w} x={p[0]} y={p[1]} s={pop(bt, at, 0.45) * (tall ? 0.95 : 1)}><Say w={w.length * 17.5 + 50} h={82} tail={tall ? "left" : who ? "right" : "left"} fill={who ? C.letter : C.white}><Words x={0} y={13} size={38} font={HAND} a="middle">{w}</Words></Say></G>; })}
        {quiet && [0, 1].map((who) => { const p = spot(who, 0.4); return <G key={who} x={p[0]} y={p[1]} o={go(bt, 0.6 + who * 0.4)}>{[-26, 0, 26].map((x, i) => <circle key={x} cx={x} cy={0} r={9} fill={C.paper} opacity={0.65 + sway(t, 1.8, 0.35, i * -0.9)} />)}</G>; })}
        {b === 0 && <Title n={n} lines={["8 PM. She calls."]} a="middle" x={800} y={150} c={C.paper} ty={230} ts={84} />}
        {b === 1 && <Title n={n} lines={["The same four lines, every night."]} tall={["The same four lines,", "every night."]} a="middle" x={800} y={150} size={70} c={C.paper} ty={190} ts={78} />}
        {b === 2 && <Title n={n} lines={["And then, both go quiet."]} tall={["And then,", "both go quiet."]} a="middle" x={800} y={150} c={C.paper} ty={190} ts={84} />}
        <G x={tall ? 740 : 1440} y={tall ? 975 : 140} s={tall ? 0.9 : 0.95}><Thump k={go(t, 0.9, 0.22)} r={-10}><Mark time="8:00 PM" c={C.gold} waves={!tall} /></Thump></G>
      </g>
    );
  },
};

// ---------- 3. the drawer
const worries = [["Who does he", "sit with?"], ["If he is sick", "at night?"], ["Does he cry?"], ["Who tells him", "goodnight?"]];
const drawer: Scene = {
  id: "drawer", bg: "#6f4467", steps: ["What she wanted to ask.", "She never posted those letters."],
  draw: (n) => {
    const { t, b, bt, tall } = n, base = tall ? 1230 : 690, cx = tall ? 560 : 930;
    const put = (i: number) => (b ? smooth(bt, 0.25 + i * 0.32, 0.7) : 0), shutK = b ? smooth(bt, 2.3, 0.7) : 0;
    const spots: P[] = tall ? [[240, 560], [660, 640], [240, 860], [660, 940]] : [[640, 330], [1010, 270], [1370, 340], [1180, 520]];
    const slot: P = [cx + (tall ? 0 : 130), base + 60];
    const she = <G x={tall ? 150 : 330} y={base + (tall ? 370 : 180)} s={tall ? 1.5 : 1.42}><Grown {...mum} look={0.7} eyes={b ? "down" : "open"} mouth="flat" l={[[-52, -190], [-20, -150]]} r={b ? [[64, -190], [104, -168]] : [[58, -200], [34, -246]]} /></G>;
    return (
      <g>
        <Fill c="#6f4467" /><rect x={-3000} y={base + 210} width={8000} height={3000} fill="#4c2d49" />
        {!tall && <G x={140} y={250}><Ink d={box(-90, -90, 180, 210, 4, 1)} fill={C.night2} /><G x={16} y={-10}><Moon s={0.6} /></G><Pen d="M0 -88V118M-88 14H88" c={C.brown} w={8} /></G>}
        {!tall && she}
        {/* chest of drawers */}
        <G x={slot[0]} y={base}>
          <Ink d={box(-330, -20, 660, 400, 6, 2)} fill={C.brown} /><Ink d={box(-350, -46, 700, 30, 5, 1.5)} fill={C.brownD} />
          <path d={box(-290, 14, 580, 108, 4, 1)} fill={C.ink} />
        </G>
        {worries.map((q, i) => { const p = put(i), k = pop(t, 0.5 + i * 0.7, 0.6); return p >= 1 ? null : (
          <G key={i} x={mix(spots[i][0], slot[0] + (i - 1.5) * 90, p)} y={mix(spots[i][1], slot[1], p) - Math.sin(p * Math.PI) * 90 + sway(t, 4, 7, i) * (1 - p)} r={mix([-5, 4, 6, -3][i], 0, p)} s={k * mix(tall ? 1.12 : 1.08, 0.42, p)}>
            <Ink d={box(-158, -92, 316, 184, 5, 1.5)} fill={C.sky} /><Pen d="M-156 -50H156M-156 50H156" c={C.letter} w={3} /><Words x={0} y={q.length > 1 ? -4 : 13} size={37} font={HAND} a="middle" lh={1.12}>{q}</Words>
            <G x={128} y={-66} s={0.9}><path d={box(-17, -20, 34, 40, 2, 0.4)} fill="none" stroke={C.ink} strokeWidth={2.4} strokeDasharray="5 5" /></G>
          </G>); })}
        <G x={slot[0]} y={base + mix(70, 14, shutK)} s={mix(1.06, 1, shutK)}><Ink d={box(-290, 0, 580, 108, 4, 1.2)} fill="#a56d43" /><Ink d={box(-46, 42, 92, 20, 9, 0.6)} fill={C.gold} />{b > 0 && shutK < 0.6 && worries.map((_, i) => put(i) >= 1 && <G key={i} x={(i - 1.5) * 90} y={-10} r={[-6, 3, -2, 7][i]} s={0.62} o={1 - shutK * 1.6}><Back fill={C.sky} /></G>)}</G>
        <G x={slot[0]} y={base + 150}><Ink d={box(-290, 0, 580, 100, 4, 1.2)} fill="#a56d43" /><Ink d={box(-46, 40, 92, 20, 9, 0.6)} fill={C.gold} /></G>
        {tall && she}
        {b === 0 ? <Title n={n} lines={["What she wanted to ask."]} tall={["What she", "wanted to ask."]} x={tall ? 0 : 440} y={130} c={C.paper} ts={84} /> : <Title n={n} lines={["She never posted those letters."]} tall={["She never posted", "those letters."]} x={440} y={130} c={C.paper} size={68} ts={84} />}
      </g>
    );
  },
};

// ---------- 4. the little town
const town: Scene = {
  id: "town", bg: C.sky, steps: ["The answers all live inside one gate.", "Four horses live here too."],
  draw: (n) => {
    const { t, b, bt, tall } = n, y = tall ? 1150 : 640, near = b ? go(bt, 0, 0.9) : 0;
    const up = (i: number) => pop(t, 0.4 + i * 0.28, 0.6);
    const Label = ({ x, y: ly, i, children }: { x: number; y: number; i: number; children: string }) => <G x={x} y={ly} s={up(i)} o={1 - near * 0.6}><Ink d={box(-children.length * 9 - 14, -20, children.length * 18 + 28, 36, 6, 1)} fill={C.white} w={2.6} /><Words x={0} y={6} size={22} font={TYPE} a="middle">{children}</Words></G>;
    const horses = (tall ? [[250, 1390, 0.7], [660, 1400, 0.7], [240, 1610, 0.72], [660, 1620, 0.72]] : [[250, 800, 0.78], [620, 838, 0.86], [1000, 806, 0.8], [1350, 846, 0.82]]);
    const row = tall ? [{ e: <School />, x: 330, y: 880, s: 0.92, l: "School", ly: -300 }, { e: <Hospital />, x: 770, y: 850, s: 0.78, l: "Hospital", ly: -330 }, { e: <Hostel />, x: 210, y: 1190, s: 0.86, l: "Hostel", ly: -300 }, { e: <Stable />, x: 640, y: 1200, s: 0.84, l: "Horses", ly: -224 }] : [{ e: <Hostel />, x: 190, y: 600, s: 0.94, l: "Hostel", ly: -304 }, { e: <School />, x: 610, y: 610, s: 0.96, l: "School", ly: -316 }, { e: <Stable />, x: 1080, y: 612, s: 0.76, l: "Horses", ly: -236 }, { e: <Hospital />, x: 1440, y: 600, s: 0.92, l: "Hospital", ly: -340 }];
    return (
      <g>
        <Fill c={C.sky} />
        <G x={tall ? 730 : 1290} y={tall ? 420 : 130}><circle r={54} fill={C.white} opacity={0.8} /></G>
        {[[tall ? 180 : 860, tall ? 450 : 200, 1], [tall ? 560 : 1120, tall ? 500 : 250, 0.7]].map(([x, cy, s], i) => <G key={i} x={x + (still(t) ? 0 : ((t * 6) % 80))} y={cy} s={s}><Ink d={blob([[-80, 10], [-60, -20], [-20, -34], [20, -40], [54, -22], [84, 8], [0, 16]], 1)} fill={C.white} w={2.6} /></G>)}
        <Land y={y - (tall ? 260 : 60)} c={C.grass} w={30} />
        {!tall && [[380, 596], [860, 604], [1268, 600]].map(([x, ty], i) => <G key={x} x={x} y={ty} s={0.72 * up(i)}><Tree /></G>)}
        {row.map((r, i) => <G key={r.l} x={r.x} y={r.y}><G s={r.s * up(i)}>{r.e}</G></G>)}
        <Land y={tall ? 1290 : 662} c="#a9c97b" />
        {/* the ground and the pool */}
        <G o={up(4)}>{tall ? <G x={240} y={1380}><Ink d={cut([[-190, -44], [190, -44], [220, 44], [-220, 44]], 5, 1)} fill={C.grassD} /><Pen d="M0 -44V44M-205 0H205" c={C.white} w={3} /><circle r={24} fill="none" stroke={C.white} strokeWidth={3} /></G> : <G x={430} y={742}><Ink d={cut([[-250, -42], [250, -42], [300, 46], [-300, 46]], 5, 1)} fill={C.grassD} /><Pen d="M0 -42V46M-275 0H275" c={C.white} w={3} /><circle r={24} fill="none" stroke={C.white} strokeWidth={3} /></G>}
          <G x={tall ? 690 : 1090} y={tall ? 1380 : 742}><Ink d={cut([[-150, -40], [150, -40], [176, 42], [-176, 42]], 8, 1)} fill={C.letter} />{[-14, 14].map((q) => <Pen key={q} d={`M-130 ${q}q14 -9 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0`} c={C.white} w={3} />)}</G></G>
        {row.map((r, i) => <Label key={r.l} x={r.x} y={r.y + r.ly * (tall ? 0.94 : 1)} i={i + 1}>{r.l}</Label>)}
        <Label x={tall ? 240 : 430} y={tall ? 1452 : 816} i={5}>Playing fields</Label><Label x={tall ? 690 : 1090} y={tall ? 1452 : 812} i={6}>Pool</Label>
        {b > 0 && <rect x={-3000} y={tall ? 1300 : 640} width={8000} height={3000} fill="#a9c97b" opacity={near} />}
        {b > 0 && horses.map(([x, hy, s], i) => { const w = go(bt, i * 0.18, 1.7), moving = w < 0.98 && !still(t); return <G key={i} x={mix(-520 - i * 160, x, w)} y={hy} s={s * (tall ? 1.05 : 1)}><Horse step={moving ? bt * 1.7 + i * 0.3 : undefined} nod={moving ? 0.08 : [0.05, 0.7, 0.02, 0.4][i] + sway(t, 3, 0.05, i)} tail={sway(t, 1.8, 9, i)} tack={i % 2 === 0} /></G>; })}
        {b === 0 ? <Title n={n} lines={["The answers all live inside one gate."]} tall={["The answers all", "live inside one gate."]} y={112} size={66} ts={76} /> : <Title n={n} lines={["Four horses live here too."]} tall={["Four horses", "live here too."]} y={112} size={72} ts={88} />}
        <Note n={n} y={884} x={1500} a="end" ty={1674}>{b ? "“4 horses on campus”, says your sports page." : "All of this is on your own website."}</Note>
      </g>
    );
  },
};

// ---------- 5. the words are there
const words: Scene = {
  id: "words", bg: "#e7cf9d", steps: ["You already wrote down her question.", "The words are there. The pictures aren’t, yet."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 0.9) : 0;
    const a = tall ? { x: 450, y: mix(870, 660, k), s: mix(1.18, 0.86, k) } : { x: mix(800, 380, k), y: mix(510, 510, k), s: mix(1.2, 0.86, k) };
    const album: P[] = tall ? [[260, 1130], [640, 1130], [260, 1440], [640, 1440]] : [[900, 340], [1240, 340], [900, 630], [1240, 630]];
    const names = ["his room", "his dinner", "his friends", "his horse"];
    return (
      <g>
        <Fill c="#e7cf9d" />{Array.from({ length: 14 }, (_, i) => <Pen key={i} d={`M-3000 ${i * 190 - 300}H5000`} c="#d4b67c" w={3} />)}
        <G x={a.x} y={a.y + (1 - go(t, 0, 0.8)) * 500} r={mix(-2, -4, k)} s={a.s}>
          <path d={box(-330, -250, 660, 500, 6, 2)} fill={C.ink} opacity={0.18} transform="translate(9 12)" /><Ink d={box(-330, -250, 660, 500, 6, 2)} fill={C.white} />
          <path d={box(-330, -250, 660, 58, 5, 1)} fill={C.grassD} /><Words x={-300} y={-212} size={24} font={TYPE} c={C.white}>Hostel Facility</Words>
          <Words x={-296} y={-124} size={34} lh={1.34} o={go(t, 0.7)}>{["“…whether the place will", "actually look after your", "child when you are", "not there.”"]}</Words>
          <Pen d={`M-296 ${-26 + 0}h${330 * smooth(t, 1.7, 0.8)}`} c={C.gold} w={9} o={0.75} /><Pen d={`M-296 ${20}h${170 * smooth(t, 2.4, 0.5)}`} c={C.gold} w={9} o={0.75} />
          <G x={-296} y={94}><Scribble rows={5} w={590} gap={29} k={smooth(t, 0.6, 1.6)} o={0.3} /></G>
        </G>
        {b > 0 && album.map(([x, y], i) => <G key={i} x={x} y={y} r={[-2, 2, 2, -2][i]} o={go(bt, 0.5 + i * 0.25)} s={0.9 + 0.1 * pop(bt, 0.5 + i * 0.25)}><path d={box(-140, -112, 280, 196, 3, 1)} fill={C.ink} opacity={0.08} /><Corners w={272} h={188} c={C.brown} /><Words x={0} y={-4} size={52} a="middle" c={C.brown} o={0.35}>?</Words><Words x={0} y={118} size={30} font={HAND} a="middle">{names[i]}</Words></G>)}
        {b === 0 ? <Title n={n} lines={["You already wrote down her question."]} tall={["You already", "wrote down", "her question."]} a="middle" x={800} y={120} size={68} ts={80} /> : <Title n={n} lines={["The words are there. The pictures aren’t, yet."]} tall={["The words are there.", "The pictures aren’t, yet."]} a="middle" x={800} y={120} size={60} ts={66} />}
        <Note n={n} a="middle" x={800} y={870} two={["No photo on your hostel page. No hostel in", "your newest 25 posts. Seen 30 and 31 Dec."]} step={b}>{b ? "No photo on your hostel page. No hostel in your newest 25 posts. Seen 30 and 31 Dec." : "From your hostel page, read on 30 December 2026."}</Note>
      </g>
    );
  },
};
export const partA: Scene[] = [letter, call, drawer, town, words];
void Head; void Carrot; void Postbox; void Phone; void Post; void disc; void line;
