import { Back, C, Corners, Cross, Drawn, Flip, G, Glow, HAND, Hindi, Page, Pin, Print, SIGN, Staple, Tick, Words, Write } from "../kit/ink";
import { Bust, Person } from "../kit/people";
import { Car, Lights, Phone, Scribble, Shield } from "../kit/things";
import { box, clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import { Logo } from "../kit/logo";
import { saath } from "../saath";
import { Small } from "./a";
import type { Scene } from "./types";
import { Note, Title } from "./parts";
import { Serve } from "./d";
import type { ReactNode } from "react";

const Bin = ({ open = 0 }: { open?: number }) => <g><path d="M-46 -90L-36 60H36L46 -90Z" fill="#3b8f6a" /><path d="M-20 -70V44M0 -70V44M20 -70V44" stroke="#2c6f51" strokeWidth={6} /><G x={-50} y={-92} r={open * -38}><path d={box(0, -14, 100, 16, 6)} fill="#2c6f51" /></G><path d={box(-16, -56, 32, 22, 4)} fill="#1d1d22" /><circle cx={-6} cy={-45} r={5} fill={C.sky} /><circle cx={8} cy={-45} r={5} fill={C.sky} /></g>;
const front = (i: number, t: number): ReactNode => i === 4 ? <G s={0.94} x={80}><Serve t={t} tight /></G> : [
  <g key="a"><rect x={-300} y={-300} width={600} height={600} fill="#1d6a70" /><path d="M-300 74H300V400H-300Z" fill={C.wood} /><G y={92} s={0.78}><Car lights /></G></g>,
  <g key="b"><rect x={-300} y={-300} width={600} height={600} fill="#f0c94a" /><path d="M-300 100H300V400H-300Z" fill="#c98f2b" /><G x={-20} y={62} s={1.25}><Bin open={t >= 900 ? 1 : 0.5 + sway(t, 3, 0.5)} /></G><path d="M150 -150C110 -130 90 -100 78 -80" stroke={C.skin1} strokeWidth={30} strokeLinecap="round" fill="none" /><circle cx={76} cy={-76} r={19} fill={C.skin1} /></g>,
  <g key="c"><rect x={-300} y={-300} width={600} height={600} fill="#fffdf7" /><G s={0.76}><Scribble /></G></g>,
  <g key="d"><rect x={-300} y={-300} width={600} height={600} fill={C.maroon} /><G s={0.9}>{[0, 1, 2].map((q) => <G key={q} x={(q - 1) * 96} y={0}>{q === 1 ? <Shield s={1.2} /> : <Small i={q + 58} w={86} h={106} />}</G>)}</G></g>,
][i];
const words = [["Went in circles.", "One loose wheel."], ["Why does the lid", "open? Ask us."], ["“My bus.", "Didi is driving.”"], ["60% has a place", "on our wall."], ["“One mock test", "every Sunday.”", "Ma’am"]];
/** One frame for every post: a maroon corner, a yellow line and the name. */
const Post = ({ i, k, t, w = 320 }: { i: number; k: number; t: number; w?: number }) => { const h = w * 1.25; return <Flip k={k} front={<g><path d={box(-w / 2 + 5, -h / 2 + 12, w, h, 6)} fill="#1a0a0e" opacity={0.24} /><path d={box(-w / 2, -h / 2, w, h, 6)} fill={C.print} /><svg x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 78} viewBox="-150 -160 300 332" overflow="hidden" preserveAspectRatio="xMidYMid slice">{front(i, t)}</svg><path d={box(-w / 2, h / 2 - 54, w, 54, 6)} fill={C.maroon} /><path d={`M${-w / 2} ${h / 2 - 54}H${w / 2}V${h / 2 - 47}H${-w / 2}Z`} fill={C.yellow} /><Words y={h / 2 - 15} size={25} a="middle" c={C.white} w={700}>Suraj Premier Convent</Words></g>}
  back={<Back w={w} h={h} lines={false}><Words x={-w / 2 + 26} y={-h / 2 + 52} size={27} c={C.maroon} font={SIGN}>Photo ke peeche</Words><path d={`M${-w / 2 + 26} ${-h / 2 + 66}H${w / 2 - 26}`} stroke={C.yellow} strokeWidth={6} /><Words y={-14} size={47} a="middle" c={C.pen} font={HAND}>{words[i]}</Words><path d={box(-w / 2, h / 2 - 54, w, 54, 6)} fill={C.maroon} /><path d={`M${-w / 2} ${h / 2 - 54}H${w / 2}V${h / 2 - 47}H${-w / 2}Z`} fill={C.yellow} /><Words y={h / 2 - 15} size={25} a="middle" c={C.white} w={700}>Suraj Premier Convent</Words></Back>} />; };

