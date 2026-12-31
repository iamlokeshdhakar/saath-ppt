import { C, G, HAND, Ink, Pen, TYPE, Words } from "../kit/ink";
import { Child, Grown, Head } from "../kit/folk";
import type { Look } from "../kit/folk";
import { Horse } from "../kit/horse";
import { Back, Ball, Carrot, Envelope, Handset, Mark, Moon, Phone, Plate, Say, Scribble, Thump, Tick, blend } from "../kit/things";
import { Post, Stamp } from "../kit/stamps";
import type { Pic } from "../kit/stamps";
import { blob, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Fill, Note, Stars, Title, Written, coachLook, mum, son, still } from "./a";
import type { Scene } from "./types";

/** The hostel page says men look after the boys’ wing and women the girls’, so his warden is a man. */
const warden = { wear: "kurta", top: C.mauve, low: C.white, trim: C.gold, hair: "short", hairC: C.grey, glasses: true, tash: true, skin: C.skin1 } as const;
// ---------- 10. nine at night
const night: Scene = {
  id: "night", bg: "#2b3468", steps: ["9 PM. The hardest hour.", "Not “be brave”. First, “I know”.", "Now two people can sleep."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1320 : 740, bx = tall ? 480 : 880, s = tall ? 1.05 : 1.25;
    const asleep = b === 2, walk = b === 2 ? go(bt, 0.2, 2) : 0;
    const paper = b === 1 ? smooth(bt, 3.2, 2) : 0;
    return (
      <g>
        <Fill c={b === 2 ? "#222a58" : "#2b3468"} /><rect x={-3000} y={g} width={8000} height={3000} fill="#1b2149" />
        <G x={tall ? 190 : 420} y={tall ? 720 : 380} s={tall ? 1 : 1.05}><Ink d={box(-130, -130, 260, 260, 5, 1.5)} fill={C.night2} /><defs><clipPath id="nwin"><rect x={-126} y={-126} width={252} height={252} /></clipPath></defs><g clipPath="url(#nwin)"><G x={-600} y={-300}><Stars t={t} max={600} /></G><G x={40} y={-30}><Moon s={1.05} /></G></g><Pen d="M0 -128V128M-128 0H128" c="#7a6a72" w={10} /></G>
        {b === 2 && <G x={tall ? 740 : 1190} y={g - (tall ? 620 : 400)} o={go(bt, 1.6)} r={3}><Post p="night" id="npost" t={t} /></G>}
        {/* a friend in the next bed: three or four share a room */}
        <G x={tall ? 640 : 1330} y={g - (tall ? 60 : 26)} s={tall ? 0.62 : 0.72} o={0.9}><Ink d={box(-300, -200, 26, 210, 6, 1)} fill="#5a4152" /><Ink d={box(300, -150, 24, 160, 6, 1)} fill="#5a4152" /><Ink d={box(-290, -96, 600, 46, 5, 1.5)} fill="#5a4152" /><Ink d={box(-276, -140, 580, 50, 12, 1.5)} fill="#aeb4d6" /><Ink d={blob([[-262, -140], [-250, -180], [-160, -184], [-140, -140], [-200, -130]], 1)} fill="#aeb4d6" /><G x={-196} y={-178} r={-78} s={0.95}><Head hair="crop" skin="#8a6a62" eyes="closed" mouth="smile" /></G><Ink d={blob([[-140, -132], [-124, -176], [0, -190], [180, -180], [290, -160], [296, -96], [-130, -92]], 1.5)} fill="#6f78b5" /></G>
        {/* the bed */}
        <G x={bx} y={g + 50} s={s}>
          <Ink d={box(-300, -200, 26, 210, 6, 1)} fill={C.brown} /><Ink d={box(300, -150, 24, 160, 6, 1)} fill={C.brown} /><Ink d={box(-290, -96, 600, 46, 5, 1.5)} fill={C.brown} />
          <Ink d={box(-276, -140, 580, 50, 12, 1.5)} fill={C.white} />
          {asleep ? <><Ink d={blob([[-262, -140], [-250, -180], [-160, -184], [-140, -140], [-200, -130]], 1)} fill={C.white} /><G x={-196} y={-178} r={-78} s={0.95}><Head {...son} eyes="closed" mouth="smile" /></G><Ink d={blob([[-140, -132], [-124, -176], [0, -190], [180, -180], [290, -160], [296, -96], [-130, -92]], 1.5)} fill={C.blue} /><Pen d="M-90 -170Q60 -186 250 -164" c={C.letter} w={5} /></>
            : <><G x={-60} y={-52} s={1.12}><Child {...son} wear="night" sit eyes={b ? "open" : "down"} look={b ? 0.9 : -0.3} mouth={b ? (bt > 3.2 || still(t) ? "smile" : "flat") : "sad"} l={[[-46, -126], [-20, -92]]} r={[[46, -126], [18, -92]]} /></G><Ink d={blob([[-150, -110], [-120, -146], [-20, -154], [120, -148], [296, -150], [300, -96], [-140, -88]], 1.5)} fill={C.blue} /></>}
          {b === 1 && <G x={36} y={-150} r={-4} o={go(bt, 2.8)}><Ink d={box(-64, -44, 128, 88, 3, 0.8)} fill={C.sky} w={2.8} /><Written k={paper} id="nw" x={-54} y={-10} w={110} h={34}><Words x={-52} y={-12} size={26} font={HAND} c={C.blue}>Dear Maa,</Words></Written><G x={-52} y={10}><Scribble rows={2} w={104} gap={17} k={clamp(paper * 2 - 1)} /></G></G>}
        </G>
        {/* the warden */}
        <G x={b === 1 ? bx + (tall ? 290 : 470) : b === 2 ? mix(bx + (tall ? 290 : 470), tall ? 780 : 1470, walk) : -900} y={g + (tall ? 230 : 110)} s={(tall ? 1.35 : 1.38)}>{b > 0 && <Grown {...warden} look={b === 1 ? -0.9 : -0.6} mouth="smile" l={b === 1 ? [[-56, -196], [-46, -148]] : [[-52, -192], [-30, -160]]} r={b === 1 ? [[60, -200], [44, -236]] : undefined} />}</G>
        {b === 0 && <G x={tall ? 640 : 1220} y={tall ? 860 : 420} o={go(bt, 1.2)}>{["tick", "tick", "tick"].map((w, i) => <Words key={i} x={i * (tall ? 60 : 96)} y={-i * 46} size={34} font={HAND} w={400} c={C.mauve} o={0.8 - i * 0.2}>{w}</Words>)}</G>}
        {b === 1 && <G x={tall ? 480 : 1180} y={tall ? 560 : 240} s={pop(bt, 0.6)}><Say w={tall ? 690 : 640} h={164} tail={tall ? "right" : "none"}><Words x={0} y={-12} size={tall ? 41 : 38} font={HAND} a="middle">{["“You miss home. Everyone does.", "Shall we write to her?”"]}</Words></Say></G>}
        {b === 2 && [0, 1, 2].map((i) => <Words key={i} x={bx - (tall ? 190 : 190) + i * 34} y={g - (tall ? 210 : 250) - i * 42 + sway(t, 3, 5, i)} size={30 + i * 9} font={HAND} c={C.letter} o={go(bt, 1 + i * 0.4)}>z</Words>)}
        {b === 0 && <Title n={n} lines={["9 PM. The hardest hour."]} tall={["9 PM. The", "hardest hour."]} c={C.paper} y={140} ts={92} />}
        {b === 1 && <Title n={n} lines={["Not “be brave”.", "First, “I know”."]} tall={["Not “be brave”.", "First, “I know”."]} c={C.paper} y={110} size={64} ts={86} />}
        {b === 2 && <Title n={n} lines={["Now two people can sleep."]} tall={["Now two people", "can sleep."]} c={C.paper} y={140} ts={88} />}
        <Note n={n} c={C.paper} y={878} ty={1670}>A sample. Your warden confirms the words.</Note>
        <G x={tall ? 750 : 1450} y={tall ? 480 : 130} s={0.95} o={b === 0 ? 1 : 0}><Thump k={go(t, 0.8, 0.22)} r={10}><Mark time="9:00 PM" c={C.gold} waves={false} /></Thump></G>
      </g>
    );
  },
};

