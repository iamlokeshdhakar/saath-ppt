import type { ReactNode } from "react";
import { All, C, Dot, Dots, G, Hindi, I, LINE, R, T, Tube, rr, wide } from "../kit/ink";
import { Head, Person, Puff, Say, Walker, fit } from "../kit/people";
import { Cap, Chair, Lane, Note, Phone, Shoe, Slats, Stand, Placard, Tooth, clamp, go, pop, sway } from "../kit/things";
import { STILL, mix, smooth } from "../kit/draw";
import { Logo } from "../kit/logo";
import { saath } from "../saath";
import { Patient, aunty, chai, didi, doctor, heard, kid } from "./a";
import { Brush, Eye } from "./b";
import type { Now, Scene } from "./types";

// ---------- 13. four rumours, four answers
/** Each sample is drawn in a 340 by 460 box around 0,0. */
const picture: ReactNode[] = [
  // two wires that never meet
  <g key="0"><G x={-70} y={-62}><Eye r={42} /></G><G x={72} y={-66} s={0.92}><Tooth /></G><I d="M-70 -28V20H-118V52" w={7} c={C.navy} /><I d="M72 -20V20H118V52" w={7} c={C.pink} />{[[-118, C.navy], [118, C.pink]].map(([x, c]) => <G key={x} x={x as number} y={58}><R x={-20} y={-4} w={40} h={30} r={6} f={c as string} l={5} /><path d="M-8 26v12M8 26v12" stroke={C.ink} strokeWidth={6} /></G>)}</g>,
  // a broom sweeps the crust, the wall stays
  <g key="1"><G x={-44} y={-20} s={1.5}><Tooth /></G><I d="M-104 40Q-108 10 -90 6Q-86 -14 -64 -2Q-44 -12 -30 8Q-10 2 -8 22Q-10 46 -30 44H-84Q-102 54 -104 40Z" f={C.woodD} w={5} /><G x={62} y={20} r={24}><Tube d="M0 -118V-6" c={C.brick} w={11} l={5} /><I d="M-26 -8H26L36 44H-36Z" f={C.leaf} w={5} /><path d="M-14 0V40M0 0V40M14 0V40" stroke={C.ink} strokeWidth={4} /></G><Dot x={116} y={56} r={8} f={C.woodD} w={4} /><Dot x={98} y={34} r={6} f={C.woodD} w={4} /><Dot x={132} y={30} r={5} f={C.woodD} w={4} /></g>,
  // a handkerchief on a bus seat keeps the place
  <g key="2"><I d="M-120 62V-86Q-118 -112 -92 -112H92Q118 -112 120 -86V62Z" f={C.navyL} /><R x={-134} y={14} w={268} h={54} r={14} f={C.navy} /><path d="M0 -106V12" stroke={C.ink} strokeWidth={5} /><I d="M-96 16L-60 -8L-22 6L-6 34L-34 58L-84 48Z" f={C.white} w={5} /><path d="M-80 30L-30 18M-66 6L-44 50" stroke={C.pink} strokeWidth={5} /><G x={-54} y={-34} s={0.5}><Tooth w={9} /><circle cx={-14} cy={-24} r={5} fill={C.ink} /><circle cx={14} cy={-24} r={5} fill={C.ink} /><I d="M-10 -10q10 9 20 0" w={6} /></G><G x={62} y={-44} s={0.94}><path d="M-40 -34C-42 -62 -18 -66 0 -56C18 -66 42 -62 40 -34C40 -10 30 0 28 26C26 52 10 54 8 30C6 12 -6 12 -8 30C-10 54 -26 52 -28 26C-30 0 -40 -10 -40 -34Z" fill="none" stroke={C.white} strokeWidth={5} strokeDasharray="12 10" /></G></g>,
  // soft as a feather
  <g key="3"><G x={-6} y={18} r={-10} s={0.98}><Brush f={C.pink} /></G><G x={70} y={-70} r={16}><I d="M-74 26Q-60 -40 60 -44Q66 20 -30 32Z" f={C.white} w={5} /><path d="M-96 46Q-30 14 44 -30M-34 14L-26 -18M-8 0L0 -30M-20 6L10 14" fill="none" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" /></G></g>,
];
export const answers = [["Dono ki nas", "alag hai."], ["Safai pathri", "hataati hai."], ["Yeh naye daant ki", "jagah rakhte hain."], ["Brush band nahi.", "Halke haath se."]];
const fill = [C.yellow, C.sky2, C.pinkL, C.yellowL];
export const Sample = ({ i }: { i: number }) => <g><path d={rr(-162, -220, 340, 460, 18)} fill={C.ink} /><I d={rr(-170, -230, 340, 460, 18)} f={fill[i]} /><Hindi word="suniye" y={-172} size={42} c={C.ink} /><path d={`M-170 -146H170`} stroke={C.ink} strokeWidth={5} /><G y={-18}>{picture[i]}</G><T y={132} size={i === 2 ? 35 : 41} lh={1.05}>{answers[i]}</T><T y={217} size={21} w={600}>Sample by Saath</T></g>;
const four: Scene = {
  id: "four", bg: C.navy, steps: ["Four rumours.", "Four answers. Every one looks like yours."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? [[235, 640], [665, 640], [235, 1180], [665, 1180]] : [[215, 500], [605, 500], [995, 500], [1385, 500]], s = tall ? 1.14 : 1.08;
    return (
      <g><All c={C.navy} /><Dots id="d13" x={-3000} y={-3000} w={8000} h={8000} c={C.navyL} r={5} o={0.7} />
        {at.map(([x, y], i) => {
          const f = b ? clamp((bt - 0.2 - i * 0.3) / 0.55) : 0, back = f > 0.5, k = pop(t, 0.2 + i * 0.16);
          return <G key={i} x={x} y={y + (1 - k) * 80} s={s * k} sx={Math.max(0.02, Math.abs(Math.cos(f * Math.PI)))} r={[-2, 1.5, -1.2, 2][i]}>{back ? <Sample i={i} /> : <g><path d={rr(-162, -220, 340, 460, 18)} fill={C.ink} /><I d={rr(-170, -230, 340, 460, 18)} f={C.lilac} /><Hindi word="suna" y={-112} size={98} c={C.pink} /><G y={196} s={0.84}><Walker t={t} ph={i * 1.4} run={0.7} w={fit(heard[i], 40, 46)} h={132} f={C.white} lines={heard[i]} size={40} /></G></g>}</G>;
        })}
        {b === 0 ? <Cap n={n} lines={["Four rumours."]} /> : <Cap n={n} lines={["Four answers. One look."]} tallLines={["Four answers.", "One look."]} f={C.yellow} />}
        <Note n={n} c={C.white}>{["Samples by Saath.", "You correct and confirm every word."]}</Note></g>
    );
  },
};

