import { memo } from "react";
import type { ReactNode } from "react";
import { Arrow, Box, C, G, Pen, Plate, Words } from "./sign";
import { Nurse, Person } from "./people";
import { go, poly, sway } from "./draw";

// ---------- the front of the building, from the hospital's own photographs. Ground at y 0, about 740 wide and 800 high
const JALI = (() => { let d = ""; for (let y = 0; y < 12; y++) for (let x = 0; x < 7; x++) d += `M${8 + x * 12} ${4 + y * 11}l4 4l-4 4l-4 -4Z`; return d; })();
export const Front = memo(function Front({ lit = 1, night = true, door = 1, plain }: { lit?: number; night?: boolean; door?: number; plain?: boolean }) {
  const W = (x: number, y: number, i: number) => <g key={`${x}${y}`}><Box x={x - 7} y={y - 7} w={76} h={62} r={3} c={C.white} /><Box x={x} y={y} w={62} h={48} c={lit * 9 > i ? C.warm : night ? "#40305c" : "#9fc4cf"} />{lit * 9 > i && <path d={`M${x} ${y + 48}L${x + 62} ${y}V${y + 48}Z`} fill={C.warm2} opacity={0.35} />}</g>;
  return (
    <g>
      <Box x={-250} y={-800} w={500} h={600} c={night ? "#4a3040" : "#6d4a55"} /><Box x={-236} y={-784} w={472} h={90} c={night ? "#4b4a5e" : C.slateL} /><Box x={-226} y={-690} w={110} h={490} c={night ? "#33212f" : "#5b3b47"} />
      <Box x={-120} y={-672} w={360} h={472} c={C.plum} /><Box x={-140} y={-700} w={390} h={26} c={C.jali} />
      {W(-20, -768, 1)}{W(130, -768, 5)}
      <Box x={-34} y={-652} w={262} h={186} r={3} c={C.white} /><Box x={-22} y={-640} w={238} h={162} c={C.rose} /><Box x={-34} y={-404} w={262} h={186} r={3} c={C.white} /><Box x={-22} y={-392} w={238} h={162} c={C.rose} />
      {[-638, -390].map((y) => <path key={y} d={JALI} transform={`translate(54 ${y}) scale(1 1.17)`} fill={C.plumL} opacity={0.7} />)}
      {[W(-20, -638, 2), W(152, -638, 0), W(-20, -532, 6), W(152, -532, 3), W(-20, -390, 4), W(152, -390, 7), W(-20, -284, 0.5), W(152, -284, 8)]}
      <path d={Array.from({ length: 9 }, (_, i) => `M${-20 + i * 29.5} -458V-412`).join("")} stroke={C.white} strokeWidth={10} />
      {!plain && "ZINDAL".split("").map((l, i) => <Words key={i} x={-78} y={-590 + i * 66} size={64} a="middle" c={C.white} w={900} ls={0}>{l}</Words>)}
      {/* the canopy, the ramp and the steps */}
      <Box x={-350} y={-146} w={92} h={146} c={night ? "#27465c" : "#6fa3b3"} /><Box x={-262} y={-146} w={524} h={146} c={night ? "#33243f" : C.slateD} /><Box x={262} y={-146} w={118} h={146} c={night ? "#4b4a5e" : C.slate} />
      <Box x={-90} y={-138} w={230} h={138} c={door ? C.warm : "#3a2c4c"} o={door ? 0.35 + 0.65 * door : 1} /><Box x={-10} y={-138} w={7} h={138} c={C.plumD} /><Box x={62} y={-138} w={7} h={138} c={C.plumD} />
      <path d={poly([[-250, 0], [-104, 0], [-104, -34]])} fill={C.slateL} /><path d="M-250 -46L-104 -80M-250 -46V0M-178 -62V-14M-104 -80V-30" stroke={C.white} strokeWidth={4} fill="none" />
      {[0, 1, 2].map((i) => <Box key={i} x={-96 + i * 5} y={-34 + i * 0} w={242 - i * 10} h={34 - i * 11} c={["#b9aeb8", "#cfc5cd", "#e6dde2"][i]} />).reverse()}
      {[-268, -104, 146, 262].map((x) => <Box key={x} x={x} y={-150} w={20} h={150} c={night ? "#4a2436" : C.plumD} />)}
      <Box x={-366} y={-204} w={752} h={58} r={4} c={C.white} />
      {!plain && <><Words x={10} y={-162} size={42} a="middle" c={C.red} w={900} ls={0}>ZINDAL HOSPITAL</Words>{[-206, 226].map((x) => <path key={x} d={`M${x} -194v36M${x - 18} -176h36`} stroke={C.red} strokeWidth={13} />)}</>}
    </g>
  );
});

