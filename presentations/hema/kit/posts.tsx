import { memo } from "react";
import type { ReactNode } from "react";
import { C, Cut, G, Pen, Words } from "./paper";
import { STILL, blob, box, clamp, cut, disc, go, pop, rays, sway } from "./draw";
import { Book, Crown, Tree, Wheel } from "./things";
import { Adult, Kid } from "./people";
import shapes from "./words.json";

/** A word drawn as shapes. s is its height. */
export function Drawn({ word, x = 0, y = 0, size, c, a = "start" }: { word: "motto" | "malayalam"; x?: number; y?: number; size: number; c: string; a?: "start" | "middle" }) {
  const w = shapes[word], k = size / 1000;
  return <g transform={`translate(${x - (a === "middle" ? (w.w * k) / 2 : 0)} ${y}) scale(${k})`} fill={c}>{w.parts.map((p) => <path key={p.x} d={p.d} transform={`translate(${p.x} 0)`} />)}</g>;
}

// Every post is 300 by 300, drawn from its top left corner.
const sq = box(0, 0, 300, 300, 6, 1.2);
export const BALOO = "Baloo Chettan 2, Plus Jakarta Sans, sans-serif";
export const H = { navy: "#1f3d7a", gold: "#f9b233", red: "#cf3a2b", cloth: "#fff8e6", ink: "#172340" };

// Navy, red and orange follow the look of the school's own page and emblem, seen on 30 December 2026. Match them to the real file when it comes.
// ---------- one uniform: the samples Saath drew for HEMA School
const corner = rays(7, 60, 460, -86, -4, 0.5);
function Uniform({ id, bg, ray, ink = H.ink, children, badge = H.red }: { id: string; bg: string; ray: string; ink?: string; badge?: string; children: ReactNode }) {
  return (
    <g>
      <defs><clipPath id={id}><path d={sq} /></clipPath></defs>
      <path d={sq} fill="#04201f" opacity={0.18} transform="translate(4 6)" />
      <g clipPath={`url(#${id})`}>
        <rect width={302} height={302} fill={bg} />
        <G x={0} y={270}>{corner.map((d, i) => <path key={i} d={d} fill={ray} />)}</G>
        {children}
        <rect x={-2} y={262} width={304} height={40} fill={H.cloth} /><rect x={-2} y={262} width={304} height={5} fill={H.gold} /><rect x={-2} y={270} width={304} height={2} fill={H.gold} />
        <G x={22} y={285} s={0.115}><Wheel c={badge} inner={H.cloth} sh={0} /></G>
        <Words x={40} y={291} size={16.5} font={BALOO} c={H.ink}>HEMA SCHOOL, BHOPAL</Words>
      </g>
    </g>
  );
}
const T = ({ x = 20, y, size = 40, c = H.ink, children, a, lh = 0.92 }: { x?: number; y: number; size?: number; c?: string; a?: "start" | "middle" | "end"; lh?: number; children: string | string[] }) => <Words x={x} y={y} size={size} c={c} font={BALOO} a={a} lh={lh}>{children}</Words>;
const petals = (n: number, r: number, l: number, w: number) => Array.from({ length: n }, (_, i) => ({ a: (i / n) * 360, d: blob([[0, -r], [w, -r - l * 0.5], [0, -r - l], [-w, -r - l * 0.5]], 0.6) }));
const flower = [petals(18, 74, 30, 13), petals(14, 50, 28, 12), petals(10, 24, 28, 11), petals(7, 4, 22, 9)];