// ---------- 11. nights he can count
/** A month on the wall: the last square is home. off: how many nights are crossed out. */
const Nights = ({ off, pen, ask }: { off: number; pen: string; ask?: boolean }) => (
  <g>
    <path d={box(-200, -176, 400, 352, 8, 2)} fill={C.ink} opacity={0.2} transform="translate(8 10)" /><Ink d={box(-200, -176, 400, 352, 8, 2)} fill={C.white} />
    <path d={box(-198, -174, 396, 56, 7, 1)} fill={C.red} />{[-120, 0, 120].map((x) => <G key={x} x={x} y={-176}><Pen d="M0 -16V14" w={9} /></G>)}
    {ask ? <Words x={0} y={76} size={170} a="middle" c={C.khaki}>?</Words> : <>
      <Words x={0} y={-134} size={32} font={HAND} a="middle" c={C.white}>Going home</Words>
      {Array.from({ length: 28 }, (_, i) => { const x = -162 + (i % 7) * 54, y = -80 + Math.floor(i / 7) * 66, k = clamp(off - i); return (
        <g key={i}><path d={box(x - 23, y - 26, 46, 54, 5, 0.8)} fill={i === 27 ? C.gold : C.paper} stroke={C.khaki} strokeWidth={2.4} />
          {i === 27 && <><Ink d={cut([[x - 17, y], [x, y - 18], [x + 17, y], [x + 12, y], [x + 12, y + 18], [x - 12, y + 18], [x - 12, y]], 2, 0.3)} fill={C.red} w={2.4} /><path d={box(x - 4, y + 4, 9, 14, 1, 0.2)} fill={C.gold} /></>}
          {k > 0 && <path d={`M${x - 14} ${y - 15}L${x - 14 + 28 * clamp(k * 2)} ${y - 15 + 32 * clamp(k * 2)}${k > 0.5 ? `M${x + 14} ${y - 15}L${x + 14 - 28 * clamp(k * 2 - 1)} ${y - 15 + 32 * clamp(k * 2 - 1)}` : ""}`} stroke={pen} strokeWidth={6} strokeLinecap="round" fill="none" />}
        </g>); })}
    </>}
  </g>
);
const count: Scene = {
  id: "count", bg: C.gold, steps: ["“When do I come home?” “Soon.” He can’t count soon.", "So give him nights he can count."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1440 : 830, s = tall ? 1.3 : 1.5;
    const boy: P = tall ? (b ? [735, 1530] : [690, g]) : [1430, g], ma: P = tall ? (b ? [150, 960] : [190, g + 30]) : [160, g + 30];
    // three weeks of crosses, slow at first and at the end, on both walls at the same time
    const off = still(t) ? 21 : 21 * smooth(bt, 1.1, 4.6), left = 28 - Math.floor(off + 0.001);
    const calA: P = tall ? [580, 690] : [500, 440], calB: P = tall ? [300, 1290] : [1100, 440], cs = tall ? 1.18 : 1.05;
    const tap = b && bt > 1.1 && bt < 5.7 && !still(t) ? Math.sin(bt * 15) * 9 : 0;
    return (
      <g>
        <Fill c={C.gold} /><rect x={-3000} y={tall ? 1450 : 770} width={8000} height={3000} fill="#d99a2b" />
        {b === 1 && tall && <path d="M-200 1000H1100" stroke={C.brown} strokeWidth={4} strokeDasharray="4 18" strokeLinecap="round" opacity={0.6} />}
        <G x={ma[0]} y={ma[1]} s={s}>{b ? <Grown {...mum} look={1} mouth="smile" r={[[60, -206], [96, -236 + tap]]} /> : <><Grown {...mum} look={0.8} mouth="flat" r={[[62, -202], [40, -286]]} /><G x={42} y={-300}><Handset c={C.red} /></G></>}</G>
        <G x={boy[0]} y={boy[1]} s={s * 1.2}>{b ? <Child {...son} look={-1} mouth="big" l={[[-54, -158], [-86, -192 + tap]]} /> : <><Child {...son} look={-0.8} mouth="flat" l={[[-52, -140], [-36, -196]]} /><G x={-38} y={-206} s={0.9} sx={-1}><Handset c={C.letter} /></G></>}</G>
        {b === 0 && <>
          <G x={tall ? 450 : 800} y={tall ? 1010 : 580} r={sway(t, 5, 1.6)} s={(tall ? 0.6 : 0.98) * pop(bt, 3)}><Nights off={0} pen={C.blue} ask /></G>
          <G x={tall ? 590 : 1090} y={tall ? 560 : 262} s={pop(bt, 0.5)}><Say w={400} h={90} tail="right" fill={C.letter}><Words x={0} y={13} size={40} font={HAND} a="middle">“Ghar kab aaunga?”</Words></Say></G>
          <G x={tall ? 330 : 420} y={tall ? 720 : 262} s={pop(bt, 1.7)}><Say w={210} h={90}><Words x={0} y={13} size={40} font={HAND} a="middle">“Jaldi.”</Words></Say></G>
        </>}
        {b === 1 && <>
          <G x={calA[0]} y={calA[1]} r={-1.5} s={cs * pop(bt, 0.2)}><Nights off={off} pen={C.blue} /></G>
          <G x={calB[0]} y={calB[1]} r={1.5} s={cs * pop(bt, 0.4)}><Nights off={off} pen={C.red} /></G>
          <G x={tall ? 720 : 800} y={tall ? 1035 : 430} s={(tall ? 0.8 : 1) * pop(bt, 0.7)}><Ink d={disc(0, 0, 76)} fill={C.navy} /><circle r={66} fill="none" stroke={C.gold} strokeWidth={3} /><Words x={0} y={2} size={62} a="middle" c={C.white}>{String(left)}</Words><Words x={0} y={44} size={22} font={HAND} a="middle" c={C.paper}>nights</Words></G>
          {!tall && <><Words x={calA[0]} y={690} size={30} font={HAND} w={400} a="middle" o={go(bt, 1)}>On her wall</Words><Words x={calB[0]} y={690} size={30} font={HAND} w={400} a="middle" o={go(bt, 1.2)}>On his wall</Words></>}
        </>}
        {b === 0 ? <Title n={n} lines={["He can’t count “soon”."]} tall={["He can’t", "count “soon”."]} a="middle" x={800} y={136} size={76} ts={92} /> : <Title n={n} lines={["So give him nights he can count."]} tall={["So give him nights", "he can count."]} a="middle" x={800} y={136} size={72} ts={80} />}
        {b === 1 && <Note n={n} a="middle" x={800} y={880} ty={1660}>A sample. For families, not for the public page.</Note>}
      </g>
    );
  },
};

