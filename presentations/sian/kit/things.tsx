import { memo } from "react";
import type { ReactNode } from "react";
import { C, Felt, G, Line, SANS, Words } from "./felt";
import { blob, box, line, oval, poly, star } from "./draw";
import type { P } from "./draw";

/** A speech bubble. The tail points down, at x = tail. */
export const Say = memo(function Say({ w, h, tail = 0, c = C.white, st = "#c9d3ea", children }: { w: number; h: number; tail?: number; c?: string; st?: string; children?: ReactNode }) {
  const r = Math.min(34, h / 2);
  const d = `M${-w / 2 + r} ${-h / 2}H${w / 2 - r}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + r}V${h / 2 - r}Q${w / 2} ${h / 2} ${w / 2 - r} ${h / 2}H${tail + 20}L${tail - 6} ${h / 2 + 34}L${tail - 14} ${h / 2}H${-w / 2 + r}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - r}V${-h / 2 + r}Q${-w / 2} ${-h / 2} ${-w / 2 + r} ${-h / 2}Z`;
  return <g><Felt d={d} c={c} st={st} pad={5} />{children}</g>;
});
export const Tag = ({ w, children, c = C.white, ink = C.navy, st = C.amber, size = 54, h = size * 1.5 }: { w: number; children: string; c?: string; ink?: string; st?: string; size?: number; h?: number }) =>
  <g><Felt d={box(-w / 2, -h / 2, w, h, 10)} c={c} st={st} pad={6} /><Words y={size * 0.33} size={size} c={ink} a="middle">{children}</Words></g>;

