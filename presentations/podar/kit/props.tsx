import { memo } from "react";
import type { ReactNode } from "react";
import { C, Colours, G, HAND, Line, Paint, SANS, SERIF, Wash, Words } from "./paint";
import { box, curve, go, mix, oval, pop, scribble, smooth, soft, straight, sway } from "./pencil";
import type { P } from "./pencil";
import type { Now } from "../scenes/types";
import { Head } from "./people";

const stains = [[curve([[-80, 120], [200, 20], [420, 160], [300, 380], [20, 420]], true), "#eed9b0", 0.28], [curve([[1180, 560], [1500, 480], [1740, 700], [1520, 980], [1200, 900]], true), "#e7cdb4", 0.22]] as const;
const specks = Array.from({ length: 70 }, (_, i) => [((i * 379) % 1760) - 60, ((i * 613) % 1860) - 60, 1 + (i % 3) * 0.6] as const);
/** The sheet of paper every scene is drawn on. */
export const Page = memo(function Page({ warm = "#eed9b0", cool = "#e7cdb4" }: { warm?: string; cool?: string }) {
  return <><Colours /><Wash p={stains[0][0]} c={warm} a={stains[0][2]} /><Wash p={stains[1][0]} c={cool} a={stains[1][2]} />{specks.map(([x, y, r], i) => <path key={i} d={`M${x} ${y}q${r * 2} ${(i % 5) - 2} ${r * 5} ${(i % 3) - 1}`} fill="none" stroke="#b9a37c" strokeWidth={1.5} strokeLinecap="round" opacity={0.3} />)}</>;
});

/** The sentence of a step. It settles in one line at a time, and only the newest step's sentence shows. */
export function Title({ n, step, at = 0.1, lines, tallLines, x = 800, y = 130, size = 68, tx = 450, ty = 190, tsize = 68, a = "middle", ta = "middle", c = C.ink, font = SERIF, w = 400 }: { n: Now; step?: number; at?: number; lines: string[]; tallLines?: string[]; x?: number; y?: number; size?: number; tx?: number; ty?: number; tsize?: number; a?: "start" | "middle" | "end"; ta?: "start" | "middle"; c?: string; font?: string; w?: number }) {
  if (step !== undefined && step !== n.b) return null;
  const list = n.tall ? tallLines ?? lines : lines, s = n.tall ? tsize : size, clock = step === 0 || step === undefined ? n.t : n.bt;
  return <>{list.map((l, i) => { const k = go(clock, at + i * 0.35, 0.8); return <Words key={i} x={n.tall ? tx : x} y={(n.tall ? ty : y) + i * s * 1.2 + (1 - k) * 14} size={s} a={n.tall ? ta : a} o={k} c={c} font={font} w={w}>{l}</Words>; })}</>;
}
export const Small = ({ x, y, o = 1, a = "middle", c = C.soft, size = 23, children }: { x: number; y: number; o?: number; a?: "start" | "middle" | "end"; c?: string; size?: number; children: string | string[] }) => <Words x={x} y={y} size={size} a={a} o={o} c={c} font={SANS} w={500} lh={1.4}>{children}</Words>;
/** Says plainly that a drawing is our idea, not something the school has done. */
export const Sample = ({ x, y, o = 1, text = "Sample by Saath" }: { x: number; y: number; o?: number; text?: string }) => { const w = text.length * 11.6 + 44; return <G x={x} y={y} o={o}><rect x={-w / 2} y={-22} width={w} height={42} rx={21} fill={C.teal} /><Words x={0} y={7} size={21} a="middle" font={SANS} w={700} c="#fff">{text}</Words></G>; };

const barrel = straight([[0, -9], [150, -9], [150, 9], [0, 9]], true), cone = straight([[0, -9], [-26, 0], [0, 9]], true), rub = soft(150, -9, 20, 18, 6);
/** A pencil. Its tip is at 0, 0. */
export const Pencil = memo(function Pencil({ c = C.sun }: { c?: string }) {
  return <G x={28}><Paint p={barrel} c={c} a={0.9} off={0} w={2.4} /><Paint p={cone} c={C.wood} a={0.5} off={0} w={2.4} /><path d="M-26 0L-16 -4V4Z" fill={C.ink} /><Paint p={rub} c={C.coral} off={0} w={2.4} /><Line p={straight([[4, -2], [146, -2]])} w={1.4} o={0.4} /></G>;
});