// ---------- 12. who writes
type Writer = { who: string; k: Look; line: string[] };
const writers: Writer[] = [
  { who: "The warden", k: { ...warden }, line: ["what helps when", "he can’t sleep"] },
  { who: "The cook", k: { wear: "apron", top: C.red, low: C.ink, hat: "chef", hair: "short", tash: true }, line: ["what always", "finishes first"] },
  { who: "The riding teacher", k: { ...coachLook }, line: ["how to meet", "a horse"] },
  { who: "The nurse", k: { wear: "coat", low: C.navy, hair: "wavy", skin: C.skin3 }, line: ["what we do for", "a fever at 11"] },
  { who: "The evening teacher", k: { wear: "saree", top: C.grass, low: C.redD, trim: C.gold, hair: "bun", glasses: true, skin: C.skin2 }, line: ["how we sit with", "a hard sum"] },
];
const people: Scene = {
  id: "people", bg: "#e8a58c", steps: ["Who writes these letters?", "Not us. Your people. We only hold the pen."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    const at: P[] = tall ? [[190, 1010], [450, 1010], [710, 1010], [310, 1500], [600, 1500]] : [[190, 780], [495, 780], [800, 780], [1105, 780], [1410, 780]];
    const s = tall ? 0.94 : 1.2;
    return (
      <g>
        <Fill c="#e8a58c" />{tall ? [1010, 1500].map((y) => <rect key={y} x={-3000} y={y - 40} width={8000} height={70} fill="#d58a70" />) : <rect x={-3000} y={740} width={8000} height={3000} fill="#d58a70" />}
        {writers.map((w, i) => { const k = go(t, 0.15 + i * 0.18, 0.7), [x, y] = at[i], q = b ? pop(bt, 0.4 + i * 0.55, 0.55) : 0; return (
          <g key={w.who}>
            <G x={x} y={y + (1 - k) * 700} s={s}><Grown {...w.k} look={b ? 0 : [0.6, 0.3, 0, -0.3, -0.6][i]} mouth={b && q > 0.5 ? "big" : "smile"} r={b ? [[56, -196], [30, -168]] : undefined} l={b ? [[-56, -196], [-30, -168]] : undefined} /></G>
            {q > 0 && <G x={x + (i % 2 ? 4 : -4)} y={y - 190 * s} r={[-3, 3, -2, 2, -3][i]} s={q * (tall ? 0.86 : 1.02)}><Ink d={box(-124, -62, 248, 124, 4, 1.2)} fill={C.sky} /><Words x={0} y={-6} size={31} font={HAND} a="middle" lh={1.12}>{w.line}</Words></G>}
            <Words x={x} y={y + (tall ? 58 : 56)} size={tall ? 21 : 22} font={TYPE} a="middle" o={k}>{w.who}</Words>
          </g>); })}
        {b === 0 ? <Title n={n} lines={["Who writes these letters?"]} tall={["Who writes", "these letters?"]} a="middle" x={800} y={150} size={78} ts={92} /> : <Title n={n} lines={["Not us. Your people. We only hold the pen."]} tall={["Not us. Your people.", "We only hold the pen."]} a="middle" x={800} y={150} size={64} ts={72} />}
        <Note n={n} a="middle" x={800} y={888} ty={1650}>Sample subjects. You choose who speaks.</Note>
      </g>
    );
  },
};