// ---------- 13. the series
const series: Scene = {
  id: "series", bg: C.cream, steps: ["One series, only yours: Photo ke peeche.", "Swipe, and the photo turns over."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    return (
      <g>
        <Page c={C.cream} dots={C.maroon} o={0.08} id="c" />
        <G x={tall ? 450 : 800} y={tall ? 250 : 138} s={pop(t, 0.1)}><Words size={tall ? 96 : 104} a="middle" c={C.maroon} font={SIGN}>Photo ke peeche</Words></G>
        <Hindi name="peeche" x={tall ? 450 : 800} y={tall ? 350 : 218} size={tall ? 66 : 54} c={C.red} o={go(t, 0.5)} />
        {[0, 1, 2, 3].map((i) => { const x = tall ? (i % 2 ? 650 : 250) : 800 + (i - 1.5) * 372, y = tall ? 660 + Math.floor(i / 2) * 480 : 520; return <G key={i} x={x} y={y} r={(i % 2 ? 1.6 : -1.6)} s={pop(t, 0.5 + i * 0.15) * (tall ? 1.1 : 1.08)}><Post i={[0, 4, 2, 3][i]} t={t} k={b ? smooth(bt, 0.2 + i * 0.35, 0.8) : 0} /></G>; })}
        <Note n={n} c={C.maroon} a="middle" x={800} y={868} lines={[b ? "One idea in every post: the photo in front, the story on the back." : "Sample posts drawn by Saath. The real lines come from your students and teachers."]} tall={b ? ["The photo in front, the story on the back."] : ["Sample posts drawn by Saath. The real", "lines come from your students and teachers."]} />
      </g>
    );
  },
};

// ---------- 14. four posters, one frame
const coats = [{ name: "Class V", head: "#fbf0b6", ink: "#c9302c", bar: "#c9302c", page: "#fbf3bf" }, { name: "Class VIII", head: "#4a4aa0", ink: "#ffffff", bar: "#ffe11a", page: "#dff0ec" }, { name: "Class X", head: "#8b2f38", ink: "#ffe11a", bar: "#ffe11a", page: "#fdfbd0" }, { name: "Class XII", head: "#ffffff", ink: "#7a2430", bar: "#c9302c", page: "#fbf2ae" }];
const Poster = ({ i, one }: { i: number; one: number }) => { const c = coats[i], w = 290, h = 390, grid = (o: number, a: string) => <g opacity={o}>{Array.from({ length: 20 }, (_, q) => <path key={q} d={box(-w / 2 + 24 + (q % 5) * 50, -h / 2 + 128 + Math.floor(q / 5) * 60, 40, 46, 3)} fill={a} />)}</g>; return <g><path d={box(-w / 2 + 5, -h / 2 + 12, w, h, 4)} fill="#1a0a0e" opacity={0.3} />
  <path d={box(-w / 2, -h / 2, w, h, 4)} fill={c.page} /><path d={box(-w / 2, -h / 2, w, 76, 4)} fill={c.head} /><path d={`M${-w / 2} ${-h / 2 + 76}H${w / 2}V${-h / 2 + 106}H${-w / 2}Z`} fill={c.bar} /><Words y={-h / 2 + 52} size={42} a="middle" c={c.ink}>{c.name}</Words>{grid(1, ["#7fb8dd", "#6aa9c9", "#8fb2d6", "#83a6cc"][i])}
  {one > 0 && <g opacity={one}><path d={box(-w / 2, -h / 2, w, h, 4)} fill={C.print} /><path d={box(-w / 2, -h / 2, w, 76, 4)} fill={C.maroon} /><path d={`M${-w / 2} ${-h / 2 + 76}H${w / 2}V${-h / 2 + 88}H${-w / 2}Z`} fill={C.yellow} /><Words y={-h / 2 + 52} size={42} a="middle" c={C.white}>{c.name}</Words>{grid(1, "#7fb8dd")}</g>}</g>; };
