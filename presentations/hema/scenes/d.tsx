import { C, Cut, G, Pen, Words } from "../kit/paper";
import { Adult, Glow, Kid } from "../kit/people";
import { Book, Phone, Play } from "../kit/things";
import { BALOO, H, Sample, samples } from "../kit/posts";
import { blob, box, clamp, cut, disc, go, line, mix, pop, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Scene } from "./types";
import { Note, Title } from "./a";

// What Saath works from: how children grow, and the rules it keeps.
const Fill = ({ c }: { c: string }) => <rect x={-2600} y={-2600} width={7000} height={7000} fill={c} />;
const tick = "M-15 1L-5 12L17 -14";
const Tick = ({ s = 1, k = 1 }: { s?: number; k?: number }) => <g><path d={disc(0, 0, 30 * s)} fill={C.teal} /><G s={k * s}><Pen d={tick} c={C.white} w={8} /></G></g>;

// ---------- the height chart
const kids = [{ age: "3", h: 230, tip: ["Short goodbye.", "Same every day."] }, { age: "7", h: 300, tip: ["Let them solve", "a small fight."] }, { age: "12", h: 374, tip: ["Close the book.", "Now recall it."] }, { age: "16", h: 450, tip: ["Ask.", "Don’t lecture."] }];
const tipCard = box(-140, -62, 280, 124, 12, 2);
const grow: Scene = {
  id: "grow", bg: "#ffe9bd", steps: ["At 3 and at 16, a child needs different things.", "So every age gets its own advice.", "Each tip is checked three times."],
  draw: (n) => {
    const { t, b, bt, tall } = n, floor = tall ? 1430 : 770, z = tall ? 0.86 : 1.02, xs = tall ? [120, 335, 560, 785] : [430, 710, 1000, 1300];
    const at: P[] = tall ? [[240, 530], [665, 530], [240, 742], [665, 742]] : [[360, 388], [680, 312], [1000, 236], [1340, 160]];
    const stamps = [{ w: ["We read", "the source"], c: C.teal }, { w: ["Your teacher", "agrees"], c: C.dusk }, { w: ["You", "sign"], c: C.red }];
    const sx: P[] = tall ? [[450, 560], [450, 930], [450, 1300]] : [[330, 500], [800, 500], [1270, 500]];
    return (
      <g>
        <Fill c={b === 2 ? C.sage : "#ffe9bd"} />
        {b < 2 && <>
          <path d={`M-2600 ${floor - 30}H4400V4400H-2600Z`} fill="#d99a5b" /><path d={`M-2600 ${floor - 46}H4400V${floor - 28}H-2600Z`} fill="#fff6e0" />
          <g>{Array.from({ length: 10 }, (_, i) => <g key={i}><path d={`M-2600 ${floor - 46 - (i + 1) * 50 * z}H4400`} stroke="#e9c98c" strokeWidth={i % 2 ? 5 : 2.5} /></g>)}</g>
          <G x={tall ? 24 : 170} y={floor - 46}><Cut d={box(-34, -(tall ? 540 : 470) * z, 68, (tall ? 540 : 470) * z, 6, 1.5)} fill={C.lamp} />{Array.from({ length: tall ? 20 : 18 }, (_, i) => <path key={i} d={`M-34 ${-(i + 1) * 25 * z}h${i % 2 ? 40 : 22}`} stroke={C.ink} strokeWidth={4} />)}</G>
          {kids.map((k, i) => { const up = pop(t, 0.3 + i * 0.4, 0.6); return <G key={i} x={xs[i]} y={floor + 20} s={up}>
            {i < 3 ? <G s={(k.h / 215) * z}><Kid top={[C.lamp, C.red, C.teal][i]} low={[C.red, C.teal, C.deep][i]} hair={(["bob", "crop", "plaits"] as const)[i]} wear={i === 0 ? "frock" : undefined} skin={[C.skin1, C.skin2, C.skin3][i]} mouth={i === 1 ? "big" : "smile"} bag={i ? [C.teal, C.red, C.lamp][i] : undefined} tie={i ? C.white : undefined} look={i === 0 ? 1 : 0} r={i === 0 ? [[44, -128], [50, -168 + sway(t, 1.6, 8)]] : undefined} /></G>
              : <G s={(k.h / 330) * z}><Adult top={C.white} low={C.deep} trim={C.teal} wear="shirt" hair="short" skin={C.skin2} look={-0.6} mouth="smile" /></G>}
            <G y={tall ? 52 : 38}><path d={disc(0, 0, tall ? 34 : 28)} fill={C.ink} /><Words x={0} y={tall ? 13 : 11} size={tall ? 36 : 30} a="middle" c={C.lamp}>{k.age}</Words></G></G>; })}
          {b === 1 && kids.map((k, i) => <G key={i} x={at[i][0]} y={at[i][1] + sway(t, 4, 4, i)} s={pop(bt, 0.4 + i * 0.5) * (tall ? 1.32 : 1.12)} r={[-2, 1.5, -1, 2][i]}><Cut d={cut([[-14, 58], [14, 58], [0, 86]], 3, 0.5)} fill={C.white} sh={0} /><Cut d={tipCard} fill={C.white} /><path d={box(-140, -62, 14, 124, 3, 1)} fill={[C.red, C.dusk, C.teal, C.deep][i]} /><Words x={-106} y={-8} size={29} font={BALOO} c={H.ink} lh={1.12}>{k.tip}</Words><G x={-118} y={-60}><path d={disc(0, 0, 25)} fill={C.ink} /><Words x={0} y={9} size={26} a="middle" c={C.lamp}>{k.age}</Words></G></G>)}
        </>}
        {b === 2 && stamps.map((s, i) => { const k = pop(bt, 0.4 + i * 0.7), hit = go(bt, 0.9 + i * 0.7, 0.3); return <g key={i}>
          {i > 0 && <G o={go(bt, 0.2 + i * 0.7, 0.4)}>{tall ? <Pen d={`M450 ${sx[i][1] - 206}v42`} c={C.deep} w={8} /> : <Pen d={`M${sx[i][0] - 268} 500h62m-22 -20l22 20l-22 20`} c={C.deep} w={8} />}</G>}
          <G x={sx[i][0]} y={sx[i][1]} s={k * (tall ? 1.24 : 1.28)}><Cut d={box(-130, -120, 260, 240, 12, 2)} fill={C.white} sh={6} />
            {i === 0 && <G y={-18} s={0.62}><Book /></G>}
            {i === 1 && <><defs><clipPath id="tch"><rect x={-120} y={-114} width={240} height={128} /></clipPath></defs><g clipPath="url(#tch)"><G y={196} s={0.92}><Adult top={C.red} low={C.lamp} trim={C.lamp} bindi hair="bun" mouth="big" /></G></g></>}
            {i === 2 && <G y={-40}><Pen d="M-88 34H88" c={C.sage} w={4} /><path d={line([[-66, 22], [-46, -20], [-32, -28], [-38, 20], [-14, -6], [2, 20], [22, -4], [36, 18], [70, 0]])} fill="none" stroke="#1c4fa0" strokeWidth={6} strokeLinecap="round" /></G>}
            <Words x={0} y={56} size={28} w={700} a="middle" c={C.ink} lh={1.12}>{s.w}</Words><G x={118} y={-108} s={hit * 1.1}><Tick /></G></G></g>; })}
        {b === 0 && <Title n={n} c={C.deep} x={110} y={130} size={64} lines={["At 3 and at 16, a child", "needs different things."]} tallLines={["At 3 and at 16,", "a child needs", "different things."]} ty={190} />}
        {b === 1 && <Title n={n} c={C.deep} x={110} y={130} size={60} lines={["So every age gets", "its own advice."]} tallLines={["So every age gets", "its own advice."]} ty={210} />}
        {b === 2 && <Title n={n} c={C.deep} x={110} y={150} size={68} lines={["Each tip is checked three times."]} tallLines={["Each tip is", "checked three times."]} ty={200} ts={74} />}
        {b === 1 && <Note n={n} c={C.ink} o={0.85} x={114} y={889}>Samples by Saath. Your teachers confirm each one.</Note>}
      </g>
    );
  },
};

