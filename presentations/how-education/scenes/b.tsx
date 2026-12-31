import type { ReactNode } from "react";
import { C, Card, Draws, Fill, G, Get, It, Note, Pen, Phone, Point, Said, Step, Tick, Title, Touch, Txt, Yes } from "../kit/base";
import { clamp, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Person, SKIN } from "../kit/people";
import type { Now, Scene } from "../kit/types";
import { Flower, Framed, Gate, K, Leaf, Pattern, Play, PostArt, School, Se, Tree } from "./kachnar";

// ---------- 2. walk around
const Swatch = ({ c, k, x, y, name }: { c: string; k: number; x: number; y: number; name: string }) => <G x={x} y={y} s={k}><circle r={50} cy={8} fill="#0a2b2a" opacity={0.12} /><circle r={50} fill={C.white} /><circle r={40} fill={c} /><Txt a="middle" y={86} size={24} c={C.ink}>{name}</Txt></G>;
const Leafy = ({ s = 1 }) => <Leaf l={K.leaf} r="#6cab77" vein="#e3f0e2" s={s} />;
const OpenBook = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><path d="M0 62C-22 40 -58 40 -78 50V-44C-58 -56 -20 -56 0 -34C20 -56 58 -56 78 -44V50C58 40 22 40 0 62Z" fill={C.white} stroke={K.navy} strokeWidth={5} strokeLinejoin="round" /><Pen d="M0 -34V60M-60 -26C-44 -32 -28 -30 -16 -22M-60 -4C-44 -10 -28 -8 -16 0M60 -26C44 -32 28 -30 16 -22M60 -4C44 -10 28 -8 16 0" w={4} c="#b9c6e0" /><Pen d="M0 -34V60" w={5} c={K.navy} /></g>;
const walk: Scene = { id: "walk", bg: "#e6f1f3", steps: ["Say your school is called Kachnar. We walk around with open eyes.", "The gate has your blue. The tree has your pink.", "And the leaf opens like a book."], draw: (n) => {
  const { t, b, bt, tall } = n, y0 = tall ? 1290 : 742, away = b === 2 ? go(bt, 0, 0.7) : 0, k1 = b > 0 ? go(bt, 0.2) : 0;
  const tree: P = tall ? [640, y0] : [1190, y0], gate: P = tall ? [280, y0 + 20] : [610, y0 + 16];
  return <g><Fill c="#e6f1f3" />
    <G o={1 - away}>{!tall && <circle cx={1440} cy={170} r={62} fill="#fff" opacity={0.8} />}
      <path d={`M-2000 ${y0 - 60}Q400 ${y0 - 130} 900 ${y0 - 70}T4000 ${y0 - 90}V4000H-2000Z`} fill="#cfe3d5" />
      <rect x={-2000} y={y0 - 150} width={tall ? 2120 : 2380} height={156} fill="#f3e3cf" /><rect x={-2000} y={y0 - 162} width={tall ? 2120 : 2380} height={16} fill={K.blue} />{tall ? null : <rect x={820} y={y0 - 150} width={2400} height={156} fill="#f3e3cf" />}{tall ? <rect x={440} y={y0 - 150} width={2400} height={156} fill="#f3e3cf" /> : <rect x={820} y={y0 - 162} width={2400} height={16} fill={K.blue} />}{tall && <rect x={440} y={y0 - 162} width={2400} height={16} fill={K.blue} />}
      <G x={tree[0]} y={tree[1] - 4} s={go(t, 0.2, 0.9)}><Tree t={t} s={tall ? 1.35 : 1.42} /></G>
      <G x={gate[0]} y={gate[1]} s={(tall ? 0.88 : 1.1)}><Gate open={smooth(t, 0.8, 1.6) * 0.8} /></G>
      <path d={`M-2000 ${y0}H4000V4000H-2000Z`} fill="#b9d6c3" />
      {[0, 1, 2, 3].map((i) => <G key={i} x={tree[0] - 150 + i * 96} y={y0 + 26 + (i % 2) * 30} r={i * 70} s={0.24}><Flower /></G>)}
    </G>
    {b === 1 && <g>
      <G x={tall ? 200 : 520} y={tall ? y0 - 80 : y0 - 90}><Draws d="M70 0A70 70 0 1 1 69.9 -1" k={k1} length={440} w={8} c={C.white} /></G>
      <G x={tall ? 620 : 1160} y={tall ? y0 - 400 : y0 - 400}><Draws d="M80 0A80 80 0 1 1 79.9 -1" k={go(bt, 0.7)} length={510} w={8} c={C.white} /></G>
      <Swatch c={K.blue} k={pop(bt, 0.7)} x={tall ? 200 : 330} y={tall ? 610 : 420} name="gate blue" /><Swatch c={K.pink} k={pop(bt, 1.2)} x={tall ? 400 : 780} y={tall ? 610 : 350} name="kachnar pink" />
      <Swatch c={K.cream} k={pop(bt, 1.6)} x={tall ? 710 : 1450} y={tall ? 610 : 420} name="wall cream" /></g>}
    {b === 2 && <g>
      {([[Leafy, "a leaf from your tree"], [OpenBook, "a book, open"], [Leaf, "your mark"]] as const).map(([A, w], i) => { const x = tall ? 330 : 360 + i * 440, y = tall ? 660 + i * 330 : 500, z = pop(bt, 0.4 + i * 0.7); return <g key={w}><G x={x} y={y} s={z * (tall ? 1.35 : 1.75)}><A /></G><It x={tall ? 480 : x} y={tall ? y + 16 : 742} a={tall ? "start" : "middle"} size={tall ? 48 : 42} c={i === 2 ? K.navy : C.mid} o={go(bt, 0.6 + i * 0.7)}>{w}</It>{i < 2 && <G x={tall ? 330 : x + 220} y={tall ? y + 165 : 500} o={go(bt, 0.9 + i * 0.7)} r={tall ? 90 : 0}><Pen d="M-34 0H34M16 -16L34 0L16 16" w={6} c={K.rose} /></G>}</g>; })}
    </g>}
    <Step n={n} no={2} name="Your look" /><Title n={n} lines={[["Say your school is called Kachnar.", "*We walk around with open eyes.*"], ["The gate has your blue.", "*The tree has your pink.*"], ["And the leaf *opens like a book.*"]][b]} tall={[["Say your school is", "called Kachnar. *We walk*", "*around with open eyes.*"], ["The gate has your", "blue. *The tree has*", "*your pink.*"], ["And the leaf", "*opens like a book.*"]][b]} y={196} ty={262} size={62} ts={67} />
    <Note n={n} y={862} c={C.deep}>Kachnar School is made up, for this example.</Note>
  </g>;
} };

