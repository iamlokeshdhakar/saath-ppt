import { C, G, HAND, Line, Paint, Wash, Words } from "../kit/paint";
import { Head, Person, Stand } from "../kit/people";
import type { Look } from "../kit/people";
import { Butterfly, Elephant, Hand, HandPlant, Heart, lined, Page, Pencil, Small, Title } from "../kit/props";
import { box, clamp, curve, go, mix, oval, pop, smooth, soft, straight, sway } from "../kit/pencil";
import type { P } from "../kit/pencil";
import type { Scene } from "./types";
import { Floor, girl, mother } from "./a";

// ---------- 6. what was inside "Fine."
const DW = 290, DH = 430, hole = box(-DW / 2, -DH, DW, DH), jamb = straight([[-DW / 2 - 20, 0], [-DW / 2 - 20, -DH - 22], [DW / 2 + 20, -DH - 22], [DW / 2 + 20, 0]]), leafP = box(0, -DH, DW, DH), panel = soft(26, -DH + 26, DW - 52, DH - 52, 10), knob = oval(DW - 30, -DH / 2 + 30, 9);
const bedP = soft(-150, -56, 300, 56, 12), blanket = curve([[-120, -52], [-116, -116], [-60, -138], [10, -132], [80, -138], [120, -112], [130, -52]], true), steth = curve([[-14, 8], [-18, 40], [0, 54], [18, 40], [14, 8]]);
const cell = curve([[-86, -40], [-60, -98], [10, -112], [78, -84], [96, -14], [70, 62], [-6, 84], [-76, 58]], true);
const braille = [[1, 0, 1, 1, 0, 0], [1, 1, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 1, 1, 0, 1, 1]];
const doors = [
  { l: "F", c: C.sea, say: ["An elephant caught a cold.", "Grade 2 was the doctor."] },
  { l: "I", c: C.leaf, say: ["Green hands", "became a plant."] },
  { l: "N", c: C.coral, say: ["A spoon", "became a butterfly."] },
  { l: "E", c: C.plum, say: ["A drawing a blind child", "can read by touch."] },
];
const Inside = ({ i, k, t }: { i: number; k: number; t: number }) => {
  if (i === 0) return <><G y={-6}><G x={44} y={-186} s={0.98} r={sway(t, 5, 2)}><Elephant blink /></G><Paint p={blanket} c={C.sun} a={0.5} /><Paint p={bedP} c={C.wood} a={0.6} /></G><G x={-88} y={-132} s={0.8}><Person {...girl.small} wear="coat" top={C.page} legs look={0.7} mouth="small" l={[[-44, 46], [-34, 88]]} r={[[56, 24], [82, -10 + sway(t, 2.4, 3)]]} /><Line p={steth} w={3.4} c={C.coral} /></G><G x={-20} y={-148} r={-30} s={0.8}><Paint p={soft(-4, -34, 9, 62, 4)} w={2} /><circle cx={0} cy={28} r={7} fill={C.coral} /></G></>;
  if (i === 1) return <><G x={10} y={-92} s={0.98}><HandPlant grow={k} /></G>{[[-88, -330, -16], [92, -96, 22]].map(([x, y, r], j) => <G key={j} x={x} y={y + sway(t, 3, 3, j)} r={r} s={0.62 * pop(k, 0.5 + j * 0.2, 0.3)}><Hand c={C.moss} a={0.8} /></G>)}</>;
  if (i === 2) return <G x={sway(t, 5, 10)} y={-218 + sway(t, 3.4, 12)} r={14 + sway(t, 4.4, 5)}><Butterfly flap={t < 900 ? 0.5 + Math.sin(t * 7) * 0.5 : 0.1} k={go(k, 0.35, 0.65)} /></G>;
  return <G y={-196}><G y={-60} s={0.94}><Paint p={cell} c={C.sun} a={0.3} w={7} /><Paint p={oval(16, -14, 32, 27)} c={C.plum} a={0.6} w={6} />{[[-46, 26], [-42, -46], [48, 38]].map(([x, y]) => <Paint key={x} p={oval(x, y, 14, 9)} c={C.leaf} w={4.6} />)}</G><G x={-86} y={72}>{braille.map((c, j) => c.map((on, q) => <circle key={`${j}${q}`} cx={j * 52 + (q % 2) * 16} cy={Math.floor(q / 2) * 16} r={on ? 5.6 : 2} fill={C.ink} opacity={on ? clamp(k * 8 - j - q * 0.4) : 0.25} />))}</G><G x={mix(-60, 74, t < 900 ? 0.5 + Math.sin(t * 0.9) * 0.5 : 0.7)} y={132} s={0.86} r={-8}><Hand c={C.skin2} a={0.85} /></G></G>;
};
const inside: Scene = {
  id: "inside", bg: C.paper, steps: ["But look what was inside that word.", "An elephant caught a cold. Grade 2 was the doctor.", "Green hands became a plant.", "A spoon became a butterfly.", "A drawing a blind child can read by touch.", "All of this happened at your school."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    return <g>
      <Page />{!tall && <Floor y={690} k={go(t, 0, 1.4)} />}
      {doors.map((d, i) => {
        const opened = b > i + 1 || b === 5 ? 1 : b === i + 1 ? smooth(bt, 0.1, 1.1) : 0, k = b > i + 1 ? 1 : b === i + 1 ? clamp((bt - 0.5) / 2) : 0, come = go(t, 0.3 + i * 0.22, 0.9), x = tall ? 240 + (i % 2) * 420 : 224 + i * 384, y = tall ? 840 + Math.floor(i / 2) * 640 : 690, hot = b === i + 1;
        return <G key={i} x={x} y={y + (1 - come) * 40} o={come} s={tall ? 1.06 : 1}>
          <Wash p={hole} c={C.sun} a={opened * 0.22} /><Paint p={hole} w={0} /><Wash p={hole} c={d.c} a={0.16} />
          {opened > 0.05 && <><clipPath id={`in${i}`}><path d={`M${-DW / 2} ${-DH}H${DW / 2}V0H${-DW / 2}Z`} /></clipPath><g clipPath={`url(#in${i})`}><Inside i={i} k={b > i + 1 ? 1 : k} t={hot || t >= 900 ? t : t} /></g></>}
          <Line p={jamb} w={5} /><Line p={straight([[-DW / 2 - 20, 0], [DW / 2 + 20, 0]])} w={3} />
          <G x={-DW / 2} sx={mix(1, -0.2, opened)}><Paint p={leafP} c={d.c} a={0.6} off={2} /><Paint p={panel} w={2.2} c={d.c} a={0.3} under={C.page} off={0} />{opened < 0.75 && <Words x={DW / 2} y={-DH / 2 + 62} size={210} a="middle" font={HAND} w={700}>{d.l}</Words>}<Paint p={knob} c={C.sun} off={0} w={2.2} /></G>
          <G y={58} o={b === 5 ? 1 : hot ? go(bt, 0.8) : b > i + 1 ? 0.55 : 0}><Words x={0} y={0} size={tall ? 28 : i === 0 || i === 3 ? 30 : 33} a="middle" font={HAND} w={700} lh={1.22}>{d.say}</Words></G>
        </G>;
      })}
      {b < 5 ? <Title n={n} lines={["But look what was inside that word."]} tallLines={["But look what was", "inside that word."]} y={130} ty={170} /> : <Title n={n} step={5} lines={["All of this happened at your school."]} tallLines={["All of this happened", "at your school."]} y={130} ty={170} />}
      {b === 5 && <Small x={tall ? 450 : 800} y={tall ? 1652 : 832} o={go(bt, 0.9)}>From your own Instagram page, July to December 2026</Small>}
    </g>;
  },
};

