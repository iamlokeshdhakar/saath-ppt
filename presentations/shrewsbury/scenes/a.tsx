import { memo } from "react";
import { C, Cross, Felt, G, HAND, Needle, Pen, Rope, SANS, Thread, Words, spot, way } from "../kit/thread";
import { Head, Person } from "../kit/people";
import { Brolly, Bunch, Cap, Car, Flower, Fold, Glow, Hall, Home, Label, Moon, Nest, Palm, Patch, Phone, Shirt, Socks, Stars, Tree, Trunk } from "../kit/things";
import { blob, box, clamp, cut, disc, go, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now, Scene } from "./types";
import { Base, Note, Title, ground } from "./parts";

// ---------- fifty labels
const spool = <><Felt d={box(-46, -64, 92, 16, 6, 0.8)} c={C.bark} h="sh" sh={3} /><Felt d={box(-36, -50, 72, 84, 8, 0.8)} c={C.gold} h="sh" e={C.gold2} /><Felt d={box(-46, 32, 92, 16, 6, 0.8)} c={C.bark} h="sh" sh={3} /></>;
const THINGS: [string, P, P, number, number][] = [["shirt", [560, 330], [170, 640], -8, 0.86], ["socks", [760, 420], [420, 560], 6, 0.9], ["cap", [890, 230], [690, 620], -6, 0.86], ["brolly", [1080, 300], [240, 880], 12, 0.74], ["blazer", [1330, 285], [660, 880], 6, 0.8]];
const lapel = cut([[-30, -104], [-112, -72], [-126, 96], [-86, 102], [-74, -10], [-70, 110], [70, 110], [74, -10], [86, 102], [126, 96], [112, -72], [30, -104], [0, -20]], 9, 1.4);
export const LittleBlazer = () => <><path d={cut([[-32, -104], [32, -104], [0, 0]], 3, 0.4)} fill={C.white} /><Felt d={cut([[-7, -98], [7, -98], [10, -14], [0, 2], [-10, -14]], 2, 0.4)} c={C.gold} sh={0} h="" e={null} /><Felt d={lapel} c="#2c4187" h="sb" e="#a9b9e4" /><Pen d="M-30 -102L-46 -58L0 -6L46 -58L30 -102M0 -6V108" c="#a9b9e4" w={2.6} /><circle cx={9} cy={36} r={5} fill={C.gold} /><circle cx={9} cy={70} r={5} fill={C.gold} /></>;
const label: Scene = {
  id: "label", bg: C.night, steps: ["Fifty labels.", "Someone at home puts in the name. Fifty times."],
  draw: (n) => {
    const { t, b, bt, tall } = n, sew = b ? 1 : clamp((t - 0.9) / 3.4), leave = b ? go(bt, 0, 0.8) : 0, L = tall ? { x: 450, y: 900, s: 1.02 } : { x: 1060, y: 500, s: 1.12 };
    const nx = mix(-280, 285, sew), ny = Math.sin(sew * 60) * 34;
    return (
      <Base n={n} fill={C.night}>
        {b === 0 && <>
          <G {...L} r={-5 + sway(t, 7, 0.7)}><Label name="AARAV" w={760} s={20} k={sew} ends={clamp((sew - 0.9) * 10)} />{sew < 1 && <G x={nx} y={ny} r={-32}><Pen d={`M-6 4Q-60 ${60 - ny} -40 150`} c={C.gold} w={5} /><Needle s={1.5} /></G>}</G>
          <G x={tall ? 200 : 700} y={tall ? 1330 : 770} s={1.3} r={-6}>{spool}</G>
          <Thread pts={tall ? [[250, 1320], [420, 1420], [660, 1330], [800, 1140], [830, 1040]] : [[770, 760], [960, 830], [1210, 790], [1400, 690], [1450, 600]]} c={C.gold} w={6} k={go(t, 0.3, 1.6)} />
        </>}
        {b === 1 && <>
          <G x={tall ? 180 : 230} y={tall ? 1010 : 380} o={go(bt, 0.1)}><Glow id="lamp" r={tall ? 420 : 460} /></G>
          <G x={tall ? 205 : 255} y={tall ? 1560 : 880} s={1.5} o={go(bt, 0)}><Person wear="sari" hair="bun" bindi eyes="down" mouth="small" nod={1} look={0.7} l={[[-62, -160], [10, -128]]} r={[[64, -164], [48, -134 + sway(t, 1.6, 8)]]} /></G>
          <rect x={-2600} y={tall ? 1400 : 700} width={7000} height={3000} fill="#7b4a34" /><rect x={-2600} y={tall ? 1400 : 700} width={7000} height={3000} fill="url(#sh)" /><Pen d={`M-2600 ${tall ? 1404 : 704}H4400`} c={C.gold2} w={5} o={0.7} />
          <G x={tall ? 232 : 300} y={tall ? 1392 : 694} s={0.8} r={-2}><Fold c={C.white} w={1.5} /><G y={-10}><Label name="AARAV" w={150} s={3.6} /></G></G>
          <G x={tall ? 610 : 1160} y={tall ? 1290 : 640} s={tall ? 0.94 : 1.06}><Trunk>{[[-112, -20, C.white], [96, -22, C.blue], [-88, -48, C.linen2], [104, -50, C.pale], [0, -76, C.white]].map(([x, y, c], i) => <G key={i} x={x as number} y={mix(-300, y as number, go(bt, 1.6 + i * 0.35, 0.6))} o={clamp((bt - 1.6 - i * 0.35) * 5)}><Fold c={c as string} /><G y={2} s={0.5}><Label name="AARAV" w={150} s={3.6} ends={0} /></G></G>)}</Trunk></G>
          {THINGS.map(([k, w, tl, r, s], i) => { const p = tall ? tl : w, up = pop(bt, 0.5 + i * 0.22); return <G key={k} x={p[0]} y={p[1] + sway(t, 4.4, 6, i)} r={r + sway(t, 5, 2, i)} s={s * up * (tall ? 0.95 : 1)}>{k === "shirt" ? <Shirt /> : k === "socks" ? <Socks /> : k === "cap" ? <Cap /> : k === "brolly" ? <Brolly /> : <LittleBlazer />}<G x={k === "cap" ? -4 : k === "brolly" ? 0 : 0} y={k === "shirt" ? -78 : k === "socks" ? -44 : k === "cap" ? 18 : k === "brolly" ? -16 : 88} s={pop(bt, 1.1 + i * 0.22)}><Label name="AARAV" w={104} s={2.6} /></G></G>; })}
        </>}
        {b === 0 ? <><Title n={n} lines={["Fifty", "labels."]} tl={["Fifty labels."]} size={132} y={360} ts={112} ty={430} at={0.5} /><Words x={tall ? 450 : 116} y={tall ? 520 : 590} size={tall ? 34 : 28} w={500} font={SANS} lh={1.4} a={tall ? "middle" : "start"} c={C.sky} o={go(t, 2)}>{tall ? ["A short story, for Shrewsbury", "International School India"] : ["A short story, for Shrewsbury", "International School India"]}</Words></>
          : <><Title n={n} lines={["Someone at home puts in the name. Fifty times."]} tl={["Someone at home", "puts in the name.", "Fifty times."]} size={54} y={110} ts={66} ty={190} />
            <G o={go(bt, 2.4)} x={tall ? 450 : 110} y={tall ? 418 : 152}><Words x={0} y={0} size={tall ? 27 : 24} w={500} font={SANS} a={tall ? "middle" : "start"} c={C.gold}>Your packing list, item 15: Clothing Labels, Set of 50</Words></G></>}
        {leave < 1 && b === 1 && <G {...L} s={L.s * (1 - leave)} o={1 - leave}><Label name="AARAV" w={760} s={20} /></G>}
      </Base>
    );
  },
};