/** Their board. Two arrows, seven doors. */
export function Board({ up = 1, down = 1, glow, s = 1 }: { up?: number; down?: number; glow?: "up" | "down"; s?: number }) {
  return (
    <G s={s}>
      <Box x={-430} y={-225} w={860} h={450} r={22} c={C.blue} /><path d="M-430 0H430V203Q430 225 408 225H-408Q-430 225 -430 203Z" fill={C.red} /><Box x={-412} y={-207} w={824} h={414} r={10} c={C.white} />
      {glow === "up" && <Box x={-412} y={-207} w={824} h={205} r={10} c={C.blueL} />}{glow === "down" && <Box x={-412} y={2} w={824} h={205} r={10} c="#fbdde0" />}
      <Pen d="M-412 0H412" w={5} c={C.blue} cap="butt" />
      <Words x={-366} y={-118} size={56} c={C.blue} o={up}>{["Private wards", "NICU, labour room"]}</Words><Arrow x={322} y={-104 + (1 - up) * 40} s={1.35} o={up} />
      <Words x={-366} y={76} size={56} c={C.blue} o={down}>{["Emergency, X-ray, CT", "Dialysis, general ward"]}</Words><Arrow x={322} y={104 - (1 - down) * 40} dir={180} s={1.35} o={down} />
    </G>
  );
}
export const Car = memo(function Car({ c = C.white, night = true }: { c?: string; night?: boolean }) {
  return <g>{night && <path d="M150 -52L620 -96V6L150 -34Z" fill={C.warm} opacity={0.22} />}<path d={poly([[-150, -20], [-154, -66], [-108, -74], [-70, -122], [58, -122], [104, -74], [152, -62], [156, -20]], 14)} fill={c} /><path d={poly([[-86, -76], [-58, -110], [-8, -110], [-8, -76]], 5)} fill="#3b2d55" /><path d={poly([[6, -76], [6, -110], [50, -110], [82, -76]], 5)} fill="#3b2d55" /><circle cx={-42} cy={-88} r={11} fill={C.s2} /><circle cx={34} cy={-88} r={11} fill={C.s1} /><Box x={140} y={-58} w={14} h={14} r={5} c={C.warm} /><Box x={-154} y={-58} w={10} h={14} r={3} c={C.red} />{[-92, 98].map((x) => <g key={x}><circle cx={x} cy={-20} r={26} fill={C.ink} /><circle cx={x} cy={-20} r={11} fill={C.slateL} /></g>)}</g>;
});
export const Wheel = ({ children }: { children?: ReactNode }) => <g><G x={-6} y={-4}>{children}</G><circle cx={-8} cy={-38} r={36} fill="none" stroke={C.slateD} strokeWidth={7} /><circle cx={-8} cy={-38} r={6} fill={C.slateD} /><circle cx={52} cy={-13} r={11} fill="none" stroke={C.slateD} strokeWidth={6} /><path d="M-52 -128H-34V-62H30L52 -22M-30 -92H26" stroke={C.slateD} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;