// ---------- 7. one face in the photo
const hairs: Look["hair"][] = ["crop", "bob", "curl", "plaits", "pony", "crop", "bob", "crop", "plaits", "curl"], skins = [C.skin, C.skin2, C.skin3, C.skin], shirts = [C.sea, C.sun, C.leaf, C.plum, C.sky, C.coral];
const crowd = Array.from({ length: 24 }, (_, i) => ({ row: Math.floor(i / 8), col: i % 8, look: { hair: hairs[(i * 7) % 10], skin: skins[(i * 5) % 4], eyes: i % 4 === 1 ? "happy" : "open", mouth: i % 3 ? "smile" : "grin", look: ((i * 3) % 5 - 2) * 0.16 } as Look, top: shirts[(i * 5) % 6] }));
const ring = oval(0, 0, 78, 86, -120, 395), print = soft(-470, -290, 940, 580, 10), backdrop = box(-440, -260, 880, 520), HER = 13;
const photo: Scene = {
  id: "photo", bg: C.paper, steps: ["The school sees a lovely group photo.", "A mother looks for one face."],
  draw: (n) => {
    const { t, b, bt, tall } = n, find = b ? go(bt, 0.3, 1.3) : 0, at = tall ? { x: 450, y: 740, s: 0.9, r: -2 } : { x: mix(800, 610, find), y: 490, s: 1.04, r: -2 };
    return <g>
      <Page />
      <G {...at} o={go(t, 0.1, 0.8)}>
        <Wash p={print} c="#b99f76" a={0.4} /><Paint p={print} w={2.6} /><Wash p={backdrop} c={C.plum} a={0.2} />
        {crowd.map(({ row, col, look, top }, i) => { const me = i === HER, x = -372 + col * 100 + (row % 2) * 44, y = -128 + row * 138, k = go(t, 0.3 + ((i * 7) % 24) * 0.05, 0.6); return <G key={i} x={x} y={y} s={(0.84 + row * 0.03) * (me ? 1 + find * 0.1 : 1)} o={k * (me ? 1 : 1 - find * 0.72)}><Paint p={curve([[-58, 130], [-50, 72], [-20, 56], [20, 56], [50, 72], [58, 130]], true)} c={me ? C.coral : top} /><Head {...look} {...(me ? { hair: "plaits", eyes: "happy", mouth: "grin", look: 0 } : {})} /></G>; })}
        {b === 1 && <G x={-372 + (HER % 8) * 100 + 44} y={10}><Line p={ring} k={smooth(bt, 1, 1.1)} w={7} c={C.coral} /></G>}
      </G>
      <G o={b ? go(bt, 0.2, 0.9) : 0} x={b ? (1 - go(bt, 0.2, 1)) * 60 : 0}><Stand x={tall ? 470 : 1330} y={tall ? 1590 : 850} s={tall ? 1.12 : 1.2} {...mother} look={tall ? 0 : -0.8} up={tall ? 0.9 : 0.4} eyes="open" mouth="smile" l={[[-58, 66], [-14, 44]]} r={[[56, 72], [6, 62]]} /></G>
      <Title n={n} step={0} lines={["The school sees a lovely group photo."]} tallLines={["The school sees a", "lovely group photo."]} y={120} ty={230} />
      <Title n={n} step={1} lines={["A mother looks for one face."]} tallLines={["A mother looks", "for one face."]} y={120} ty={230} />
    </g>;
  },
};