const look: Scene = {
  id: "look", bg: "#1f7f86", steps: ["Four result posters, one year, four looks.", "One frame, and people know it is you."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    return (
      <g>
        <Page c="#1f7f86" id="te" />
        {[0, 1, 2, 3].map((i) => { const x = tall ? (i % 2 ? 640 : 260) : 800 + (i - 1.5) * 350, y = tall ? 660 + Math.floor(i / 2) * 470 : 505, one = b ? go(bt, 0.3 + i * 0.3, 0.5) : 0; return <G key={i} x={x} y={y} r={mix([-4, 3, -2, 5][i], 0, one) + sway(t, 7, 0.3, i)} s={pop(t, 0.25 + i * 0.16) * 1.08}><Poster i={i} one={one} /><G y={-200}><Pin c={one > 0.5 ? C.yellow : C.red} /></G></G>; })}
        {b === 0 ? <Title n={n} a="middle" x={800} y={150} lines={["Four posters. One year. Four looks."]} tall={["Four posters. One", "year. Four looks."]} /> : <Title n={n} a="middle" x={800} y={150} c={C.yellow} lines={["One frame, and people know it’s you."]} tall={["One frame, and", "people know it’s you."]} />}
        <Note n={n} a="middle" x={800} lines={[b ? "A sample frame by Saath, in the maroon and yellow you already use." : "The colours of your four results posters for 2025-26, on your website."]} tall={b ? ["A sample frame by Saath, in the maroon", "and yellow you already use."] : ["The colours of your four results posters", "for 2025-26, on your website."]} />
      </g>
    );
  },
};

