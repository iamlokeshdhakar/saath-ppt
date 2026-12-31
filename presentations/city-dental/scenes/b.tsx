import { memo } from "react";
import { All, C, Dot, Dots, G, Hindi, I, LINE, R, T, Tube, rr } from "../kit/ink";
import { Head, Person, Puff, Say, Walker, fit } from "../kit/people";
import type { Look } from "../kit/people";
import { Cap, Chair, Lane, Note, Phone, Shoe, Slats, Stand, Tooth, Watch, clamp, go, pop, sway } from "../kit/things";
import { STILL, mix, smooth } from "../kit/draw";
import { Logo } from "../kit/logo";
import { aunty, chai, didi, doctor, heard, kid, uncle } from "./a";
import type { Now, Scene } from "./types";

const Room = ({ floor, f = C.wood, l = C.woodD, g = C.sky }: { floor: number; f?: string; l?: string; g?: string }) => <g><Slats x={-3000} y={-3000} w={8000} h={3000 + floor} f={f} l={l} /><rect x={-3000} y={floor} width={8000} height={3000} fill={g} /><path d={`M-3000 ${floor}H5000`} stroke={C.ink} strokeWidth={LINE} /></g>;
export const Eye = ({ r = 40 }: { r?: number }) => <g><I d={`M${-r * 1.3} 0Q0 ${-r * 1.35} ${r * 1.3} 0Q0 ${r * 1.35} ${-r * 1.3} 0Z`} f={C.white} /><Dot r={r * 0.46} f={C.navyL} w={5} /><circle r={r * 0.2} fill={C.ink} /></g>;
const Desk = ({ w = 620 }: { w?: number }) => <g><R x={-w / 2} y={-128} w={w} h={132} r={8} f={C.navyL} /><R x={-w / 2 - 22} y={-152} w={w + 44} h={32} r={10} f={C.white} /></g>;

// ---------- 7. the answer already exists
const answer: Scene = {
  id: "answer", bg: C.wood, steps: ["You have already answered this one.", "It took 27 seconds."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1360 : 770, x = tall ? 330 : 600, k = b ? go(bt, 0, 0.6) : 0;
    return (
      <g><Room floor={floor} />
        <G x={x} y={floor + 40} s={tall ? 1.5 : 1.4}><R x={-62} y={-262} w={124} h={190} r={30} f={C.ink} /><Person {...doctor} mouth={t < STILL && Math.sin(t * 9) > 0 ? "say" : "smile"} look={0.7} r={[[58, -168], [26, -148]]} l={[[-58, -168], [-26, -146]]} /></G>
        <G x={x} y={floor + 50}><Desk w={tall ? 560 : 640} /></G>
        <G x={tall ? 760 : 1180} y={floor + 90} s={tall ? 1.25 : 1.2}><Stand h={250} on={t < STILL ? (Math.sin(t * 5) > 0 ? 1 : 0.15) : 1} /></G>
        <G x={tall ? 450 : 990} y={(tall ? 620 : 276) + sway(t, 4, 4)} s={pop(t, 0.7)}>
          <Say w={tall ? 720 : 640} h={236} f={C.yellow} tail={tall ? [-90, 280] : [-272, 196]}>
            <G x={-150} y={-52} s={0.82}><Eye /></G><G x={150} y={-56} s={0.86}><Tooth /></G>
            <I d="M-150 -26V-4H-230M150 -14V-4H230" w={6} /><Dot x={-236} y={-4} r={9} f={C.navyL} w={5} /><Dot x={236} y={-4} r={9} f={C.pink} w={5} />
            <T y={78} size={54}>“Totally different!”</T></Say></G>
        {b === 1 && <G x={tall ? 690 : 1450} y={tall ? 960 : 330} s={(tall ? 1.35 : 1.45) * pop(bt, 0.2)} r={6}><Watch s="27" t={bt} /></G>}
        {b === 0 ? <Cap n={n} lines={["You have already answered this one."]} tallLines={["You have already", "answered this one."]} size={54} /> : <Cap n={n} lines={["It took 27 seconds."]} tallLines={["It took", "27 seconds."]} f={C.yellow} />}
        <Note n={n} f={C.white}>{["Your film of 2 September 2026,", "on tooth removal and eyesight."]}</Note><g opacity={k * 0} /></g>
    );
  },
};