// ---------- 8. four hearts, thirty-seven hearts
const poster = soft(-130, -170, 260, 340, 8), bigHeart = Array.from({ length: 37 }, (_, i): P => { const r = 30 + Math.sqrt(i) * 31, a = i * 2.4; return [Math.cos(a) * r * 1.25, Math.sin(a) * r * 0.8]; });
const hearts: Scene = {
  id: "hearts", bg: C.paper, steps: ["A ready-made poster. 4 hearts.", "Your own children. 37 hearts.", "Your parents have already told you."],
  draw: (n) => {
    const { t, b, bt, tall } = n, since0 = b === 1 ? go(bt, 0, 0.9) : 1, L = tall ? { x: b ? mix(330, 260, since0) : 330, y: b ? mix(820, 500, since0) : 820 } : { x: b ? mix(800, 330, b === 1 ? go(bt, 0, 0.9) : 1) : 800, y: 470 }, R = tall ? { x: 450, y: 1170 } : { x: 1040, y: 470 }, since = b === 1 ? bt : b > 1 ? 99 : 0;
    return <g>
      <Page />{!tall && <Floor y={790} k={go(t, 0, 1.4)} o={0.3} />}
      <G {...L} o={b ? 0.75 : 1}><G r={-3}><Paint p={poster} c={C.sky} a={0.35} k={smooth(t, 0.1, 1)} /><G o={go(t, 0.9)}><Words x={0} y={-90} size={33} a="middle">Happy</Words><path d="M-60 -60H60M-44 -44H44" stroke={C.ink} strokeWidth={3} opacity={0.45} /><Words x={0} y={6} size={33} a="middle">Day</Words><Paint p={curve([[-70, 110], [-40, 60], [0, 84], [44, 52], [74, 110]], true)} c={C.leaf} a={0.4} /></G></G>
        {[0, 1, 2, 3].map((i) => <G key={i} x={tall ? 180 + i * 56 : -84 + i * 56} y={(tall ? -20 : -212) + sway(t, 3, 4, i)} s={0.86 * pop(t, 1.4 + i * 0.3)}><Heart /></G>)}
        <G o={go(t, 2.4)}><Words x={tall ? 260 : 0} y={tall ? 110 : 276} size={86} font={HAND} w={700} a="middle">4</Words></G></G>
      {b > 0 && <G {...R}>
        <G o={go(since, 0.1, 0.8)} y={tall ? 190 : 316} s={0.98}>{([[-150, girl.small, 0], [-52, { kind: "kid", hair: "crop", top: C.sun, low: C.night }, 1], [58, { kind: "kid", hair: "pony", wear: "frock", top: C.leaf }, 2], [158, { kind: "small", hair: "curl", top: C.coral, low: C.night }, 3]] as [number, Look, number][]).map(([x, q, i]) => <Stand key={i} x={x} y={-Math.abs(sway(t, 1.6, 12, i))} s={0.96} {...q} eyes="happy" mouth="grin" l={[[-58, 22], [-64, -34]]} r={[[58, 22], [64, -34]]} />)}</G>
        <G y={tall ? -310 : -160}>{bigHeart.map(([x, y], i) => <G key={i} x={x} y={y * (tall ? 1 : 0.9) + sway(t, 3.4, 5, i)} s={0.86 * pop(since, 0.6 + i * 0.06, 0.5)}><Heart c={i % 5 === 2 ? C.sun : C.coral} /></G>)}</G>
        <G o={go(since, 2.6)}><Words x={tall ? 0 : 390} y={tall ? 330 : 90} size={tall ? 130 : 170} font={HAND} w={700} a="middle" c={C.coral}>37</Words></G>
      </G>}
      <Title n={n} step={0} lines={["A ready-made poster."]} y={110} ty={240} />
      <Title n={n} step={1} lines={["Your own children."]} y={110} ty={240} />
      <Title n={n} step={2} lines={["Your parents have already told you."]} tallLines={["Your parents have", "already told you."]} y={110} ty={220} />
      <Small x={tall ? 450 : 800} y={tall ? 1570 : 846} o={b ? go(since, 3) : 0}>{tall ? ["The middle post of each kind, among your last 30", "Instagram posts. Seen on 30 December 2026."] : "The middle post of each kind, among your last 30 Instagram posts. Seen on 30 December 2026."}</Small>
    </g>;
  },
};