// ---------- parents depart campus
const ROWS: [string, string][] = [["8 PM to 9 PM", "New Students Arrival Window"], ["10 AM to 4 PM", "Students Arrival in the Boarding Houses"], ["4 PM to 9 PM", "Student Activities in the Boarding Houses"], ["10 AM to 4 PM", "Parents Depart Campus"]];
const depart: Scene = {
  id: "depart", bg: "#c8674c", steps: ["One line in your arrival timetable: Parents depart campus.", "The car goes home with one seat empty."],
  draw: (n) => {
    const { t, b, bt, tall } = n, gone = b ? smooth(bt, 0.4, 5.5) : 0, y = tall ? 1230 : 720;
    const road: P[] = tall ? [[150, 1240], [360, 1290], [560, 1250], [760, 1300]] : [[310, 730], [620, 790], [900, 740], [1240, 790]], w = way(road), c = spot(w, gone * w.len);
    return (
      <Base n={n} fill="#c8674c">
        {b === 0 && <G x={tall ? 450 : 800} y={tall ? 900 : 530} r={-1.2}>
          <Patch w={tall ? 800 : 1180} h={tall ? 700 : 500} c={C.linen} e={C.gold2} hatch="sh" sh={12} />
          <Words x={tall ? -350 : -530} y={tall ? -270 : -176} size={tall ? 36 : 34} w={700} font={SANS} c={C.indigo}>{tall ? "Arrivals Weekend" : "Arrivals Weekend, Sunday 23 August"}</Words>
          {ROWS.slice(1).map(([a, z], i) => { const last = i === 2, yy = tall ? -150 + i * 170 : -86 + i * 108, dim = last ? 1 : 1 - go(bt, 2.2, 1) * 0.62; return <G key={i} y={yy} o={go(t, 0.5 + i * 0.4) * dim}>
            <Pen d={tall ? "M-350 -58H350" : "M-530 -46H530"} c={C.gold2} w={2.6} o={0.6} />
            {last && <G o={go(bt, 2)}><Felt d={tall ? box(-368, -46, 736, 150, 12) : box(-546, -36, 1092, 92, 12)} c={C.gold} h="sh" e={C.gold2} sh={3} /></G>}
            <Words x={tall ? -350 : -526} y={tall ? 0 : 20} size={tall ? 30 : 32} w={500} font={SANS} c={C.ink}>{a}</Words><Words x={tall ? -350 : -206} y={tall ? 56 : 22} size={tall ? (last ? 48 : 34) : last ? 44 : 34} w={last ? 400 : 500} font={last ? undefined : SANS} c={C.ink}>{tall && !last ? z.replace(" in the Boarding Houses", "") : z}</Words></G>; })}
        </G>}
        {b === 1 && <>
          <G x={tall ? 640 : 1290} y={tall ? 660 : 330}><Glow id="dusk" r={tall ? 420 : 460} c="#ffd58a" /><circle r={66} fill="#f7c873" /></G>
          <path d={ground(y - 70, 120)} fill="#8d4252" /><path d={ground(y - 70, 120)} fill="url(#sb)" /><path d={ground(y, 50)} fill="#4d3563" /><path d={ground(y, 50)} fill="url(#sa)" />
          <G x={tall ? 220 : 270} y={y - 30} s={tall ? 0.62 : 0.72}><Hall lit={3} night /></G>
          <G x={tall ? 150 : 330} y={y + 20} s={0.44}><Person wear="blazer" hair="curl" head={1.25} r={[[62, -200], [72, -258 + sway(t, 1.3, 9)]]} l={[[-52, -178], [-46, -130]]} mouth="small" look={1} bag={C.madder} /></G>
          <Thread pts={road} k={Math.max(0.01, gone)} c={C.gold} w={7} />
          <G x={c.x + (tall ? 0 : 110)} y={c.y + 6 + Math.abs(sway(t, 0.5, 1.6)) * (gone < 1 ? 1 : 0)} s={tall ? 0.72 : 0.94}><Car t={gone * 9} back={<><path d={cut([[-104, -90], [-98, -112], [-24, -112], [-20, -90]], 6, 0.6)} fill="#3a4c86" /><G x={-60} y={-108} s={0.3}><Label name="AARAV" w={150} s={3.6} ends={0} /></G></>} front={<><G x={74} y={-106} s={0.56}><Head hair="crop" skin={C.skin2} look={1} mouth="flat" /></G><G x={32} y={-104} s={0.56}><Head hair="bun" look={-1} eyes="down" mouth="flat" /></G></>} /></G>
        </>}
        {b === 0 ? <Title n={n} lines={["One line in your arrival timetable."]} tl={["One line in your", "arrival timetable."]} size={62} y={170} ts={70} ty={270} /> : <Title n={n} lines={["The car goes home", "with one seat empty."]} tl={["The car goes", "home with one", "seat empty."]} size={70} y={150} ts={76} ty={230} />}
        {b === 0 && <Note n={n} y={850} x={214} ty={1330} at={2.4}>From your Joining Instructions, August 2026</Note>}
      </Base>
    );
  },
};