/** Speech. The tail points to tx, ty. */
export const Bubble = ({ w, h, tail, c = C.page, children }: { w: number; h: number; tail: P; c?: string; children?: ReactNode }) => {
  const q = tail[1] > 0 ? 1 : -1, tx = Math.max(-w * 0.3, Math.min(w * 0.3, tail[0] * 0.6));
  const top: P[] = [[-w * 0.5, 0], [-w * 0.46, -h * 0.38], [-w * 0.2, -h * 0.5], [w * 0.2, -h * 0.5], [w * 0.46, -h * 0.38], [w * 0.5, 0], [w * 0.46, h * 0.38], [w * 0.2, h * 0.5], [-w * 0.2, h * 0.5], [-w * 0.46, h * 0.38]];
  return <><Paint p={straight([[tx - 24, q * h * 0.42], tail, [tx + 20, q * h * 0.44]], false)} w={2.7} c={undefined} /><Paint p={curve(top, true)} w={2.7} under={c} /><path d={`M${tx - 21} ${q * h * 0.4}L${tx + 17} ${q * h * 0.4}L${tx + 13} ${q * (h * 0.5 + 5)}L${tx - 15} ${q * (h * 0.5 + 5)}Z`} fill={c} />{children}</>;
};

const heart = curve([[0, 22], [-20, 4], [-24, -12], [-12, -22], [0, -10], [12, -22], [24, -12], [20, 4]], true);
export const Heart = memo(function Heart({ c = C.coral }: { c?: string }) { return <Paint p={heart} c={c} a={0.8} off={2} w={2.2} />; });

/** A door post with the lines of a childhood on it. Marks are heights above the floor. */
const post = straight([[0, 0], [78, 0], [78, -790], [0, -790]], true), lintel = straight([[-14, -790], [430, -790], [430, -846], [-14, -846]], true), post2 = straight([[352, 0], [416, 0], [416, -790], [352, -790]], true), room = straight([[78, -2], [352, -2], [352, -788], [78, -788]], true), grain = [curve([[20, -20], [26, -300], [18, -520], [24, -770]]), curve([[58, -40], [52, -260], [60, -480], [54, -760]])];
export const DoorFrame = memo(function DoorFrame({ k = 1, light = C.sun }: { k?: number; light?: string }) {
  return <><Wash p={room} c={light} a={0.2} o={smooth(k, 0.5, 0.5)} /><Paint p={lintel} c={C.wood} k={go(k, 0.25, 0.75)} /><Paint p={post2} c={C.wood} k={go(k, 0.15, 0.8)} /><Paint p={post} c={C.wood} a={0.5} k={k} />{k > 0.6 && grain.map((g, i) => <Line key={i} p={g} k={(k - 0.6) / 0.4} w={1.6} c="#9a7048" o={0.45} />)}</>;
});
const dash = straight([[6, 0], [66, 0]], false, 7);
export const Mark = ({ y, k = 1, label, c = C.ink, o = 1, w = 4, a = "end" }: { y: number; k?: number; label?: string; c?: string; o?: number; w?: number; a?: "end" | "start" }) => <G y={y} o={o}><Line p={dash} k={k} c={c} w={w} />{label && <Words x={a === "end" ? 62 : 14} y={-7} size={25} a={a} font={HAND} w={700} c={c} o={k >= 1 ? 1 : k * k}>{label}</Words>}</G>;

const phone = soft(-190, -400, 380, 800, 44), phoneIn = soft(-168, -360, 336, 716, 22);
export const PHONE = { x: -168, y: -360, w: 336, h: 716 };
export const Phone = ({ id, children, k = 1 }: { id: string; children?: ReactNode; k?: number }) => <><Paint p={phone} c={C.night} a={0.8} k={k} off={4} /><Paint p={phoneIn} k={k} w={2.2} /><clipPath id={id}><rect x={-166} y={-357} width={332} height={711} rx={20} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></>;

const cardP = soft(-170, -210, 340, 420, 10);
/** A square of drawing paper, held by a bit of tape. */
export const Card = memo(function Card({ children, tape = C.sun, p = cardP, top = -210 }: { children?: ReactNode; tape?: string; p?: P[]; top?: number }) {
  return <><Wash p={p} c="#cbb48c" a={0.35} /><Paint p={p} w={2.4} /><G y={top} r={-3}><path d="M-46 -16H46V14H-46Z" fill={tape} opacity={0.55} /></G>{children}</>;
});

