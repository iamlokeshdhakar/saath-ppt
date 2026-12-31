import { memo } from "react";
import type { ReactNode } from "react";
import { blob, long, oval, seeded } from "./draw";
import type { P } from "./draw";
import hindi from "./hindi.json";

/** Enamel paint on a school wall. Sky, grass, yellow and sign red are the colours of the school's own painted rooms; navy and orange are from its badge. */
export const C = {
  ink: "#15110f", white: "#fffdf4", sky: "#56b0e0", pale: "#a9dcf2", deep: "#2679b4", grass: "#7cbd3c", leaf: "#3f9440", dark: "#24692f", sun: "#fcc91f", orange: "#f28a26",
  red: "#d3222f", maroon: "#8e1a28", pink: "#f27ea6", navy: "#1f1b45", night: "#141233", plum: "#33306b", cream: "#fff0cf", wood: "#9b5f35", bark: "#6d4022", grey: "#c9c6bd", slate: "#23483f",
  mane: "#d8691c", lion: "#fbc53a", muzzle: "#ffeab0", skin1: "#c98a58", skin2: "#a86a40", skin3: "#dca473", hair: "#1c1512",
};
const q = (n: number) => Math.round(n * 1000) / 1000;
export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if (o !== undefined && o <= 0.001) return null;
  if (Math.abs(s) < 0.004 || (sx !== undefined && Math.abs(sx) < 0.004) || (sy !== undefined && Math.abs(sy) < 0.004)) return null;
  return <g transform={`translate(${q(x)} ${q(y)})${r ? ` rotate(${q(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${q(s * (sx ?? 1))} ${q(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : q(o)}>{children}</g>;
}
/** One painted shape: flat colour, then a black outline that never sits exactly on it, as a wall painter leaves it. */
export const Paint = memo(function Paint({ d, c, w = 6, k = 1, ink = C.ink, shine, off = 2, o }: { d: string; c: string; w?: number; k?: number; ink?: string; shine?: string; off?: number; o?: number }) {
  if (k <= 0) return null;
  const n = k < 1 ? long(d) : 0;
  return (
    <g strokeLinejoin="round" strokeLinecap="round" opacity={o}>
      <path d={d} fill={c} opacity={k < 1 ? Math.max(0, k * 2 - 1) : undefined} transform={off ? `translate(${off} ${off * 0.7})` : undefined} />
      {shine && k >= 1 && <path d={shine} fill="none" stroke="#fff" strokeWidth={w * 0.8} opacity={0.55} />}
      {w > 0 && <path d={d} fill="none" stroke={ink} strokeWidth={w} strokeDasharray={k < 1 ? `${q(n * Math.min(1, k * 1.5))} ${n}` : undefined} />}
    </g>
  );
});
export const Pen = memo(function Pen({ d, c = C.ink, w = 6, k = 1, o, dash }: { d: string; c?: string; w?: number; k?: number; o?: number; dash?: string }) {
  if (k <= 0) return null;
  const n = k < 1 ? long(d) : 0;
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={o} strokeDasharray={k < 1 ? `${q(n * k)} ${n}` : dash} />;
});
export const SIGN = "Yatra One, Plus Jakarta Sans, system-ui, sans-serif", SANS = "Plus Jakarta Sans, system-ui, sans-serif";
/** Painted words. Each entry is one line. ink is the outline, "none" for flat words. */
export function Words({ x = 0, y = 0, size = 64, c = C.white, a = "start", w, lh = 1.1, o, children, font = SIGN, ink }: { x?: number; y?: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string; ink?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w ?? (font === SIGN ? 400 : 500)} fontFamily={font} fill={c} textAnchor={a} opacity={o} stroke={ink} strokeWidth={ink ? size * 0.17 : undefined} strokeLinejoin="round" paintOrder={ink ? "stroke" : undefined}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  );
}
type Hindi = keyof typeof hindi;
export const wide = (h: Hindi, size: number) => (hindi[h].w * size) / 1000;
export function Hin({ h, x = 0, y = 0, size = 64, c = C.white, ink, a = "start", o }: { h: Hindi; x?: number; y?: number; size?: number; c?: string; ink?: string; a?: "start" | "middle"; o?: number }) {
  if (o !== undefined && o <= 0.001) return null;
  const s = size / 1000;
  return <g transform={`translate(${q(x - (a === "middle" ? wide(h, size) / 2 : 0))} ${q(y)}) scale(${q(s)})`} opacity={o}>{ink && <path d={hindi[h].d} fill={ink} stroke={ink} strokeWidth={170} strokeLinejoin="round" />}<path d={hindi[h].d} fill={c} /></g>;
}

/** The wall itself: a flat colour with the marks of a wide brush. */
export const Wall = memo(function Wall({ c = C.sky, light = "#ffffff", dark = "#0b3550", n = 26, x0 = -2600, x1 = 4200, y0 = -2600, y1 = 4300 }: { c?: string; light?: string; dark?: string; n?: number; x0?: number; x1?: number; y0?: number; y1?: number }) {
  const rows: ReactNode[] = [];
  for (let i = 0; i < n * 7; i++) {
    const y = -700 + ((i * 397) % 3100), x = -900 + ((i * 743) % 3400), l = 240 + seeded(i) * 520, h = 7 + seeded(i + 90) * 20;
    rows.push(<path key={i} d={`M${x} ${y}Q${x + l / 2} ${y - 10 + seeded(i + 5) * 20} ${x + l} ${y + 4}`} stroke={i % 3 ? light : dark} strokeWidth={h} strokeOpacity={i % 3 ? 0.075 : 0.045} fill="none" strokeLinecap="round" />);
  }
  return <g><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={c} />{rows}</g>;
});
/** A band of grass, painted blade by blade. top is where it meets the sky. */
export const Grass = memo(function Grass({ y, c = C.grass, c2 = C.leaf, h = 46, step = 26, x0 = -1500, x1 = 3300, seed = 0 }: { y: number; c?: string; c2?: string; h?: number; step?: number; x0?: number; x1?: number; seed?: number }) {
  let edge = `M${x0} ${y + 3000}V${y}`, more = "", low = "";
  for (let x = x0, i = 0; x < x1; x += step, i++) {
    const a = h * (0.55 + seeded(i + seed) * 0.8), lean = (seeded(i + seed + 40) - 0.5) * 22;
    edge += `Q${x + step * 0.3} ${(y - a * 0.4).toFixed(1)} ${(x + step * 0.5 + lean).toFixed(1)} ${(y - a).toFixed(1)}Q${x + step * 0.75} ${(y - a * 0.3).toFixed(1)} ${x + step} ${y}`;
    more += `M${x + 8} ${(y + 34 + seeded(i + 7) * 20).toFixed(1)}q${(lean * 0.4).toFixed(1)} ${(-a * 0.6).toFixed(1)} ${lean.toFixed(1)} ${(-a * 0.95).toFixed(1)}`;
    low += `M${x + 14} ${(y + 110 + seeded(i + 17) * 60).toFixed(1)}q${(lean * 0.4).toFixed(1)} ${(-a * 0.5).toFixed(1)} ${lean.toFixed(1)} ${(-a * 0.85).toFixed(1)}`;
  }
  return <g><path d={edge + `V${y + 3000}Z`} fill={c} /><path d={more} stroke={c2} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75} /><path d={low} stroke={c2} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.45} /></g>;
});
const cloudD = blob([[-120, 30], [-108, -14], [-64, -34], [-26, -66], [30, -58], [58, -30], [104, -24], [124, 18], [84, 42], [0, 46], [-84, 44]]);
export const Cloud = memo(function Cloud({ x, y, s = 1, w = 0 }: { x: number; y: number; s?: number; w?: number }) { return <G x={x} y={y} s={s}><Paint d={cloudD} c={C.white} w={w} /><Pen d="M-70 14Q-30 -14 6 12M30 18Q56 -2 84 16" c={C.pale} w={8} /></G>; });
const bird = "M-26 -10Q-12 -14 0 2Q12 -16 28 -8";
export const Birds = memo(function Birds({ at, c = C.ink }: { at: P[]; c?: string }) { return <>{at.map(([x, y], i) => <G key={i} x={x} y={y} s={0.7 + (i % 3) * 0.25} r={(i % 2) * -12}><Pen d={bird} w={5} c={c} /></G>)}</>; });
const petal = blob([[0, -8], [17, -34], [0, -56], [-17, -34]]);
export const Flower = memo(function Flower({ x = 0, y = 0, s = 1, c = C.pink, h = 90, w = 5 }: { x?: number; y?: number; s?: number; c?: string; h?: number; w?: number }) {
  return <G x={x} y={y} s={s}><Pen d={`M0 0Q${h * 0.12} ${-h * 0.5} 0 ${-h}`} c={C.dark} w={9} /><Paint d={blob([[2, -h * 0.36], [26, -h * 0.62], [44, -h * 0.58], [30, -h * 0.36]])} c={C.leaf} w={w * 0.8} /><G y={-h - 34}>{[0, 72, 144, 216, 288].map((r) => <G key={r} r={r}><Paint d={petal} c={c} w={w} /></G>)}<Paint d={oval(0, 0, 15)} c={C.sun} w={w} /></G></G>;
});
const crown = blob([[-120, 40], [-140, -20], [-104, -66], [-70, -112], [-8, -124], [52, -116], [104, -78], [138, -26], [116, 36], [50, 60], [-50, 62]]);
const leaves = "M-86 -30q14 -18 30 0M-40 -74q14 -18 30 0M20 -80q14 -18 30 0M66 -32q14 -18 30 0M-20 -20q14 -18 30 0M30 10q14 -18 30 0M-70 20q14 -18 30 0";
export const Tree = memo(function Tree({ x = 0, y = 0, s = 1, w = 7 }: { x?: number; y?: number; s?: number; w?: number }) {
  return <G x={x} y={y} s={s}><Paint d="M-24 0Q-10 -90 -20 -170Q-50 -190 -62 -214L-44 -222Q-24 -200 -8 -196L-4 -240H16L18 -198Q34 -206 50 -226L66 -216Q48 -186 24 -168Q16 -80 30 0Z" c={C.wood} w={w} /><Pen d="M-4 -20Q4 -80 0 -150" c={C.bark} w={5} /><G y={-270}><Paint d={crown} c={C.leaf} w={w} /><Pen d={leaves} c={C.grass} w={8} /></G></G>;
});
export const Sun = memo(function Sun({ x, y, s = 1, face = true }: { x: number; y: number; s?: number; face?: boolean }) {
  return <G x={x} y={y} s={s}>{Array.from({ length: 12 }, (_, i) => <G key={i} r={i * 30}><Paint d="M-13 -74L0 -118L13 -74Z" c={i % 2 ? C.orange : C.sun} w={5} /></G>)}<Paint d={oval(0, 0, 66)} c={C.sun} w={7} />{face && <><path d={oval(-22, -10, 7, 10)} fill={C.ink} /><path d={oval(22, -10, 7, 10)} fill={C.ink} /><Pen d="M-28 16Q0 44 28 16" w={6} /><path d={oval(-42, 12, 9, 6)} fill={C.orange} opacity={0.7} /><path d={oval(42, 12, 9, 6)} fill={C.orange} opacity={0.7} /></>}</G>;
});
/** Checked floor, like the school's own. Drawn flat, in rough perspective. */
export const Floor = memo(function Floor({ y, a = "#d9d4c8", b = "#7d766d" }: { y: number; a?: string; b?: string }) {
  const out: ReactNode[] = [], rows = [0, 34, 80, 144, 236, 370, 600, 1000, 1800];
  for (let r = 0; r < rows.length - 1; r++) for (let i = -14; i < 14; i++) {
    if ((i + r) % 2) continue;
    const f = (yy: number, k: number) => 800 + k * (110 + yy * 0.62);
    out.push(<path key={`${r}-${i}`} d={`M${f(rows[r], i)} ${y + rows[r]}L${f(rows[r], i + 1)} ${y + rows[r]}L${f(rows[r + 1], i + 1)} ${y + rows[r + 1]}L${f(rows[r + 1], i)} ${y + rows[r + 1]}Z`} fill={b} />);
  }
  return <g><rect x={-2600} y={y} width={6800} height={4000} fill={a} />{out}<rect x={-2600} y={y - 16} width={6800} height={18} fill={C.ink} opacity={0.85} /></g>;
});