// ---------- three ways, one choice
const three = (id: string): ReactNode[] => [
  <g key="a"><rect width={340} height={440} rx={18} fill={K.cream} /><rect x={16} y={16} width={308} height={408} rx={8} fill="none" stroke={K.navy} strokeWidth={3} /><rect x={24} y={24} width={292} height={392} rx={5} fill="none" stroke={K.navy} strokeWidth={1.4} /><G x={170} y={116}><circle r={54} fill="none" stroke={K.navy} strokeWidth={3} /><Leaf l={K.navy} r={K.navy} vein={K.cream} s={0.56} stem={false} /></G><Se x={170} y={222} size={34} a="middle">Kachnar School</Se><path d="M110 248H230" stroke={K.navy} strokeWidth={2} /><Se x={170} y={302} size={30} a="middle" lh={1.25}>{["Come and see", "an ordinary", "Tuesday."]}</Se></g>,
  <g key="b"><clipPath id={id + "b"}><rect width={340} height={440} rx={18} /></clipPath><g clipPath={`url(#${id}b)`}><rect width={340} height={440} fill={K.blue} /><Pattern w={340} h={440} id={id + "bp"} c="#fff" o={0.07} /><G x={236} y={318} r={-8}><Leaf l="#ffffff" r={K.rose} vein={K.blue} s={1.32} /></G><Se x={28} y={66} size={42} c="#fff">{["Come and", "see an", "ordinary", "Tuesday."]}</Se><Se x={28} y={410} size={22} c={K.blush}>Kachnar School</Se></g></g>,
  <g key="c"><clipPath id={id + "c"}><rect width={340} height={440} rx={18} /></clipPath><g clipPath={`url(#${id}c)`}><rect width={340} height={440} fill={K.blush} /><circle cx={300} cy={60} r={92} fill={K.pink} /><path d="M-20 460V300L150 460Z" fill={K.leaf} /><rect x={206} y={320} width={90} height={90} fill={K.blue} transform="rotate(14 250 365)" /><circle cx={150} cy={360} r={36} fill="#fff" /><Txt x={28} y={150} size={44} w={800} c={K.navy} lh={1.05}>{["come &", "see a", "tuesday!"]}</Txt></g></g>,
];
const pick: Scene = { id: "pick", bg: C.paper, steps: ["We draw it three ways.", "You choose. Only then do we go on."], draw: (n) => {
  const { t, b, bt, tall } = n, names = ["Quiet and classic", "From your own leaf", "Bright and playful"], k = b ? go(bt, 1, 0.7) : 0;
  const at: P[] = tall ? [[240, 760], [660, 760], [450, 1290]] : [[360, 540], [800, 540], [1240, 540]];
  return <g><Fill c={C.paper} />
    {three("pk").map((d, i) => { const [x, y] = at[i], z = pop(t, 0.4 + i * 0.35), me = i === 1; return <G key={i} x={x} y={y + (me ? 0 : k * 14)} o={me ? 1 : 1 - k * 0.68} s={z * (me ? mix(1, 1.1, k) : mix(1, 0.92, k)) * (tall ? 1 : 1.04)}><Card w={364} h={464} r={28} /><G x={-170} y={-220}>{d}</G><Txt a="middle" y={274} size={26} c={me && b ? C.ink : C.mid}>{names[i]}</Txt></G>; })}
    {b === 1 && <><Touch t={bt} at={0.4} x={at[1][0] + 40} y={at[1][1] + 60} s={1.3} /><G x={at[1][0] + (tall ? 160 : 184)} y={at[1][1] - 236}><Yes k={pop(bt, 1)} s={0.95} /></G></>}
    <Step n={n} no={2} name="Your look" /><Title n={n} lines={[["We draw it *three ways.*"], ["You choose. *Only then do we go on.*"]][b]} tall={[["We draw it", "*three ways.*"], ["You choose. *Only*", "*then do we go on.*"]][b]} y={200} ty={280} />
  </g>;
} };