// ---------- three weeks, then four half hours
/** The lit part of a moon. p: 0 is new, 1 is full. */
const lune = (r: number, p: number) => { const x = Math.round(Math.cos(p * Math.PI) * r * 10) / 10; return `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${Math.abs(x)} ${r} 0 0 ${x > 0 ? 0 : 1} 0 ${-r}Z`; };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], PHONE: Record<number, number> = { 1: 21.25, 3: 21.25, 5: 21.25, 6: 10.5 };
const quiet: Scene = {
  id: "quiet", bg: C.deep, steps: ["Then, three weeks without phones. A good rule, and a long quiet.", "After that, four half-hours a week.", "The other 166 hours are yours to show."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cols = tall ? 5 : 7, pw = tall ? 142 : 154, x0 = tall ? 450 - 2 * 160 : 262, y0 = tall ? 640 : 380, gx = tall ? 160 : 179, gy = tall ? 166 : 172;
    const hw = tall ? 29 : 46, hx = tall ? 132 : 310, hy = tall ? 640 : 350, hh = tall ? 98 : 72, tint = [C.rose, C.gold, C.leaf2, C.sky, C.madder, C.linen, "#c98bb0"];
    return (
      <Base n={n} fill={C.deep}>
        {b === 0 && <><G o={0.8}><Stars w={tall ? 900 : 2600} n={34} h={tall ? 1500 : 860} clear={tall ? 480 : 250} /></G>{Array.from({ length: 21 }, (_, i) => { const k = pop(t, 0.5 + i * 0.11, 0.5), x = x0 + (i % cols) * gx, y = y0 + Math.floor(i / cols) * gy, ph = i / 20; return <G key={i} x={x} y={y} s={k}><Patch w={pw} h={pw - 6} c={i % 2 ? C.indigo : "#2f4487"} e="#7f95cf" sh={4} /><circle r={31} fill="#1a2857" fillOpacity={0.55} /><path d={lune(31, 0.04 + ph * 0.96)} fill="#f3e2ad" /><Words x={-pw / 2 + 14} y={-pw / 2 + 32} size={20} w={700} font={SANS} c={C.sky}>{String(i + 1)}</Words></G>; })}
          <Note n={n} at={2.8} y={210} ty={420} o={0.9} x={112}>A good rule for him. And a long quiet for them.</Note></>}
        {b > 0 && DAYS.map((d, row) => <G key={d} y={hy + row * hh}>
          <Words x={tall ? 100 : 250} y={9} size={tall ? 27 : 26} w={700} font={SANS} a="end" c={PHONE[row] !== undefined ? C.gold : C.sky}>{d}</Words>
          <Pen d={Array.from({ length: 24 }, (_, h) => `M${hx + h * hw} 0h${hw * 0.62}`).join("")} c="#4a5c98" w={tall ? 11 : 13} o={b === 2 ? 0.35 : 1} />
          {b === 2 && Array.from({ length: 24 }, (_, h) => { const k = pop(bt, 0.3 + ((h * 5 + row * 7) % 31) * 0.05, 0.45); return k > 0 && <Pen key={h} d={`M${hx + h * hw} 0h${Math.max(0.1, hw * 0.62 * k)}`} c={tint[(h * 3 + row * 2) % 7]} w={tall ? 11 : 13} />; })}
          {PHONE[row] !== undefined && <G x={hx + PHONE[row] * hw + hw * 0.16} o={b === 1 ? go(bt, 0.5 + row * 0.18) : 1}><Pen d={`M0 0h${hw * 0.3}`} c="#ffe9a8" w={tall ? 24 : 28} /><Pen d={`M0 0h${hw * 0.3}`} c={C.gold} w={tall ? 17 : 20} /></G>}
        </G>)}
        {b > 0 && [0, 6, 12, 18].map((h) => <Words key={h} x={hx + h * hw} y={hy - 40} size={tall ? 22 : 20} w={500} font={SANS} c={C.sky} o={0.8}>{["midnight", "6 AM", "noon", "6 PM"][h / 6]}</Words>)}
        {b === 0 && <Title n={n} lines={["Then, three weeks without phones."]} tl={["Then, three weeks", "without phones."]} size={66} y={150} ts={72} ty={270} />}
        {b === 1 && <><Title n={n} lines={["After that, four half-hours a week."]} tl={["After that,", "four half-hours", "a week."]} size={66} y={150} ts={76} ty={230} /><Note n={n} at={1.6} y={214} ty={1450} x={112} tl={["Tuesday, Thursday and Saturday,", "9:15 to 9:45 PM. Sunday, 10:30 to 11 AM."]}>Tuesday, Thursday and Saturday, 9:15 to 9:45 PM. Sunday, 10:30 to 11 AM.</Note></>}
        {b === 2 && <><Title n={n} lines={["The other 166 hours are yours to show."]} tl={["The other", "166 hours are", "yours to show."]} size={66} y={150} ts={76} ty={230} /><Note n={n} at={1.6} y={214} ty={1450} x={112} tl="Each stitch is one hour of his week.">Each stitch is one hour of his week.</Note></>}
        {b === 0 && <Note n={n} at={3.2} y={870} ty={1640} x={112} o={0.6} tl={["From your Joining Instructions. In an emergency,", "pupils can always reach home."]}>From your Joining Instructions. In an emergency, pupils can always reach home.</Note>}
      </Base>
    );
  },
};