// ---------- 13. Rakhi
const Greeting = ({ i }: { i: number }) => { const bg = ["#ff8fb1", "#ffd36b", "#9be3c9", "#c9b4ff"][i]; return <g><path d={box(-150, -150, 300, 300, 4, 1)} fill={C.ink} opacity={0.2} transform="translate(6 8)" /><path d={box(-150, -150, 300, 300, 4, 1)} fill={bg} /><Pen d="M-150 -30Q0 30 150 -30" c={C.red} w={9} /><circle cx={0} cy={2} r={44} fill={C.gold} stroke={C.redD} strokeWidth={7} /><circle cx={0} cy={2} r={18} fill={C.red} /><Words x={0} y={-90} size={26} a="middle" font={HAND}>Happy Raksha Bandhan</Words><Words x={0} y={112} size={20} a="middle" font={TYPE}>[ school name ]</Words></g>; };
const rakhi: Scene = {
  id: "rakhi", bg: "#c4577a", steps: ["On Rakhi, this is everywhere.", "In a hostel, rakhis come by post."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 0.7) : 0, cx = tall ? 450 : 800, g = tall ? 1330 : 740;
    const fan: [number, number, number][] = tall ? [[-190, -180, -7], [190, -120, 6], [-180, 200, 5], [190, 260, -6]] : [[-510, 10, -7], [-170, -14, 4], [170, 14, -4], [510, -10, 7]];
    return (
      <g>
        <Fill c={b ? "#f0c39a" : "#c4577a"} />
        {k < 1 && fan.map(([x, y, r], i) => <G key={i} x={cx + x * (1 + k * 1.6)} y={(tall ? 850 : 480) + y + k * 300} r={r + sway(t, 4, 1.5, i) + k * r * 5} s={pop(t, 0.2 + i * 0.2) * (tall ? 1.12 : 1.06)} o={1 - k}><Greeting i={i} /></G>)}
        {b > 0 && <G o={k}>
          <rect x={-3000} y={g + 40} width={8000} height={3000} fill="#d39a6c" />
          {(tall ? [[190, C.skin2, 0.7], [470, C.skin3, 0], [740, C.skin1, -0.7]] : [[350, C.skin2, 0.7], [700, C.skin3, 0.2], [1050, C.skin1, -0.7]]).map(([x, c, l], i) => <G key={i} x={x as number} y={g + (tall ? 150 : 110)} s={tall ? 1.5 : 1.62}><Child skin={c as string} look={l as number} mouth={i === 1 ? "smile" : "big"} eyes={i === 1 ? "down" : "open"} l={i === 1 ? [[-44, -130], [-10, -112]] : undefined} r={[[48, -134], i === 1 ? [16, -106] : [60, -186 + sway(t, 1.6, 6, i)]]} />
            <G x={i === 1 ? 26 : 57} y={i === 1 ? -110 : -166}><G s={pop(bt, 1 + i * 0.5, 0.5)}><Pen d="M-13 0H13" c={C.red} w={7} /><circle r={9} fill={[C.gold, C.grass, C.letter][i]} stroke={C.ink} strokeWidth={2.4} /><circle r={3.4} fill={C.red} /></G></G></G>)}
          <Ink d={box(tall ? -60 : 120, g + (tall ? 20 : -10), tall ? 1020 : 1160, 40, 6, 2)} fill={C.brown} /><Ink d={box(tall ? -40 : 150, g + (tall ? 60 : 30), tall ? 980 : 1100, 420, 6, 2)} fill={C.brownD} />
          {(tall ? [[120, -6], [330, 5], [560, -4], [800, 7]] : [[260, -5], [530, 6], [860, -4], [1140, 7]]).map(([x, r], i) => <G key={x} x={x} y={g + (tall ? 0 : -28)} r={r} s={pop(bt, 0.3 + i * 0.2) * 0.98}><Back w={150} h={74} fill={[C.paper, C.sky, C.paper, "#f4d0c0"][i]} /></G>)}
          <G x={tall ? 450 : 1420} y={tall ? 660 : 400} r={4} s={(tall ? 1.12 : 1) * pop(bt, 2.4, 0.6)}><Post p="rakhi" id="rkp" /></G>
        </G>}
        {b === 0 ? <Title n={n} lines={["On Rakhi, this is everywhere."]} tall={["On Rakhi, this", "is everywhere."]} a="middle" x={800} y={150} size={74} c={C.paper} ts={92} /> : <Title n={n} lines={["In a hostel, rakhis come by post."]} tall={["In a hostel,", "rakhis come by post."]} y={130} size={70} ts={78} />}
        {b === 0 ? <Note n={n} a="middle" x={800} c={C.paper}>Drawn by us as an example.</Note> : <Note n={n} c={C.paper} y={876}>A sample by Saath.</Note>}
      </g>
    );
  },
};
// ---------- after the workshop
const MOODS = [["happy", "smile", "open"], ["sad", "sad", "down"], ["sleepy", "flat", "closed"], ["excited", "big", "wide"]] as const;
const monday: Scene = {
  id: "monday", bg: "#dcc3e0", steps: ["In December, your teachers became students.", "On Monday, what does a child notice?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1330 : 740, wall = b ? "#bfe0d2" : "#dcc3e0", bx = tall ? 450 : b ? 520 : 800, by = tall ? 640 : 282;
    const sitters: Look[] = [{ wear: "saree", top: C.red, low: C.gold, trim: C.gold, hair: "bun", bindi: true }, { wear: "shirt", top: C.sky, low: C.navy, hair: "short", tash: true, skin: C.skin2 }, { wear: "saree", top: C.grass, low: C.redD, trim: C.gold, hair: "bun", glasses: true, skin: C.skin2 }, { wear: "kurta", top: C.gold, low: C.white, hair: "plait", skin: C.skin3 }];
    const xs = tall ? [150, 360, 570, 780] : [290, 630, 970, 1310];
    const placed = b ? go(bt, 1.6, 0.6) : 0;
    return (
      <g>
        <Fill c={wall} /><rect x={-3000} y={g + (tall ? 60 : 30)} width={8000} height={3000} fill={b ? "#8fbfa9" : "#b795bd"} />
        {b === 0 && <>
          <G x={bx} y={by}><Ink d={box(tall ? -340 : -400, -110, tall ? 680 : 800, 220, 6, 2)} fill={C.leaf} /><Pen d={`M${tall ? -340 : -400} 108H${tall ? 340 : 400}`} c={C.brown} w={12} /><Written k={smooth(t, 0.7, 1.4)} id="sel" x={-390} y={-16} w={780} h={60}><Words x={0} y={-14} size={tall ? 42 : 48} font={HAND} a="middle" c={C.white}>Social and emotional learning</Words></Written>
            <G y={56}>{[-120, -40, 40, 120].map((x, i) => <G key={x} x={x} s={pop(t, 1.9 + i * 0.25)}><circle r={26} fill="none" stroke={C.white} strokeWidth={4} /><Pen d={["M-10 6q10 10 20 0", "M-10 12q10 -10 20 0", "M-9 9h18", "M-11 3q11 18 22 0z"][i]} c={C.white} w={4} /><circle cx={-8} cy={-6} r={3} fill={C.white} /><circle cx={8} cy={-6} r={3} fill={C.white} /></G>)}</G></G>
          {sitters.map((k, i) => <G key={i} x={xs[i]} y={g + (1 - go(t, 0.2 + i * 0.15)) * 500}><G y={tall ? 170 : 130} s={tall ? 1.05 : 1.32}><Grown {...k} back={false} look={[0.7, 0.3, -0.3, -0.7][i]} mouth={i === 1 ? "o" : "smile"} eyes={i === 2 ? "down" : "open"} r={i === 3 ? [[58, -210], [70, -270 + sway(t, 1.6, 6)]] : undefined} /></G>
            <Ink d={box(tall ? -92 : -140, tall ? 0 : -18, tall ? 184 : 280, 26, 5, 1)} fill={C.khaki} /><Ink d={box(tall ? -80 : -124, tall ? 26 : 8, tall ? 160 : 248, tall ? 170 : 112, 4, 1)} fill={C.brown} /><Ink d={cut([[-34, tall ? -16 : -34], [0, tall ? -8 : -26], [34, tall ? -16 : -34], [38, tall ? 6 : -12], [0, tall ? 14 : -4], [-38, tall ? 6 : -12]], 2, 0.4)} fill={C.white} w={2.6} /></G>)}
        </>}
        {b === 1 && <>
          <G x={bx} y={tall ? 700 : 400}><Ink d={box(tall ? -370 : -400, -190, tall ? 740 : 800, tall ? 400 : 330, 8, 2)} fill={C.paper} /><Words x={0} y={-132} size={tall ? 38 : 40} a="middle">Which face are you today?</Words>
            {MOODS.map(([w, m, e], i) => { const x = (tall ? -270 : -290) + i * (tall ? 180 : 193); return <G key={w} x={x} y={-22} s={pop(bt, 0.3 + i * 0.15)}><circle r={62} fill={[C.gold, C.letter, C.mauve, C.rose][i]} stroke={C.ink} strokeWidth={3} /><G s={1.02}><Head hair="bald" hairC="none" skin={[C.gold, C.letter, C.mauve, C.rose][i]} mouth={m} eyes={e} /></G><Words x={0} y={104} size={26} font={HAND} a="middle">{w}</Words></G>; })}
            <G x={(tall ? 90 : 96)} y={mix(tall ? 560 : 300, tall ? 142 : 116, placed)} r={-6}><Ink d={box(-44, -17, 88, 34, 4, 0.8)} fill={C.white} w={2.6} /><Words x={0} y={8} size={24} font={HAND} a="middle" c={C.blue}>Kabir</Words></G></G>
          <G x={tall ? 330 : 1090} y={g + (tall ? 250 : 120)} s={tall ? 1.4 : 1.5}><Child {...son} look={tall ? 0.7 : 0.6} eyes={bt > 2.6 || still(t) ? "open" : "down"} mouth={bt > 3 || still(t) ? "smile" : "flat"} l={placed < 1 ? [[-46, -150], [-66, -196]] : undefined} /></G>
          <G x={tall ? 670 : 1390} y={g + (tall ? 260 : 124)} s={tall ? 1.3 : 1.42}><Grown wear="saree" top={C.red} low={C.gold} trim={C.gold} hair="bun" bindi look={-0.9} mouth="smile" l={[[-60, -196], [-88, -160]]} /></G>
          <G x={tall ? 560 : 1230} y={tall ? 1010 : 236} s={pop(bt, 2.8, 0.5)}><Say w={470} h={tall ? 96 : 96} tail="right"><Words x={0} y={14} size={36} font={HAND} a="middle">“Sleepy? Sit near me.”</Words></Say></G>
        </>}
        {b === 0 ? <Title n={n} lines={["In December, your teachers became students."]} tall={["In December, your", "teachers became", "students."]} a="middle" x={800} y={130} size={62} ts={80} /> : <Title n={n} lines={["On Monday, what does a child notice?"]} tall={["On Monday, what does", "a child notice?"]} a="middle" x={800} y={130} size={68} ts={76} />}
        <Note n={n} a="middle" x={800} y={882} ty={1668}>{b ? "One sample idea. Your teachers choose their own." : "Your workshop post, seen on Instagram on 31 December."}</Note>
      </g>
    );
  },
};
export const partC: Scene[] = [night, monday, count, people, rakhi];
void Horse; void Ball; void Carrot; void Envelope; void Phone; void Plate; void Tick; void blend; void Stamp; void disc; void line; type _ = Pic;
