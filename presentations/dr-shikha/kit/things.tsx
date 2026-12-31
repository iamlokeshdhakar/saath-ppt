import type { ReactNode } from "react";
import { C, Flat, G, HAND, HIND, Ink, Pen, ROZHA, Rosette, Rupee, Stamp, TYPE, Words, smallRosette } from "./print";
import { Doctor, Head, Person } from "./people";
import { blob, box, cut, disc, line, sway } from "./draw";

// ---------- money things
export const Coin = ({ s = 1, y = 0, x = 0, r = 0 }: { s?: number; x?: number; y?: number; r?: number }) => <G x={x} y={y} s={s} r={r}><Ink d={disc(0, 0, 60, 60, 12, 0.004)} fill={C.sun} /><circle r={46} fill="none" stroke={C.ink} strokeWidth={3} /><Rupee s={0.9} /></G>;
const coin = cut([[-24, -5], [24, -5], [24, 5], [-24, 5]], 5, 0.3);
export const Stack = ({ n, x = 0, y = 0 }: { n: number; x?: number; y?: number }) => <G x={x} y={y}>{Array.from({ length: n }, (_, i) => <G key={i} x={(i % 3) - 1} y={-6 - i * 11}><Flat d={coin} fill={C.sun} w={3} /></G>)}</G>;

