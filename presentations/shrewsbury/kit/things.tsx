import { memo } from "react";
import type { ReactNode } from "react";
import { C, Cross, Felt, G, Pen, Rope, Thread, Words, SANS, HAND, SERIF } from "./thread";
import { blob, box, cut, disc, line, mix, pop, sway } from "./draw";
import type { P } from "./draw";

/** Soft light. Give each one its own id. */
export const Glow = ({ id, r, c = "#ffdf8f", o = 1 }: { id: string; r: number; c?: string; o?: number }) => <g opacity={o}><defs><radialGradient id={"g-" + id}><stop offset="0" stopColor={c} stopOpacity={0.62} /><stop offset="0.45" stopColor={c} stopOpacity={0.24} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle r={r} fill={`url(#g-${id})`} /></g>;

/** A woven name label. k: how much of the name is sewn. */
const tapes = new Map<number, string>();
export const Label = ({ name, w = 260, k = 1, s = 6, ends = 1, c = C.white }: { name: string; w?: number; k?: number; s?: number; ends?: number; c?: string }) => {
  const h = s * 7 + s * 5; let d = tapes.get(w * 1000 + h); if (!d) tapes.set(w * 1000 + h, (d = cut([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 3, s * 0.12)));
  return <><Felt d={d} c={c} h="sh" e={null} sh={s * 0.7} /><Pen d={`M${-w / 2 + s} ${-h / 2 + s * 0.9}H${w / 2 - s}M${-w / 2 + s} ${h / 2 - s * 0.9}H${w / 2 - s}`} c={C.gold2} w={s * 0.28} o={0.6} /><Cross text={name} x={0} y={-s * 3.4} s={s} c={C.night} k={k} />{ends > 0 && [-1, 1].map((e) => <Pen key={e} d={[-0.34, 0, 0.34].map((v) => `M${e * (w / 2 - s * 1.4)} ${v * h}l${e * s * 2.8} ${s * 0.5}`).join("")} c={C.gold} w={s * 0.55} o={ends} />)}</>;
};

const S = {
  shirt: cut([[-40, -96], [-104, -66], [-88, -18], [-62, -28], [-62, 92], [62, 92], [62, -28], [88, -18], [104, -66], [40, -96], [0, -74]], 7), collar: cut([[-40, -98], [0, -72], [40, -98], [46, -74], [14, -50], [0, -66], [-14, -50], [-46, -74]], 3, 0.6),
  sock: blob([[-20, -70], [20, -70], [20, -4], [58, 22], [54, 48], [16, 48], [-18, 24]], 0.8), cap: blob([[-62, 10], [-54, -34], [-10, -56], [36, -42], [54, 4], [104, 18], [94, 30], [40, 24], [-20, 20]], 0.8), brolly: blob([[-100, 10], [-70, -56], [0, -84], [70, -56], [100, 10], [66, -4], [34, 12], [0, -4], [-34, 12], [-66, -4]], 0.6),
  trunkB: cut([[-250, -10], [250, -10], [236, 122], [-236, 122]], 16), trunkIn: cut([[-228, -26], [228, -26], [236, 20], [-236, 20]], 8), lid: cut([[-238, -170], [238, -170], [250, -14], [-250, -14]], 16), lidIn: cut([[-214, -150], [214, -150], [224, -30], [-224, -30]], 10),
  fold: box(-92, -16, 184, 34, 12), towel: box(-80, -14, 160, 30, 12),
};
export const Shirt = memo(({ c = C.white }: { c?: string }) => <><Felt d={S.shirt} c={c} e={C.sky} h="sv" /><Felt d={S.collar} c={c} e={C.sky} sh={2} h="" w={2.4} /><Pen d="M0 -60V88" c={C.sky} w={2.4} />{[-34, -4, 26, 56].map((y) => <circle key={y} cx={0} cy={y} r={3.6} fill={C.blue} />)}</>);
export const Socks = memo(() => <><G x={-16} y={-8} r={-6}><Felt d={S.sock} c="#7a7f94" h="sh" /></G><G x={12} y={6} r={4}><Felt d={S.sock} c="#8d92a6" h="sh" /><Pen d="M-16 -58H16M-16 -46H16" c={C.gold} w={4} /></G></>);
export const Cap = memo(() => <><Felt d={S.cap} c={C.blue} /><Pen d="M-4 -54Q-20 -20 -18 18M-4 -54Q30 -30 52 4" c={C.pale} w={2.4} o={0.6} /></>);
export const Brolly = memo(() => <><Rope d="M0 -92V96Q0 118 18 116Q30 112 26 98" c={C.bark} w={8} /><Felt d={S.brolly} c={C.madder} /><Pen d="M0 -84Q-40 -50 -34 12M0 -84Q40 -50 34 12" c={C.white} w={2.4} o={0.55} /></>);
/** An open suitcase. in: clothes already folded inside. */
export const Trunk = memo(({ children }: { children?: ReactNode }) => <><Felt d={S.lid} c={C.bark} h="sh" /><Felt d={S.lidIn} c={C.rose} h="sb" sh={0} />{[-150, -50, 50, 150].map((x) => <Pen key={x} d={`M${x} -146V-34`} c={C.white} w={2.4} o={0.4} />)}<path d={S.trunkIn} fill="#4d3018" />{children}<Felt d={S.trunkB} c={C.bark} h="sh" /><Rope d="M-140 -6V118M140 -6V118" c={C.gold2} w={14} /><Felt d={box(-34, 26, 68, 34, 8, 1)} c={C.gold2} sh={3} h="" /></>);
export const Fold = memo(({ c, w = 1 }: { c: string; w?: number }) => <G sx={w}><Felt d={S.fold} c={c} h="sh" sh={3} w={2.6} /></G>);

// ---------- places
const B = {
  hall: cut([[-330, 0], [-330, -170], [330, -170], [330, 0]], 6), roof: cut([[-350, -166], [-322, -206], [322, -206], [350, -166]], 6), tower: cut([[-44, 0], [-44, -330], [44, -330], [44, 0]], 5), spire: cut([[-54, -326], [0, -426], [54, -326]], 5), door: cut([[-26, 0], [-26, -66], [0, -90], [26, -66], [26, 0]], 8, 0.6), win: cut([[-17, -30], [-17, 20], [17, 20], [17, -30], [0, -46]], 7, 0.5),
  house: cut([[-170, 0], [-170, -250], [170, -250], [170, 0]], 6), slab: box(-190, -272, 380, 28, 5), balc: box(-118, -150, 236, 12, 4), hdoor: box(-38, -112, 76, 112, 5),
};
/** The school as a sewn picture: brick, windows and a clock tower. Not a portrait of any real building. */
export const Hall = memo(function Hall({ lit = 0, night }: { lit?: number; night?: boolean }) {
  const brick = night ? "#6b3530" : "#b4533f";
  return <><Felt d={B.hall} c={brick} h="sh" /><Felt d={B.roof} c={night ? "#26366c" : C.indigo} sh={3} /><Felt d={B.tower} c={night ? "#7a3f37" : "#c4634d"} h="sh" /><Felt d={B.spire} c={night ? "#26366c" : C.indigo} /><circle cx={0} cy={-276} r={27} fill={C.white} /><circle cx={0} cy={-276} r={27} fill="none" stroke={C.gold} strokeWidth={5} /><Pen d="M0 -276V-294M0 -276L12 -268" w={4} />
    {[-280, -216, -152, -88, 88, 152, 216, 280].map((x, i) => <G key={x} x={x} y={-78}><Felt d={B.win} c={i === lit - 1 ? "#ffe39a" : night ? "#1c2a5c" : C.pale} h="" sh={0} w={2.6} /></G>)}<G><Felt d={B.door} c={C.linen} sh={0} /></G><G y={-190}><Felt d={B.win} c={night ? "#1c2a5c" : C.pale} h="" sh={0} w={2.6} /></G></>;
});
export const Home = memo(function Home({ lit = 0, night = true }: { lit?: number; night?: boolean }) {
  return <><Felt d={B.house} c={night ? "#8a5a78" : C.rose} h="sv" /><Felt d={B.slab} c={night ? "#5d3a58" : C.madder} sh={3} /><Felt d={box(-112, -232, 86, 78, 5)} c={lit > 0.5 ? "#ffe39a" : "#1c2a5c"} h="" sh={0} /><Felt d={box(26, -232, 86, 78, 5)} c="#1c2a5c" h="" sh={0} /><Pen d="M-69 -230V-156M69 -230V-156" c={night ? "#8a5a78" : C.rose} w={5} /><Felt d={B.balc} c={C.linen} sh={3} />{Array.from({ length: 9 }, (_, i) => <Pen key={i} d={`M${-104 + i * 26} -138V-104`} c={C.linen} w={4} />)}<Pen d="M-116 -104H116" c={C.linen} w={4} /><Felt d={B.hdoor} c={C.bark} sh={0} /><circle cx={24} cy={-54} r={4} fill={C.gold} /></>;
});
const crown = blob([[-90, -120], [-104, -180], [-60, -236], [0, -256], [66, -238], [106, -180], [92, -118], [40, -96], [-40, -96]], 5), crown2 = blob([[-50, -150], [-40, -204], [10, -226], [48, -196], [46, -150], [0, -136]], 4);
export const Tree = memo(({ c = C.leaf, c2 = C.leaf2 }: { c?: string; c2?: string }) => <><Rope d="M0 0V-120M0 -70Q22 -90 34 -120" c={C.bark} w={18} /><Felt d={crown} c={c} /><Felt d={crown2} c={c2} h="sb" sh={2} /></>);
const palm = [-160, -128, -90, -52, -18].map((a) => { const r = (a * Math.PI) / 180, x = Math.cos(r), y = Math.sin(r); return cut([[0, 0], [x * 60 - y * 13, y * 60 + x * 13 - 14], [x * 124, y * 124 + 26], [x * 60 + y * 13, y * 60 - x * 13 - 14]], 8, 1); });
export const Palm = memo(() => <><Rope d="M0 0Q10 -120 -4 -210" c={C.bark} w={15} /><G x={-4} y={-212}>{palm.map((d, i) => <Felt key={i} d={d} c={i % 2 ? C.leaf : C.leaf2} sh={3} />)}</G></>);
const car = blob([[-230, 0], [-238, -46], [-218, -78], [-140, -92], [-84, -150], [66, -156], [132, -96], [214, -78], [236, -44], [230, 0]], 1.4), glassB = cut([[-116, -92], [-72, -138], [-8, -140], [-8, -92]], 7, 0.8), glassF = cut([[8, -92], [8, -140], [58, -140], [106, -92]], 7, 0.8);
/** A car driving right. */
export const Car = ({ t, back, front }: { t: number; back?: ReactNode; front?: ReactNode }) => <><path d={disc(0, 6, 236, 14)} fill="#080d22" opacity={0.25} /><Felt d={car} c={C.linen} h="sh" /><path d={glassB} fill="#24356f" /><path d={glassF} fill="#24356f" /><defs><clipPath id="cgb"><path d={glassB} /></clipPath><clipPath id="cgf"><path d={glassF} /></clipPath></defs><g clipPath="url(#cgb)">{back}</g><g clipPath="url(#cgf)">{front}</g><Pen d="M0 -140V-6M-228 -44H-198M206 -46H230" c={C.gold2} w={5} /><Pen d="M-60 -72h26M54 -72h26" c={C.ink} w={5} />{[-142, 142].map((x) => <G key={x} x={x} y={-4} r={t * 160}><circle r={40} fill={C.ink} /><circle r={22} fill={C.linen2} /><Pen d="M-18 0H18M0 -18V18" w={4} /></G>)}</>;

// ---------- the phone
const body = (w: number, h: number) => box(-w / 2, -h / 2, w, h, 34, 0.8);
export const Phone = ({ w = 330, h = 660, bg = C.linen, id, children }: { w?: number; h?: number; bg?: string; id: string; children?: ReactNode }) => <><Felt d={body(w, h)} c={C.ink} h="" sh={12} e={C.gold} w={3.4} /><defs><clipPath id={"ph" + id}><rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={22} /></clipPath></defs><g clipPath={`url(#ph${id})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#weave)" />{children}</g></>;
export const Play = memo(({ r = 40 }: { r?: number }) => <><circle r={r} fill={C.night} fillOpacity={0.8} /><circle r={r} fill="none" stroke={C.gold} strokeWidth={r * 0.09} strokeDasharray={`${r * 0.26} ${r * 0.2}`} strokeLinecap="round" /><path d={cut([[-r * 0.3, -r * 0.42], [r * 0.46, 0], [-r * 0.3, r * 0.42]], 5, 0.4)} fill={C.white} /></>);
const talk = new Map<string, string>();
/** Words said aloud, on a patch of cloth. */
export const Say = ({ w, h, tail = "down", c = C.white, children }: { w: number; h: number; tail?: "down" | "left" | "right" | "none"; c?: string; children?: ReactNode }) => {
  const key = [w, h, tail].join(); let d = talk.get(key);
  if (!d) { const x = w / 2, y = h / 2, p: P[] = tail === "none" ? [[-x, -y], [x, -y], [x, y], [-x, y]] : [[-x, -y], [x, -y], [x, y], ...((tail === "right" ? [[x * 0.62, y], [x * 0.7, y + 40], [x * 0.34, y]] : tail === "left" ? [[-x * 0.34, y], [-x * 0.7, y + 40], [-x * 0.62, y]] : [[20, y], [0, y + 38], [-24, y]]) as P[]), [-x, y]]; talk.set(key, (d = cut(p, 18, 1.4))); }
  return <><Felt d={d} c={c} h="sh" e={C.gold2} w={2.8} sh={7} />{children}</>;
};

// ---------- the nest, sewn from straw
const straw = Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, y = -8 + (i % 7) * 14, w = 150 - Math.abs(y - 22) * 0.9 - (i % 3) * 14, dx = Math.sin(a) * 16; return { d: line([[-w + dx, y - 18 + Math.cos(a) * 8], [-w * 0.4 + dx, y + 14], [w * 0.35, y + 16 + Math.sin(a * 1.7) * 5], [w + dx * 0.5, y - 16 + Math.sin(a) * 10]]), c: [C.straw, "#d1a463", "#97703a", "#e0bb7c"][i % 4] }; });
const loose = [[-150, -10, -196, -34], [146, -14, 190, -40], [-120, 60, -170, 84], [124, 58, 168, 80], [-60, 92, -86, 118], [70, 92, 100, 114]].map(([a, b, c, d]) => `M${a} ${b}Q${(a + c) / 2} ${b - 14} ${c} ${d}`).join("");
/** Light parts of a nest. Straw laid row on row. fill: what sits inside. */
export const Nest = memo(({ children }: { children?: ReactNode }) => <><path d={disc(0, 104, 150, 16)} fill="#080d22" opacity={0.22} /><path d={disc(0, -14, 146, 38)} fill="#5e4320" /><path d={disc(0, -10, 128, 27)} fill="#42300f" />{children}<path d={blob([[-150, -14], [-138, 40], [-88, 92], [0, 106], [88, 92], [138, 40], [150, -14], [80, 14], [0, 22], [-80, 14]])} fill="#8a6430" />{straw.map((s, i) => <g key={i} fill="none" strokeLinecap="round"><path d={s.d} stroke={s.c} strokeWidth={7} /><path d={s.d} stroke="#fff" strokeOpacity={0.22} strokeWidth={2} strokeDasharray="13 9" /></g>)}<Pen d={loose} c="#d1a463" w={5} /></>);
const petal = blob([[0, 0], [-15, -16], [-12, -38], [0, -46], [12, -38], [15, -16]], 0.6), leafD = blob([[0, 0], [-16, -22], [-10, -54], [0, -70], [10, -54], [16, -22]], 0.6);
export const Flower = memo(({ c = C.madder, mid = C.gold, n = 6 }: { c?: string; mid?: string; n?: number }) => <>{Array.from({ length: n }, (_, i) => <G key={i} r={(360 / n) * i}><Felt d={petal} c={c} h="sv" sh={2} w={2.2} /></G>)}<circle r={13} fill={mid} /><circle r={13} fill="none" stroke={C.gold2} strokeWidth={2.6} strokeDasharray="4 4" /></>);
export const Leaf = memo(({ c = C.leaf }: { c?: string }) => <><Felt d={leafD} c={c} h="sb" sh={2} w={2.2} /><Pen d="M0 -4V-58" c={C.leaf2} w={2.4} /></>);
const BUNCH: [number, number, number, string, number][] = [[-96, -42, 0.8, C.rose, -20], [-46, -78, 1.05, C.madder, 8], [16, -92, 1.12, C.gold, 0], [74, -66, 0.98, C.sky, 14], [112, -32, 0.74, C.rose, 30], [-8, -44, 0.9, C.white, 20], [48, -34, 0.78, C.madder, 40]];
/** Flowers arriving in a nest, one after another. */
export const Bunch = ({ t, at = 0, each = 0.22, sw = 0 }: { t: number; at?: number; each?: number; sw?: number }) => <>{[[-120, -34, -58], [-72, -74, -28], [98, -62, 34], [134, -28, 62], [0, -110, -4], [40, -98, 18]].map(([x, y, r], i) => <G key={"l" + i} x={x * 0.8} y={y * 0.7 + 10} r={r} s={pop(t, at + i * 0.1)}><Leaf c={i % 2 ? C.leaf : C.leaf2} /></G>)}{BUNCH.map(([x, y, s, c, r], i) => <G key={i} x={x} y={y + sway(sw, 4, 2, i)} r={r + sway(sw, 5, 3, i)} s={s * pop(t, at + 0.2 + i * each)}><Flower c={c} mid={c === C.gold ? C.madder : C.gold} /></G>)}</>;

export const Moon = memo(() => <><Felt d={blob([[12, -52], [-30, -44], [-54, -8], [-44, 34], [-6, 56], [36, 42], [50, 16], [20, 22], [-8, 2], [-10, -28]], 0.6)} c="#f3e2ad" h="sb" /></>);
export const Stars = memo(({ n = 40, w = 2600, h = 620, seed = 7, clear = 0 }: { n?: number; w?: number; h?: number; seed?: number; clear?: number }) => <>{Array.from({ length: n }, (_, i) => { const x = ((i * 397 * seed) % w) - (w > 2000 ? 500 : 0), y = ((i * 211 * seed) % h) - 40, r = 4 + (i % 3) * 2.4; if (y < clear && (w < 2000 || (x > 60 && x < 1240))) return null; return <Pen key={i} d={`M${x - r} ${y}h${r * 2}M${x} ${y - r}v${r * 2}`} c="#f6ecd0" w={2} o={0.35 + (i % 4) * 0.14} />; })}</>);

export const Cup = ({ t = 0, c = C.madder, i = 0 }: { t?: number; c?: string; i?: number }) => <><path d={disc(0, 2, 42, 8)} fill={C.white} /><Felt d={cut([[-27, -38], [27, -38], [20, 0], [-20, 0]], 6, 0.6)} c={c} sh={3} w={2.4} /><path d="M27 -31q20 2 16 15q-4 8 -20 6" fill="none" stroke={c} strokeWidth={7} />{[-8, 8].map((x, k) => <Pen key={k} d={line([[x, -48], [x + 7 + sway(t, 3, 3, k + i), -62], [x - 4, -76], [x + 4 + sway(t, 3, 4, k + i), -92]])} c={C.white} w={3.4} o={0.45} />)}</>;
const bis = disc(0, 0, 46, 44, 11, 0.02);
export const Biscuit = memo(() => <><Felt d={bis} c="#d9a355" h="sa" e="#a9742b" w={2.8} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (10 + i * 2.4)} cy={Math.sin(i * 2.4) * (10 + i * 2.2)} r={2.6} fill="#a9742b" />)}</>);
/** A patch of cloth with a sewn edge. */
const patches = new Map<string, string>();
export const Patch = ({ w, h, c, e, r = 12, sh = 6, children, hatch = "sa" }: { w: number; h: number; c: string; e?: string; r?: number; sh?: number; children?: ReactNode; hatch?: "sa" | "sb" | "sh" | "sv" | "" }) => { const key = [w, h, r].join(); let d = patches.get(key); if (!d) patches.set(key, (d = box(-w / 2, -h / 2, w, h, r, 1.8))); return <><Felt d={d} c={c} e={e} h={hatch} sh={sh} />{children}</>; };
void mix; void Thread; void Words; void SANS; void HAND; void SERIF;