// ---------- small pictures for signs, each about 100 by 100 around 0,0
export type Icon = "lab" | "dialysis" | "ward" | "xray" | "file" | "pill" | "shawl" | "plug" | "home" | "ramp" | "door" | "eat" | "phone" | "moon" | "clock" | "question" | "tea" | "doctor";
export function Pic({ k, c = C.blue, s = 1, x = 0, y = 0, hole = C.white }: { k: Icon; c?: string; s?: number; x?: number; y?: number; hole?: string }) {
  const q = { fill: "none", stroke: c, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const all: Record<Icon, ReactNode> = {
    lab: <><path d="M-17 -44V26a17 17 0 0 0 34 0V-44M-28 -44H28" {...q} /><path d="M-13 0H13V26a13 13 0 0 1 -26 0Z" fill={C.red} /></>,
    dialysis: <><rect x={-6} y={-44} width={46} height={88} rx={8} fill={c} /><circle cx={17} cy={-20} r={11} fill={hole} /><path d="M4 10H30" stroke={hole} strokeWidth={7} strokeLinecap="round" /><path d="M-6 14Q-44 14 -40 -12T-20 -34" stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round" /></>,
    ward: <path d="M-46 -26V36M-46 20H46V36M46 20V4Q46 -8 32 -8H-12V20M-30 -6a8 8 0 1 0 0.1 0" {...q} />,
    xray: <><rect x={-38} y={-44} width={76} height={88} rx={8} fill={c} /><path d="M0 -30V32M-20 -18Q0 -26 20 -18M-24 0Q0 -8 24 0M-20 18Q0 10 20 18" stroke={hole} strokeWidth={6} fill="none" strokeLinecap="round" /></>,
    file: <><path d="M-34 -44H14L34 -22V44H-34Z" {...q} /><path d="M-14 -4H14M-14 18H14" {...q} strokeWidth={7} /></>,
    pill: <><rect x={-24} y={-26} width={48} height={70} rx={9} {...q} /><path d="M-28 -44H28" {...q} strokeWidth={15} /><path d="M0 -4V26M-14 11H14" {...q} strokeWidth={8} /></>,
    shawl: <><path d={poly([[-44, -28], [44, -28], [44, 24], [-44, 24]], 8)} fill={c} /><path d="M-44 -8H44M-44 8H44" stroke={hole} strokeWidth={5} /><path d="M-34 26V42M-17 26V42M0 26V42M17 26V42M34 26V42" stroke={c} strokeWidth={6} strokeLinecap="round" /></>,
    plug: <><path d="M-12 -44V-22M12 -44V-22" {...q} /><path d="M-26 -22H26V0Q26 20 0 20Q-26 20 -26 0Z" fill={c} /><path d="M0 20Q0 44 26 42" {...q} strokeWidth={8} /></>,
    home: <path d="M-46 0L0 -42L46 0M-32 -8V42H32V-8M-8 42V16H10V42" {...q} />,
    ramp: <><circle cx={-6} cy={-36} r={10} fill={c} /><path d="M-6 -20V6H20L30 28M-6 -8H14" {...q} strokeWidth={9} /><path d="M-22 -2a22 22 0 1 0 34 26" {...q} strokeWidth={8} /></>,
    door: <><path d="M-30 44V-44H30V44M-46 44H46" {...q} /><circle cx={12} cy={2} r={6} fill={c} /></>,
    eat: <><circle r={30} {...q} strokeWidth={8} /><path d="M-46 -40V-14M-46 -14V42M46 -40V42" {...q} strokeWidth={8} /></>,
    phone: <><rect x={-24} y={-44} width={48} height={88} rx={10} {...q} /><path d="M-6 28H6" {...q} strokeWidth={6} /></>,
    moon: <path d="M14 -40A42 42 0 1 0 40 20A34 34 0 0 1 14 -40Z" fill={c} />,
    clock: <><circle r={40} {...q} /><path d="M0 -22V0L16 12" {...q} strokeWidth={8} /></>,
    question: <><path d="M-20 -20Q-20 -42 2 -42Q24 -42 24 -20Q24 -4 2 4V16" {...q} strokeWidth={13} /><circle cx={2} cy={38} r={8} fill={c} /></>,
    tea: <><path d="M-32 -12H24V16Q24 36 4 36H-12Q-32 36 -32 16Z" fill={c} /><path d="M24 -4Q44 -4 40 12Q36 22 24 20" {...q} strokeWidth={7} /><path d="M-14 -26q8 -8 0 -18M6 -26q8 -8 0 -18" {...q} strokeWidth={6} /></>,
    doctor: <><circle cy={-24} r={18} fill={c} /><path d="M-34 44V22Q-34 4 -14 4H14Q34 4 34 22V44Z" fill={c} /><path d="M0 14V34M-10 24H10" stroke={hole} strokeWidth={7} strokeLinecap="round" /></>,
  };
  return <G x={x} y={y} s={s}>{all[k]}</G>;
}
export const Tile = ({ k, x = 0, y = 0, s = 1, c = C.blue, bg = C.white, o }: { k: Icon; x?: number; y?: number; s?: number; c?: string; bg?: string; o?: number }) => <G x={x} y={y} s={s} o={o}><Box x={-75} y={-75} w={150} h={150} r={22} c={bg} /><Pic k={k} c={c} hole={bg} /></G>;

// ---------- a phone. Screen 300 by 600 around 0,0
export function Phone({ children, s = 1, bg = C.white }: { children?: ReactNode; s?: number; bg?: string }) {
  return <G s={s}><Box x={-168} y={-326} w={336} h={652} r={46} c={C.ink} /><Box x={-150} y={-306} w={300} h={612} r={30} c={bg} />{children}<Box x={-42} y={-318} w={84} h={20} r={10} c={C.ink} /></G>;
}

// ---------- the building cut open. Three floors and the ground, a lift in the middle. Ground at y 0, 1080 wide, 840 high
const RW = 440, RH = 196;
type RoomKey = "desk" | "night" | "lab" | "dialysis" | "ward" | "private" | "xray" | "tea";
export function Room({ k, t, lit = 1 }: { k: RoomKey; t: number; lit?: number }) {
  const wall: Record<RoomKey, string> = { desk: "#f3d9a6", night: "#f2c0c4", lab: "#cfe0f4", dialysis: "#d6ebe6", ward: "#f7e6c8", private: "#e9cfdc", xray: "#c4cfe4", tea: "#f6d3b0" };
  const inside: Record<RoomKey, ReactNode> = {
    desk: <><Words x={240} y={36} size={22} c={C.plum} a="middle">RECEPTION</Words><G x={150} y={184} s={0.72}><Person top={C.plumL} hair="bun" skin={C.s3} wear="kurta" low={C.plumD} look={-1} l={[[-44, -118], [-34, -160 + sway(t, 2, 3)]]} /></G><Box x={50} y={118} w={190} h={78} r={5} c={C.wood} /><Box x={50} y={118} w={190} h={12} c="#8d5330" /><Box x={176} y={86} w={42} h={32} r={4} c={C.slateD} /><G x={330} y={194} s={0.72}><Person top={C.leaf} hair="short" skin={C.s2} tash look={-1} l={[[-44, -118], [-66, -96]]} /></G></>,
    night: <><Words x={305} y={32} size={22} c={C.red} a="middle">EMERGENCY</Words><Box x={250} y={44} w={110} h={152} c={C.warm} /><Box x={302} y={44} w={6} h={152} c={C.plumD} /><G x={110} y={194} s={0.72}><Nurse look={1} r={[[44, -116], [70, -128 + sway(t, 1.8, 4)]]} /></G><Pen d="M176 168H236M176 168L160 142M190 180v6M226 180v6" c={C.slateD} w={6} /></>,
    lab: <><Box x={30} y={36} w={150} h={9} c={C.blue} />{[44, 74, 104, 134].map((x, i) => <Box key={x} x={x} y={i % 2 ? 12 : 6} w={16} h={i % 2 ? 24 : 30} r={3} c={[C.red, C.teal, C.warm2, C.plumL][i]} />)}<G x={300} y={194} s={0.72}><Doc2 t={t} /></G><Box x={60} y={128} w={200} h={12} r={3} c={C.blue} /><Pen d="M80 140V194M240 140V194" w={8} c={C.blue} /><Pen d="M130 126V96M116 126H160M130 92l22 -26M150 112q14 -20 0 -40" w={9} c={C.slateD} /></>,
    dialysis: <><Box x={270} y={60} w={76} h={130} r={10} c={C.white} /><Box x={282} y={74} w={52} h={36} r={4} c={C.teal} /><circle cx={308} cy={140} r={18} fill={C.slateL} /><G x={396} y={194} s={0.72}><Nurse look={-1} l={[[-44, -116], [-62, -140 + sway(t, 2, 4)]]} /></G><Pen d="M270 140Q200 150 196 118" w={5} c={C.red} /><path d="M86 90L108 152H210V176H96L64 96Z" fill={C.plum} /><Pen d="M110 176V194M200 176V194" w={8} c={C.slateD} /><G x={126} y={216} s={0.72}><Person sit top={C.leaf} hair="grey" tash low={C.slateD} skin={C.s2} look={1} /></G></>,
    ward: <>{[40, 240].map((x, i) => <g key={x}><Pen d={`M${x} 96V194M${x + 160} 140V194`} w={8} c={C.slateD} /><Box x={x} y={142} w={160} h={26} r={7} c={C.white} /><Box x={x + 60} y={132} w={100} h={34} r={9} c={i ? C.teal : C.plumL} /><circle cx={x + 32} cy={126} r={17} fill={i ? C.s2 : C.s1} /><path d={`M${x + 14} 126a18 18 0 0 1 24 -17q-14 4 -14 24Z`} fill={C.hair} /></g>)}<Box x={214} y={24} w={8} h={120} c={C.blueL} /></>,
    private: <><Box x={40} y={30} w={96} h={70} r={4} c="#40305c" /><circle cx={106} cy={54} r={11} fill={C.warm} /><Pen d="M190 88V194M372 140V194" w={8} c={C.slateD} /><Box x={190} y={140} w={184} h={28} r={7} c={C.white} /><Box x={262} y={130} w={112} h={36} r={9} c={C.plum} /><circle cx={226} cy={124} r={17} fill={C.s3} /><path d="M208 126a18 18 0 0 1 34 -8q-20 -2 -34 8Z" fill={C.grey} /><G x={92} y={214} s={0.7}><Person sit wear="shirt" top={C.warm2} hair="plait" low={C.slateD} look={1} skin={C.s3} /></G></>,
    xray: <><Box x={44} y={30} w={90} h={104} r={6} c={C.blueD} /><G x={89} y={82} s={0.86}><Pen d="M0 -34V34M-24 -20Q0 -30 24 -20M-28 0Q0 -10 28 0M-24 20Q0 10 24 20" c={C.blueL} w={6} /></G><circle cx={300} cy={112} r={74} fill={C.white} /><circle cx={300} cy={112} r={40} fill={C.slateD} /><Box x={210} y={122} w={190} h={16} r={6} c={C.blue} /><Box x={240} y={138} w={20} h={56} c={C.blue} /></>,
    tea: <><Words x={236} y={36} size={22} c={C.plumD} a="middle">CANTEEN</Words><G x={104} y={194} s={0.7}><Person top={C.white} hair="short" tash skin={C.s4} look={1} r={[[44, -116], [66, -102]]} /></G><Box x={150} y={130} w={140} h={66} r={4} c={C.plumL} /><Box x={184} y={92} w={44} h={38} r={6} c={C.slateL} /><Pen d={`M206 84q${8 + sway(t, 2, 5)} -12 0 -26`} w={5} c={C.white} /><G x={350} y={194} s={0.7}><Person wear="saree" top={C.leaf} low={C.warm2} hair="greybun" skin={C.s1} look={-1} l={[[-42, -116], [-24, -138]]} /></G></>,
  };
  return <g><Box w={RW} h={RH} c={wall[k]} /><Box y={RH - 7} w={RW} h={7} c={C.ink} o={0.16} />{inside[k]}{lit < 1 && <Box w={RW} h={RH} c={C.night} o={0.86 * (1 - lit)} />}</g>;
}
const Doc2 = ({ t }: { t: number }) => <Person top={C.blueL} wear="coat" hair="short" glasses skin={C.s3} look={-1} l={[[-46, -118], [-74, -112 + sway(t, 2.2, 4)]]} />;
export const PLAN: [RoomKey, RoomKey][] = [["night", "desk"], ["dialysis", "lab"], ["ward", "xray"], ["private", "tea"]];
/** lit(floor): how bright that floor is, 0 to 1. at: where the lift is, 0 is the ground. */
export function Cut({ t, lit = () => 1, at = 0, plan = PLAN, open = 0 }: { t: number; lit?: (f: number, side: number) => number; at?: number; plan?: [RoomKey, RoomKey][]; open?: number }) {
  const H = plan.length * (RH + 12);
  return (
    <g>
      <Box x={-560} y={-H - 34} w={1120} h={H + 34} r={6} c={C.plum} /><Box x={-590} y={-H - 50} w={1180} h={26} r={4} c={C.jali} />
      {plan.map((p, f) => <g key={f}>{p.map((k, i) => <G key={i} x={i ? 86 + 8 : -86 - 8 - RW} y={-(f + 1) * (RH + 12)}><Room k={k} t={t} lit={lit(f, i)} /></G>)}<Box x={-80} y={-(f + 1) * (RH + 12)} w={160} h={RH} c={C.ink} /></g>)}
      <Pen d={`M0 ${-H}V${-at * (RH + 12) - RH + 20}`} w={5} c={C.slate} />
      <G y={-at * (RH + 12) - 12}><Box x={-66} y={-168} w={132} h={168} r={4} c={C.warm} />{open > 0 && <G y={-2} s={0.7}><Person top={C.blue} hair="plait" wear="kurta" low={C.ink} trim={C.warm} look={1} /></G>}<Box x={-66} y={-168} w={66 * (1 - open * 0.86)} h={168} c={C.slateL} /><Box x={66 - 66 * (1 - open * 0.86)} y={-168} w={66 * (1 - open * 0.86)} h={168} c={C.slateL} />{open < 0.1 && <Pen d="M0 -168V0" w={3} c={C.slateD} />}</G>
    </g>
  );
}

// ---------- the five sample boards. 520 by 650
export type Card = { k: "night" | "ramp" | "lab" | "dialysis" | "home"; title: string[]; bg: string; ink: string };
export const CARDS: Card[] = [
  { k: "night", title: ["Coming", "at night?"], bg: C.night2, ink: C.white },
  { k: "ramp", title: ["Coming with", "a wheelchair?"], bg: C.blue, ink: C.white },
  { k: "lab", title: ["Blood test", "tomorrow?"], bg: C.warm, ink: C.plumD },
  { k: "dialysis", title: ["Dialysis day?", "Pack tonight."], bg: C.tealL, ink: "#124f4b" },
  { k: "home", title: ["Going home", "today?"], bg: C.plum, ink: C.white },
];
export function CardArt({ i, t = 900, s = 1 }: { i: number; t?: number; s?: number }) {
  const c = CARDS[i], W = 520, H = 650, foot = (x: string) => <><Box x={-W / 2} y={H / 2 - 74} w={W} h={74} c={C.white} o={0.96} /><Words x={-W / 2 + 34} y={H / 2 - 27} size={25} w={800} c={C.ink}>{x}</Words></>;
  const art: Record<Card["k"], ReactNode> = {
    night: <><Pic k="moon" c={C.warm} x={186} y={-250} s={0.7} /><path d={poly([[-260, 200], [260, 200], [260, 251], [-260, 251]])} fill="#3d2a5e" /><Box x={20} y={-80} w={190} h={282} c={C.warm} /><Box x={10} y={-118} w={210} h={44} r={5} c={C.red} /><Words x={115} y={-86} size={28} a="middle" c={C.white}>EMERGENCY</Words><Box x={112} y={-74} w={7} h={276} c={C.plumD} /><G x={mixIn(t, 0.3, -330, -120)} y={64}><path d="M-110 -30H50V-72L128 0L50 72V30H-110Z" fill={C.red} /></G>{foot("Start here, any hour.")}</>,
    ramp: <><path d={poly([[-260, 251], [-260, 214], [150, 60], [260, 60], [260, 251]])} fill={C.blueD} /><path d={poly([[96, 60], [260, 60], [260, 251], [96, 251]])} fill="#0f3265" />{[0, 1, 2, 3].map((q) => <Box key={q} x={134 + q * 32} y={60 + q * 0} w={126 - q * 32} h={191} c={["#2c69ba", "#3d7bcb", "#5790da", "#79aae6"][q]} />)}<Pen d="M-250 132L118 -8M-250 132V206M-66 62V136M118 -8V62" w={9} c={C.white} /><G x={mixIn(t, 0.2, -190, -88)} y={mixIn(t, 0.2, 188, 150)} r={-20} s={1.02}><Wheel><G x={0} y={0}><Person sit top={C.warm2} hair="greybun" glasses low={C.plum} skin={C.s3} look={1} l={[[-34, -108], [6, -92]]} r={[[34, -108], [40, -90]]} /></G></Wheel></G>{foot("The ramp is beside the steps.")}</>,
    lab: <><circle cx={0} cy={70} r={150} fill={C.warm2} />{[-70, 0, 70].map((x, q) => <G key={x} x={x} y={62} s={1.5 * go(t, 0.2 + q * 0.12)}><Box x={-17} y={-72} w={34} h={122} r={17} c={C.white} /><Box x={-17} y={-72} w={34} h={20} c={C.white} /><Box x={-13} y={-10 - q * 10} w={26} h={56 + q * 10} r={13} c={[C.red, C.plumL, C.red][q]} /><Box x={-23} y={-86} w={46} h={18} r={6} c={C.plum} /></G>)}{foot("Ask us first: can I eat?")}</>,
    dialysis: <>{(["file", "pill", "shawl", "plug"] as Icon[]).map((k, q) => <G key={k} x={q % 2 ? 112 : -112} y={q > 1 ? 160 : -26} s={go(t, 0.15 + q * 0.12)}><Tile k={k} c={C.teal} s={0.98} /><Words y={106} size={25} a="middle" c="#124f4b">{["Your file", "Medicine list", "A shawl", "Charger"][q]}</Words></G>)}</>,
    home: <>{["Doctor’s round", "Papers", "Medicines", "Home"].map((w, q) => <G key={w} y={-78 + q * 88} o={go(t, 0.2 + q * 0.2)}><Box x={-224} y={-34} w={448} h={68} r={34} c={q === 3 ? C.warm : "#a63a6a"} /><circle cx={-188} r={25} fill={C.white} /><Words x={-188} y={11} size={31} a="middle" c={C.plum} w={900}>{String(q + 1)}</Words><Words x={-142} y={11} size={32} c={q === 3 ? C.plumD : C.white}>{w}</Words></G>)}</>,
  };
  return <G s={s}><clipPath id={`card${i}`}><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={26} /></clipPath><g clipPath={`url(#card${i})`}><Box x={-W / 2} y={-H / 2} w={W} h={H} c={c.bg} />{art[c.k]}<Words x={-W / 2 + 36} y={-H / 2 + 78} size={58} c={c.ink} w={900} lh={1.02}>{c.title}</Words></g></G>;
}
const mixIn = (t: number, at: number, a: number, b: number) => a + (b - a) * go(t, at, 1);
export { Plate };