// ---------- 14. the curtain
const no = [["No patient’s", "face"], ["No before", "and after"], ["No", "promises"], ["No phone number", "on a lesson"]];
const curtain: Scene = {
  id: "curtain", bg: C.wood, steps: ["What happens in the chair…", "…stays in the chair.", "Your code asks for decorum. So do we."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1360 : 790, cx = tall ? 470 : 860, s = tall ? 1.16 : 1.12, shut = b === 0 ? 0.12 : b === 1 ? mix(0.12, 1, smooth(bt, 0.15, 1.3)) : 1;
    const L = cx - s * 420, W = s * 780, top = tall ? 420 : 176, half = (W / 2 + 6) * shut + 40 * (1 - shut);
    const docs = <G x={tall ? 150 : 250} y={floor + (tall ? 210 : 40)} s={tall ? 1.1 : 1.14}><Person {...doctor} look={0.7} mouth="smile" r={b ? [[62, -190], [86, -236]] : undefined} /></G>;
    const folds = (x: number, w: number, dir: number) => { const m = 7, q = w / m; return <g><I d={`M${x} ${top + 20}H${x + w}V${floor + 14}` + Array.from({ length: m }, (_, i) => `q${-q / 2} ${i % 2 ? 16 : -10} ${-q} 0`).join("") + "Z"} f={C.pink} />{Array.from({ length: m - 1 }, (_, i) => <path key={i} d={`M${x + q * (i + 1)} ${top + 26}Q${x + q * (i + 1) + dir * 8 * Math.sin(i)} ${(top + floor) / 2} ${x + q * (i + 1)} ${floor + 4}`} stroke={C.ink} strokeWidth={4} opacity={0.35} fill="none" />)}</g>; };
    return (
      <g><Slats x={-3000} y={-3000} w={8000} h={3000 + floor - 60} /><rect x={-3000} y={floor - 60} width={8000} height={3000} fill={C.sky} /><path d={`M-3000 ${floor - 60}H5000`} stroke={C.ink} strokeWidth={LINE} />
        {shut < 0.99 && <G x={cx} y={floor - 14} s={s * 0.88}><Chair lamp={0}><Patient t={t} worry={0} /></Chair></G>}
        {!tall && docs}
        <R x={L - 30} y={top} w={W + 60} h={18} r={9} f={C.white} />{Array.from({ length: 10 }, (_, i) => <Dot key={i} x={L + (i + 0.5) * (W / 10)} y={top + 20} r={7} f={C.yellow} w={4} />)}
        {folds(L, half, 1)}{folds(L + W - half, half, -1)}{tall && docs}
        {b === 2 && no.map((p, i) => { const w = tall ? 390 : 372, x = tall ? L + W / 2 + (i % 2 ? 205 : -205) : L + W / 2 + (i % 2 ? 202 : -202), y = (tall ? 760 : 352) + Math.floor(i / 2) * (tall ? 230 : 214); return <G key={i} x={x} y={y} s={pop(bt, 0.2 + i * 0.2)} r={i % 2 ? 1.2 : -1.2}><I d={rr(-w / 2, -78, w, 156, 18)} f={C.white} /><T y={-6} size={41} lh={1.04}>{p}</T></G>; })}
        {b === 0 ? <Cap n={n} lines={["What happens in the chair…"]} tallLines={["What happens", "in the chair…"]} /> : b === 1 ? <Cap n={n} lines={["…stays in the chair."]} tallLines={["…stays", "in the chair."]} f={C.yellow} /> : <Cap n={n} lines={["Your code asks for decorum. So do we."]} tallLines={["Your code asks for", "decorum. So do we."]} size={54} f={C.yellow} />}
        {b === 2 && <Note n={n} at={0} f={C.white}>{["Dentists (Code of Ethics) Regulations, 2014, and the", "dental commission’s advisory of 14 October 2026."]}</Note>}</g>
    );
  },
};