// ---------- 15. a parent says yes
const uses: [string, boolean][] = [["Results poster", true], ["Instagram", true], ["YouTube", false]];
const yes: Scene = {
  id: "yes", bg: C.sand, steps: ["A child’s photo needs a parent’s yes.", "In writing, for each use. They can take it back.", "And the back of the photo needs no face."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 930, s: 1.1 } : { x: 800, y: 512, s: 1 }, w = tall ? 700 : 940, h = tall ? 860 : 580, tb = b ? (b === 1 ? bt : 9) : 0, away = b === 2 ? go(bt, 0.1, 0.8) : 0;
    const px = tall ? -190 : -300, py = tall ? -230 : -50, lx = tall ? -270 : -110, ly = tall ? 40 : -110;
    return (
      <g>
        <Page c={C.sand} dots={C.wood2} o={0.16} id="s" />
        {away < 1 && <G {...at} y={at.y + away * (tall ? 1900 : 1300)} s={at.s * mix(1.12, 1, go(t, 0.2))} o={go(t, 0.2, 0.4)} r={-0.8}>
          <path d={box(-w / 2 + 6, -h / 2 + 14, w, h, 8)} fill="#1a0a0e" opacity={0.2} /><path d={box(-w / 2, -h / 2, w, h, 8)} fill={C.white} />
          <Words x={tall ? -270 : -430} y={tall ? -350 : -222} size={44} c={C.maroon}>May we use this photo?</Words>
          <G x={px} y={py + (tall ? 30 : 20)} s={tall ? 0.8 : 1}><Print w={210} h={262} edge={10} vb="-60 -75 120 150"><Bust look={{ hair: "braids", skin: C.skin3, bindi: true, mouth: "smile" }} bg={C.studio} /></Print><G x={0} y={-124} r={-14}><Staple /></G></G>
          {uses.map(([u, y], i) => <G key={u} x={lx} y={ly + i * 84}><path d={box(0, -38, 50, 50, 8)} fill="none" stroke={C.ink} strokeWidth={4} /><Words x={76} y={4} size={42} w={700} c={C.ink}>{u}</Words><G x={25} y={-14} s={0.82}>{b >= 1 && (y ? <Tick k={go(tb, 0.3 + i * 0.4)} /> : <Cross k={go(tb, 0.3 + i * 0.4)} />)}</G></G>)}
          <G x={tall ? -270 : -110} y={tall ? 330 : 200}><path d={`M0 20H${tall ? 520 : 460}`} stroke={C.grey} strokeWidth={3} /><Words x={0} y={56} size={27} w={500} c={C.grey}>A parent signs</Words><Drawn k={b === 0 ? 0 : go(tb, 1.7, 1)} len={900} w={6} d="M20 4C30 -50 60 -60 58 -20C56 20 30 14 46 -10C70 -44 90 -20 96 -2C104 14 118 -26 132 -22C146 -18 130 10 150 6C176 0 176 -46 196 -40C214 -34 176 20 206 8C240 -8 262 -18 330 -14" /></G>
          {b === 1 && <G x={tall ? 200 : 330} y={tall ? -200 : 30} r={8} s={pop(bt, 1.7)}><path d={box(-104, -72, 208, 144, 6)} fill={C.yellow} /><Words y={-10} size={42} a="middle" c={C.ink} font={HAND}>{["I can change", "my mind."]}</Words></G>}
        </G>}
        {b === 2 && <G x={tall ? 450 : 800} y={tall ? 920 : 500} s={pop(bt, 0.25)} r={-1.5}><Back w={tall ? 740 : 860} h={tall ? 560 : 470} lines={false}><Write y={tall ? -90 : -60} size={tall ? 78 : 80} a="middle" wide={tall ? 620 : 700} k={clamp((bt - 1.1) / 2.6)} lines={tall ? ["The girl who built it", "says: “The wheel came", "off twice.”"] : ["The girl who built it says:", "“The wheel came off twice.”"]} /><Words y={tall ? 230 : 190} size={26} a="middle" w={500} c="#8a7350">Sample by Saath. No name, no face, still true.</Words></Back></G>}
        {b === 0 && <Title n={n} c={C.maroon} a="middle" x={800} y={134} lines={["A child’s photo needs a parent’s yes."]} tall={["A child’s photo needs", "a parent’s yes."]} ts={80} />}
        {b === 1 && <Title n={n} c={C.maroon} a="middle" x={800} y={134} size={76} lines={["In writing. For each use. They can take it back."]} tall={["In writing. For each use.", "They can take it back."]} ts={72} />}
        {b === 2 && <Title n={n} c={C.maroon} a="middle" x={800} y={134} lines={["And the back needs no face."]} tall={["And the back", "needs no face."]} />}
        <Note n={n} c={C.maroon} a="middle" x={800} y={870} lines={["The data protection law (DPDP) will ask for a parent’s consent from 13 May 2027. We begin now."]} tall={["The data protection law (DPDP) will ask for a", "parent’s consent from 13 May 2027. We begin now."]} />
      </g>
    );
  },
};