// ---------- she looks for one face
const CREW = Array.from({ length: 22 }, (_, i) => { const row = i < 8 ? 0 : i < 15 ? 1 : 2, c = i < 8 ? i : i < 15 ? i - 8 : i - 15; return { x: (c - (row === 0 ? 3.5 : 3)) * (row === 0 ? 48 : 53), y: [-34, 26, 92][row], i, skin: [C.skin1, C.skin2, C.skin3, C.skin4][(i * 7) % 4], hair: (["crop", "plait", "curl", "bun", "crop", "pony", "bob"] as const)[(i * 5) % 7] }; });
const HIM = 2;
const Crowd = memo(({ dim }: { dim: number }) => <>{CREW.map((k) => <G key={k.i} x={k.x} y={k.y} s={0.4} o={k.i === HIM ? 1 : 1 - dim}><G y={318}><Person wear="blazer" skin={k.i === HIM ? C.skin1 : k.skin} hair={k.i === HIM ? "curl" : k.hair} head={1.15} mouth={k.i === HIM ? "small" : k.i % 3 ? "smile" : "big"} look={k.i === HIM ? 0.6 : 0} /></G></G>)}</>);
const zoom: Scene = {
  id: "zoom", bg: "#1b2a5e", steps: ["So at night, she opens your page.", "She is looking for one face."],
  draw: (n) => {
    const { t, b, bt, tall } = n, z = b ? smooth(bt, 0.3, 1.5) : 0, ph = tall ? { x: 450, y: 1000, s: 1.12 } : { x: 1080, y: 480, s: 1.1 }, m = CREW[HIM], ask = ["Is he eating?", "Is he sleeping?", "Is that a real smile?"];
    const aps: P[] = tall ? [[200, 560], [690, 480], [600, 1450]] : [[740, 420], [750, 660], [1364, 560]];
    return (
      <Base n={n} fill="#1b2a5e">
        <G x={tall ? 130 : 730} y={tall ? 400 : 180} s={tall ? 0.8 : 1}><Moon /></G>
        <G x={ph.x} y={ph.y}><Glow id="scr" r={tall ? 620 : 560} c="#cfdcff" /></G>
        {!tall && <><path d={ground(806, 10)} fill="#101a42" /><Felt d={cut([[80, 620], [120, 560], [560, 560], [600, 620], [590, 830], [90, 830]], 26)} c="#6b3a55" h="sh" /><G x={340} y={985} s={1.5}><Person wear="kurta" top={C.rose} trim={C.gold} low={C.linen2} hair="bun" bindi eyes="down" nod={1} look={0.8} mouth="flat" l={[[-58, -164], [16, -150]]} r={[[60, -166], [46, -150]]} /><G x={30} y={-160} r={-8}><Felt d={box(-24, -40, 48, 80, 8, 0.6)} c={C.ink} h="" e={C.gold} sh={3} w={2.4} /></G></G><Felt d={cut([[60, 770], [620, 770], [610, 850], [70, 850]], 20)} c="#7d4766" h="sh" /></>}
        <G {...ph}><Phone id="z" w={410} h={700} bg="#e8eefb">
          <circle cx={-150} cy={-272} r={26} fill={C.indigo} /><Felt d={box(-112, -290, 170, 16, 7, 0.4)} c={C.blue} sh={0} e={null} /><Felt d={box(-112, -264, 110, 12, 6, 0.4)} c={C.sky} sh={0} e={null} />
          <g><G x={mix(0, -m.x * 5.2, z)} y={mix(-20, -(m.y + 6) * 5.2, z)} s={mix(1, 5.2, z)}><rect x={-190} y={-210} width={380} height={420} fill="#a9bfe9" /><rect x={-190} y={110} width={380} height={110} fill={C.leaf2} /><G y={112} s={0.5}><Hall /></G><Crowd dim={Math.round(z * 11) / 20} /></G></g>
          <rect x={-200} y={215} width={400} height={140} fill="#e8eefb" /><rect x={-200} y={-340} width={400} height={32} fill="#e8eefb" /><rect x={-200} y={-310} width={400} height={76} fill="#e8eefb" /><circle cx={-150} cy={-272} r={26} fill={C.indigo} /><Felt d={box(-112, -290, 170, 16, 7, 0.4)} c={C.blue} sh={0} e={null} /><Felt d={box(-112, -264, 110, 12, 6, 0.4)} c={C.sky} sh={0} e={null} />
          <Felt d={box(-170, 240, 300, 14, 6, 0.4)} c={C.sky} sh={0} e={null} /><Felt d={box(-170, 266, 220, 14, 6, 0.4)} c={C.sky} sh={0} e={null} />
        </Phone>
        {b === 1 && <G o={go(bt, 1.4)}><Thread pts={[[-150, 0], [-105, -125], [0, -172], [105, -125], [150, 0], [105, 125], [0, 172], [-105, 125], [-150, 0]]} c={C.gold} w={7} k={clamp((bt - 1.4) / 1.6)} /></G>}</G>
        {b === 1 && ask.map((q, i) => <G key={q} x={aps[i][0]} y={aps[i][1] + sway(t, 5, 6, i)} s={pop(bt, 2.2 + i * 0.7)}><Patch w={q.length * (tall ? 19 : 18) + 60} h={76} c={i === 1 ? C.gold : C.linen} e={C.gold2} r={30} hatch="sh" /><Words x={0} y={12} size={tall ? 36 : 34} a="middle" font={HAND} w={700} c={C.ink}>{q}</Words></G>)}
        {b === 0 ? <Title n={n} lines={["So at night,", "she opens", "your page."]} tl={["So at night,", "she opens your page."]} size={74} y={150} ts={76} ty={230} x={tall ? 0 : 110} /> : <Title n={n} lines={["She is looking", "for one face."]} tl={["She is looking", "for one face."]} size={74} y={150} ts={76} ty={230} />}
        {b === 1 && <Note n={n} at={4} y={800} ty={1650} x={1346} o={0.75} tl="Drawn by us. These are not your pupils.">{["Drawn by us.", "These are not", "your pupils."]}</Note>}
      </Base>
    );
  },
};