// ---------- 9. the same diary in every city, and the page only Bhopal can write
const cover = soft(-90, -125, 180, 250, 10), label = soft(-58, -70, 116, 62, 6), right = soft(0, -230, 330, 460, 10), rows = lined(34, -150, 262, 7, 52);
const cities = ["Satara", "Jalgaon", "Khandwa", "Bhopal", "Gwalior", "· · ·", "· · · "];
const voice: Scene = {
  id: "voice", bg: C.paper, steps: ["Mumbai can speak for every Podar school.", "Only Bhopal can write this page."],
  draw: (n) => {
    const { t, b, bt, tall } = n, open = b ? smooth(bt, 0.2, 1.2) : 0, me = 3, write = ["Today I was the doctor.", "The elephant had a cold.", "I told him: rest, and", "drink warm water.", "He said thank you."];
    const spot = (i: number): P => (tall ? [[180, 560], [450, 520], [720, 560], [450, 830], [180, 880], [720, 880], [450, 1150]][i] as P : [150 + i * 217, 470 + (i % 2) * 34]);
    const big = tall ? 1.24 : 1.06, C0: P = tall ? [450, 900] : [800, 500];
    return <g>
      <Page />
      {cities.map((c, i) => { const mine = i === me, [x, y] = spot(i), k = go(t, 0.2 + i * 0.16, 0.7); if (mine && open > 0) return null; return <G key={c} x={x} y={y + (1 - k) * -50} r={(i % 3 - 1) * 3} o={k * (mine ? 1 : 1 - open * 0.8)} s={tall ? 1.05 : 1}><Paint p={cover} c={C.plum} a={0.62} /><Line p={straight([[-70, -122], [-70, 122]])} w={2} o={0.5} /><Paint p={label} w={2.2} off={0} /><Words x={0} y={-30} size={27} a="middle" font={HAND} w={700}>{c}</Words><Line p={straight([[-30, 60], [46, 60]])} w={2} o={0.4} /><Line p={straight([[-14, 78], [46, 78]])} w={2} o={0.4} /></G>; })}
      {open > 0 && <G x={mix(spot(me)[0], C0[0], open)} y={mix(spot(me)[1], C0[1], open)} s={mix(0.55, big, open)}>
        <Wash p={soft(-330, -222, 664, 466, 12)} c="#b99f76" a={0.4} o={smooth(open, 0.75, 0.25)} /><Paint p={right} w={2.6} />{rows.map((r, i) => <Line key={i} p={r} w={1.6} c={C.sky} />)}
        <G sx={-mix(-1, 1, open)}><Paint p={open > 0.5 ? right : cover} c={open > 0.5 ? undefined : C.plum} /></G>
        {open > 0.95 && <><G x={-168} y={16} s={0.9}><G y={-70} s={0.9}><Elephant blink={t % 4 > 3.7 && t < 900} /></G><Words x={0} y={104} size={34} a="middle" font={HAND} w={700} c={C.sea}>Laddoo, with a cold</Words></G><Words x={-300} y={-176} size={26} font={HAND} c={C.soft}>Grade 2T, Bhopal</Words>
          {write.map((w, i) => { const shown = Math.floor(clamp((bt - 1.4 - i * 0.75) / 0.72) * w.length); return shown > 0 ? <Words key={i} x={36} y={-160 + i * 52} size={25} font={HAND} w={700} c={C.night}>{w.slice(0, shown)}</Words> : null; })}
          {(() => { const i = Math.min(4, Math.floor(Math.max(0, bt - 1.4) / 0.75)), u = clamp((bt - 1.4 - i * 0.75) / 0.72), done = bt > 5.4; return <G x={done ? 230 : 36 + u * write[i].length * 11} y={done ? 176 : -166 + i * 52} r={done ? 160 : 40}><Pencil /></G>; })()}</>}
      </G>}
      <Title n={n} step={0} lines={["Mumbai can speak for every Podar school."]} tallLines={["Mumbai can speak for", "every Podar school."]} y={140} size={62} ty={230} tsize={66} />
      <Title n={n} step={1} lines={["Only Bhopal can write this page."]} tallLines={["Only Bhopal can", "write this page."]} y={130} ty={230} />
      <G o={open}><Small x={tall ? 450 : 800} y={tall ? 1350 : 832} size={tall ? 27 : 23} o={b ? go(bt, 5) : 0}>{tall ? ["Our drawing of a Grade 2 child's page,", "after the role play on your Instagram"] : "Our drawing of a Grade 2 child's page, after the role play on your Instagram"}</Small></G>
    </g>;
  },
};