/** The weekly series: a ribbon that says what kind of post this is. Pieces of the drawing move when t is given. */
const Ribbon = ({ c, ink }: { c: string; ink: string }) => <><path d={cut([[-6, 18], [150, 18], [140, 33], [150, 48], [-6, 48]], 2, 0.6)} fill={c} /><Words x={18} y={40} size={19} font={BALOO} c={ink}>TRY TONIGHT</Words></>;
const block = box(-19, -38, 38, 38, 4, 0.8);
/** loops every `every` seconds; holds the finished picture when still */
const loop = (t: number, every: number, end: number) => (t >= STILL ? end : t % every);
const Balloon = ({ x, y, w, h, children, size = 21, tip = -1, s = 1 }: { x: number; y: number; w: number; h: number; children: string | string[]; size?: number; tip?: number; s?: number }) => <G x={x} y={y} s={s}><path d={cut([[tip * w * 0.2 - 9, h / 2 - 6], [tip * w * 0.2 + 11, h / 2 - 6], [tip * w * 0.2 + tip * 8, h / 2 + 18]], 2, 0.4)} fill="#fff" /><path d={cut([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 14, 1)} fill="#fff" /><Words x={0} y={(Array.isArray(children) && children.length > 1 ? -4 : 7)} size={size} a="middle" font={BALOO} c={H.ink} lh={1}>{children}</Words></G>;

export const samples: { name: string; draw: (id: string, t?: number) => ReactNode }[] = [
  { name: "since", draw: (id) => <Uniform id={id} bg={H.gold} ray="#ffc65e"><G x={222} y={196} s={0.9}><Wheel c={H.navy} inner={H.gold} /></G><T y={74} size={74}>1973</T><T y={106} size={24}>{["Built by people", "from BHEL."]}</T></Uniform> },
  { name: "ratio", draw: (id) => <Uniform id={id} bg={H.navy} ray="#2a4b8f" ink={H.cloth}><T y={56} c={H.cloth} size={32}>{["1 teacher for", "every 21 students."]}</T>
      {Array.from({ length: 21 }, (_, i) => <circle key={i} cx={124 + (i % 7) * 24} cy={150 + Math.floor(i / 7) * 32} r={9} fill={i % 4 === 1 ? H.cloth : H.gold} />)}<G x={62} y={330} s={0.62}><Adult top={H.red} low={H.gold} trim={H.gold} bindi mouth="smile" /></G></Uniform> },
  { name: "morning", draw: (id) => <Uniform id={id} bg="#ffe9b0" ray="#ffdc85"><circle cx={226} cy={150} r={56} fill={H.gold} /><path d={cut([[-10, 190], [120, 172], [320, 196], [320, 300], [-10, 300]], 4)} fill={H.navy} /><G x={206} y={262} s={0.52}><Kid top={H.cloth} low={H.navy} hair="plaits" back bag={H.red} tie={H.gold} /></G><G x={256} y={264} s={0.46}><Kid top={H.cloth} low={H.navy} hair="crop" back bag={H.navy} /></G><T y={58} size={38}>{["Monday,", "before the bell."]}</T></Uniform> },
  { name: "emblem", draw: (id) => <Uniform id={id} bg={H.red} ray="#dc4c3c"><G x={212} y={196} s={0.6}><Crown /></G><T y={52} c={H.cloth} size={36}>{["Who lives", "on our", "emblem?"]}</T></Uniform> },
  { name: "malayalam", draw: (id) => <Uniform id={id} bg={H.cloth} ray="#ffeec0"><Drawn word="malayalam" x={150} y={122} a="middle" size={58} c={H.navy} /><T x={150} y={184} a="middle" size={33}>{["A new language", "comes to class."]}</T></Uniform> },
  { name: "hands", draw: (id) => <Uniform id={id} bg={H.gold} ray="#ffc65e"><g strokeLinecap="round" fill="none"><path d="M-20 60L128 150" stroke={H.red} strokeWidth={64} /><path d="M112 140L150 164" stroke={C.skin1} strokeWidth={46} /><path d="M320 240L214 190" stroke={H.cloth} strokeWidth={42} /><path d="M218 192L176 172" stroke={C.skin2} strokeWidth={30} /></g><path d={disc(158, 168, 28, 24)} fill={C.skin1} /><path d={disc(172, 170, 17, 14)} fill={C.skin2} /><Pen d="M140 180q14 12 32 6M146 188q12 8 24 2" c="#7e4a2c" w={3} /><T x={282} y={54} a="end" size={40}>{["Day one."]}</T><T x={20} y={226} size={27}>{["We hold", "the hand first."]}</T></Uniform> },
  { name: "result", draw: (id) => <Uniform id={id} bg={H.navy} ray="#2a4b8f"><T y={88} c={H.gold} size={84}>95</T><T y={120} c={H.cloth} size={25}>{["students in Class X, 2026.", "All of them passed."]}</T><G x={222} y={236} s={0.42}><Book ray={H.gold} coverC={H.red} /></G></Uniform> },
  { name: "onam", draw: (id) => <Uniform id={id} bg={H.cloth} ray="#ffeec0"><G x={150} y={158}>{flower.map((ring, k) => ring.map((p) => <G key={k + "-" + p.a} r={p.a}><path d={p.d} fill={[H.red, H.gold, "#2f7d4a", H.red][k]} /></G>))}<circle r={9} fill={H.gold} /></G><T x={150} y={42} a="middle" size={35}>Onam, at HEMA</T></Uniform> },
  { name: "bus", draw: (id) => <Uniform id={id} bg="#cfe1f5" ray="#dfecfa"><path d={cut([[-10, 226], [310, 220], [310, 300], [-10, 300]], 2)} fill="#5c6679" /><Cut d={cut([[64, 128], [262, 128], [276, 178], [276, 228], [64, 228]], 14)} fill={H.gold} />{[80, 124, 168, 212].map((x) => <path key={x} d={box(x, 142, 34, 34, 4, 0.6)} fill={C.ink} />)}<path d={box(64, 192, 212, 8, 1, 0.4)} fill={H.red} />{[108, 234].map((x) => <g key={x}><circle cx={x} cy={230} r={18} fill={C.ink} /><circle cx={x} cy={230} r={7} fill={H.cloth} /></g>)}<T y={48} size={34}>{["Does the bus", "come to you?"]}</T></Uniform> },
  { name: "do", draw: (id, t = STILL) => { const q = loop(t, 6, 5), on = q > 2.2, step = q > 2.2 && t < STILL ? Math.sin(q * 6) : 0.5; return <Uniform id={id} bg={H.red} ray="#dc4c3c"><Ribbon c={H.gold} ink={H.ink} />
      <T y={88} c={H.cloth} size={34}>“Don’t run!”</T><path d={cut([[16, 76], [16 + 178 * go(q, 0.7, 0.5), 74], [16 + 178 * go(q, 0.7, 0.5), 79], [16, 81]], 2, 0)} fill={H.gold} opacity={q > 0.7 ? 1 : 0} />
      <G o={go(q, 1.9, 0.4)}><T y={134} c={H.gold} size={44}>{["“Walk,", "please.”"]}</T></G>
      <G x={on ? 236 : 226} y={262} s={0.72} r={on ? 0 : 9}><Kid top={H.cloth} low={H.navy} hair="crop" skin={C.skin2} tie={H.gold} walk={on ? step * 0.7 : t < STILL ? Math.sin(q * 13) : 1} look={-1} mouth={on ? "smile" : "big"} /></G></Uniform>; } },
  { name: "wait", draw: (id, t = STILL) => { const q = loop(t, 6, 5.5), up = go(q, 3.7, 0.4); return <Uniform id={id} bg={H.navy} ray="#2a4b8f"><Ribbon c={H.gold} ink={H.ink} />
      <T y={92} c={H.cloth} size={36}>{["Ask. Then", "count to 3."]}</T>
      {[1, 2, 3].map((k) => { const lit = q > k * 0.95 - 0.1; return <G key={k} x={14 + k * 42} y={196} s={lit ? 1.12 : 1}><circle r={18} fill={lit ? H.gold : "#152c5c"} /><Words x={0} y={8} size={24} a="middle" font={BALOO} c={lit ? H.ink : "#7f9bd0"}>{String(k)}</Words></G>; })}
      <G x={240} y={272} s={0.68}><Kid top={H.cloth} low={H.red} hair="plaits" tie={H.red} mouth={up > 0.5 ? "big" : "flat"} eyes="open" r={[[40, -120 - up * 46], [36 + up * 10, -78 - up * 130]]} /></G></Uniform>; } },
  { name: "feeling", draw: (id, t = STILL) => { const q = loop(t, 6, 5), fall = go(q, 0.3, 0.6), said = pop(q, 1.7, 0.5); return <Uniform id={id} bg="#cfe1f5" ray="#dfecfa"><Ribbon c={H.red} ink={H.cloth} />
      <T y={92} size={34}>{["Name", "the feeling."]}</T>
      <G x={238} y={268} s={0.7}><Kid top={H.gold} low={H.navy} hair="bob" wear="uniform" tie={H.red} skin={C.skin3} mouth={q > 3 ? "flat" : "sad"} eyes={q > 3 ? "open" : "down"} look={-1} /></G>
      {[[40, H.red, 262, -8], [84, H.gold, 262, 12], [128, H.navy, 262, -4]].map(([x, c, y, rr], i) => <G key={i} x={(x as number) + (1 - fall) * (84 - (x as number))} y={(y as number) - (1 - fall) * i * 38} r={fall * (rr as number)}><path d={block} fill={c as string} /></G>)}
      <Balloon x={92} y={172} w={156} h={56} s={said} size={19}>{["“Your tower fell.", "You’re upset.”"]}</Balloon></Uniform>; } },
  { name: "effort", draw: (id, t = STILL) => { const q = loop(t, 6, 5), k = (i: number) => pop(q, 0.2 + i * 0.4, 0.4), said = pop(q, 2.2, 0.5); return <Uniform id={id} bg={H.gold} ray="#ffc65e"><Ribbon c={H.navy} ink={H.cloth} />
      <T y={92} size={34}>{["Praise", "the trying."]}</T>
      <G x={232} y={266} s={0.74}><Kid top={H.cloth} low={H.navy} hair="crop" tie={H.red} skin={C.skin1} mouth="big" look={-1} l={[[-42, -124], [-62, -150]]} /></G>
      {[H.red, H.navy, H.cloth, H.red].map((c, i) => <G key={i} x={160 + (i % 2) * 4} y={262 - i * 30} s={k(i) * 0.82}><path d={block} fill={c} /></G>)}
      <Balloon x={74} y={178} w={122} h={56} s={said} size={21}>{["“You kept", "trying.”"]}</Balloon></Uniform>; } },
  { name: "diwali", draw: (id, t = STILL) => { const q = loop(t, 6, 5); return <Uniform id={id} bg="#172340" ray="#1f2d55" ink={H.cloth}>
      {[[244, 58, H.gold, 0], [186, 40, H.red, 0.5]].map(([x, y, c, d], i) => { const b = clamp((q - (d as number)) / 1.1); return <g key={i} opacity={t >= STILL ? 1 : 1 - Math.max(0, b - 0.7) * 2}>{Array.from({ length: 10 }, (_, z) => { const a = (z / 10) * Math.PI * 2, r0 = 10 + b * 6, r1 = 12 + b * (i ? 18 : 28); return <path key={z} d={`M${(x as number) + Math.cos(a) * r0} ${(y as number) + Math.sin(a) * r0}L${(x as number) + Math.cos(a) * r1} ${(y as number) + Math.sin(a) * r1}`} stroke={c as string} strokeWidth={4} strokeLinecap="round" />; })}</g>; })}
      <T y={58} c={H.cloth} size={36}>{["Loud", "tonight?"]}</T><T y={128} c={H.gold} size={29}>{["Tell her", "before", "the noise."]}</T>
      <G x={190} y={330} s={0.66}><Adult top={H.red} low={H.gold} trim={H.gold} bindi look={1} r={[[58, -196], [66, -176]]} /></G><G x={252} y={272} s={0.66}><Kid top={H.gold} low={H.navy} hair="plaits" wear="frock" skin={C.skin2} eyes="closed" mouth="smile" l={[[-46, -150], [-34, -186]]} r={[[46, -150], [34, -186]]} /></G></Uniform>; } },
];
export const Sample = memo(function Sample({ i, id }: { i: number; id: string }) { return <>{samples[i].draw(id)}</>; });

// ---------- no uniform: the kind of post any school could put up. Drawn by us, copied from no one.
function Plain({ id, bg, bg2, children, bar = "#333" }: { id: string; bg: string; bg2: string; bar?: string; children: ReactNode }) {
  return (
    <g>
      <defs><clipPath id={id}><path d={sq} /></clipPath><linearGradient id={id + "g"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={bg} /><stop offset="1" stopColor={bg2} /></linearGradient></defs>
      <path d={sq} fill="#04201f" opacity={0.18} transform="translate(4 6)" />
      <g clipPath={`url(#${id})`}><rect width={302} height={302} fill={`url(#${id}g)`} />{children}<rect y={256} width={302} height={46} fill={bar} /><Words x={151} y={286} size={19} a="middle" w={700}>Any School, Any City</Words></g>
    </g>
  );
}
const star = (n: number, r: number, k = 0.45) => cut(Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? r * k : r; return [Math.cos(a) * q, Math.sin(a) * q] as [number, number]; }), 1, 0);
const S5 = star(5, 22), BURST = star(16, 122, 0.82);
const Dia = () => <g><path d={blob([[0, -44], [13, -18], [0, -2], [-13, -18]])} fill="#ffd34d" /><path d={blob([[-52, 0], [52, 0], [30, 30], [-30, 30]])} fill="#c65b1e" /></g>;
export const plain: ((id: string) => ReactNode)[] = [
  (id) => <Plain id={id} bg="#4b1d87" bg2="#d2307d" bar="#2b0f52"><Words x={151} y={92} size={58} a="middle" font="Lobster" w={400} c="#ffe27a">{["Happy", "Diwali"]}</Words><G x={151} y={222}><Dia /></G><G x={50} y={222} s={0.6}><Dia /></G><G x={252} y={222} s={0.6}><Dia /></G></Plain>,
  (id) => <Plain id={id} bg="#ffef3e" bg2="#ff9d00" bar="#c40000"><G x={151} y={130}><path d={BURST} fill="#e00000" /></G><Words x={151} y={122} size={46} a="middle" font="Anton" w={400} lh={1.12}>{["ADMISSION", "OPEN!!"]}</Words></Plain>,
  (id) => <Plain id={id} bg="#0d1b6b" bg2="#2196f3" bar="#081044">{[[40, 42], [262, 42], [50, 206], [252, 206]].map(([x, y], i) => <G key={i} x={x} y={y}><path d={S5} fill="#ffd54f" /></G>)}<Words x={151} y={94} size={40} a="middle" font="Lobster" w={400}>Congratulations</Words><circle cx={151} cy={176} r={58} fill="#fff" /><circle cx={151} cy={160} r={20} fill="#b9c3d6" /><path d="M112 216q39 -58 78 0z" fill="#b9c3d6" /></Plain>,
  (id) => <Plain id={id} bg="#00c9a7" bg2="#845ec2" bar="#4b2a7b"><Words x={151} y={70} size={42} a="middle" font="Lobster" w={400} lh={1.05}>{["Happy", "Teachers’ Day"]}</Words><G x={151} y={196}><path d={blob([[-44, -10], [-26, -40], [0, -32], [26, -40], [44, -10], [30, 38], [0, 46], [-30, 38]])} fill="#ff1744" /><path d="M0 -32q4 -20 16 -26" stroke="#5d4037" strokeWidth={6} fill="none" /></G></Plain>,
  (id) => <Plain id={id} bg="#ff8a65" bg2="#7b1fa2" bar="#3d0f52"><circle cx={151} cy={190} r={60} fill="#ffe082" /><Words x={151} y={76} size={30} a="middle" font="Instrument Serif" w={400}>{["“Education is the key", "to success.”"]}</Words></Plain>,
  (id) => <Plain id={id} bg="#80deea" bg2="#f48fb1" bar="#ad1457">{[[56, 70, "#e53935"], [112, 46, "#fdd835"], [194, 50, "#43a047"], [246, 76, "#1e88e5"]].map(([x, y, c], i) => <g key={i}><path d={`M${x} ${+y + 26}q8 30 -2 60`} stroke="#fff" strokeWidth={2} fill="none" /><ellipse cx={x as number} cy={y as number} rx={22} ry={28} fill={c as string} /></g>)}<Words x={151} y={176} size={38} a="middle" font="Lobster" w={400} c="#5d1049">{["Happy", "Children’s Day"]}</Words></Plain>,
  (id) => <Plain id={id} bg="#0b0b0b" bg2="#434343" bar="#b8860b"><Words x={151} y={104} size={48} a="middle" font="Anton" w={400} c="#ffd700" lh={1.2}>{["BEST SCHOOL", "IN THE CITY"]}</Words><G x={151} y={214} s={1.3}><path d={S5} fill="#ffd700" /></G></Plain>,
  (id) => <Plain id={id} bg="#e8f5e9" bg2="#a5d6a7" bar="#1b5e20"><G x={151} y={250} s={0.8}><Tree c="#43a047" c2="#81c784" /></G><Words x={151} y={42} size={24} a="middle" c="#1b5e20" w={800}>World Environment Day</Words></Plain>,
  (id) => <Plain id={id} bg="#fff176" bg2="#4dd0e1" bar="#006064"><Words x={151} y={110} size={66} a="middle" font="Lobster" w={400} c="#d81b60">{["Good", "Morning!"]}</Words><circle cx={244} cy={54} r={28} fill="#ff7043" /></Plain>,
];
export const PlainPost = memo(function PlainPost({ i, id }: { i: number; id: string }) { return <>{plain[i](id)}</>; });