// ---------- the blazer, outside and inside
const BL = { half: cut([[0, -268], [-60, -310], [-150, -262], [-214, -190], [-236, 330], [0, 336]], 14, 2), sleeve: cut([[-150, -260], [-222, -186], [-290, 210], [-206, 232], [-176, 20]], 20, 2), lap: cut([[0, -40], [-58, -308], [-104, -250], [-84, -214], [-112, -196], [-24, 20]], 6, 1), pocket: cut([[-186, 90], [-76, 86], [-78, 196], [-184, 200]], 10, 1), breast: cut([[-150, -130], [-66, -134], [-68, -44], [-110, -20], [-148, -42]], 8, 1), inner: cut([[-20, -250], [-150, -240], [-196, 318], [-4, 322]], 12, 2) };
const badge: [string, P, P][] = [["cup", [660, 430], [170, 640]], ["wave", [530, 610], [140, 900]], ["mask", [660, 780], [170, 1190]], ["horse", [1400, 300], [740, 620]], ["ball", [1490, 530], [760, 900]], ["fire", [1400, 760], [735, 1190]]];
const Icon = ({ k }: { k: string }) => k === "cup" ? <><Felt d={cut([[-32, -40], [32, -40], [22, 8], [6, 22], [-6, 22], [-22, 8]], 8)} c={C.gold} h="sv" sh={3} /><Pen d="M-32 -30q-22 4 -14 26q6 10 20 8M32 -30q22 4 14 26q-6 10 -20 8" c={C.gold} w={6} /><Felt d={box(-24, 24, 48, 14, 4)} c={C.gold2} sh={0} /></> : k === "wave" ? <Pen d="M-46 -20q12 -16 23 0t23 0t23 0t23 0M-46 4q12 -16 23 0t23 0t23 0t23 0M-46 28q12 -16 23 0t23 0t23 0t23 0" c={C.sky} w={8} /> : k === "mask" ? <><Felt d={blob([[-34, -30], [0, -36], [34, -30], [30, 14], [0, 38], [-30, 14]])} c={C.white} sh={3} e={C.madder} /><Pen d="M-18 -8q7 -7 14 0M6 -8q7 -7 14 0M-16 12q16 16 32 0" c={C.madder} w={5} /></> : k === "horse" ? <><Felt d={blob([[-30, 40], [-24, -6], [-34, -20], [-6, -44], [6, -52], [12, -40], [36, -8], [28, 4], [4, -2], [12, 40]])} c={C.bark} sh={3} /><Pen d="M-8 -40Q-26 -10 -20 36" c={C.linen} w={6} /><circle cx={8} cy={-20} r={4} fill={C.ink} /></> : k === "ball" ? <><Felt d={disc(0, 0, 38)} c={C.white} sh={3} e={C.ink} /><path d={cut([[0, -15], [14, -5], [9, 12], [-9, 12], [-14, -5]], 2, 0.4)} fill={C.ink} /><Pen d="M0 -15V-34M14 -5L33 -12M9 12L20 28M-9 12L-20 28M-14 -5L-33 -12" w={4} /></> : <><Pen d="M-34 34L34 22M-34 22L34 34" c={C.bark} w={10} /><Felt d={blob([[0, 26], [-26, 12], [-20, -14], [-4, -44], [10, -16], [26, 4], [18, 22]])} c={C.madder} sh={2} /><Felt d={blob([[0, 24], [-10, 10], [0, -16], [12, 10]])} c={C.gold} sh={0} e={null} /></>;
const blazer: Scene = {
  id: "blazer", bg: C.linen, steps: ["Your page is beautifully dressed.", "But his name is on the inside.", "If all is right within, trouble not."],
  draw: (n) => {
    const { t, b, bt, tall } = n, op = b === 0 ? 0 : b === 1 ? smooth(bt, 0.4, 1.5) : 1, B = tall ? { x: 450, y: 960, s: 0.98 } : { x: 1030, y: 500, s: 1.04 }, turn = mix(1, -0.86, op), side = (s: 1 | -1) => (
      <G sx={s}><Felt d={BL.sleeve} c="#23367a" h="sv" e="#a9b9e4" /><G sx={turn} sy={1}>
        {turn > 0 ? <><Felt d={BL.half} c="#2c4187" h="sb" e="#a9b9e4" sh={6} /><Felt d={BL.lap} c={C.indigo} h="sa" sh={3} e="#a9b9e4" /><Felt d={BL.pocket} c="#2c4187" h="sa" sh={2} e="#a9b9e4" />{s === -1 && <><Felt d={BL.breast} c={C.indigo} h="sa" sh={2} e={C.gold} /><G x={-108} y={-84} s={0.5}><Flower c={C.gold} mid={C.madder} /></G></>}{s === 1 && [40, 130, 220].map((y) => <circle key={y} cx={-20} cy={y} r={11} fill={C.gold} stroke={C.gold2} strokeWidth={3} />)}</>
          : <><Felt d={BL.half} c="#23367a" e="#a9b9e4" sh={6} /><Felt d={BL.inner} c={C.madder} h="sb" sh={0} e={C.gold} /><Pen d="M-60 -200L-150 280M-110 -220L-60 290" c={C.gold} w={2.4} o={0.4} /></>}
      </G></G>);
    return (
      <Base n={n} fill={C.linen} light>
        <G {...B} r={sway(t, 8, 0.6)}><Rope d="M0 -330Q4 -372 30 -376Q56 -372 44 -352" c={C.bark} w={9} /><Rope d="M-150 -262Q-60 -326 0 -330Q60 -326 150 -262" c={C.bark} w={11} />
          <Felt d={cut([[-128, -262], [0, -292], [128, -262], [196, 318], [-196, 318]], 12, 2)} c={C.madder} h="sb" e={C.gold} />{side(1)}{side(-1)}
          {op > 0.4 && <G o={clamp((op - 0.5) * 3)}><G y={-196}><Label name="AARAV" w={214} s={5.6} ends={go(bt, b === 1 ? 1.8 : -9)} /></G>
            <G x={mix(0, 0, op)} y={110} s={b === 1 ? pop(bt, 2.2) : 1}><Felt d={box(-78, -30, 156, 130, 12)} c="#a03226" h="sa" e={C.gold} /><G y={-34} r={-5}><Felt d={box(-60, -44, 120, 74, 5)} c={C.white} h="" e={C.gold2} sh={3} w={2.4} /><Pen d="M-58 -42L0 4L58 -42" c={C.gold2} w={3} /></G><Felt d={box(-78, 0, 156, 100, 12)} c="#a03226" h="sa" e={C.gold} sh={0} /></G></G>}
        </G>
        {b === 0 && badge.map(([k, w, tl], i) => { const p = tall ? tl : w; return <G key={k} x={p[0]} y={p[1] + sway(t, 4.6, 6, i)} s={(tall ? 0.94 : 1.1) * pop(t, 0.7 + i * 0.16)}><Felt d={disc(0, 0, 68)} c={[C.indigo, C.night, C.blue, C.leaf2, C.leaf, C.night][i]} e={C.gold} /><Icon k={k} /></G>; })}
        {b === 0 && <><Title n={n} c={C.night} lines={["Your page is", "beautifully", "dressed."]} tl={["Your page is", "beautifully dressed."]} size={78} y={170} ts={78} ty={240} /><Note n={n} c={C.night} at={1.8} y={440} x={114} ty={1560} tl={["Riding, rowing, concerts, games.", "Clear photos. One look. Real care."]}>{["Riding, rowing, concerts,", "games. Clear photos.", "One look. Real care."]}</Note></>}
        {b === 1 && <Title n={n} c={C.night} lines={["But his name", "is on the", "inside."]} tl={["But his name", "is on the inside."]} size={82} y={250} ts={80} ty={240} />}
        {b === 2 && <><Title n={n} c={C.night} lines={["“If all is right", "within,", "trouble not.”"]} tl={["“If all is right within,", "trouble not.”"]} size={74} y={280} ts={70} ty={230} /><Note n={n} c={C.madder} o={1} at={1.2} y={520} x={114} ty={1470} tl={["Your own motto.", "Every parent is asking about the first half."]}>{["Your own motto. Every parent", "is asking about the first half."]}</Note><Cross text="INTUS SI RECTE" x={tall ? 450 : 114} y={tall ? 1560 : 620} s={tall ? 6.4 : 5.6} a={tall ? "middle" : "start"} c={C.gold2} k={clamp((bt - 1.4) / 2)} /></>}
      </Base>
    );
  },
};