// ---------- 10. the question the group tells parents to ask
const sheet = soft(-250, -190, 500, 380, 8), env = soft(-290, -20, 580, 300, 10);
const ask: Scene = {
  id: "ask", bg: C.paper, steps: ["Podar's own blog tells parents: ask this.", "Only your teachers can answer."],
  draw: (n) => {
    const { t, b, bt, tall } = n, up = smooth(t, 0.6, 1.2), at = tall ? { x: 450, y: 700, s: 1.2 } : { x: 800, y: 470, s: 1.02 };
    const staff: [number, Look][] = [[0, { kind: "adult", hair: "bun", wear: "saree", top: C.sky, low: C.plum, bindi: true, specs: true }], [1, { kind: "adult", hair: "crop", wear: "kurta", top: C.leaf, low: C.page, skin: C.skin2 }], [2, { kind: "adult", hair: "long", wear: "kurta", top: C.sun, low: C.night, skin: C.skin3 }], [3, { kind: "adult", hair: "bob", wear: "saree", top: C.leaf, low: C.coral, bindi: true, skin: C.skin2 }]];
    return <g>
      <Page />
      <G {...at} y={b && !tall ? mix(at.y, 400, go(bt, 0.1, 0.9)) : at.y} s={b && !tall ? mix(at.s, 0.86, go(bt, 0.1, 0.9)) : at.s}>
        <Paint p={env} c={C.wood} a={0.6} k={go(t, 0.1, 0.8)} />
        <G y={mix(110, -70, up)}><Paint p={sheet} w={2.6} /><Words x={0} y={-72} size={31} a="middle" font={HAND} c={C.soft}>Dear parents, ask the school:</Words><Words x={0} y={6} size={48} a="middle" font={HAND} w={700} lh={1.18} o={go(t, 1.5)}>{["How do you help", "a shy child?"]}</Words></G>
        <G o={go(t, 0.1, 0.8)}><Paint p={straight([[-286, 96], [0, 176], [286, 96], [286, 278], [-286, 278]], true)} c={C.wood} a={0.6} /></G>
      </G>
      {b === 1 && staff.map(([i, q]) => { const k = go(bt, 0.3 + i * 0.22, 0.9), x = tall ? 130 + i * 213 : [170, 370, 1230, 1430][i]; return <G key={i} o={k} y={(1 - k) * 50}><Stand x={x} y={tall ? 1580 : 850} s={tall ? 1 : 1.12} {...q} look={tall ? 0 : i < 2 ? 0.6 : -0.6} mouth="grin" eyes={i % 2 ? "happy" : "open"} {...(i % 2 ? { l: [[-74, 14], [-88, -66 + sway(t, 2, 4, i)]] as [P, P] } : { r: [[74, 14], [88, -66 + sway(t, 2, 4, i)]] as [P, P] })} /></G>; })}
      {b === 1 && <G o={go(bt, 1.3, 0.9)}><Stand x={tall ? 450 : 800} y={tall ? 1200 : 852} s={tall ? 0.8 : 0.66} {...girl.small} look={-0.5} eyes="down" mouth="small" tilt={-7} l={[[-46, 50], [-10, 62]]} r={[[46, 50], [8, 66]]} /></G>}
      <Title n={n} step={0} lines={["Podar's own blog tells parents: ask this."]} tallLines={["Podar's own blog tells", "parents: ask this."]} y={120} size={62} ty={230} tsize={66} />
      <Title n={n} step={1} lines={["Only your teachers can answer."]} tallLines={["Only your teachers", "can answer."]} y={120} ty={230} />
      <Small x={tall ? 450 : 800} y={tall ? 1060 : 838} o={b ? 0 : go(t, 2.2)}>From the parents' blog on podareducation.org, December 2026, in our words</Small>
    </g>;
  },
};
export const partB = { inside, photo, hearts, voice, ask };