// ---------- the sheet
const Tile = ({ x, y, w, h, fill, k, children }: { x: number; y: number; w: number; h: number; fill: string; k: number; children?: ReactNode }) => <G x={x + w / 2} y={y + h / 2} s={mix(0.8, 1, k)} o={clamp(k * 1.4)}><G x={-w / 2} y={-h / 2}><rect width={w} height={h} rx={18} fill={fill} />{children}</G></G>;
function Sheet({ n, k }: { n: Now; k: (i: number) => number }) {
  const T = n.tall;
  const m = T ? { mark: [70, 450, 760, 280], col: [70, 750, 370, 300], ab: [460, 750, 370, 300], pat: [70, 1070, 370, 240], pic: [460, 1070, 370, 240], say: [70, 1330, 760, 170] } : { mark: [110, 270, 460, 290], col: [590, 270, 300, 290], ab: [910, 270, 270, 290], pat: [110, 580, 280, 190], pic: [1200, 270, 290, 290], say: [410, 580, 1080, 190] };
  const at = (q: number[]) => ({ x: q[0], y: q[1], w: q[2], h: q[3] });
  return <g>
    <Tile {...at(m.mark)} fill={K.cream} k={k(0)}><School x={T ? 200 : 96} y={T ? 134 : 138} s={T ? 1.7 : 1.3} /></Tile>
    <Tile {...at(m.col)} fill={C.white} k={k(1)}><rect width={m.col[2]} height={m.col[3]} rx={18} fill="none" stroke={C.line} strokeWidth={2} />{[K.blue, K.pink, K.blush, K.cream, K.leaf, K.navy].map((c, i) => <rect key={c} x={20 + (i % 3) * ((m.col[2] - 40) / 3)} y={20 + Math.floor(i / 3) * ((m.col[3] - 40) / 2)} width={(m.col[2] - 40) / 3 - 10} height={(m.col[3] - 40) / 2 - 10} rx={12} fill={c} stroke={c === K.cream ? "#ecd9c0" : "none"} strokeWidth={2} />)}</Tile>
    <Tile {...at(m.ab)} fill={K.blue} k={k(2)}><Se x={28} y={m.ab[3] * 0.52} size={T ? 130 : 112} c="#fff">Aa</Se><Txt x={30} y={m.ab[3] - 36} size={T ? 34 : 28} c={K.blush}>{T ? "Two letterings" : "Two letterings"}</Txt></Tile>
    <Tile {...at(m.pat)} fill={K.blush} k={k(3)}><Pattern w={m.pat[2]} h={m.pat[3]} id="shp" c={K.pink} o={0.5} step={74} /></Tile>
    <Tile {...at(m.pic)} fill={K.leafPale} k={k(4)}><G x={m.pic[2] / 2} y={m.pic[3] - 20} s={T ? 0.62 : 0.66}><Tree s={T ? 0.95 : 1.05} /></G></Tile>
    <Tile {...at(m.say)} fill={K.navy} k={k(5)}><Se x={36} y={T ? 70 : 82} size={T ? 40 : 44} c="#fff">{T ? "We speak like a class teacher." : "We speak like a class teacher at the gate."}</Se><Txt x={38} y={T ? 122 : 136} size={T ? 30 : 29} c={K.rose}>Warm. Clear. Never loud.</Txt></Tile>
  </g>;
}
const sheet: Scene = { id: "sheet", bg: C.pale, steps: ["One sheet. Your look, written down.", "Now everything looks like you."], draw: (n) => {
  const { t, b, bt, tall } = n, y = tall ? 960 : 510, z = (i: number) => pop(bt, 0.2 + i * 0.3);
  return <g><Fill c={b ? K.blush : C.pale} />
    {b === 0 ? <Sheet n={n} k={(i) => go(t, 0.4 + i * 0.28, 0.6)} /> : <g>
      <G x={tall ? 220 : 210} y={tall ? 780 : y + 20} r={-4} s={z(0) * (tall ? 0.98 : 1.06)}><G x={-150} y={-215}><Framed i={0} id="sf0" /></G></G>
      <G x={tall ? 640 : 610} y={tall ? 860 : y + 22} s={z(1) * (tall ? 0.92 : 0.8)}><Phone id="spf" w={360} h={680} bg="#fff"><G x={0} y={-216}><circle r={58} fill={K.cream} stroke={K.blush} strokeWidth={5} /><Leaf s={0.6} /></G><Se a="middle" x={0} y={-118} size={30}>Kachnar School</Se><Txt a="middle" y={-86} size={18} w={500} c={C.mid}>Ask us anything. We answer.</Txt>{Array.from({ length: 9 }, (_, i) => <G key={i} x={-166 + (i % 3) * 111} y={-56 + Math.floor(i / 3) * 140} s={0.366}><PostArt i={[0, 3, 2, 6, 4, 5, 9, 7, 8][i]} id={"spp" + i} /></G>)}</Phone></G>
      <G x={tall ? 240 : 1010} y={tall ? 1310 : y + 20} r={3} s={z(2) * (tall ? 0.94 : 1.06)}><rect x={-134} y={-222} width={268} height={460} rx={26} fill="#0a2b2a" opacity={0.12} /><rect x={-134} y={-232} width={268} height={460} rx={26} fill={K.blue} /><clipPath id="fc"><rect x={-134} y={-232} width={268} height={460} rx={26} /></clipPath><g clipPath="url(#fc)"><G x={0} y={228} s={1.16}><Person hair="bun" wear="saree" top={K.pink} trim={K.blush} skin={SKIN.b} mouth="talk" bindi /></G><G x={-134} y={-232}><Pattern w={268} h={90} id="fcp" c="#fff" o={0.12} /></G></g><Se x={-108} y={-164} size={34} c="#fff">{["Ask a teacher"]}</Se><G x={92} y={186}><Play r={26} /></G></G>
      <G x={tall ? 650 : 1370} y={tall ? 1370 : y + 4} r={-3} s={z(3) * (tall ? 0.9 : 0.94)}><Card w={330} h={330} r={22} fill={K.navy} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; return <G key={i} x={Math.cos(a) * 92} y={Math.sin(a) * 92 - 26} r={i * 45 + 90 + sway(t, 9, 4)} s={0.36}><Leaf l={K.rose} r={K.pink} vein={K.navy} stem={false} /></G>; })}<circle cy={-26} r={30} fill="#ffe7a3" /><Se a="middle" x={0} y={140} size={27} c="#fff">Shubh Deepavali</Se></G>
      {!tall && ["a post", "your profile", "a film", "a festival"].map((w, i) => <It key={w} a="middle" x={[210, 610, 1010, 1370][i]} y={[826, 846, 818, 732][i]} size={36} c={K.navy} o={go(bt, 0.5 + i * 0.3)}>{w}</It>)}
    </g>}
    <Step n={n} no={2} name="Your look" /><Title n={n} c={b ? K.navy : undefined} ic={b ? K.pink : undefined} lines={[["One sheet. *Your look, written down.*"], ["Now everything *looks like you.*"]][b]} tall={[["One sheet. *Your look,*", "*written down.*"], ["Now everything", "*looks like you.*"]][b]} y={198} ty={270} size={66} />
    {b === 0 && <Get n={n} at={2.2} y={828} ty={1580}>Your brand sheet</Get>}
    {b === 1 && tall && <Note n={n} c={K.navy}>Samples by Saath, for a made-up school.</Note>}{b === 1 && !tall && <Note n={n} c={K.navy} a="end" y={866}>Samples by Saath, for a made-up school.</Note>}
  </g>;
} };