// ---------- 15. who said it
const signed: Scene = {
  id: "signed", bg: C.lilac, steps: ["A rumour has no name on it.", "Your answer does.", "Nothing goes out without your yes."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1330 : 800, k = b === 1 ? bt : 99, ink = clamp((k - 0.9) / 1.2), live = t < STILL;
    if (b < 2) return (
      <g><All c={C.lilac} /><Dots id="d15" x={-3000} y={-3000} w={8000} h={8000} c={C.lilacD} r={6} gap={34} o={0.7} /><rect x={-3000} y={floor - 60} width={8000} height={3000} fill={C.white} /><path d={`M-3000 ${floor - 60}H5000`} stroke={C.ink} strokeWidth={LINE} />
        {b === 0 ? <G x={tall ? 450 : 960} y={floor + 20} s={tall ? 1.3 : 1.36}><Walker t={t} run={0.16} pace={1.7} mood="sly" look={-1} w={480} h={190} f={C.white} lines={heard[0]} size={64} len={96}><G x={110} y={-86} r={sway(t, 2.6, 3) + 3}><Placard w={230} h={116}><T y={74} size={34} a="start" x={-92}>Name</T><path d="M8 76H52" stroke={C.ink} strokeWidth={4} opacity={0.4} strokeDasharray="3 9" strokeLinecap="round" /><T y={84} x={76} size={66} c={C.pink}>?</T></Placard></G></Walker></G>
          : <G x={tall ? 450 : 960} y={floor + 20} s={tall ? 1.3 : 1.36}><Walker t={t} run={0.16} pace={1.7} kind="shoe" mood="glad" look={-1} w={480} h={190} f={C.yellow} lines={answers[0]} size={64} len={96}><G x={100} y={-86} s={pop(k, 0.3)} r={sway(t, 3, 2) + 3}><Placard w={300} h={146}><T y={62} size={30} a="start" x={-128}>Dr.</T><path d="M-84 66H126M-6 112H126" stroke={C.ink} strokeWidth={4} opacity={0.4} strokeDasharray="3 9" strokeLinecap="round" /><T y={112} size={26} a="start" x={-128}>Reg. no.</T><path d="M-70 56C-58 24 -44 30 -52 54C-40 34 -26 34 -26 54C-14 30 0 36 2 54C18 22 30 40 28 54C44 40 60 44 92 38" fill="none" stroke={C.pink} strokeWidth={7} strokeLinecap="round" strokeDasharray={`${ink * 330} 400`} /></Placard></G></Walker></G>}
        {b === 0 ? <Cap n={n} lines={["A rumour has no name on it."]} tallLines={["A rumour has", "no name on it."]} /> : <Cap n={n} lines={["Your answer does."]} tallLines={["Your answer", "does."]} f={C.yellow} />}</g>
    );
    const press = live ? smooth(bt, 1.4, 0.3) : 1;
    return (
      <g><All c={C.lilac} /><Dots id="d15b" x={-3000} y={-3000} w={8000} h={8000} c={C.lilacD} r={6} gap={34} o={0.7} />
        <G x={tall ? 450 : 420} y={(tall ? 810 : 536) + (1 - go(bt, 0)) * 300} s={tall ? 1.36 : 1.02} r={-2}><Phone id="yes" w={400} h={620}><rect x={-200} y={-310} width={400} height={620} fill={C.paper} /><G y={-62} s={0.92}><Sample i={0} /></G>
          <G x={-88} y={232} s={1 + Math.sin(press * Math.PI) * 0.12}><I d={rr(-80, -36, 160, 72, 36)} f={press > 0.5 ? C.leaf : C.white} /><T y={14} size={42} c={press > 0.5 ? C.white : C.ink}>Haan</T></G><G x={90} y={232}><I d={rr(-80, -36, 160, 72, 36)} f={C.white} /><T y={14} size={38}>Badlo</T></G></Phone></G>
        {press > 0.5 && <G x={(tall ? 470 : 880) - (1 - go(live ? bt : 9, 1.7, 0.9)) * 330} y={tall ? 1590 : 850} s={tall ? 1.02 : 1.06} o={go(live ? bt : 9, 1.7, 0.3)}><Walker t={t} run={live && bt < 4 ? 1 : 0.3} kind="shoe" mood="glad" w={360} h={150} f={C.yellow} lines={answers[0]} size={50} /></G>}
        {!tall && <G x={1300} y={850} s={1.6}><Person {...doctor} look={-0.9} mouth="smile" l={[[-66, -176], [-92, -226]]} /></G>}
        <Cap n={n} lines={["Nothing goes out without your yes."]} tallLines={["Nothing goes out", "without your yes."]} f={C.yellow} size={56} /></g>
    );
  },
};