// ---------- the gate
const pillar = box(-46, -520, 92, 520, 6, 2), cap = cut([[-62, -514], [-50, -548], [50, -548], [62, -514]], 6), arch = cut([[-330, -560], [0, -640], [330, -560], [330, -500], [0, -574], [-330, -500]], 5, 2);
const Guard = ({ t, ok }: { t: number; ok: boolean }) => <g><Adult top="#b99b62" low="#6d5a34" trim="#6d5a34" wear="shirt" hair="short" skin={C.skin2} tash look={1} mouth="smile" r={ok ? [[62, -206], [84, -262 + sway(t, 1.4, 5)]] : [[62, -178], [98, -196 + sway(t, 2, 4)]]} /><path d={blob([[-40, -312], [-34, -346], [0, -358], [34, -346], [42, -312], [0, -318]])} fill="#6d5a34" /><path d={cut([[2, -318], [58, -312], [54, -302], [4, -306]], 3, 0.5)} fill={C.ink} /><path d={disc(4, -336, 7)} fill={C.lamp} /></g>;
const checks = ["A parent said yes", "The number has proof", "The song is ours to use", "No child is put down"];
const Walker = ({ i, id, t, step }: { i: number; id: string; t: number; step: boolean }) => { const k = step ? Math.sin(t * 7) * 16 : 6; return <g><Pen d={`M-26 -8L${-26 + k} 46h14M26 -8L${26 - k} 46h14`} c={C.ink} w={9} /><G x={-105} y={-210 + (step ? Math.abs(sway(t, 0.9, 5)) : 0)} s={0.7}><Sample i={i} id={id} /></G></g>; };
const gate: Scene = {
  id: "gate", bg: "#cfe4d8", steps: ["At the gate, everyone is checked.", "So is every post.", "From May 2027, the law asks for a parent’s yes."],
  draw: (n) => {
    const { t, b, bt, tall } = n, still = t >= 900, floor = tall ? 1330 : 790, gx = tall ? 450 : 520, gz = tall ? 1.05 : 0.98, open = b === 1 ? go(bt, 0.1, 0.8) : go(t, 0.8, 1);
    const card = tall ? { x: 450, y: 610, s: 1.22 } : { x: 1230, y: 500, s: 1.24 };
    return (
      <g>
        <Fill c={b === 2 ? C.deep : "#cfe4d8"} />
        {b < 2 && <>
          <path d={`M-2600 ${floor - 90}H4400V4400H-2600Z`} fill={C.sage} /><path d={cut([[gx - 200, floor - 92], [gx + 200, floor - 92], [gx + 900, floor + 900], [gx - 900, floor + 900]], 2, 1)} fill="#f2dcae" />
          {[-1, 1].map((k) => <G key={k} x={gx + k * 330 * gz} y={floor - 90}><Cut d={box(k > 0 ? 40 : -2400, -260, 2360, 260, 4, 2)} fill="#f3b9a4" sh={0} /><path d={box(k > 0 ? 40 : -2400, -282, 2360, 26, 3, 1)} fill={C.red} /></G>)}
          <G x={gx} y={floor - 90} s={gz}>{[-1, 1].map((k) => <G key={k} x={k * 330}><Cut d={pillar} fill="#fff3d6" /><Cut d={cap} fill={C.red} /></G>)}<Cut d={arch} fill={C.teal} /><G r={0}><Words x={0} y={-590} size={0.1} a="middle">{" "}</Words></G>
            {[-1, 1].map((k) => <G key={k} x={k * 284} sx={mix(1, 0.3, open) * -k}><g>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${8 + i * 52} 0V-400`} stroke={C.deep} strokeWidth={11} />)}<path d="M0 -60H276M0 -340H276" stroke={C.deep} strokeWidth={13} /></g></G>)}</G>
          <G x={gx - (tall ? 290 : 250)} y={floor + (tall ? 70 : 50)} s={tall ? 1.25 : 1.2}><Guard t={t} ok={b === 1} /></G>
          {b === 0 && <><G x={gx + (tall ? 130 : 190)} y={floor + (tall ? 110 : 60)} s={(tall ? 1.3 : 1.24) * clamp(pop(t, 0.5))}><Adult top={C.dusk} low={C.deep} trim={C.white} hair="plait" look={-1} mouth="smile" l={[[-58, -186], [-84, -206]]} /><G x={-104} y={-222} r={-6}><Cut d={box(-38, -26, 76, 52, 6, 1)} fill={C.white} sh={3} /><circle cx={-18} cy={-2} r={12} fill={C.dusk} /><path d="M4 -8h26M4 6h18" stroke={C.sage} strokeWidth={5} /></G></G><G x={gx + (tall ? 300 : 340)} y={floor + (tall ? 120 : 64)} s={(tall ? 1.3 : 1.24) * clamp(pop(t, 0.7))}><Kid top={C.lamp} low={C.teal} hair="crop" bag={C.red} skin={C.skin2} mouth="smile" look={-1} /></G></>}
          {b === 1 && <>
            {[1, 9].map((i, q) => { const p = go(bt, 2.9 + q * 0.5, 1.6); return <G key={i} x={mix(gx - 10, gx + (tall ? [60, 300][1 - q] : [30, 230][1 - q]), p)} y={floor + mix(-60, tall ? 150 - q * 40 : 60 - q * 20, p)} s={mix(0.5, tall ? 1.05 : 0.92, p) * (tall ? 1.05 : 1)} o={clamp(p * 5)}><Walker i={i} id={"gt" + i} t={bt} step={!still && p < 1} /></G>; })}
            <G {...card} s={card.s * pop(bt, 0.2)}><path d={cut([[-30, -218], [30, -218], [30, -176], [-30, -176]], 8, 1)} fill={C.ink} /><Cut d={box(-240, -200, 480, 400, 16, 2)} fill={C.white} sh={8} /><path d={box(-240, -200, 480, 74, 12, 2)} fill={C.red} /><Words x={0} y={-150} size={36} a="middle" c={C.white}>Gate pass</Words>
              {checks.map((c, i) => <G key={c} y={-84 + i * 72}><G x={-196} s={0.72 + 0.12 * pop(bt, 0.7 + i * 0.5)}><path d={box(-32, -32, 64, 64, 8, 1)} fill="#eef5f0" stroke={C.teal} strokeWidth={5} /><G s={pop(bt, 0.8 + i * 0.5)}><Pen d="M-18 2L-5 17L22 -18" c={C.red} w={10} /></G></G><Words x={-148} y={11} size={31} w={700} c={C.ink}>{c}</Words></G>)}</G></>}
        </>}
        {b === 2 && <>
          <G x={tall ? 450 : 1060} y={tall ? 1000 : 500} o={go(bt, 0.2)}><Glow id="lawg" r={tall ? 560 : 600} o={0.7} /></G>
          <G x={tall ? 270 : 860} y={(tall ? 860 : 520) + (1 - go(bt, 0.1)) * -700} r={-5} s={tall ? 1.05 : 1.12}><Cut d={box(-170, -200, 340, 400, 12, 2)} fill={C.white} sh={8} /><path d={box(-170, -200, 340, 104, 12, 2)} fill={C.red} />{[-90, 90].map((x) => <path key={x} d={box(x - 8, -226, 16, 54, 6, 1)} fill={C.ink} />)}<Words x={0} y={-128} size={46} a="middle" c={C.white}>May</Words><Words x={0} y={76} size={118} a="middle" c={C.deep}>2027</Words><Words x={0} y={146} size={25} w={500} a="middle" c={C.teal}>Data protection law</Words></G>
          <G x={tall ? 600 : 1270} y={(tall ? 1220 : 560) + (1 - go(bt, 0.5)) * 800} r={4} s={tall ? 1.12 : 1.16}><Cut d={box(-180, -210, 360, 420, 10, 2)} fill="#fff6e0" sh={8} /><Words x={-146} y={-146} size={33} c={C.deep}>Parent’s yes</Words>{["This photo", "This use", "Can be taken back"].map((x, i) => <G key={x} y={-88 + i * 58}><path d={box(-146, -20, 38, 38, 5, 1)} fill={C.white} stroke={C.teal} strokeWidth={4} /><G x={-127} y={-1} s={pop(bt, 1.1 + i * 0.35) * 0.62}><Pen d="M-18 2L-5 17L22 -18" c={C.red} w={12} /></G><Words x={-92} y={9} size={27} w={700} c={C.ink}>{x}</Words></G>)}<Pen d="M-146 156H146" c={C.sage} w={4} /><G x={-40} y={136} o={go(bt, 2.3)}><path d={line([[-66, 22], [-46, -20], [-32, -28], [-38, 20], [-14, -6], [2, 20], [22, -4], [36, 18], [70, 0]])} fill="none" stroke="#1c4fa0" strokeWidth={6} strokeLinecap="round" /></G></G>
        </>}
        {b === 0 && <Title n={n} c={C.deep} x={tall ? 450 : 1010} y={170} size={62} lines={["At the gate,", "everyone", "is checked."]} tallLines={["At the gate,", "everyone is checked."]} ty={190} ts={74} />}
        {b === 1 && <Title n={n} c={C.deep} x={1230} a="middle" y={150} size={62} lines={["So is every post."]} tallLines={["So is every post."]} ty={190} />}
        {b === 2 && <Title n={n} x={110} y={tall ? 0 : 330} size={62} lines={["From May 2027,", "the law asks for", "a parent’s yes.", "We ask now."]} tallLines={["From May 2027, the law", "asks for a parent’s yes.", "We ask now."]} ts={62} ty={190} />}
        {b === 2 && <Note n={n} x={114} y={846}>For any child under 18. Digital Personal Data Protection law, India.</Note>}
      </g>
    );
  },
};
// ---------- what people already love on the school's own page
// Likes read on Instagram, 30 December 2026: 9 films and 12 designed posters posted from 6 November to 29 December. Middle values 201 and 47.
const heart = blob([[0, 20], [-22, -2], [-20, -20], [-8, -24], [0, -14], [8, -24], [20, -20], [22, -2]], 0.8);
const glass = cut([[-120, -330], [120, -330], [132, -290], [132, 0], [-132, 0], [-132, -290]], 24, 2), top = box(-108, -360, 216, 36, 7, 1.4);
const Jar = ({ n, t, at }: { n: number; t: number; at: number }) => <g><path d={glass} fill="#fff" fillOpacity={0.22} />{Array.from({ length: n }, (_, i) => { const k = go(t, at + i * 0.09, 0.45), row = Math.floor(i / 4); return <G key={i} x={-81 + (i % 4) * 54 + (row % 2 ? 7 : -7)} y={mix(-430, -34 - row * 54, k * k)} r={((i * 37) % 40) - 20} s={1.12} o={clamp(k * 6)}><path d={heart} fill={i % 3 === 1 ? C.dusk : C.red} /></G>; })}<Pen d={glass} c="#fff" w={6} /><Cut d={top} fill={C.white} sh={2} /></g>;
const loved: Scene = {
  id: "loved", bg: C.deep, steps: ["People already told you what they love.", "Keep the films. Give the posters a teacher."],
  draw: (n) => {
    const { t, b, bt, tall } = n, still = t >= 900, z = tall ? 1.12 : 1.2, y = tall ? 1080 : 700, xs = tall ? [245, 655] : [540, 1060];
    const say = [{ v: "201", w: "Your films" }, { v: "47", w: "Your posters" }];
    return (
      <g>
        <Fill c={b ? C.lamp : C.deep} />
        {b === 0 && <><G x={xs[0]} y={y - 180}><Glow id="lv" r={tall ? 420 : 460} o={0.7} /></G>
          {!tall && <path d={`M-2600 ${y}H4400V4400H-2600Z`} fill={C.night2} />}{tall && <path d={`M-2600 ${y}H4400V4400H-2600Z`} fill={C.night2} />}
          {say.map((s, i) => <G key={i} x={xs[i]} y={y} s={z}><Jar n={i ? 5 : 20} t={t} at={0.6 + i * 0.5} /><G y={-343} s={pop(t, 0.3 + i * 0.3)}>{i ? <G x={0} s={1}><path d={box(-26, -26, 52, 52, 5, 1)} fill={C.lamp} stroke={C.ink} strokeWidth={5} /><path d="M-14 14L-3 -4L5 6L10 0L17 14Z" fill={C.ink} /></G> : <Play r={32} />}</G>
            <Words x={0} y={68} size={62} a="middle" c={C.lamp} o={go(t, 1.4 + i * 0.6)}>{s.v}</Words><Words x={0} y={108} size={30} w={700} a="middle" o={go(t, 1.4 + i * 0.6)}>{s.w}</Words></G>)}</>}
        {b === 1 && <>
          <G x={tall ? 250 : 420} y={(tall ? 900 : 560) + (1 - go(bt, 0.1)) * 500} r={-4} s={tall ? 1.02 : 1.04}><Phone id="lvp" w={300} h={540} bg={C.sage} head={false}><path d="M-160 90H160V300H-160Z" fill={C.teal} /><G x={-54} y={236} s={0.98}><Adult top={C.white} low={C.night} trim={C.lamp} wear="shirt" hair="short" skin={C.skin2} mouth="big" r={[[62, -200], [84, -250 + sway(t, 1.3, 9)]]} /></G><G x={74} y={240} s={1.12}><Kid top={C.lamp} low={C.red} hair="plaits" mouth="big" skin={C.skin3} r={[[44, -130], [54, -170 + sway(t, 1.1, 9, 1)]]} /></G></Phone><Play r={48} /></G>
          <G x={tall ? 650 : 960} y={(tall ? 900 : 540)} r={mix(12, 2, go(bt, 0.6))} s={pop(bt, 0.6) * (tall ? 1.28 : 1.5)}><G x={-150} y={-150}>{samples[12].draw("lvs", still ? 900 : Math.max(0, bt - 1.3))}</G></G>
          <G x={tall ? 640 : 1370} y={(tall ? 1500 : 880) + (1 - go(bt, 1)) * 600} s={tall ? 1.1 : 1.42}><Adult top={C.red} low={C.night2} trim={C.white} bindi hair="bun" look={-1} mouth="big" l={[[-66, -200], [-100, -238 + sway(t, 1.7, 6)]]} /></G>
        </>}
        {b === 0 ? <Title n={n} a="middle" x={800} y={130} size={66} lines={["People already told you what they love."]} tallLines={["People already", "told you what", "they love."]} ty={190} /> : <Title n={n} c={C.ink} a="middle" x={800} y={130} size={64} lines={["Keep the films. Give the posters a teacher."]} tallLines={["Keep the films.", "Give the posters", "a teacher."]} ty={190} />}
        {b === 0 && <Note n={n} a="middle" x={800} y={878}>{tall ? "Middle value of likes, 9 films and 12 posters, 30 Dec 2026." : "Middle value of likes on 9 films and 12 posters since 6 November. Read on Instagram, 30 December 2026."}</Note>}
      </g>
    );
  },
};
export const partD = { grow, gate, loved };