// ---------- 16. what we check
const checks = [["Every number has a source and a year."], ["No child is shown as a failure."], ["No borrowed songs or pictures."], ["Nothing goes out without your yes."]];
const rules: Scene = {
  id: "rules", bg: C.deep, steps: ["Before a post goes out, we check four things.", "It is already your motto."],
  draw: (n) => {
    const { t, b, bt, tall } = n, w = tall ? 780 : 1100, h = tall ? 860 : 560, up = b ? go(bt, 0.1, 0.8) : 0;
    const two = [["Every number has", "a source and a year."], ["No child is shown", "as a failure."], ["No borrowed songs", "or pictures."], ["Nothing goes out", "without your yes."]];
    return (
      <g>
        <Page c={C.deep} id="d" />
        <G x={tall ? 450 : 800} y={(tall ? 960 : 510) + up * (tall ? 60 : 30)} r={-0.8} s={mix(1, 0.86, up)} o={1 - up}><Corners w={w} h={h} s={64} c="#1f0509" /><Back w={w} h={h} lines={false}>{checks.map((c, i) => <G key={i} x={-w / 2 + (tall ? 110 : 130)} y={-h / 2 + (tall ? 130 : 104) + i * (tall ? 196 : 122)} o={go(t, 0.4 + i * 0.55)}><G y={tall ? 14 : -12} s={1.1}><Tick k={go(t, 0.7 + i * 0.55)} w={13} /></G><Words x={66} y={tall ? 0 : 8} size={tall ? 72 : 64} c={C.pen} font={HAND}>{tall ? two[i] : c}</Words></G>)}</Back></G>
        {b === 1 && <G x={tall ? 450 : 800} y={tall ? 1000 : 530} s={pop(bt, 0.3)} r={-5}><path d={box(-425, -105, 850, 210, 18)} fill={C.yellow} /><path d={box(-409, -89, 818, 178, 12)} fill="none" stroke={C.maroon} strokeWidth={6} /><Words y={30} size={tall ? 80 : 86} a="middle" c={C.maroon} font={SIGN}>Truth Always Win</Words></G>}
        {b === 1 && [0, 1, 2, 3].map((i) => <G key={i} x={(tall ? 450 : 800) + (i - 1.5) * (tall ? 150 : 170)} y={tall ? 740 : 300} s={(tall ? 1.7 : 1.7) * pop(bt, 0.6 + i * 0.14)}><Tick k={1} w={13} /></G>)}
        {b === 0 ? <Title n={n} a="middle" x={800} y={140} lines={["Before a post goes out, we check:"]} tall={["Before a post", "goes out, we check:"]} /> : <Title n={n} a="middle" x={800} y={140} lines={["It is already your motto."]} tall={["It is already", "your motto."]} />}
        <Note n={n} a="middle" x={800} y={870} lines={["We follow a written checklist, from advertising, copyright and child-dignity rules. We are not lawyers."]} tall={["We follow a written checklist, from advertising,", "copyright and child-dignity rules.", "We are not lawyers."]} />
      </g>
    );
  },
};