// ---------- small things that stand for something
const spoonP = curve([[0, -96], [26, -74], [30, -40], [12, -8], [7, 20], [9, 92], [0, 104], [-9, 92], [-7, 20], [-12, -8], [-30, -40], [-26, -74]], true), bowl = curve([[-14, -66], [-8, -80], [4, -84]]);
export const Spoon = memo(function Spoon() { return <><Paint p={spoonP} c={C.sky} a={0.5} /><Line p={bowl} w={2} o={0.5} /></>; });
const wingU = curve([[8, -30], [44, -92], [112, -98], [128, -44], [86, -4], [12, -4]], true), wingD = curve([[10, 2], [74, 4], [106, 40], [82, 84], [38, 74], [12, 34]], true), dots = [[86, -62, 13], [56, -34, 8], [66, 42, 11]] as const;
export const Butterfly = ({ flap = 0, k = 1 }: { flap?: number; k?: number }) => <>{[-1, 1].map((q) => <G key={q} sx={q * (1 - flap * 0.35) * k}><Paint p={wingU} c={C.coral} /><Paint p={wingD} c={C.sun} />{dots.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i === 2 ? C.coral : C.sun} opacity={0.75} stroke={C.ink} strokeWidth={1.6} />)}</G>)}<G s={0.92}><Spoon /></G><Line p={curve([[-4, -92], [-16, -122], [-34, -130]])} k={k} w={2.4} /><Line p={curve([[4, -92], [16, -122], [34, -130]])} k={k} w={2.4} /></>;
const tif = soft(-86, -40, 172, 84, 16), lid = soft(-92, -64, 184, 30, 10), clip = soft(-14, -58, 28, 40, 6), roti = oval(-34, -52, 42, 14), roti2 = oval(-30, -60, 40, 13), lad = oval(38, -58, 17), lad2 = oval(62, -52, 15);
export const Tiffin = memo(function Tiffin({ open = false }: { open?: boolean }) { return <>{open ? <><Paint p={roti} c={C.wood} a={0.5} w={2.3} /><Paint p={roti2} c={C.wood} a={0.4} w={2.3} /><Paint p={lad} c={C.sun} w={2.3} /><Paint p={lad2} c={C.sun} w={2.3} /></> : <Paint p={lid} c={C.sky} a={0.6} />}<Paint p={tif} c={C.sea} a={0.6} />{open && <G x={54} y={104} r={-3}><Paint p={lid} c={C.sky} a={0.6} /></G>}{!open && <Paint p={clip} c={C.sun} off={0} w={2.3} />}<Line p={straight([[-70, 22], [70, 22]])} w={1.8} o={0.5} /></>; });
const shoeP = curve([[-92, 40], [-98, -8], [-84, -52], [-40, -56], [-24, -30], [20, -14], [76, 0], [98, 24], [96, 44]], true), sole = soft(-100, 38, 202, 22, 10);
export const Shoe = memo(function Shoe({ tied = true }: { tied?: boolean }) { return <><Paint p={shoeP} c={C.night} a={0.65} /><Paint p={sole} w={2.4} />{[0, 1, 2].map((i) => <Line key={i} p={straight([[-26 + i * 20, -34 + i * 9], [-6 + i * 20, -10 + i * 8]])} w={4} c="#fffaf0" o={1} />)}{tied ? <><Line p={curve([[-26, -36], [-62, -78], [-78, -50], [-28, -38]])} w={4.2} c={C.coral} o={1} /><Line p={curve([[-26, -36], [6, -84], [26, -58], [-22, -36]])} w={4.2} c={C.coral} o={1} /><Line p={curve([[-28, -36], [-44, -14], [-38, 4]])} w={4.2} c={C.coral} o={1} /><Line p={curve([[-24, -36], [-6, -22], [-2, 6]])} w={4.2} c={C.coral} o={1} /></> : <Line p={curve([[-26, -36], [-70, -20], [-84, 34], [-120, 52]])} w={4.2} c={C.coral} o={1} />}</>; });
const palm = curve([[-26, 40], [-32, 8], [-46, -10], [-52, -28], [-42, -32], [-28, -14], [-24, -22], [-28, -62], [-19, -68], [-11, -28], [-6, -30], [-4, -76], [6, -78], [9, -30], [14, -28], [24, -66], [34, -62], [27, -20], [32, -14], [46, -38], [54, -32], [40, 6], [30, 40]], true);
export const Hand = memo(function Hand({ c = C.leaf, w = 2.4, a = 0.62 }: { c?: string; w?: number; a?: number }) { return <Paint p={palm} c={c} w={w} a={a} off={2} />; });
export const HandPrint = memo(function HandPrint({ c = C.leaf }: { c?: string }) { return <Wash p={palm} c={c} a={0.72} />; });
const potP = straight([[-52, 0], [52, 0], [38, 80], [-38, 80]], true);
/** The plant whose leaves are children's hands. grow goes from 0 to 1. */
export const HandPlant = ({ grow = 1 }: { grow?: number }) => <><Line p={curve([[0, 0], [-8, -80], [6, -170], [0, -250]])} k={Math.min(1, grow * 1.6)} w={7} c={C.moss} o={0.9} />{([[-46, -84, -62, 0.62], [48, -124, 58, 0.66], [-48, -182, -48, 0.66], [44, -222, 40, 0.62], [0, -278, 0, 0.72]] as const).map(([x, y, r, s], i) => <G key={i} x={x} y={y} r={r} s={s * pop(grow, 0.3 + i * 0.13, 0.25)}><HandPrint c={i % 2 ? C.moss : C.leaf} /></G>)}<Paint p={potP} c={C.coral} a={0.6} /></>;
const eleB = curve([[-60, 60], [-84, 10], [-66, -44], [0, -66], [66, -44], [84, 10], [60, 60]], true), eleE = curve([[56, -40], [112, -66], [138, -20], [116, 34], [74, 24]], true), trunk = curve([[-18, -6], [-20, 40], [-12, 78], [12, 92], [34, 80], [30, 68], [14, 72], [10, 40], [18, -6]], true);
/** Laddoo, with a cold. */
export const Elephant = ({ blink = false }: { blink?: boolean }) => <>{[-1, 1].map((q) => <G key={q} sx={q}><Paint p={eleE} c={C.sky} a={0.6} /></G>)}<Paint p={eleB} c={C.sky} a={0.72} /><Paint p={trunk} c={C.sky} a={0.72} off={0} />{[-1, 1].map((q) => <g key={q}>{blink ? <Line p={curve([[q * 34 - 8, -14], [q * 34, -9], [q * 34 + 8, -14]])} w={3} /> : <><circle cx={q * 34} cy={-14} r={5} fill={C.ink} /><path d={`M${q * 34 - 10} -26L${q * 34 + 8} -${q > 0 ? 22 : 30}`} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" /></>}</g>)}<circle cx={24} cy={80} r={13} fill={C.coral} opacity={0.6} /><G x={-2} y={-62}><Paint p={curve([[-62, 14], [-50, -14], [0, -26], [50, -14], [62, 14], [0, 2]], true)} c={C.coral} off={2} w={2.3} /></G></>;

/** A page of a school diary in a child's hand. */
export const lined = (x: number, y: number, w: number, rows: number, gap = 46) => Array.from({ length: rows }, (_, i) => straight([[x, y + i * gap], [x + w, y + i * gap]]));
export const Flag = memo(function Flag() { return <><Line p={straight([[0, 0], [0, -150]])} w={3.4} /></>; });
const wallP = box(-420, -300, 840, 300), roof = straight([[-450, -300], [450, -300], [420, -340], [-420, -340]], true), mid = box(-110, -400, 220, 400), win = box(-32, -36, 64, 72), dr = box(-46, -120, 92, 120);
/** A school, any school, with its windows lit one by one. */
export const School = ({ k = 1, lit = 0 }: { k?: number; lit?: number }) => <><Paint p={wallP} c={C.rose} a={0.5} k={k} /><Paint p={roof} c={C.coral} a={0.6} k={go(k, 0.2, 0.8)} /><Paint p={mid} c={C.sun} a={0.4} k={go(k, 0.2, 0.8)} /><Paint p={dr} c={C.wood} k={go(k, 0.4, 0.6)} />{[-350, -250, -165, 165, 250, 350].flatMap((x, i) => [-215, -90].map((y, j) => <G key={`${x}${y}`} x={x} y={y}><Paint p={win} c={(i * 2 + j) / 12 < lit ? C.sun : C.sky} a={0.6} k={go(k, 0.4 + i * 0.05, 0.4)} w={2.3} /></G>))}<G y={-250}><Paint p={win} c={C.sky} k={go(k, 0.4, 0.5)} w={2.3} /></G></>;
const treeTop = curve([[-90, -150], [-110, -210], [-70, -270], [-10, -300], [60, -280], [104, -220], [92, -150], [40, -130], [-40, -128]], true);
export const Tree = memo(function Tree({ k = 1 }: { k?: number }) { return <><Paint p={curve([[-14, 0], [-9, -80], [-14, -150], [14, -150], [10, -80], [16, 0]], true)} c={C.wood} k={k} w={2.4} /><Paint p={treeTop} c={C.leaf} k={k} /><Line p={scribble(-50, -240, 90, 60, 16)} k={k} w={1.6} c={C.moss} o={0.5} /></>; });
export const Face = Head;
export { sway, mix };