// ---------- 16. doors
const names = ["Google", "Website", "Instagram", "Phone"], door = [C.sky2, C.dusk, C.pinkL, C.lilacD];
const Key = ({ f }: { f: string }) => <g><I d="M-9 20H9V108H34V126H9V142H30V160H9V172H-9Z" f={f} w={5} /><Dot r={30} f={f} /><Dot r={11} f={C.white} w={5} /></g>;
const doors: Scene = {
  id: "doors", bg: C.sky, steps: ["When they look you up, every door should open.", "And the keys stay with you."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? [[240, 900], [660, 900], [240, 1470], [660, 1470]] : [[230, 770], [610, 770], [990, 770], [1370, 770]], s = tall ? 1.12 : 1.16;
    return (
      <g><All c={C.sky} /><Dots id="d16" x={-3000} y={-3000} w={8000} h={8000} c={C.white} r={7} gap={42} o={0.6} />{!tall && <><rect x={-3000} y={770} width={8000} height={3000} fill={C.wood} /><path d="M-3000 770H5000" stroke={C.ink} strokeWidth={LINE} /></>}
        <G o={b ? 1 - go(bt, 0, 0.5) * 0.72 : 1}>{at.map(([x, y], i) => { const o = smooth(t, 0.7 + i * 0.4, 0.7), e = mix(200, 46, o); return (
          <G key={i} x={x} y={y} s={s}><defs><clipPath id={"dr" + i}><rect x={-100} y={-320} width={200} height={320} /></clipPath></defs><R x={-122} y={-342} w={244} h={344} r={8} f={C.white} /><g clipPath={`url(#dr${i})`}><Slats x={-100} y={-320} w={200} h={262} /><rect x={-100} y={-60} width={200} height={60} fill={C.yellowL} /><G x={6} y={-14} s={0.42}><Chair lamp={0} /><I d="M24 -190L112 -322Q134 -336 150 -310L92 -170Q54 -152 24 -190Z" f={C.pink} w={9} /></G></g>
            <rect x={-100} y={-320} width={200} height={320} fill="none" stroke={C.ink} strokeWidth={LINE} />
            <I d={`M-100 -320L${-100 + e} ${mix(-320, -344, o)}V${mix(0, 24, o)}L-100 0Z`} f={door[i]} />{o < 0.5 && <circle cx={-100 + e - 24} cy={-150} r={8} fill={C.ink} />}
            <G y={-388}><I d={rr(-wide(names[i], 38) / 2 - 24, -34, wide(names[i], 38) + 48, 60, 14)} f={C.yellow} /><T y={9} size={38}>{names[i]}</T></G></G>
        ); })}</G>
        {b === 1 && <><G x={tall ? 280 : 500} y={tall ? 1560 : 850} s={tall ? 1.9 : 1.7}><Person {...doctor} look={0.5} mouth="big" r={[[88, -184], [134, -212]]} /></G>
          <G x={tall ? 545 : 738} y={(tall ? 1216 : 544)} r={sway(t, 2.6, 4)} s={(tall ? 1.3 : 1.2) * pop(bt, 0.3)}><circle r={52} fill="none" stroke={C.ink} strokeWidth={22} /><circle r={52} fill="none" stroke={C.woodD} strokeWidth={10} />{[16, -10, -36, -62].map((r, i) => <G key={r} r={r + sway(t, 2, 3, i)}><G y={70}><Key f={[C.sky2, C.dusk, C.pink, C.yellow][i]} /></G></G>)}</G></>}
        {b === 0 ? <Cap n={n} lines={["When they look you up, every door should open."]} tallLines={["When they look you up,", "every door should open."]} size={50} ts={60} /> : <Cap n={n} lines={["And the keys stay with you."]} tallLines={["And the keys", "stay with you."]} f={C.yellow} />}
        {b === 1 && <Note n={n} at={0} f={C.white}>{["Every account and address is in", "the clinic’s name, never in Saath’s."]}</Note>}</g>
    );
  },
};

