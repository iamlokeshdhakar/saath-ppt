import { blob, oval, poly } from "./draw";
import type { P } from "./draw";
import { C, G, Paint, Pen } from "./paint";
import { Limb } from "./lion";

// People as a school wall paints them. Feet at 0,0. Grown-ups are about 350 high, children about 235.
type Hair = "bun" | "plait" | "short" | "crop" | "bob" | "plaits" | "cap";
export type Look = { skin?: string; hair?: Hair; wear?: "saree" | "kurti" | "shirt" | "overall" | "sweater" | "pinafore"; top?: string; low?: string; trim?: string; l?: [P, P]; r?: [P, P]; look?: number; up?: number; mouth?: "smile" | "big" | "o" | "flat"; eyes?: "open" | "closed" | "down" | "swirl"; bindi?: boolean; glasses?: boolean; bag?: string; card?: boolean; back?: boolean; walk?: number; tash?: boolean };
export function Head({ skin = C.skin1, hair = "crop", look = 0, up = 0, mouth = "smile", eyes = "open", bindi, glasses, back, tash }: Look) {
  const c = C.hair;
  return (
    <g>
      {hair === "bun" && <Paint d={oval(back ? 0 : 26, back ? -6 : -34, 20, 18)} c={c} w={4} off={0} />}
      {hair === "plait" && <Paint d={blob([[12, -14], [38, 4], [44, 48], [36, 96], [28, 108], [22, 92], [22, 44], [6, 12]])} c={c} w={4} off={0} />}
      {hair === "plaits" && [-1, 1].map((s) => <G key={s} sx={s}><Paint d={blob([[24, -6], [44, 8], [46, 36], [38, 54], [30, 36], [24, 14]])} c={c} w={4} off={0} /><Paint d={poly([[26, 48], [52, 44], [48, 66], [39, 56], [28, 68]], 3)} c={C.red} w={4} /></G>)}
      {hair === "bob" && <Paint d={blob([[-40, -20], [-45, 14], [-32, 34], [0, 26], [32, 34], [45, 14], [40, -20], [0, -48]])} c={c} w={4} off={0} />}
      <path d={oval(-38, 2, 9, 11) + oval(38, 2, 9, 11)} fill={skin} stroke={C.ink} strokeWidth={4.5} />
      <Paint d={blob([[-38, -8], [-30, -38], [0, -46], [30, -38], [38, -8], [30, 26], [0, 40], [-30, 26]])} c={back ? c : skin} w={5.5} />
      {!back && <>
        {hair === "crop" || hair === "short" || hair === "cap" ? <Paint d={blob([[-38, -8], [-40, -28], [-24, -48], [6, -54], [32, -42], [42, -24], [38, -6], [30, -20], [10, -28], [-12, -22], [-30, -18]])} c={c} w={4} off={0} /> : <Paint d={blob([[-38, 4], [-42, -20], [-28, -46], [0, -54], [28, -46], [42, -20], [38, 4], [28, -16], [0, -36], [-28, -16]])} c={c} w={4} off={0} />}
        <G x={look * 5} y={up * -4}>
          {eyes === "closed" ? <Pen d="M-22 -2Q-14 -9 -7 -2M7 -2Q14 -9 22 -2" w={4.5} /> : eyes === "swirl" ? <Pen d="M-22 -2a7 7 0 1 1 7 7a4 4 0 1 1 3 -6M8 -2a7 7 0 1 1 7 7a4 4 0 1 1 3 -6" w={3.6} /> : <><path d={oval(-15, -2, 9.5, 10.5) + oval(15, -2, 9.5, 10.5)} fill="#fff" stroke={C.ink} strokeWidth={3} /><path d={oval(-15 + look * 4, (eyes === "down" ? 4 : -1) - up * 4, 5, 6) + oval(15 + look * 4, (eyes === "down" ? 4 : -1) - up * 4, 5, 6)} fill={C.ink} /></>}
          <Pen d="M-24 -18Q-15 -24 -7 -19M7 -19Q15 -24 24 -18" w={4} />
          <Pen d="M-1 4Q-5 11 2 11" w={3.4} o={0.7} />
          {mouth === "big" ? <Paint d="M-13 17Q0 21 13 17Q11 33 0 33Q-11 33 -13 17Z" c={C.red} w={3.6} off={0} /> : mouth === "o" ? <Paint d={oval(0, 23, 6, 7)} c={C.maroon} w={3.4} off={0} /> : <Pen d={mouth === "flat" ? "M-9 22H9" : "M-13 18Q0 30 13 18"} w={4} />}
          {tash && <path d="M-16 16Q-6 8 0 13Q6 8 16 16Q6 19 0 16Q-6 19 -16 16Z" fill={c} />}
          {bindi && <path d={oval(0, -20, 4)} fill={C.red} />}
          {glasses && <Pen d={oval(-15, -2, 13) + oval(15, -2, 13) + "M-2 -4H2"} w={3.4} />}
        </G>
      </>}
      {hair === "cap" && <G y={-30}><Paint d="M-44 4Q-42 -34 0 -36Q42 -34 44 4Q0 -10 -44 4Z" c={C.red} w={5} /><Paint d="M10 -4Q50 -10 66 6Q40 10 12 4Z" c={C.maroon} w={5} /></G>}
    </g>
  );
}
const Shoe = ({ x, y = 0, c = C.ink }: { x: number; y?: number; c?: string }) => <Paint d={blob([[x - 15, y], [x - 12, y - 13], [x + 6, y - 14], [x + 22, y - 4], [x + 16, y + 2]])} c={c} w={4} off={0} />;
const check = (d: string) => <><Pen d={d} c={C.sky} w={3} o={0.9} /></>;
const skirt = poly([[-34, -92], [34, -92], [50, -48], [-50, -48]], 6), pina = poly([[-26, -142], [26, -142], [32, -92], [50, -46], [-50, -46], [-32, -92]], 6);
export function Kid(p: Look) {
  const { skin = C.skin1, wear = "sweater", l = [[-46, -112], [-50, -82]], r = [[46, -112], [50, -82]], back, walk = 0, bag, card, hair = "crop", top, low } = p, girl = hair === "plaits" || hair === "bob" || hair === "plait" || hair === "bun";
  const a = Math.sin(walk) * 14, sleeve = top ?? (wear === "sweater" ? "#6f4526" : C.white);
  return (
    <g>
      {[-1, 1].map((s) => { const x = s * 16 + s * a; return <g key={s}><Limb pts={[[s * 16, -54], [x, -14]]} w={girl ? 13 : 20} c={girl ? skin : low ?? C.navy} ink={4} />{girl && <Limb pts={[[x, -26], [x, -14]]} w={14} c={C.white} ink={4} />}<Shoe x={x} /></g>; })}
      {bag && !back && <Paint d={blob([[-44, -148], [-30, -158], [30, -158], [44, -148], [48, -92], [-48, -92]])} c={bag} w={5} />}
      <Limb pts={[[-30, -138], l[0], l[1]]} w={16} c={skin} ink={4} /><Limb pts={[[-30, -138], [(-30 + l[0][0]) / 2, (-138 + l[0][1]) / 2], l[0]]} w={wear === "sweater" ? 21 : 19} c={sleeve} ink={4} />
      {wear === "pinafore" ? <><Paint d={blob([[-34, -146], [0, -152], [34, -146], [36, -100], [-36, -100]])} c={C.white} w={5} /><Paint d={pina} c={C.maroon} w={5} />{check("M-18 -138L-30 -50M0 -140V-50M18 -138L30 -50M-30 -118H30M-34 -92H34M-42 -68H42")}</> :
        <>{girl ? <><Paint d={skirt} c={low ?? C.maroon} w={5} />{!low && check("M-16 -90L-26 -52M0 -90V-52M16 -90L26 -52M-42 -70H42")}</> : <Paint d={poly([[-32, -92], [32, -92], [32, -52], [4, -52], [0, -66], [-4, -52], [-32, -52]], 5)} c={low ?? C.navy} w={5} />}
          <Paint d={blob([[-34, -146], [0, -152], [34, -146], [38, -108], [34, -80], [0, -76], [-34, -80], [-38, -108]])} c={sleeve} w={5} /></>}
      {!back && !top && <><Paint d="M-20 -150L0 -128L20 -150L26 -140L0 -116L-26 -140Z" c={C.white} w={4} off={0} />{wear === "sweater" && <Paint d={poly([[-5, -128], [5, -128], [8, -98], [0, -88], [-8, -98]], 2)} c={C.red} w={3.4} off={0} />}</>}
      {!back && card && <><Pen d="M-22 -148L0 -100L22 -148" c={C.red} w={6} /><Paint d={poly([[-12, -102], [12, -102], [12, -72], [-12, -72]], 3)} c={C.white} w={3.6} off={0} /></>}
      <Limb pts={[[30, -138], r[0], r[1]]} w={16} c={skin} ink={4} /><Limb pts={[[30, -138], [(30 + r[0][0]) / 2, (-138 + r[0][1]) / 2], r[0]]} w={wear === "sweater" ? 21 : 19} c={sleeve} ink={4} />
      {bag && back && <Paint d={blob([[-36, -146], [0, -154], [36, -146], [42, -92], [0, -82], [-42, -92]])} c={bag} w={5} />}
      <G y={-188}><Head {...p} skin={skin} hair={hair} /></G>
    </g>
  );
}
export function Adult(p: Look) {
  const { skin = C.skin1, wear = "saree", top = C.red, low = C.navy, trim = C.red, l = [[-58, -196], [-54, -140]], r = [[58, -196], [54, -140]], hair = "bun", back, walk = 0 } = p, a = Math.sin(walk) * 16;
  const arm = (s: 1 | -1, q: [P, P]) => <><Limb pts={[[s * 36, -240], q[0], q[1]]} w={17} c={skin} ink={4} /><Limb pts={[[s * 36, -240], [(s * 36 + q[0][0]) / 2, (-240 + q[0][1]) / 2], q[0]]} w={23} c={wear === "saree" ? top : wear === "overall" ? C.white : top} ink={4} /></>;
  return (
    <g>
      {wear === "saree" ? <>
        <Shoe x={-16 + a} c={C.maroon} /><Shoe x={18 - a} c={C.maroon} />{arm(-1, l)}
        <Paint d={blob([[-40, -250], [0, -258], [40, -250], [40, -190], [-40, -190]])} c={top} w={5} />
        <Paint d={blob([[-38, -196], [38, -200], [54, -110], [62, -10], [0, -4], [-62, -10], [-52, -110]])} c="#f3e3c3" w={6} /><path d="M-60 -34Q0 -20 60 -34L62 -10Q0 0 -62 -10Z" fill={trim} />
        <Paint d={blob([[-40, -206], [-10, -224], [34, -254], [44, -240], [40, -200], [30, -176], [-30, -170]])} c="#f3e3c3" w={5} /><Pen d="M-36 -204Q0 -216 36 -250" c={trim} w={10} /><Pen d="M-6 -176Q4 -100 -4 -36M16 -176Q30 -100 26 -36" c={trim} w={3.5} o={0.6} />
      </> : wear === "kurti" ? <>
        <Shoe x={-16 + a} c={C.maroon} /><Shoe x={18 - a} c={C.maroon} /><Limb pts={[[-16, -90], [-16 + a, -18]]} w={24} c={low} ink={4} /><Limb pts={[[16, -90], [18 - a, -18]]} w={24} c={low} ink={4} />{arm(-1, l)}
        <Paint d={blob([[-40, -250], [0, -258], [40, -250], [42, -180], [58, -74], [0, -66], [-58, -74], [-42, -180]])} c={top} w={6} /><path d="M-56 -92Q0 -80 56 -92L58 -76Q0 -66 -58 -76Z" fill={trim} />
      </> : <>
        <Shoe x={-18 + a} /><Shoe x={20 - a} /><Limb pts={[[-18, -150], [-18 + a, -18]]} w={32} c={low} ink={5} /><Limb pts={[[18, -150], [20 - a, -18]]} w={32} c={low} ink={5} />{arm(-1, l)}
        <Paint d={blob([[-42, -250], [0, -258], [42, -250], [46, -180], [42, -138], [0, -134], [-42, -138], [-46, -180]])} c={wear === "overall" ? C.white : top} w={6} />
        {wear === "overall" ? <><Paint d={poly([[-28, -214], [28, -214], [40, -134], [-40, -134]], 6)} c={low} w={5} /><Pen d="M-26 -212L-30 -252M26 -212L30 -252" c={low} w={11} /><path d={oval(-8, -180, 9, 6) + oval(-30, -238, 6, 4)} fill={C.sun} /><path d={oval(14, -160, 7, 5) + oval(24, -226, 5, 4)} fill={C.red} /><path d={oval(8, -196, 5, 4)} fill={C.sky} /></> : !back && <><Pen d="M-16 -256L0 -236L16 -256M0 -236V-140" w={4} /></>}
      </>}
      {arm(1, r)}
      <G y={-292}><Head {...p} skin={skin} hair={hair} /></G>
    </g>
  );
}