// ---------- 8. 467 and 22
const skins = [C.skin1, C.skin2, C.skin3], tops = [C.pink, C.yellow, C.sky2, C.white, C.leaf, C.lilacD, C.dusk];
const Mini = ({ i, x, y, s = 1, seat }: { i: number; x: number; y: number; s?: number; seat?: boolean }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={seat ? "M-17 30Q-15 10 0 10T17 30Z" : "M-15 34Q-15 10 0 10T15 34Z"} fill={tops[(i * 5) % 7]} stroke={C.ink} strokeWidth={3} /><circle r={11.5} fill={skins[(i * 7) % 3]} stroke={C.ink} strokeWidth={3} /><path d={i % 3 === 0 ? "M-12 3Q-14 -14 0 -14T12 3Q8 -6 0 -7T-12 3Z" : i % 3 === 1 ? "M-12 -1Q-12 -15 0 -15T12 -1Q4 -8 -12 -1Z" : "M-13 12Q-17 -16 0 -16T13 12L9 -4Q0 -10 -9 -4Z"} fill={i % 11 === 0 ? C.grey : C.hair} stroke={C.ink} strokeWidth={2} /></g>;
/** Exactly 467 people. */
const People467 = memo(function People467({ cols, dx, dy }: { cols: number; dx: number; dy: number }) { return <>{Array.from({ length: 467 }, (_, i) => { const r = Math.floor(i / cols), c = i % cols; return <Mini key={i} i={i} x={c * dx + (r % 2 ? dx / 2 : 0) + Math.sin(i * 12.9) * 3} y={r * dy + Math.sin(i * 7.3) * 3} />; })}</>; });
const People22 = memo(function People22({ cols }: { cols: number }) { return <>{Array.from({ length: 22 }, (_, i) => <Mini key={i} i={i + 3} x={(i % cols) * 40} y={Math.floor(i / cols) * 46} seat s={1.12} />)}</>; });
const many: Scene = {
  id: "many", bg: C.pinkL, steps: ["467 people reviewed you on Google.", "22 people follow the page where you answer."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 0.9) : 0;
    const A = tall ? { x: mix(62, 186, k), y: mix(420, 412, k), s: mix(1.02, 0.66, k) } : { x: mix(110, 46, k), y: mix(270, 312, k), s: mix(1.1, 0.83, k) };
    return (
      <g><All c={C.pinkL} /><Dots id="d8" x={-3000} y={-3000} w={8000} h={8000} c={C.white} r={7} gap={40} o={0.6} />
        <G {...A}>{tall ? <People467 cols={24} dx={32} dy={56} /> : <People467 cols={39} dx={32} dy={42} />}</G>
        {b === 1 && <G x={tall ? 470 : 1290} y={tall ? 1520 : 590} s={tall ? 1.05 : 1.1} o={k}>
          <G y={-190} s={tall ? 1 : 1}><R x={-150} y={-160} w={300} h={196} r={16} f={C.ink} /><R x={-134} y={-144} w={268} h={164} r={6} f={C.wood} l={0} /><defs><clipPath id="tv"><rect x={-134} y={-144} width={268} height={164} rx={6} /></clipPath></defs><g clipPath="url(#tv)"><G x={-50} y={130} s={0.86}><Person {...doctor} legs={false} mouth="say" look={0.4} /></G></g><G x={62} y={-96} s={0.44 * pop(bt, 0.8)}><Say w={250} h={110} f={C.yellow} tail={[-90, 100]}><T y={18} size={56}>Suniye!</T></Say></G></G>
          <G x={-140} y={-80}><People22 cols={8} /></G></G>}
        {b === 0 && <Cap n={n} lines={["467 people reviewed you on Google."]} tallLines={["467 people reviewed", "you on Google."]} />}
        {b === 1 && <Cap n={n} lines={["22 people follow the page where you answer."]} tallLines={["22 people follow", "the page where", "you answer."]} f={C.yellow} size={54} />}
        <Note n={n}>{["Both numbers as seen on 30 December 2026.", "Every person is drawn."]}</Note></g>
    );
  },
};

