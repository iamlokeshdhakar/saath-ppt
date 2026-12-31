// Shapes and timing. Everything is a function of time, so the same moment always looks the same.
export type P = [number, number];
const f = (n: number) => Math.round(n * 10) / 10;
/** A closed soft curve through the points. */
export function blob(pts: P[]): string {
  const n = pts.length; let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) { const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n], e = pts[(i + 2) % n]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return d + "Z";
}
/** An open soft curve through the points. */
export function line(pts: P[]): string {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return d;
}
export const poly = (pts: P[]) => "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L") + "Z";
/** A corner-rounded polygon. */
export function soft(pts: P[], r = 8): string {
  const n = pts.length; let d = "";
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n], la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, ra = Math.min(r, la / 2), rc = Math.min(r, lc / 2);
    d += `${i ? "L" : "M"}${f(b[0] + ((a[0] - b[0]) / la) * ra)} ${f(b[1] + ((a[1] - b[1]) / la) * ra)}Q${f(b[0])} ${f(b[1])} ${f(b[0] + ((c[0] - b[0]) / lc) * rc)} ${f(b[1] + ((c[1] - b[1]) / lc) * rc)}`;
  }
  return d + "Z";
}
export const STILL = 900;
export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 to 1 from start, easing out. */
export const go = (t: number, start: number, dur = 0.7) => 1 - Math.pow(1 - clamp((t - start) / dur), 3);
/** Like go, with a small spring at the end. */
export const pop = (t: number, start: number, dur = 0.6) => { const x = clamp((t - start) / dur); return x === 0 || x === 1 ? x : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
export const smooth = (t: number, start: number, dur = 1) => { const x = clamp((t - start) / dur); return x * x * (3 - 2 * x); };
/** Gentle movement that never stops, except when the picture is meant to be still. */
export const sway = (t: number, period: number, size: number, phase = 0) => (t >= STILL ? 0 : Math.sin((t / period) * Math.PI * 2 + phase) * size);
/** A point at share k along straight pieces. */
export function along(pts: P[], k: number): P {
  const L = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), all = L.reduce((a, b) => a + b, 0); let left = clamp(k) * all;
  for (let i = 0; i < L.length; i++) { if (left <= L[i]) { const j = L[i] ? left / L[i] : 0; return [mix(pts[i][0], pts[i + 1][0], j), mix(pts[i][1], pts[i + 1][1], j)]; } left -= L[i]; }
  return pts[pts.length - 1];
}
export const len = (pts: P[]) => pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0);