// ---------- 17. one month
const Box = ({ f, word, i }: { f: string; word: string; i: number }) => <g><R x={-106} y={-104} w={212} h={106} r={6} f={f} /><R x={-116} y={-128} w={232} h={36} r={6} f={f} /><path d={rr(-78, -78, 156, 56, 8)} fill={C.white} stroke={C.ink} strokeWidth={4.5} /><T y={-38} size={34}>{word}</T><G x={i % 2 ? 50 : -46} y={-150} s={0.62} sx={i % 2 ? -1 : 1}><Shoe f={[C.pink, C.sky2, C.leaf, C.dusk][Math.floor(i / 2)]} /></G></g>;
const month: Scene = {
  id: "month", bg: C.wood, steps: ["One quiet afternoon with you.", "Four answers become eight pieces."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1340 : 780;
    if (!b) return (
      <g><Slats x={-3000} y={-3000} w={8000} h={3000 + floor - 40} /><rect x={-3000} y={floor - 40} width={8000} height={3000} fill={C.sky} /><path d={`M-3000 ${floor - 40}H5000`} stroke={C.ink} strokeWidth={LINE} />
        <G x={tall ? 450 : 1150} y={tall ? 480 : 160}><I d="M-90 0L0 -50L90 0" w={5} /><I d={rr(-230, 0, 460, 176, 14)} f={C.white} /><T y={58} size={34} w={600}>Between clinics</T><T y={134} size={68}>2 to 5 PM</T></G>
        <G x={tall ? 540 : 1080} y={floor + 30} s={tall ? 0.9 : 1}><Chair lamp={0} /></G>
        <G x={tall ? 200 : 480} y={floor + (tall ? 130 : 50)} s={tall ? 1.4 : 1.4}><Person {...doctor} look={0.6} mouth="smile" r={[[54, -168], [24, -160]]} l={[[-54, -168], [-22, -156]]} /><G x={4} y={-172}><I d="M-20 -26H20L15 10H-15Z" f={C.white} w={5} /><I d="M20 -20q16 2 12 12q-4 8 -14 6" w={5} /><I d={`M-6 -38q6 -8 0 -16t0 -16M8 -38q6 -8 0 -16`} w={4} o={0.5} /></G></G>
        <G x={tall ? 690 : 760} y={floor + (tall ? 250 : 60)} s={tall ? 1.1 : 1.2}><Stand h={tall ? 120 : 240} on={0.2} /></G>
        <Cap n={n} lines={["One quiet afternoon", "with you."]} tallLines={["One quiet", "afternoon with you."]} />
        <Note n={n} x={1080} f={C.white}>{["Timings from your own post.", "You choose the day."]}</Note></g>
    );
    const w = tall ? 790 : 1360, x0 = tall ? 450 : 800, rows = tall ? 4 : 2, cols = tall ? 2 : 4, dy = tall ? 262 : 262, y0 = tall ? 640 : 420;
    return (
      <g><All c={C.yellowL} /><Dots id="d17" x={-3000} y={-3000} w={8000} h={8000} c={C.yellow} r={6} gap={34} o={0.5} />
        {Array.from({ length: rows }, (_, r) => <g key={r}><R x={x0 - w / 2} y={y0 + r * dy} w={w} h={26} r={6} f={C.brick} />{Array.from({ length: cols }, (_, c) => { const i = tall ? r * 2 + c : r * 4 + c, pair = Math.floor(i / 2); return <G key={c} x={x0 - w / 2 + (c + 0.5) * (w / cols)} y={y0 + r * dy - (1 - go(bt, 0.15 + i * 0.13, 0.5)) * 200} o={go(bt, 0.15 + i * 0.13, 0.4)} s={tall ? 1.08 : 1.06}><Box i={i} f={fill[pair]} word={i % 2 ? "Picture" : "Film"} /></G>; })}</g>)}
        <R x={x0 - w / 2 - 24} y={y0 - 190} w={24} h={rows * dy + (tall ? 0 : -10)} r={6} f={C.brick} /><R x={x0 + w / 2} y={y0 - 190} w={24} h={rows * dy + (tall ? 0 : -10)} r={6} f={C.brick} />
        <Cap n={n} lines={["Four answers become eight pieces."]} tallLines={["Four answers", "become eight pieces."]} f={C.white} size={56} y={40} />
        <Note n={n} at={0}>{["What we propose for one month.", "Four films, four pictures, all yours to keep."]}</Note></g>
    );
  },
};