// ---------- 9. the shoemaker
const maker: Look = { wear: "apron", top: C.white, trim: C.saath, low: C.ink, hair: "short", skin: C.skin1 };
const shoes: Scene = {
  id: "shoes", bg: C.sky, steps: ["Your answer is right. It just can’t walk.", "You give the answer. We make the shoes."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1390 : 800, live = t < STILL, hop = b && live ? Math.abs(Math.sin(bt * 5)) * 26 * clamp(3 - bt * 0.5) : 0, hit = live ? Math.max(0, Math.sin(t * 7)) : 0.4;
    const wx = tall ? 450 : 1130, wy = tall ? 480 : 220, ww = tall ? 640 : 700, wh = tall ? 340 : 270;
    return (
      <g><All c={C.yellowL} /><Dots id="d9" x={-3000} y={-3000} w={8000} h={3000 + floor} c={C.yellow} r={6} gap={34} o={0.6} /><rect x={-3000} y={floor} width={8000} height={3000} fill={C.wood} /><path d={`M-3000 ${floor}H5000`} stroke={C.ink} strokeWidth={LINE} />
        {/* the window, with rumours going by */}
        {(b === 0 || !tall) && <G o={b ? 1 : 1}><defs><clipPath id="wn"><rect x={wx - ww / 2} y={wy} width={ww} height={wh} rx={8} /></clipPath></defs><R x={wx - ww / 2 - 16} y={wy - 16} w={ww + 32} h={wh + 32} r={14} f={C.white} /><g clipPath="url(#wn)"><rect x={wx - ww / 2} y={wy} width={ww} height={wh} fill={C.sky} /><rect x={wx - ww / 2} y={wy + wh - 46} width={ww} height={60} fill={C.road} /><path d={`M${wx - ww / 2} ${wy + wh - 46}h${ww}`} stroke={C.ink} strokeWidth={5} />{[0, 1, 2].map((i) => { const L = ww + 460, x = live ? ((t * 210 + i * (L / 3)) % L) - 230 : [130, 480, 860][i]; return <G key={i} x={wx - ww / 2 + x} y={wy + wh - 14} s={0.78}><Walker t={t} ph={i} pace={0.5} w={fit(heard[i], 40)} h={124} f={[C.lilac, C.pinkL, C.white][i]} lines={heard[i]} size={40} /></G>; })}</g><path d={rr(wx - ww / 2, wy, ww, wh, 8)} fill="none" stroke={C.ink} strokeWidth={LINE} /></G>}
        {b === 0 && <G x={tall ? 450 : 520} y={floor + 6}><R x={-120} y={-150} w={240} h={26} r={8} f={C.brick} /><Tube d="M-90 -124L-104 0M90 -124L104 0" c={C.brick} w={16} /><G y={-146}><Walker t={t} run={0} legs={0} len={0} mood="sad" f={C.yellow} w={420} h={168} lines={["Dono ki nas", "alag hai."]} size={58} look={1} /></G></G>}
        {b === 1 && <>
          <G x={tall ? 290 : 380} y={floor + 40} s={tall ? 1.36 : 1.34}><Person {...maker} look={0.8} lookY={0.5} mouth="smile" r={[[76, -190], [mix(92, 78, hit), mix(-232, -172, hit)]]} l={[[-40, -160], [30, -138]]} /><G y={-122}><Logo light x={-25} w={50} y={0} /></G><G x={mix(100, 88, hit)} y={mix(-250, -186, hit)} r={mix(-20, 34, hit)}><Tube d="M0 34V-26" c={C.woodD} w={9} l={4} /><R x={-28} y={-44} w={56} h={24} r={5} f={C.grey} l={5} /></G></G>
          <G x={tall ? 440 : 545} y={floor + 44}><R x={-110} y={-152} w={220} h={24} r={8} f={C.brick} /><Tube d="M-80 -128L-92 0M80 -128L92 0" c={C.brick} w={14} /><G x={-14} y={-182} s={1.12}><Shoe /></G></G>
          <G x={tall ? 520 : 1130} y={(tall ? 960 : floor + 58) - hop}><Walker t={bt} kind="shoe" mood="glad" run={live && bt < 6 ? 0.55 : 0.4} pace={0.9} f={C.yellow} w={430} h={172} lines={["Dono ki nas", "alag hai."]} size={58} len={92} /></G></>}
        {b === 0 ? <Cap n={n} lines={["Your answer is right.", "It just can’t walk."]} tallLines={["Your answer is right.", "It just can’t walk."]} size={54} /> : <Cap n={n} lines={["You give the answer.", "We make the shoes."]} tallLines={["You give the answer.", "We make the shoes."]} size={54} f={C.yellow} />}</g>
    );
  },
};