export const Clock = ({ h, r = 60 }: { h: number; r?: number }) => <g><circle r={r} fill={C.paper} stroke={C.ink} strokeWidth={5} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${-r * 0.84}V${-r * (i % 3 ? 0.76 : 0.66)}`} transform={`rotate(${i * 30})`} stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />)}<path d={`M0 0V${-r * 0.46}`} transform={`rotate(${h * 30})`} stroke={C.ink} strokeWidth={7} strokeLinecap="round" /><path d={`M0 0V${-r * 0.7}`} transform={`rotate(${h * 360})`} stroke={C.red} strokeWidth={5} strokeLinecap="round" /><circle r={5} fill={C.ink} /></g>;
export const Token = ({ n, c = C.sun }: { n: number; c?: string }) => <g><Ink d={disc(0, 0, 25, 25, 12, 0.005)} fill={c} w={3.5} off={3} /><Words y={9} size={26} a="middle" font={HIND} w={700}>{String(n)}</Words></g>;

export const Lens = ({ s = 1 }: { s?: number }) => <G s={s}><path d="M22 22L58 62" stroke={C.ink} strokeWidth={19} strokeLinecap="round" /><path d="M26 26L58 62" stroke={C.red} strokeWidth={10} strokeLinecap="round" /><circle r={32} fill={C.paper} fillOpacity={0.55} stroke={C.ink} strokeWidth={8} /><path d="M-16 -10Q-10 -20 2 -20" fill="none" stroke={C.white} strokeWidth={5} strokeLinecap="round" /></G>;
// ---------- the building: a bank below, the clinic above, the stairs between them. Ground at y 0
const stepsUp = Array.from({ length: 10 }, (_, i) => `L${-372 + i * 15.5} ${-(i + 1) * 25.5}L${-372 + (i + 1) * 15.5} ${-(i + 1) * 25.5}`).join("");
const STAIR = `M-372 0${stepsUp}V0Z`;
export function Building({ t, day = 0.5, climb, shut, busy = true }: { t: number; day?: number; climb?: number; shut?: boolean; busy?: boolean }) {
  const p = climb ?? 0, cx = -400 + p * 165, cy = -p * 255;
  return (
    <g>
      <Ink d={box(-392, -556, 784, 556, 3, 0.6)} fill={C.cream} />
      <path d="M-390 -278H390V-554H-390Z" fill={C.blush} /><path d="M-212 -254H390V-2H-212Z" fill={C.sky} /><path d="M-390 -278H-212V-2H-390Z" fill="#f3dfc0" />
      <Flat d={box(-392, -280, 784, 26, 2, 0.4)} fill={C.cream} />
      <path d="M-388 -281H-214V-252H-388Z" fill="#f3dfc0" /><Pen d="M-392 -280V-252" />
      <Flat d={STAIR} fill={C.wood} w={3.5} /><Pen d="M-380 -62L-224 -318M-380 -62V-2M-224 -318V-258" w={5} c={C.plum} />
      <Pen d="M-212 -254V-2" w={4} />
      {/* the bank */}
      <G x={118} y={-4}>
        {shut ? <><Flat d={box(-300, -236, 540, 234, 2, 0.4)} fill="#a9b9cf" /><Pen d={Array.from({ length: 10 }, (_, i) => `M-298 ${-214 + i * 22}H238`).join("")} w={2.5} o={0.55} /></> : <>
          <G x={64} y={-10} s={0.56}><Person top={C.mint} low={C.plum} trim={C.white} wear="shirt" hair="short" glasses tash look={-1} l={[[-62, -196], [-76, -172 + sway(t, 1.6, 5)]]} r={[[60, -200], [44, -170]]} /></G>
          <Pen d="M-30 -112V-186H190V-112" w={5} c={C.plum} /><Pen d="M25 -112V-186M135 -112V-186" w={3} o={0.35} />
          <Ink d={box(-60, -112, 290, 110, 3, 0.6)} fill={C.wood} /><Pen d="M-60 -84H230" w={3} o={0.5} /><Stack n={5} x={146} y={-112} /><Stack n={3} x={196} y={-112} />
          {busy && <G x={-190} y={0} s={0.56}><Person top={C.sun} low={C.blue} hair="bald" wear="shirt" trim={C.white} tash look={1} r={[[72, -204], [104, -214]]} /></G>}
        </>}
      </G>
      <G x={-62} y={-231}><Ink d={box(-104, -20, 208, 40, 3, 0.6)} fill={C.blue} /><Words y={12} size={30} a="middle" c={C.white} font={HIND} w={700} ls={8}>BANK</Words></G>
      {/* the clinic */}
      <G x={300} y={-440}><Clock h={6} r={30} /></G>
      <G x={-20} y={-282}>
        <G x={120} s={0.56}><Doctor look={-1} l={[[-74, -208], [-116, -226]]} r={[[60, -200], [46, -158]]} /></G>
        <G x={6} s={0.56}><Person top={C.blue} low={C.sun} hair="long" look={1} skin={C.skin2} r={[[62, -204], [104, -222]]} /></G><G x={72} y={-130} s={0.5}><Lens /></G>
        <Ink d={box(200, -78, 170, 78, 3, 0.6)} fill={C.wood} /><Flat d={box(232, -100, 60, 22, 2, 0.3)} fill={C.paper} w={3} />
      </G>
      <G x={-150} y={-452}><Flat d={box(-34, -44, 68, 88, 2, 0.4)} fill={C.paper} w={3.5} /><circle cy={-10} r={16} fill={C.sun} stroke={C.ink} strokeWidth={3} /><Pen d="M-18 20H18M-18 32H6" w={3} /></G>
      <Flat d={box(-404, -578, 808, 26, 3, 0.6)} fill={C.plum} />
      <G y={-606}><Ink d={box(-236, -34, 472, 62, 3, 0.6)} fill={C.red} /><Words y={13} size={35} a="middle" c={C.white}>Dr. Shikha’s Skin Clinic</Words></G>
      {climb !== undefined && <G x={cx} y={cy} s={0.56}><Person top={C.leaf} low={C.cream} hair="plait" look={1} walk={Math.sin(t * 6) * (p > 0 && p < 1 ? 0.6 : 0)} r={[[58, -210], [70, -178]]} /></G>}
      <rect width={0} height={0} opacity={day} />
    </g>
  );
}
/** The snack stall next door. */
export const Stall = ({ t }: { t: number }) => (
  <g>
    <G x={6} y={-8} s={0.58}><Person top={C.white} low={C.blue} hair="short" wear="tee" tash look={-1} l={[[-58, -190], [-80 + sway(t, 1.2, 8), -176]]} /></G>
    <Pen d="M-112 -120V-262M112 -120V-262" w={7} /><Ink d={box(-124, -124, 248, 120, 4, 0.8)} fill={C.sun} /><Words y={-54} size={30} a="middle" font={HIND} w={700} ls={2}>FAST FOOD</Words>
    {[0, 1, 2, 3, 4, 5].map((i) => <Flat key={i} d={cut([[-138 + i * 46, -284], [-92 + i * 46, -284], [-92 + i * 46, -236], [-115 + i * 46, -222], [-138 + i * 46, -236]], 6, 0.4)} fill={i % 2 ? C.white : C.red} w={3.5} />)}
    <Pen d={line([[-80, -140], [-74 + sway(t, 2, 4), -158], [-84, -176], [-76, -196]])} c={C.white} w={5} o={0.8} />
  </g>
);
export const Auto = () => (
  <g>
    <path d="M-108 -178H52L92 -92H-108Z" fill={C.sky} />
    <G x={18} y={-22} s={0.46}><Person top={C.sun} low={C.plum} trim={C.white} wear="shirt" hair="short" tash look={1} r={[[64, -190], [104, -196]]} l={[[-40, -190], [30, -178]]} /></G>
    <Ink d={cut([[-126, -92], [-50, -92], [-44, -58], [10, -56], [58, -92], [98, -92], [120, -44], [112, -24], [-126, -24]], 12, 0.6)} fill={C.leaf} /><Pen d="M-50 -92V-168M52 -178L96 -92" w={6} /><Pen d="M-120 -62H-52" c={C.sun} w={8} />
    <Flat d={blob([[-132, -92], [-130, -168], [-104, -196], [30, -196], [64, -176], [40, -170], [-50, -168], [-54, -92]], 0.4)} fill={C.sun} /><circle cx={106} cy={-70} r={10} fill={C.paper} stroke={C.ink} strokeWidth={3.5} />
    {[-84, 88].map((x) => <g key={x}><circle cx={x} cy={-22} r={24} fill={C.ink} /><circle cx={x} cy={-22} r={9} fill={C.grey} /></g>)}
  </g>
);

// ---------- the passbook
const bookD = box(-430, -290, 860, 580, 14, 1);
export function OpenBook({ children }: { children?: ReactNode }) {
  return <g><Ink d={bookD} fill={C.plum} off={9} /><Flat d={box(-414, -276, 410, 552, 6, 0.6)} fill={C.paper} /><Flat d={box(4, -276, 410, 552, 6, 0.6)} fill={C.paper} /><Pen d={Array.from({ length: 9 }, (_, i) => `M-396 ${-176 + i * 50}H-22M22 ${-176 + i * 50}H396`).join("")} c={C.rule} w={3} />{children}</g>;
}
export function BookCover({ name, s = 1 }: { name?: string[]; s?: number }) {
  return (
    <G s={s}><Ink d={box(-200, -280, 400, 560, 16, 1)} fill={C.plum} off={8} /><path d="M-200 -264Q-200 -280 -184 -280H-164V280H-184Q-200 280 -200 264Z" fill={C.ink} opacity={0.35} />
      <G y={-70}><g opacity={0.75}><path d={smallRosette} transform="scale(2.5)" fill="none" stroke={C.sun} strokeWidth={0.9} /></g><circle r={50} fill={C.plum} stroke={C.sun} strokeWidth={4} /><G s={0.62} y={6}><Head skin={C.skin3} hair="bun" eyes="closed" /></G></G>
      <Words x={14} y={106} size={56} a="middle" c={C.sun} lh={1}>{["Skin", "Passbook"]}</Words>
      {name ? <Words x={14} y={214} size={22} a="middle" c={C.cream} font={HIND} w={500}>{name}</Words> : <Pen d="M-90 226H118" c={C.cream} w={3} o={0.6} />}
    </G>
  );
}

// ---------- the five sample pages. 320 by 410
const Umbrella = ({ c = C.red }: { c?: string }) => <g><Pen d="M0 -8V84q0 16 15 16t14 -14" w={6} /><Flat d={cut([[-82, 0], [-62, -46], [0, -72], [62, -46], [82, 0], [54, -13], [27, 0], [0, -13], [-27, 0], [-54, -13]], 9, 0.4)} fill={c} /><Pen d="M0 -72V-13M-28 -58L-27 0M28 -58L27 0" w={3} /></g>;
const Drop = ({ x, y, s = 1, c = C.blue }: { x: number; y: number; s?: number; c?: string }) => <path d="M0 -12C9 0 11 5 11 10A11 11 0 0 1 -11 10C-11 5 -9 0 0 -12Z" transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={C.ink} strokeWidth={3} />;
const Art = ({ i, t = 900 }: { i: number; t?: number }) => {
  if (i === 0) return <g>{Array.from({ length: 10 }, (_, k) => <path key={k} d="M0 -64V-84" transform={`rotate(${k * 36 + 18 + sway(t, 12, 8)})`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />)}<Ink d={disc(0, 0, 54, 54, 12, 0.004)} fill={C.sun} /><Pen d="M-20 -8h1M20 -8h1" w={10} /><Pen d="M-13 10q13 11 26 0" />
    <Flat d={blob([[-56, -28], [-40, -58], [0, -70], [40, -58], [56, -28], [0, -40]], 0.5)} fill={C.red} /><circle cy={-76} r={12} fill={C.white} stroke={C.ink} strokeWidth={4} /><Flat d={cut([[-58, -40], [58, -40], [60, -22], [-60, -22]], 8, 0.4)} fill={C.white} />
    <Flat d={cut([[-52, 34], [52, 34], [48, 56], [30, 58], [36, 92], [12, 92], [10, 58], [-48, 56]], 8, 0.5)} fill={C.blue} /><Pen d="M18 76H32M16 66H30" c={C.white} w={3} />
    <G x={-96} y={-58} s={0.62}><Flat d={blob([[-60, 20], [-56, -10], [-24, -20], [4, -40], [36, -20], [62, -4], [60, 20]], 0.5)} fill={C.white} />{[-34, 0, 34].map((x) => <Drop key={x} x={x} y={46} />)}</G></g>;
  if (i === 1) return <g><Flat d={box(-74, -100, 148, 128, 3, 0.5)} fill={C.sun} /><path d={box(-60, -86, 120, 114, 2, 0.4)} fill={C.paper} stroke={C.ink} strokeWidth={3.5} /><G y={-22} s={1.02}><Head hair="long" skin={C.skin2} cheek blush={false} look={-0.2} /></G>
    <path d="M-104 26Q-52 88 0 34Q52 88 104 26" fill="none" stroke={C.ink} strokeWidth={17} strokeLinecap="round" /><path d="M-104 26Q-52 88 0 34Q52 88 104 26" fill="none" stroke={C.red} strokeWidth={10} strokeLinecap="round" />{[-104, 0, 104].map((x) => <g key={x}><path d={`M${x} 24V96`} stroke={C.ink} strokeWidth={13} strokeLinecap="round" /><path d={`M${x} 24V96`} stroke={C.sun} strokeWidth={6} strokeLinecap="round" /><circle cx={x} cy={18} r={10} fill={C.sun} stroke={C.ink} strokeWidth={3.5} /><path d={`M${x - 20} 100H${x + 20}`} stroke={C.ink} strokeWidth={9} strokeLinecap="round" /></g>)}</g>;
  if (i === 2) return <g><Ink d={cut([[-46, -10], [46, -10], [52, 90], [-52, 90]], 14, 0.6)} fill={C.white} /><Flat d={box(-56, -40, 112, 32, 8, 0.5)} fill={C.mint} /><Words y={58} size={30} a="middle" font={HIND} w={700}>light</Words>
    <G x={102} y={-34} s={0.92}><Head hair="short" skin={C.skin1} eyes="closed" mouth="o" /></G><Pen d="M14 -40V-74Q14 -90 32 -78L86 -6" c={C.ink} w={13} /><Pen d="M14 -40V-74Q14 -90 32 -78L86 -6" c={C.sun} w={6} />{[[-104, -40], [-92, 10], [-112, 52]].map(([x, y]) => <Drop key={y} x={x} y={y + sway(t, 2.6, 3, y)} s={1.1} c={C.sky} />)}</g>;
  if (i === 3) return <g><G x={-72} y={-40} s={0.66}><Umbrella c={C.blue} /></G>{[[-120, 20], [-100, 48], [-16, 0], [-30, 34]].map(([x, y]) => <Drop key={x} x={x} y={y} s={0.7} />)}
    <Flat d={blob([[40, -96], [92, -96], [92, 0], [104, 54], [78, 84], [10, 84], [-8, 62], [20, 34], [42, 0]], 0.5)} fill={C.skin1} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={-6 + k * 21} cy={74 - k * 1.5} r={13 - k} fill={C.skin1} stroke={C.ink} strokeWidth={4} />)}<circle cx={-26} cy={68} r={17} fill={C.skin1} stroke={C.ink} strokeWidth={4} /><Flat d={cut([[36, -112], [98, -112], [98, -72], [36, -72]], 5, 0.4)} fill={C.plum} />
    <Ink d={cut([[-70, 88], [116, 88], [122, 108], [-76, 108]], 5, 0.6)} fill={C.sun} /></g>;
  return <g>{[[-96, -46, C.red, 38], [-52, -74, C.sun, 26], [92, -56, C.blue, 34], [112, 6, C.mint, 28], [-112, 22, C.rose, 26]].map(([x, y, c, r], k) => <path key={k} d={disc(x as number, y as number, r as number, r as number, 8, 0.12)} fill={c as string} opacity={0.9} />)}
    <Head hair="long" skin={C.skin1} eyes="closed" mouth="smile" /><Pen d="M-27 8q-4 10 4 18M27 8q4 10 -4 18M-8 -26q8 -5 16 0" c={C.white} w={7} /><G x={-2} y={84}><Ink d={blob([[-58, -20], [58, -20], [40, 24], [-40, 24]], 0.5)} fill={C.white} /><Flat d={disc(0, -20, 58, 10, 10, 0.01)} fill={C.cream} /></G></g>;
};
export const PAGE = [
  { head: ["Sunscreen isn’t", "only for summer"], hin: "Baarish mein bhi. Sardi mein bhi." },
  { head: ["Hands off", "your face"], hin: "Dabaoge, to daag reh sakta hai." },
  { head: ["Oily skin needs", "moisturiser too"], hin: "Halka wala, bina tel ka." },
  { head: ["Dry between", "your toes"], hin: "Baarish mein, pehle pair sukhao." },
  { head: ["Cream first.", "Colour later."], hin: "Baad mein ragadna nahi." },
];
const ground = ["#cfe0f6", "#fbd9c9", "#dcefe3", "#ffe6a8", "#ffe9c4"];
export function Page({ i, t = 900, stampAt, r = 0, s = 1, note = true }: { i: number; t?: number; stampAt?: number; r?: number; s?: number; note?: boolean }) {
  const p = PAGE[i];
  return (
    <G r={r} s={s}>
      <Ink d={box(-160, -205, 320, 410, 10, 0.8)} fill={C.paper} off={7} />
      <path d="M-154 -199H154V-172H-154Z" fill={C.plum} /><Words x={-142} y={-180} size={15} c={C.cream} font={HIND} w={700} ls={1}>SKIN PASSBOOK</Words><Words x={142} y={-180} size={15} c={C.sun} a="end" font={TYPE} w={700}>{`page ${i + 1}`}</Words>
      <path d="M-154 -170H154V28H-154Z" fill={ground[i]} /><G y={-70} s={0.82}><Art i={i} t={t} /></G><Pen d="M-156 28H156" w={3.5} />
      <Words y={68} size={35} a="middle" lh={1.02}>{p.head}</Words><Words y={134} size={19.5} a="middle" font={HAND} c={C.blue}>{p.hin}</Words>
      <Pen d="M-146 150H146" c={C.rule} w={3} /><Words x={-144} y={170} size={12.5} font={HIND} w={500}>Dr. Shikha Shivhare, MD</Words><Words x={-144} y={187} size={12.5} font={HIND} w={500}>Reg. no. ____________</Words>
      {note && <Words x={144} y={187} size={12.5} a="end" font={HIND} w={700} c={C.red}>Sample by Saath</Words>}
      {stampAt !== undefined && <G x={108} y={-12} s={0.56}><Stamp t={t} at={stampAt} lines={["OK"]} size={48} round r={-14} c={C.leaf} /></G>}
    </G>
  );
}
export const plain = { ROZHA };

// ---------- advice that went round without a doctor
export function FakeNote({ lines, s = 1, r = 0, c = C.mint, quiet }: { lines: string[]; s?: number; r?: number; c?: string; quiet?: boolean }) {
  return (
    <G s={s} r={r}><Ink d={box(-230, -110, 460, 220, 6, 0.8)} fill={c} off={6} /><path d="M-214 -94H214V94H-214Z" fill="none" stroke={C.ink} strokeWidth={2.5} strokeDasharray="7 5" />
      <G x={-136}><path d={smallRosette} transform="scale(1.45)" fill="none" stroke={C.ink} strokeWidth={0.9} opacity={0.55} /><circle r={30} fill={C.paper} stroke={C.ink} strokeWidth={3} /><Words y={15} size={44} a="middle">?</Words></G>
      <Words x={62} y={quiet ? -30 : lines.length > 1 ? -12 : 10} size={38} a="middle" lh={1.05}>{lines}</Words>{!quiet && <Words x={62} y={74} size={18} a="middle" font={TYPE} w={700}>FORWARDED MANY TIMES</Words>}
    </G>
  );
}

export function Phone({ w = 260, h = 470, children, c = C.ink }: { w?: number; h?: number; children?: ReactNode; c?: string }) { return <g><Flat d={box(-w / 2, -h / 2, w, h, 26, 0.4)} fill={c} /><path d={box(-w / 2 + 13, -h / 2 + 13, w - 26, h - 26, 16, 0.2)} fill={C.paper} />{children}</g>; }
export function Say({ w, h, children, tail = -1, c = C.white }: { w: number; h: number; children?: ReactNode; tail?: number; c?: string }) {
  return <g><Ink d={cut([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [tail * w * 0.22 + 18, h / 2], [tail * w * 0.34, h / 2 + 34], [tail * w * 0.22 - 18, h / 2], [-w / 2, h / 2]].sort(() => 0) as [number, number][], 14, 0.6)} fill={c} />{children}</g>;
}
export { Rosette };