// ---------- 18. the lane again
const lane: Scene = {
  id: "lane", bg: "#ffd3bd", steps: ["Next time the lane says suna hai…", "…let someone say, doctor ne bataya.", "Let’s begin with one rumour."],
  draw: (n) => {
    const { t, b, bt, tall } = n, feet = tall ? 1240 : 770, live = t < STILL, w = b ? go(bt, 0.1, 1.6) : 0;
    const a = tall ? { x: 210, y: feet + 40, s: 1.36 } : { x: 330, y: feet + 40, s: 1.24 }, d = tall ? { x: 690, y: feet + 40, s: 1.36 } : { x: 760, y: feet + 40, s: 1.24 };
    return (
      <g><Lane n={n} evening={1} feet={feet} id="lane18" />
        {b < 2 && <><G {...a}><Person {...aunty} look={1} eyes={b ? "wide" : "sly"} mouth={b ? "smile" : "say"} r={[[66, -196], [46, -262 + sway(t, 1.8, 3)]]} /></G>
          <G {...d}><Person {...didi} look={-1} eyes="open" mouth={b ? "big" : "flat"} l={b ? [[-66, -190], [-76, -240]] : undefined} /></G></>}
        {b === 0 && <><G x={tall ? 330 : 440} y={tall ? 610 : 296} s={pop(bt, 0.5)}><Say w={tall ? 480 : 420} h={150} f={C.white} tail={tall ? [-90, 190] : [-60, 126]}><Hindi word="suna" x={-6} y={26} size={104} c={C.pink} /></Say></G>
          <G x={tall ? 470 : 1270} y={tall ? 1580 : feet + 70} s={tall ? 1 : 1.02}><Puff t={t} x={-250} /><Walker t={t} w={fit(heard[0], 48, 70)} h={156} f={C.lilac} lines={heard[0]} size={48} /></G></>}
        {b === 1 && <><G x={tall ? 560 : 840} y={tall ? 610 : 280} s={pop(bt, 0.4)}><Say w={tall ? 620 : 620} h={150} f={C.yellow} tail={tall ? [90, 190] : [-50, 140]}><T y={20} size={60}>“Doctor ne bataya…”</T></Say></G>
          <G x={mix(tall ? 1300 : 2100, tall ? 470 : 1240, w)} y={tall ? 1640 : feet + 76} s={tall ? 1.14 : 1.16}><Walker t={t} run={live && bt < 2 ? 1 : 0.3} pace={live && bt < 2 ? 0.7 : 1.4} kind="shoe" mood="glad" look={-1} w={390} h={164} f={C.yellow} lines={answers[0]} size={54} len={88} /></G></>}
        {b === 2 && <>{[0, 1, 2, 3].map((i) => { const p = tall ? [[190, 1330], [620, 1290], [260, 1610], [690, 1570]][i] : [[240, 850], [620, 800], [990, 860], [1360, 800]][i]; return <G key={i} x={p[0]} y={p[1]} s={(tall ? 0.86 : 0.86) * go(bt, 0.1 + i * 0.1)}><Walker t={t} ph={i * 1.4} pace={0.95} run={0.5} kind="shoe" mood="glad" w={fit(answers[i], 42, 60)} h={136} f={fill[i]} lines={answers[i]} size={42} /></G>; })}
          <G x={tall ? 450 : 800} y={(tall ? 330 : 236) + (1 - go(bt, 0.2)) * -40} o={go(bt, 0.2)}><path d={rr(tall ? -371 : -521, -121, tall ? 760 : 1060, tall ? 420 : 330, 16)} fill={C.ink} /><I d={rr(tall ? -380 : -530, -130, tall ? 760 : 1060, tall ? 420 : 330, 16)} f={C.white} />
            {tall ? <><T y={-30} size={74} lh={1.05}>{["Let’s begin with", "one rumour."]}</T><Logo x={-90} y={100} w={180} /><T y={234} size={32} w={600}>{saath.site.replace("https://", "").replace(/\/$/, "")}</T><T y={272} size={32} w={600}>{saath.whatsappShown}</T></> : <><T y={-30} size={76}>Let’s begin with one rumour.</T><Logo x={-90} y={20} w={180} /><T y={160} size={30} w={600}>{`${saath.site.replace("https://", "").replace(/\/$/, "")}  ·  ${saath.whatsappShown}`}</T></>}</G></>}
        {b === 0 ? <Cap n={n} lines={["Next time the lane says “suna hai”…"]} tallLines={["Next time the lane", "says “suna hai”…"]} size={54} /> : b === 1 ? <Cap n={n} lines={["…let someone say “doctor ne bataya”."]} tallLines={["…let someone say", "“doctor ne bataya”."]} size={54} f={C.yellow} /> : null}</g>
    );
  },
};
export const partC: Scene[] = [four, curtain, signed, doors, month, lane];
void chai; void kid; void Head;