// ---------- 10. the box at the front desk
const Slip = ({ f = C.white, w = 128, h = 64 }: { f?: string; w?: number; h?: number }) => <g><I d={rr(-w / 2, -h / 2, w, h, 5)} f={f} w={4.5} /><path d={`M${-w / 2 + 16} -8h${w - 32}M${-w / 2 + 16} 10h${w - 60}`} stroke={C.ink} strokeWidth={4} opacity={0.5} strokeLinecap="round" /></g>;
const piles = [["Safai se", "hilte hain?"], ["Aankh", "kamzor?"], ["Doodh ke", "daant?"], ["Khoon", "aaye to?"]], tall4 = [11, 7, 5, 3];
const ask: Scene = {
  id: "ask", bg: C.sky, steps: ["First we ask: what have you heard?", "The loudest rumour gets answered first."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1380 : b ? 720 : 790;
    if (!b) return (
      <g><All c={C.sky} /><Dots id="d10" x={-3000} y={-3000} w={8000} h={8000} c={C.white} r={7} gap={42} o={0.6} /><rect x={-3000} y={floor} width={8000} height={3000} fill={C.wood} /><path d={`M-3000 ${floor}H5000`} stroke={C.ink} strokeWidth={LINE} />
        {[aunty, chai, kid].map((k, i) => <G key={i} x={tall ? [110, 330, 770][i] : [230, 420, 1390][i]} y={floor + (tall ? [100, 60, 80][i] : 40)} s={(tall ? 1.24 : 1.26) * (i === 2 ? 0.82 : 1)}><Person {...k} look={i === 2 ? -1 : 1} mouth="smile" r={i === 1 ? [[72, -190], [104, -224 + sway(t, 1.6, 5)]] : undefined} l={i === 2 ? [[-66, -190], [-88, -226 + sway(t, 1.8, 5)]] : undefined} />{i === 1 && <G x={112} y={-252 + sway(t, 1.6, 5)} r={-8}><Slip w={96} h={56} /></G>}{i === 2 && <G x={-94} y={-254 + sway(t, 1.8, 5)} r={8}><Slip w={96} h={56} f={C.pinkL} /></G>}</G>)}
        <G x={tall ? 540 : 900} y={floor + (tall ? 60 : 24)}><R x={tall ? -210 : -330} y={-226} w={tall ? 420 : 660} h={232} r={8} f={C.navyL} /><R x={tall ? -230 : -354} y={-256} w={tall ? 460 : 708} h={38} r={10} f={C.white} />
          <G y={-256}><R x={-140} y={-216} w={280} h={218} r={10} f={C.yellow} /><R x={-84} y={-196} w={168} h={20} r={9} f={C.ink} l={0} /><Hindi word="suna" y={-84} size={88} c={C.pink} /><T y={-18} size={34}>Suna hai…?</T>
            {[0, 1, 2].map((i) => { const q = t < STILL ? (t * 0.42 + i / 3) % 1 : 0.62 - i * 0.2; return <G key={i} x={(1 - q) * [-150, 120, -40][i]} y={-186 - (1 - q) * (tall ? 210 : 250)} r={(1 - q) * [40, -50, 24][i]} s={0.9} o={clamp(q * 5) * clamp((1 - q) * 9)}><Slip f={[C.white, C.pinkL, C.sky2][i]} /></G>; })}
            <path d="M-140 -174H140V-60" fill="none" /></G></G>
        <Cap n={n} lines={["First we ask: what have you heard?"]} tallLines={["First we ask: what", "have you heard?"]} size={54} /></g>
    );
    const w = tall ? 190 : 270, gap = tall ? 14 : 50, x0 = tall ? 450 - (w * 4 + gap * 3) / 2 : 800 - (w * 4 + gap * 3) / 2, step = tall ? 44 : 30;
    return (
      <g><All c={C.sky} /><Dots id="d10b" x={-3000} y={-3000} w={8000} h={8000} c={C.white} r={7} gap={42} o={0.6} /><rect x={-3000} y={floor - 20} width={8000} height={3000} fill={C.white} /><path d={`M-3000 ${floor - 20}H5000`} stroke={C.ink} strokeWidth={LINE} />
        {piles.map((p, i) => <G key={i} x={x0 + i * (w + gap) + w / 2}>{Array.from({ length: tall4[i] }, (_, j) => { const k = go(bt, 0.1 + j * 0.1 + i * 0.06, 0.35); return <G key={j} x={Math.sin(j * 9 + i) * 7} y={floor - 46 - j * step - (1 - k) * 300} r={Math.sin(j * 5 + i * 2) * 3} o={k}><I d={rr(-w / 2 + 16, -step * 0.72, w - 32, step * 1.3, 6)} f={i === 0 ? C.pink : [C.white, C.pinkL, C.sky2][(j + i) % 3]} w={5} /></G>; })}
          <T y={floor + 34} size={tall ? 36 : 40} lh={1}>{p}</T></G>)}
        <G x={x0 + w / 2} y={floor - 56 - tall4[0] * step - (tall ? 30 : 10)} s={(tall ? 1 : 0.9) * pop(bt, 1.5)}><Dot y={-14} r={36} f={C.yellow} /><T y={4} size={52}>1</T></G>
        <G x={tall ? 660 : 1360} y={tall ? 640 : 350} o={go(bt, 1.8)}><Say w={tall ? 380 : 330} h={110} f={C.yellow} tail={tall ? [-220, 130] : undefined}><T y={-4} size={34} lh={1.05}>{["This one gets", "the first film."]}</T></Say></G>
        <Cap n={n} lines={["The loudest rumour gets answered first."]} tallLines={["The loudest rumour", "gets answered first."]} size={52} f={C.yellow} />
        <Note n={n} ty={1560}>{["An example. The real count comes", "from your front desk."]}</Note></g>
    );
  },
};