// ---------- the voice
const Horn = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`}><path d="M-60 -34L110 -110V110L-60 34Z" fill="#b8c4bf" /><path d="M-60 -34L110 -110V-60L-60 -14Z" fill="#fff" opacity={0.35} /><ellipse cx={112} rx={30} ry={112} fill="#8fa19a" /><ellipse cx={114} rx={18} ry={86} fill={C.dark} /><rect x={-104} y={-32} width={50} height={64} rx={10} fill={C.dark} /></g>;
const voice: Scene = { id: "voice", bg: C.white, steps: ["A look has a voice too.", "The same news. A warmer voice."], draw: (n) => {
  const { t, b, bt, tall } = n, k = b ? go(bt, 0, 0.8) : 0, shake = b ? 0 : sway(t, 0.16, 2.2);
  return <g><Fill c={b ? K.cream : C.white} />
    <G x={tall ? mix(250, 210, k) : mix(420, 300, k)} y={tall ? mix(900, 700, k) : mix(560, 560, k)} s={mix(tall ? 1.25 : 1.45, tall ? 0.7 : 0.85, k)} o={mix(1, 0.4, k)}><G x={shake} r={-8}><Horn s={go(t, 0.1)} /></G></G>
    <G x={tall ? mix(500, 590, k) : mix(1060, 560, k)} y={tall ? mix(1240, 690, k) : mix(520, 430, k)} o={mix(1, 0.4, k)} s={pop(t, 0.6) * mix(1, tall ? 0.56 : 0.5, k)}><Card w={tall ? 700 : 680} h={330} r={10} fill="#f3f3f0" /><Txt a="middle" y={-66} size={62} w={800} c={C.red}>PTM ON SATURDAY</Txt><Txt a="middle" y={14} size={41} w={800} c={C.ink}>ATTENDANCE COMPULSORY.</Txt><Txt a="middle" y={82} size={34} w={700} c={C.ink}>LATECOMERS NOT ALLOWED.</Txt></G>
    {b === 1 && <g><G x={tall ? 260 : 890} y={tall ? 1600 : 900} s={tall ? 1.35 : 1.42} o={go(bt, 0.3)}><Person hair="bun" wear="saree" top={K.blue} trim={K.rose} skin={SKIN.b} bindi mouth="big" /></G>
      <G x={tall ? 480 : 1230} y={tall ? 1010 : 462} s={pop(bt, 0.6) * (tall ? 1.05 : 1)}><rect x={-280} y={-182} width={560} height={380} rx={36} fill="#0a2b2a" opacity={0.08} /><rect x={-280} y={-192} width={560} height={380} rx={36} fill={K.blue} /><path d={tall ? "M-170 184L-90 184L-150 244Z" : "M-200 184L-110 184L-230 236Z"} fill={K.blue} /><Se x={-236} y={-112} size={50} c="#fff" lh={1.2}>{["Saturday, 10 to 12.", "Come and ask us", "anything about", "your child."]}</Se><Txt x={-234} y={138} size={26} c={K.blush}>Late? Come anyway.</Txt></G></g>}
    <Step n={n} no={2} name="Your look" /><Title n={n} lines={[["A look has *a voice* too."], ["The same news. *A warmer voice.*"]][b]} tall={[["A look has", "*a voice* too."], ["The same news.", "*A warmer voice.*"]][b]} y={200} ty={280} />
    <Note n={n}>An example. We learn how your school talks first.</Note>
  </g>;
} };
export const B = { walk, pick, sheet, voice };
void [line, Point, Said, Tick];
