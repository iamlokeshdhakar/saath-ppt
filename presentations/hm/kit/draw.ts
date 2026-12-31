// Shapes and time. Everything in the presentation is drawn from these.
export type P = [number, number];
const f = (n: number) => Math.round(n * 10) / 10;

/** Straight sides, rounded corners. */
export function poly(pts: P[], r = 8): string {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n];
    const la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
    const ra = Math.min(r, la / 2), rc = Math.min(r, lc / 2);
    d += `${i ? "L" : "M"}${f(b[0] + ((a[0] - b[0]) / la) * ra)} ${f(b[1] + ((a[1] - b[1]) / la) * ra)}Q${f(b[0])} ${f(b[1])} ${f(b[0] + ((c[0] - b[0]) / lc) * rc)} ${f(b[1] + ((c[1] - b[1]) / lc) * rc)}`;
  }
  return d + "Z";
}
/** A box standing on y = 0, centred on x = 0. */
export const cube = (w: number, h: number, r = 8) => poly([[-w / 2, -h], [w / 2, -h], [w / 2, 0], [-w / 2, 0]], r);
export const box = (x: number, y: number, w: number, h: number, r = 14) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r);
export const oval = (x: number, y: number, rx: number, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`;
/** An arch block standing on y = 0: w wide, th thick, legs of height leg. */
export const arch = (w: number, th: number, leg = 0) => { const R = w / 2, r = R - th; return `M${-R} 0V${-leg}A${R} ${R} 0 0 1 ${R} ${-leg}V0H${r}V${-leg}A${r} ${r} 0 0 0 ${-r} ${-leg}V0Z`; };
/** Half a circle, flat side down on y = 0. */
export const half = (r: number) => `M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z`;
/** A tall round-topped piece on y = 0. */
export const peg = (w: number, h: number, r = w / 2) => `M${-w / 2} -6V${-h + r}A${w / 2} ${r} 0 0 1 ${w / 2} ${-h + r}V-6Q${w / 2} 0 ${w / 2 - 6} 0H${-w / 2 + 6}Q${-w / 2} 0 ${-w / 2} -6Z`;
/** One stone of an arch, between two angles. 180 is the left foot, 0 the right foot. */
export function stone(r0: number, r1: number, a0: number, a1: number): string {
  const q = (r: number, a: number) => { const z = (a * Math.PI) / 180; return `${f(Math.cos(z) * r)} ${f(-Math.sin(z) * r)}`; };
  return `M${q(r1, a0)}A${r1} ${r1} 0 0 1 ${q(r1, a1)}L${q(r0, a1)}A${r0} ${r0} 0 0 0 ${q(r0, a0)}Z`;
}
export const on = (r: number, a: number): P => [Math.cos((a * Math.PI) / 180) * r, -Math.sin((a * Math.PI) / 180) * r];
/** An open curve through the points. */
export function line(pts: P[]): string {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d;
}
/** Lighter (k > 0) or darker (k < 0). */
export function shade(hex: string, k: number): string {
  const n = parseInt(hex.slice(1), 16), to = k > 0 ? 255 : 0, a = Math.abs(k);
  return "#" + [16, 8, 0].map((s) => Math.round(((n >> s) & 255) * (1 - a) + to * a).toString(16).padStart(2, "0")).join("");
}

// Time
export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 to 1 between start and start + dur, easing out. */
export const go = (t: number, start: number, dur = 0.7) => 1 - Math.pow(1 - clamp((t - start) / dur), 3);
/** Like go, with a small spring at the end. */
export const pop = (t: number, start: number, dur = 0.6) => { const x = clamp((t - start) / dur); return x === 0 || x === 1 ? x : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
export const smooth = (t: number, start: number, dur = 1) => { const x = clamp((t - start) / dur); return x * x * (3 - 2 * x); };
/** How far above its place a dropped block still is: falls, then one small bounce. */
export const drop = (t: number, start: number, high = 700, dur = 0.5) => { const x = (t - start) / dur; if (x <= 0) return high; if (x < 1) return high * (1 - x * x); const y = (x - 1) / 0.5; return y < 1 ? Math.min(26, high * 0.04) * 4 * y * (1 - y) : 0; };
/** From time 900 on, everything is finished and still. */
export const STILL = 900;
export const sway = (t: number, period: number, size: number, phase = 0) => (t >= STILL ? 0 : Math.sin((t / period) * Math.PI * 2 + phase) * size);
/** A hop: up and down once. */
export const hop = (t: number, start: number, dur: number, high: number) => { const x = clamp((t - start) / dur); return -Math.sin(x * Math.PI) * high; };