// ---------- 11. the colours in the room
const room: Scene = {
  id: "room", bg: C.paper, steps: ["Look around your clinic.", "Your colours are already there."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1230 : 700, k = b ? smooth(bt, 0.1, 1.3) : 0, cx = tall ? 470 : 930, s = tall ? 1.1 : 1.12;
    const art = (on: boolean) => <g>
      <Slats x={-3000} y={-3000} w={8000} h={3000 + floor - 40} f={on ? C.wood : C.white} l={on ? C.woodD : "#dcdfe9"} /><rect x={-3000} y={floor - 40} width={8000} height={3000} fill={on ? C.sky : "#eef0f6"} /><path d={`M-3000 ${floor - 40}H5000`} stroke={C.ink} strokeWidth={LINE} />
      <G x={cx} y={floor + 10} s={s}><Chair f={on ? C.yellow : C.white} /><I d="M24 -190L112 -322Q134 -336 150 -310L92 -170Q54 -152 24 -190Z" f={on ? C.pink : C.white} /><I d="M112 -322L140 -356" w={5} /></G>
      <G x={tall ? 150 : 400} y={floor + (tall ? 110 : 60)} s={tall ? 1.2 : 1.2}><Person {...doctor} top={on ? C.navy : C.white} skin={on ? C.skin3 : C.white} hc={on ? C.hair : "#c9cede"} look={0.5} /></G></g>;
    const sw: [string, string][] = [["Chair", C.yellow], ["Bib", C.pink], ["Scrubs", C.navy], ["Wall", C.wood]];
    return (
      <g>{k < 1 && art(false)}{k >= 1 && art(true)}{k > 0 && k < 1 && <g><defs><clipPath id="fl"><circle cx={cx} cy={floor - 200} r={k * 1500} /></clipPath></defs><g clipPath="url(#fl)">{art(true)}</g></g>}
        {b === 1 && sw.map(([w, c], i) => { const q = pop(bt, 1 + i * 0.2), x = tall ? 135 + i * 210 : 1300 + (i % 2) * 170, y = tall ? 440 : 290 + Math.floor(i / 2) * 200; return <G key={w} x={x} y={y} s={q * (tall ? 0.94 : 0.82)} r={sway(t, 4, 3, i)}><R x={-92} y={-88} w={184} h={222} r={16} f={C.white} /><I d="M-62 40Q-84 -8 -44 -38Q-20 -74 26 -56Q78 -50 70 0Q84 46 34 52Q-22 74 -62 40Z" f={c} /><T y={tall ? 112 : 102} size={36}>{w}</T></G>; })}
        {b === 0 ? <Cap n={n} lines={["Look around your clinic."]} tallLines={["Look around", "your clinic."]} /> : <Cap n={n} lines={["Your colours are already there."]} tallLines={["Your colours", "are already there."]} f={C.yellow} />}
        <Note n={n} f={C.white}>{["Seen in the clinic’s own photos on Google and Instagram."]}</Note></g>
    );
  },
};

