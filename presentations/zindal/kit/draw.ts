export type P = [number, number];
const f = (n: number) => Math.round(n * 10) / 10;

/** A straight-edged shape with evenly rounded corners, the way a sign maker cuts it. */
export function poly(pts: P[], r = 0): string {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n];
    const la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, q = Math.min(r, la / 2.01, lc / 2.01);
    d += `${i ? "L" : "M"}${f(b[0] + ((a[0] - b[0]) / la) * q)} ${f(b[1] + ((a[1] - b[1]) / la) * q)}`;
    if (q) d += `Q${f(b[0])} ${f(b[1])} ${f(b[0] + ((c[0] - b[0]) / lc) * q)} ${f(b[1] + ((c[1] - b[1]) / lc) * q)}`;
  }
  return d + "Z";
}
/** The arrow on the hospital's board: a square tail and a wide head. Points up, centred on 0,0, one unit is one pixel at size 100. */
export const ARROW = poly([[0, -50], [44, -4], [16, -4], [16, 50], [-16, 50], [-16, -4], [-44, -4]], 3);

// Time
export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 to 1 between start and start + dur, easing out. */
export const go = (t: number, start: number, dur = 0.7) => 1 - Math.pow(1 - clamp((t - start) / dur), 3);
/** Like go, with a small spring at the end. */
export const pop = (t: number, start: number, dur = 0.55) => {
  const x = clamp((t - start) / dur);
  if (x === 0 || x === 1) return x;
  return 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
};
export const smooth = (t: number, start: number, dur = 1) => { const x = clamp((t - start) / dur); return x * x * (3 - 2 * x); };
/** Gentle movement that never stops. STILL (time 900 and later) holds everything in place. */
export const STILL = 900;
export const sway = (t: number, period: number, size: number, phase = 0) => (t >= STILL ? 0 : Math.sin((t / period) * Math.PI * 2 + phase) * size);