// ---------- 17. your part, our part
const work: Scene = {
  id: "work", bg: C.yellow, steps: ["Your part: one photo and one voice note.", "Our part: the back. Then you say yes."],
  draw: (n) => {
    const { t, b, bt, tall } = n, on = b ? go(bt, 0.1, 0.8) : 0;
    const A = tall ? { x: mix(450, 220, on), y: mix(975, 790, on), s: mix(1.35, 0.92, on) } : { x: mix(800, 330, on), y: 520, s: mix(1.1, 0.98, on) }, B = tall ? { x: 640, y: 800 } : { x: 830, y: 520 }, D = tall ? { x: 450, y: 1330 } : { x: 1330, y: 520 };
    return (
      <g>
        <Page c={C.yellow} dots={C.maroon} o={0.1} id="y" />
        <G {...A} r={-2}><Phone w={300} h={560} bg="#efe7da">
          <path d="M-150 -280H150V-196H-150Z" fill={C.teal} /><circle cx={-104} cy={-226} r={20} fill={C.white} opacity={0.8} /><Words x={-70} y={-216} size={28} w={700}>Saath</Words>
          <G x={24} y={-68} s={pop(t, 0.5)}><path d={box(-100, -100, 200, 200, 14)} fill="#d8f3c9" /><svg x={-90} y={-90} width={180} height={180} viewBox="-150 -160 300 320" overflow="hidden" preserveAspectRatio="xMidYMid slice">{front(0, t)}</svg></G>
          <G x={24} y={86} s={pop(t, 1.3)}><path d={box(-100, -34, 200, 68, 14)} fill="#d8f3c9" /><path d="M-78 -14V14L-54 0Z" fill={C.teal} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-38 + i * 10} ${-6 - Math.abs(Math.sin(i * 1.7)) * 12}V${6 + Math.abs(Math.sin(i * 1.7)) * 12}`} stroke={t < 900 && (t * 5) % 13 < i ? "#9cc08c" : C.teal} strokeWidth={5} strokeLinecap="round" />)}</G>
          <Words x={24} y={160} size={24} a="middle" w={500} c={C.grey} o={go(t, 1.7)}>in any language</Words>
        </Phone></G>
        {b === 0 && ([["One photo", 0.9, tall ? 200 : 425, tall ? 540 : 400, 1], ["One voice note,", 1.7, tall ? 660 : 1185, tall ? 1450 : 610, -1]] as const).map(([w, d, x, y, dir]) => <G key={w} x={x} y={y} o={go(t, d)}><Words size={tall ? 62 : 78} a="middle" c={C.maroon} font={HAND}>{dir === 1 ? w : [w, "20 seconds"]}</Words>{!tall && <Drawn k={go(t, d + 0.3, 0.6)} len={320} w={7} c={C.maroon} d={dir === 1 ? "M140 -20C190 -40 220 -30 262 0M240 -26L264 2L228 10" : "M-222 -20C-250 -40 -280 -40 -318 -18M-300 -46L-320 -18L-286 -6"} />}</G>)}
        {b === 1 && <g>
          <G x={tall ? 450 : 585} y={tall ? 800 : 520} o={go(bt, 0.5)}><Words size={90} a="middle" c={C.maroon} y={28}>›</Words></G>
          <G x={B.x} y={B.y} s={pop(bt, 0.6) * (tall ? 0.86 : 1)} r={2}><Back w={340} h={430} lines={false}><Words x={-142} y={-150} size={29} c={C.maroon} font={SIGN}>Photo ke peeche</Words><Write y={-20} size={54} a="middle" wide={270} k={clamp((bt - 1) / 2)} lines={["Went in circles.", "One loose wheel."]} /></Back></G>
          <G x={tall ? 450 : 1085} y={tall ? 1060 : 520} o={go(bt, 2.4)} r={tall ? 90 : 0}><Words size={90} a="middle" c={C.maroon} y={28}>›</Words></G>
          <G x={D.x} y={D.y} s={pop(bt, 2.6)}><circle r={tall ? 130 : 150} fill={C.white} /><circle r={tall ? 130 : 150} fill="none" stroke={C.green} strokeWidth={14} /><G y={-14} s={2.4}><Tick k={go(bt, 2.9)} w={12} /></G><Words y={86} size={40} a="middle" c={C.green}>Your yes</Words></G>
        </g>}
        {b === 0 ? <Title n={n} c={C.maroon} a="middle" x={800} y={150} lines={["Your part: a photo and a voice note."]} tall={["Your part: a photo", "and a voice note."]} /> : <Title n={n} c={C.maroon} a="middle" x={800} y={150} lines={["Our part: the back. Then you say yes."]} tall={["Our part: the back.", "Then you say yes."]} />}
      </g>
    );
  },
};

// ---------- 18. a month
const month: Scene = {
  id: "month", bg: C.album, steps: ["A month could be eight photos, turned over.", "Six photo cards and two short films."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cols = tall ? 2 : 4, dx = tall ? 380 : 340, dy = tall ? 262 : 292, x0 = tall ? 450 : 800, y0 = tall ? 520 : 360, film = (i: number) => i === 3 || i === 6;
    return (
      <g>
        <Page c={C.album} id="a" o={0.04} />
        {Array.from({ length: 8 }, (_, i) => { const X = x0 + ((i % cols) - (cols - 1) / 2) * dx, Y = y0 + Math.floor(i / cols) * dy, f = film(i), up = b && f ? go(bt, 0.2, 0.6) : 0; return <G key={i} x={X} y={Y} s={pop(t, 0.3 + i * 0.12) * (1 + up * 0.08)} o={b && !f ? mix(1, 0.55, go(bt, 0.1)) : 1}>
          <Print w={300} h={234} edge={12}>{f ? <g><rect x={-200} y={-200} width={400} height={400} fill={i === 3 ? "#1d6a70" : "#5a4c78"} />{i === 3 ? <G y={64} s={0.72}><Car lights spin={t >= 900 ? 0 : t * 220} /></G> : <G y={190} s={0.92}><Person kid half hair="crop" wear="polo" skin={C.skin2} mouth={t < 900 && Math.sin(t * 7) > 0 ? "o" : "smile"} /></G>}</g> : <G s={i === 0 || i === 4 ? 0.78 : 0.8} y={0}>{i === 7 ? <g><rect x={-300} y={-300} width={600} height={600} fill={C.sand} /><G y={6} s={1.35}><Lights on={3} /></G></g> : i === 1 ? <G s={0.5} y={2}><Serve t={900} /></G> : front([0, 4, 2, 0, 3, 1, 0, 0][i], 900)}</G>}</Print>
          {f && <G x={104} y={72} s={0.9}><circle r={34} fill="#fff" opacity={0.92} /><path d="M-11 -17V17L19 0Z" fill={C.maroon} /></G>}<G x={-122} y={-96}><circle r={23} fill={f ? C.red : C.yellow} /><Words y={10} size={29} a="middle" c={f ? C.white : C.ink}>{String(i + 1)}</Words></G>
        </G>; })}
        {b === 0 ? <Title n={n} a="middle" x={800} y={140} lines={["A month: eight photos, turned over."]} tall={["A month: eight", "photos, turned over."]} /> : <Title n={n} a="middle" x={800} y={140} c={C.yellow} lines={["Six photo cards, two short films."]} tall={["Six photo cards,", "two short films."]} />}
        <Note n={n} a="middle" x={800} y={868} lines={["You already post about ten a month. This is a first proposal, yours to change."]} tall={["You already post about ten a month. This is", "a first proposal, yours to change."]} />
      </g>
    );
  },
};

// ---------- 19. one photo
const begin: Scene = {
  id: "begin", bg: C.maroon, steps: ["Give us one photo from your school.", "We will write its back together."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 960, s: 1.12 } : { x: 1160, y: 455, s: 1 }, W = 560, H = 600;
    return (
      <g>
        <Page c={C.maroon} id="m" />
        <G {...at}><Glow id="be" r={620} c="#ff9d6b" o={0.35} /><G r={2 + sway(t, 7, 0.5)} s={mix(1.15, 1, go(t, 0.1))}><Corners w={W} h={H} s={72} c={C.deep} />
          <Flip k={b ? smooth(bt, 0.2, 1) : 0} front={<Print w={W} h={H} edge={26} foot={90}><rect x={-400} y={-400} width={800} height={800} fill="#8d4350" /><path d={box(-150, -110, 300, 210, 24)} fill="none" stroke="#f3cdbf" strokeWidth={9} strokeDasharray="26 20" /><circle r={56} cy={-5} fill="none" stroke="#f3cdbf" strokeWidth={9} strokeDasharray="26 20" /><Words y={170} size={44} a="middle" c="#f3cdbf" font={HAND}>your photo here</Words></Print>}
            back={<Back w={W} h={H}><Write y={-60} size={88} a="middle" wide={440} k={clamp((bt - 1.4) / 2.2)} lines={["Suraj school,", "and what", "happened here..."]} /></Back>} /></G></G>
        <G x={tall ? 370 : 112} y={tall ? 80 : 74} o={go(t, 0.3)}><Logo light w={160} /></G>
        {b === 0 ? <Title n={n} y={360} size={104} ts={92} ty={300} lines={["Give us", "one photo."]} tall={["Give us", "one photo."]} /> : <Title n={n} y={360} size={104} ts={92} ty={300} c={C.yellow} lines={["We’ll write", "its back", "together."]} tall={["We’ll write its", "back together."]} />}
        <G x={tall ? 450 : 114} y={tall ? 1500 : 700} o={go(t, 1)}><Words size={tall ? 46 : 42} w={700} a={tall ? "middle" : "start"} c={C.white}>{`WhatsApp ${saath.whatsappShown}`}</Words><Words y={52} size={tall ? 32 : 29} w={500} a={tall ? "middle" : "start"} c="#f1cfc4">saath-desk.vercel.app</Words></G>
      </g>
    );
  },
};
export const partC = { series, look, yes, rules, work, month, begin };