// ---------- the empty nest
const pageCut = (w: number, h: number) => box(-w / 2, -h / 2, w, h, 4, 1);
const nest: Scene = {
  id: "nest", bg: C.leaf, steps: ["Page 11 of your September newsletter.", "Your pupils found an empty nest.", "They filled it with flowers.", "At home, there is another empty nest."],
  draw: (n) => {
    const { t, b, bt, tall } = n, N = tall ? { x: 450, y: 1080, s: 1.5 } : { x: 960, y: 560, s: 1.75 };
    const fill = ["#efe3c6", C.leaf, C.leaf, C.deep][b], home = tall ? { x: 300, y: 1500, s: 1.2 } : { x: 420, y: 850, s: 1.45 };
    const gift: P[] = tall ? [[860, 520], [700, 700], [760, 940], [690, 1130]] : [[1620, 250], [1420, 330], [1330, 470], [1180, 520]], gw = way(gift), gk = smooth(bt, 1.8, 3), g = spot(gw, gk * gw.len);
    return (
      <Base n={n} fill={fill} light={b === 0}>
        {b === 0 && <><G x={tall ? 450 : 1110} y={tall ? 960 : 500}>{Array.from({ length: 14 }, (_, i) => { const at11 = i === 10, k = go(t, 0.2 + i * 0.07, 0.6), off = go(t, 1.7, 0.9); const x = tall ? (i - 6.5) * 20 : (i - 6.5) * 46; return at11 ? null : <G key={i} x={x * k + (i > 10 ? off * (tall ? 110 : 150) : off * -(tall ? 60 : 60))} y={Math.abs(i - 6.5) * 3} r={(i - 6.5) * 1.5} o={k}><Felt d={pageCut(tall ? 330 : 330, 460)} c={i % 2 ? C.white : "#f8f1e2"} h="" e={C.gold2} sh={4} w={2.4} />{[-170, -120, 0, 40, 80].map((y, j) => <Pen key={y} d={`M-120 ${y}H${j === 1 ? 40 : 120}`} c={C.sky} w={8} o={0.5} />)}</G>; })}
            <G y={mix(60, tall ? 20 : 0, go(t, 1.6, 0.9))} s={mix(0.98, 1.2, go(t, 1.6, 0.9))}><Felt d={pageCut(tall ? 380 : 380, 500)} c={C.white} h="" e={C.gold} sh={14} /><Pen d="M-140 -190H60M-140 -156H130M-140 -128H110" c={C.sky} w={9} o={0.6} /><G y={40} s={0.92}><Nest /></G><Words x={150} y={226} size={30} w={700} font={SANS} a="end" c={C.madder}>11</Words></G></G></>}
        {(b === 1 || b === 2) && <><path d={ground(N.y + 60, 60)} fill="#466a40" /><path d={ground(N.y + 60, 60)} fill="url(#sb)" />
          <Thread pts={tall ? [[-60, 1560], [200, 1480], [500, 1530], [960, 1420]] : [[-100, 850], [360, 800], [900, 850], [1720, 780]]} c={C.linen2} w={9} len={26} gap={18} />
          {(tall ? [[70, 760, 0.9], [850, 700, 1.05]] : [[150, 640, 1.2], [420, 600, 0.9], [1500, 620, 1.2]]).map(([x, y, s], i) => <G key={i} x={x} y={y} s={s}>{i % 2 ? <Palm /> : <Tree c="#6a9160" />}</G>)}
          {b === 2 && <G {...N} o={go(bt, 0.6, 1.4)}><Glow id="nest" r={330} c="#ffe7a6" /></G>}
          <G {...N} s={N.s * (b === 1 ? mix(0.7, 1, pop(bt, 0.1, 0.7)) : 1)}><Nest>{b === 2 && <Bunch t={bt} at={0.4} sw={t} />}</Nest></G>
          {b === 1 && !tall && [0, 1, 2].map((i) => <G key={i} x={[330, 1290, 1420][i]} y={[880, 870, 890][i]} s={0.94} o={go(bt, 0.5 + i * 0.2)}><Person wear="blazer" top="#3a57a8" kilt={i === 1} hair={(["curl", "plait", "crop"] as const)[i]} skin={[C.skin1, C.skin3, C.skin2][i]} head={1.12} look={i ? -1 : 1} mouth={i === 1 ? "o" : "smile"} eyes="open" l={i ? [[-60, -190], [-84, -206]] : undefined} r={i ? undefined : [[60, -190], [86, -204]]} /></G>)}
          {b === 1 && tall && [0, 1].map((i) => <G key={i} x={[150, 750][i]} y={1560} s={0.95} o={go(bt, 0.5 + i * 0.2)}><Person wear="blazer" top="#3a57a8" kilt={i === 1} hair={(["curl", "plait"] as const)[i]} skin={[C.skin1, C.skin3][i]} head={1.12} look={i ? -1 : 1} mouth={i ? "o" : "smile"} l={i ? [[-60, -190], [-70, -240]] : undefined} r={i ? undefined : [[60, -190], [72, -240]]} /></G>)}</>}
        {b === 3 && <><Stars w={tall ? 900 : 2600} n={40} h={tall ? 1100 : 560} clear={tall ? 480 : 250} /><path d={ground(home.y - 6, 20)} fill="#101a42" /><path d={ground(home.y - 6, 20)} fill="url(#sa)" />
          <G {...home}><Home lit={1} /><G x={-54} y={-126} s={0.36}><G y={26}><Person wear="sari" hair="bun" look={1} eyes="up" mouth="flat" bindi /></G></G><G x={4} y={-126} s={0.36}><G y={22}><Person wear="kurta" hair="crop" tash skin={C.skin2} look={1} eyes="up" mouth="flat" /></G></G><Pen d="M-116 -104H116" c={C.linen} w={5} />{Array.from({ length: 9 }, (_, i) => <Pen key={i} d={`M${-104 + i * 26} -138V-104`} c={C.linen} w={4} />)}<Felt d={box(-118, -150, 236, 12, 4)} c={C.linen} sh={3} /><path d={cut([[-120, -100], [120, -100], [120, 2], [-120, 2]], 2, 0.2)} fill="#8a5a78" /><path d={cut([[-120, -100], [120, -100], [120, 2], [-120, 2]], 2, 0.2)} fill="url(#sv)" /><Felt d={box(-38, -92, 76, 92, 5)} c={C.bark} sh={0} /></G>
          <G x={tall ? 690 : 1110} y={tall ? 1500 : 850} s={tall ? 1.2 : 1.28}><Rope d="M0 0Q-8 -130 6 -230M4 -160Q-40 -200 -70 -204M4 -190Q50 -220 90 -216" c={C.bark} w={20} /></G>
          <G x={tall ? 690 : 1112} y={tall ? 1180 : 508} s={tall ? 0.82 : 0.94}><Nest>{gk >= 1 && <><G x={-34} y={-14} r={-30}><Leaf2 /></G><G x={20} y={-22}><Flower c={C.gold} mid={C.madder} /></G></>}</Nest></G>
          <Thread pts={gift} k={Math.max(0.001, gk)} c={C.gold} w={7} />{gk < 1 && gk > 0 && <G x={g.x} y={g.y} r={t * 40} s={0.9}><Flower c={C.gold} mid={C.madder} /></G>}</>}
        {b === 0 && <><Title n={n} c={C.night} lines={["Page 11", "of your", "September", "newsletter."]} tl={["Page 11 of your", "September newsletter."]} size={76} y={250} ts={72} ty={250} /><Note n={n} c={C.night} x={114} y={610} at={2} ty={1480}>14 pages. One small story.</Note></>}
        {b === 1 && <Title n={n} lines={["Your pupils found", "an empty nest."]} tl={["Your pupils found", "an empty nest."]} size={76} y={150} ts={78} ty={240} />}
        {b === 2 && <Title n={n} lines={["They filled it", "with flowers."]} tl={["They filled it", "with flowers."]} size={76} y={150} ts={82} ty={240} />}
        {b === 3 && <Title n={n} lines={["At home, there is", "another empty nest."]} tl={["At home, there is", "another empty nest."]} size={76} y={150} ts={76} ty={240} />}
      </Base>
    );
  },
};
const Leaf2 = () => <Felt d={blob([[0, 0], [-16, -22], [-10, -54], [0, -70], [10, -54], [16, -22]], 0.6)} c={C.leaf2} h="sb" sh={2} w={2.2} />;
export const partA = { label, depart, quiet, zoom, blazer, nest };
export type { Now };
