// The sketch pen: turns a few points into lines a steady hand would draw, never perfectly straight.
export type P = [number, number];
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
};
const seedOf = (pts: P[]) => Math.round(pts.reduce((s, p, i) => s + p[0] * (i + 3) + p[1] * (i + 7), pts.length * 97));
export const f = (n: number) => Math.round(n * 10) / 10;

/** A closed shape with straight sides, drawn by hand: sides bow a little, corners are soft. */
export function shape(pts: P[], r = 8, wobble = 1.4): string {
  const rand = rng(seedOf(pts)), n = pts.length;
  const j = pts.map(([x, y]): P => [x + (rand() - 0.5) * 2 * wobble, y + (rand() - 0.5) * 2 * wobble]);
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = j[(i + n - 1) % n], b = j[i], c = j[(i + 1) % n];
    const la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, ra = Math.min(r, la / 2.2), rc = Math.min(r, lc / 2.2);
    const p: P = [b[0] + ((a[0] - b[0]) / la) * ra, b[1] + ((a[1] - b[1]) / la) * ra], q: P = [b[0] + ((c[0] - b[0]) / lc) * rc, b[1] + ((c[1] - b[1]) / lc) * rc];
    if (i === 0) d += `M${f(p[0])} ${f(p[1])}`;
    else {
      const o = j[i - 1], k = (rand() - 0.5) * Math.min(5, la * 0.02) * wobble, mx = (o[0] + p[0]) / 2 + (-(p[1] - o[1]) / la) * k, my = (o[1] + p[1]) / 2 + ((p[0] - o[0]) / la) * k;
      d += `Q${f(mx)} ${f(my)} ${f(p[0])} ${f(p[1])}`;
    }
    d += `Q${f(b[0])} ${f(b[1])} ${f(q[0])} ${f(q[1])}`;
  }
  return d + "Z";
}
export const box = (x: number, y: number, w: number, h: number, r = 8, wobble = 1.4) => shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r, wobble);
/** A closed curve through the points. */
export function blob(pts: P[], wobble = 0.8): string {
  const rand = rng(seedOf(pts)), n = pts.length;
  const j = pts.map(([x, y]): P => [x + (rand() - 0.5) * 2 * wobble, y + (rand() - 0.5) * 2 * wobble]);
  let d = `M${f(j[0][0])} ${f(j[0][1])}`;
  for (let i = 0; i < n; i++) {
    const a = j[(i + n - 1) % n], b = j[i], c = j[(i + 1) % n], e = j[(i + 2) % n];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + "Z";
}
export const disc = (x: number, y: number, rx: number, ry = rx, n = 10, wobble = 0.02) =>
  blob(Array.from({ length: n }, (_, i): P => [x + Math.cos((i / n) * Math.PI * 2 + 0.3) * rx, y + Math.sin((i / n) * Math.PI * 2 + 0.3) * ry]), Math.min(rx, ry) * wobble);
/** An open curve through the points. */
export function line(pts: P[]): string {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d;
}
/** Length of the polyline through the points, close enough for drawing a wire on. */
export const run = (pts: P[]) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0) * 1.08;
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
/** A bulb catching: a flicker, then steady. */
export const flick = (t: number, start: number) => { const x = t - start; return x <= 0 ? 0 : x < 0.07 ? 0.7 : x < 0.14 ? 0.15 : x < 0.22 ? 0.85 : x < 0.3 ? 0.35 : mix(0.6, 1, clamp((x - 0.3) / 0.4)); };
/** From time 900 on, everything is finished and still. */
export const STILL = 900;
export const sway = (t: number, period: number, size: number, phase = 0) => (t >= STILL ? 0 : Math.sin((t / period) * Math.PI * 2 + phase) * size);