// ---------- 12. three beats
export const Brush = ({ f = C.pink }: { f?: string }) => <g><Tube d="M-120 0H70" c={f} w={18} /><R x={62} y={-13} w={92} h={26} r={10} f={f} /><path d="M72 -20V-46H144V-20" fill={C.white} stroke={C.ink} strokeWidth={LINE} strokeLinejoin="round" /><path d="M90 -22V-44M108 -22V-44M126 -22V-44" stroke={C.ink} strokeWidth={4} /></g>;
const film: Scene = {
  id: "film", bg: C.navy, steps: ["First, what they heard.", "Then, you answer.", "Last, one thing to do tonight."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? [[232, 700], [668, 700], [450, 1270]] : [[330, 512], [800, 512], [1270, 512]], s = tall ? 1.02 : 1.06;
    const beat = [
      <g key="a"><rect x={-200} y={-320} width={400} height={640} fill={C.lilac} /><Dots id="f1" x={-200} y={-320} w={400} h={640} c={C.lilacD} r={6} /><Hindi word="suna" y={-128} size={112} c={C.pink} edge={C.white} ew={16} /><G y={196} s={0.8}><Walker t={t} w={344} h={176} f={C.white} lines={["Khoon aaya?", "Brush band!"]} size={54} len={80} /></G></g>,
      <g key="b"><rect x={-200} y={-320} width={400} height={640} fill={C.yellow} /><Slats x={-200} y={-320} w={400} h={640} f={C.wood} /><G x={-10} y={380} s={1.28}><Person {...doctor} legs={false} look={0.2} mouth={t < STILL && Math.sin(t * 9) > 0 ? "say" : "smile"} r={[[64, -176], [70, -238]]} /></G><G y={-168}><Say w={284} h={124} f={C.yellow} tail={[10, 100]}><T y={-8} size={36} lh={1.08}>{["Band nahi.", "Halke haath se."]}</T></Say></G></g>,
      <g key="c"><rect x={-200} y={-320} width={400} height={640} fill={C.pink} /><Dots id="f3" x={-200} y={-320} w={400} h={640} c={C.pinkL} r={5} o={0.6} /><T y={-160} size={74} c={C.white}>Aaj raat</T><G x={-12} y={-34} r={-14 + sway(t, 1.3, 5)} s={0.92}><Brush f={C.yellow} /></G><T y={78} size={48} c={C.white} lh={1.05}>{["Soft brush,", "halka haath."]}</T><G y={196}><path d={rr(-128, -48, 256, 96, 22)} fill={C.white} stroke={C.ink} strokeWidth={5} /><T y={-6} size={28} w={700} lh={1.12}>{["Khoon aata rahe,", "to dikhaiye."]}</T></G></g>,
    ];
    return (
      <g><All c={C.navy} /><Dots id="d12" x={-3000} y={-3000} w={8000} h={8000} c={C.navyL} r={5} o={0.7} />
        {beat.map((p, i) => { const k = i < b ? 1 : i === b ? pop(bt, 0.25, 0.6) : 0; return <G key={i} x={at[i][0]} y={at[i][1] + (1 - k) * 60} s={s * (i === b ? 1 : 0.94) * Math.max(0.01, k)} o={clamp(k * 3) * (i === b ? 1 : 0.92)} r={(i - 1) * 1.5}><Phone id={"ph" + i} w={336} h={540}>{p}</Phone><G x={-150} y={-262}><Dot r={34} f={C.white} /><T y={16} size={46}>{String(i + 1)}</T></G></G>; })}
        {b === 0 ? <Cap n={n} lines={["First, what they heard."]} tallLines={["First,", "what they heard."]} /> : b === 1 ? <Cap n={n} lines={["Then, you answer."]} tallLines={["Then,", "you answer."]} f={C.yellow} /> : <Cap n={n} lines={["Last, one thing to do tonight."]} tallLines={["Last, one thing", "to do tonight."]} f={C.pinkL} />}
        <Note n={n} c={C.white}>{["Sample by Saath.", "You correct and confirm every word."]}</Note></g>
    );
  },
};
export const partB: Scene[] = [answer, many, shoes, ask, room, film];
void uncle; void didi; void Head; void Puff;