const FLAGS = [C.coral, C.gold, C.leaf, C.white, C.soft];
/** A string of flags from one point to another. */
export const Bunting = memo(function Bunting({ from, to, sag = 60, n = 11, s = 1 }: { from: P; to: P; sag?: number; n?: number; s?: number }) {
  const at = (k: number): P => [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k + Math.sin(k * Math.PI) * sag];
  return <g><Line d={line(Array.from({ length: 9 }, (_, i) => at(i / 8)))} c={C.thread} w={4} />{Array.from({ length: n }, (_, i) => { const p = at((i + 0.5) / n); return <G key={i} x={p[0]} y={p[1]} s={s}><Felt d={poly([[-20, 2], [20, 2], [0, 44]], 6)} c={FLAGS[i % 5]} st={false} pad={3} sh={3} /></G>; })}</g>;
});
/** A small school building, with the horse over the door. */
export const House = memo(function House({ c = C.cream, roof = C.navy, sign = "sian", door = C.coral }: { c?: string; roof?: string; sign?: string; door?: string }) {
  return (
    <g>
      <ellipse cx={0} cy={4} rx={190} ry={14} fill="#0d1433" opacity={0.13} />
      <Felt d={box(-160, -190, 320, 190, 8)} c={c} st={C.amber} pad={6} />
      <Felt d={poly([[-186, -188], [186, -188], [130, -262], [-130, -262]], 10)} c={roof} pad={6} st={C.soft} />
      {[-112, 112].map((x) => <g key={x}><Felt d={box(x - 28, -140, 56, 56, 8)} c={C.sky} st={C.white} pad={4} sh={0} /><Line d={`M${x} -140V-84M${x - 28} -112H${x + 28}`} c={C.white} w={4} /></g>)}
      <Felt d="M-38 0V-92A38 38 0 0 1 38 -92V0Z" c={door} pad={4} sh={0} /><circle cx={22} cy={-52} r={5} fill={C.gold} />
      {sign && <><Felt d={box(-66, -244, 132, 44, 10)} c={C.gold} st={false} pad={3} sh={2} /><Words y={-209} size={42} a="middle" c={C.navy}>{sign}</Words></>}
    </g>
  );
});
export const Tree = memo(function Tree({ c = C.leaf }: { c?: string }) { return <g><Felt d={poly([[-9, 0], [9, 0], [7, -90], [-7, -90]], 4)} c={C.brown} st={false} pad={4} sh={3} /><Felt d={blob([[-54, -90], [-60, -140], [-30, -186], [10, -200], [50, -170], [62, -124], [40, -84], [-10, -76]])} c={c} st={C.mint} /></g>; });
export const Cloud = memo(function Cloud({ c = C.white, st = "#d5e3f3" }: { c?: string; st?: string }) { return <Felt d={blob([[-90, 16], [-84, -18], [-46, -30], [-16, -56], [30, -46], [56, -20], [92, -10], [88, 20], [40, 28], [-40, 28]])} c={c} st={st} sh={4} />; });
export const Sun = memo(function Sun({ r = 60, c = C.gold }: { r?: number; c?: string }) { return <Felt d={star(r * 1.5, 14, 0.78)} c={c} st={C.amber} />; });
export const Kite = memo(function Kite({ a = C.leaf, b = C.amber }: { a?: string; b?: string }) {
  return <g><Felt d={poly([[0, -74], [58, 0], [0, 74], [-58, 0]], 6)} c={a} st={C.gold} pad={5} /><path d={poly([[0, -44], [35, 0], [0, 44], [-35, 0]], 4)} fill={b} /><path d={poly([[0, -20], [16, 0], [0, 20], [-16, 0]], 3)} fill={C.navy} /><Felt d={poly([[-16, 86], [16, 86], [0, 112]], 4)} c={C.coral} st={false} pad={3} sh={2} /></g>;
});
export const Phone = memo(function Phone({ w = 210, h = 420, c = C.white, children }: { w?: number; h?: number; c?: string; children?: ReactNode }) {
  return <g><Felt d={box(-w / 2, -h / 2, w, h, 26)} c={C.ink} st={false} pad={9} /><path d={box(-w / 2, -h / 2, w, h, 20)} fill={c} />{children}<path d={`M-22 ${-h / 2 + 11}H22`} stroke={C.ink} strokeWidth={8} strokeLinecap="round" /></g>;
});
export const Bat = memo(function Bat() { return <g><Line d="M0 -94V-132" c={C.coral} w={13} /><Felt d={box(-15, -98, 30, 98, 12)} c={C.gold} st={C.amber} pad={4} /></g>; });
export const Stumps = memo(function Stumps() { return <g><Line d="M-22 0V-92M0 0V-92M22 0V-92" c={C.amber} w={11} /><Line d="M-26 -98H26" c={C.brown} w={8} /></g>; });
export const Slate = memo(function Slate({ children, w = 190, h = 128, size = 44 }: { children: string; w?: number; h?: number; size?: number }) { return <g><Felt d={box(-w / 2, -h / 2, w, h, 10)} c={C.brown} st={false} pad={8} /><path d={box(-w / 2, -h / 2, w, h, 6)} fill="#28304f" /><Words y={size * 0.33} size={size} a="middle" c={C.cream}>{children}</Words></g>; });
/** An embroidery hoop with cloth in it. */
export const Hoop = memo(function Hoop({ r, c = C.cream, ring = "#c98a4b" }: { r: number; c?: string; ring?: string }) { return <g><circle cx={5} cy={9} r={r + 16} fill="#0d1433" opacity={0.2} /><Felt d={box(-17, -r - 52, 34, 40, 8)} c="#e0b15c" st={false} pad={3} sh={0} /><circle r={r + 8} fill={c} stroke={ring} strokeWidth={24} /><circle r={r + 8} fill="none" stroke="#e8b47a" strokeWidth={5} opacity={0.7} /></g>; });
export const Cup = memo(function Cup({ c = C.coral }: { c?: string }) { return <g><ellipse cx={0} cy={4} rx={52} ry={10} fill={C.white} /><path d="M28 -46q26 0 20 22q-6 14 -26 12" fill="none" stroke={c} strokeWidth={9} /><Felt d={poly([[-30, -56], [30, -56], [23, 0], [-23, 0]], 8)} c={c} pad={4} sh={3} /></g>; });
export const Tick = ({ c = C.leaf, s = 1 }: { c?: string; s?: number }) => <G s={s}><Felt d={oval(0, 0, 24)} c={c} st={false} pad={4} sh={3} /><Line d="M-11 1L-3 10L13 -9" c={C.white} w={7} /></G>;
export const Bell = memo(function Bell() { return <g><Felt d={blob([[-34, 20], [-28, -14], [-14, -36], [14, -36], [28, -14], [34, 20], [0, 28]])} c={C.gold} st={C.amber} pad={5} /><circle cx={0} cy={36} r={9} fill={C.brown} /></g>; });
export const Curtain = memo(function Curtain({ w, h, flip }: { w: number; h: number; flip?: boolean }) {
  return <G sx={flip ? -1 : 1}><Felt d={blob([[0, 0], [w, 0], [w * 0.9, h * 0.32], [w * 0.56, h * 0.62], [w * 0.7, h], [0, h]], 0.7)} c={C.coral} st={C.rose} pad={8} />{[0.2, 0.42, 0.64].map((k) => <Line key={k} d={line([[w * k, 16], [w * k * 0.94, h * 0.34], [w * k * 0.72, h * 0.62], [w * k * 0.84, h - 16]])} c="#c44a38" w={6} />)}</G>;
});
export { SANS };
