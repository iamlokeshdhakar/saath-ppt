// Turns a few points into shapes with slightly uneven, hand-printed edges.
export type P = [number, number];

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
};
const seedOf = (pts: P[]) => Math.round(pts.reduce((s, p, i) => s + p[0] * (i + 3) + p[1] * (i + 7), pts.length * 97));
const f = (n: number) => Math.round(n * 10) / 10;

/** Straight cuts with small rounded corners. */
export function cut(pts: P[], r = 5, wobble = 1.6): string {
  const rand = rng(seedOf(pts));
  const j = pts.map(([x, y]): P => [x + (rand() - 0.5) * 2 * wobble, y + (rand() - 0.5) * 2 * wobble]);
  const n = j.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = j[(i + n - 1) % n], b = j[i], c = j[(i + 1) % n];
    const la = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, lc = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
    const ra = Math.min(r, la / 2.2), rc = Math.min(r, lc / 2.2);
    const p: P = [b[0] + ((a[0] - b[0]) / la) * ra, b[1] + ((a[1] - b[1]) / la) * ra];
    const q: P = [b[0] + ((c[0] - b[0]) / lc) * rc, b[1] + ((c[1] - b[1]) / lc) * rc];
    // a long edge never comes out perfectly straight with scissors
    if (i === 0) d += `M${f(p[0])} ${f(p[1])}`;
    else if (la > 90) {
      const o = j[i - 1], k = (rand() - 0.5) * Math.min(7, la * 0.014);
      const mx = (o[0] + p[0]) / 2 + (-(p[1] - o[1]) / la) * k * 2, my = (o[1] + p[1]) / 2 + ((p[0] - o[0]) / la) * k * 2;
      d += `Q${f(mx)} ${f(my)} ${f(p[0])} ${f(p[1])}`;
    } else d += `L${f(p[0])} ${f(p[1])}`;
    d += `Q${f(b[0])} ${f(b[1])} ${f(q[0])} ${f(q[1])}`;
  }
  return d + "Z";
}

/** A closed curve through the points. */
export function blob(pts: P[], wobble = 0.8, k = 1): string {
  const rand = rng(seedOf(pts));
  const j = pts.map(([x, y]): P => [x + (rand() - 0.5) * 2 * wobble, y + (rand() - 0.5) * 2 * wobble]);
  const n = j.length;
  let d = `M${f(j[0][0])} ${f(j[0][1])}`;
  for (let i = 0; i < n; i++) {
    const a = j[(i + n - 1) % n], b = j[i], c = j[(i + 1) % n], e = j[(i + 2) % n];
    d += `C${f(b[0] + ((c[0] - a[0]) / 6) * k)} ${f(b[1] + ((c[1] - a[1]) / 6) * k)} ${f(c[0] - ((e[0] - b[0]) / 6) * k)} ${f(c[1] - ((e[1] - b[1]) / 6) * k)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + "Z";
}

/** An open curve through the points. */
export function line(pts: P[]): string {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d;
}

export const box = (x: number, y: number, w: number, h: number, r = 5, wobble = 1.6) =>
  cut([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r, wobble);

export const disc = (x: number, y: number, rx: number, ry = rx, n = 9, wobble = 0.03) => {
  const pts: P[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3;
    pts.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]);
  }
  return blob(pts, Math.min(rx, ry) * wobble);
};

/** A postage stamp: a rectangle with little round bites all along its edge. x, y is the middle. */
export function perf(w: number, h: number, bite = 12) {
  const nx = Math.max(3, Math.round(w / (bite * 1.75))), ny = Math.max(3, Math.round(h / (bite * 1.75)));
  const sx = w / nx, sy = h / ny, r = bite * 0.52, x0 = -w / 2, y0 = -h / 2, a = (x: number, y: number) => `A${f(r)} ${f(r)} 0 0 0 ${f(x)} ${f(y)}`;
  let d = `M${f(x0)} ${f(y0)}`;
  for (let i = 0; i < nx; i++) { const m = x0 + (i + 0.5) * sx; d += `L${f(m - r)} ${f(y0)}${a(m + r, y0)}`; } d += `L${f(-x0)} ${f(y0)}`;
  for (let i = 0; i < ny; i++) { const m = y0 + (i + 0.5) * sy; d += `L${f(-x0)} ${f(m - r)}${a(-x0, m + r)}`; } d += `L${f(-x0)} ${f(-y0)}`;
  for (let i = nx - 1; i >= 0; i--) { const m = x0 + (i + 0.5) * sx; d += `L${f(m + r)} ${f(-y0)}${a(m - r, -y0)}`; } d += `L${f(x0)} ${f(-y0)}`;
  for (let i = ny - 1; i >= 0; i--) { const m = y0 + (i + 0.5) * sy; d += `L${f(x0)} ${f(m + r)}${a(x0, m - r)}`; }
  return d + "Z";
}

// Time
export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 to 1 between start and start + dur, easing out. */
export const go = (t: number, start: number, dur = 0.7) => 1 - Math.pow(1 - clamp((t - start) / dur), 3);
/** Like go, with a small spring at the end. */
export const pop = (t: number, start: number, dur = 0.6) => {
  const x = clamp((t - start) / dur);
  if (x === 0 || x === 1) return x;
  return 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
};
export const smooth = (t: number, start: number, dur = 1) => { const x = clamp((t - start) / dur); return x * x * (3 - 2 * x); };
/** Gentle movement that never stops. STILL (time 900 and later) holds everything in place. */
export const STILL = 900;
export const sway = (t: number, period: number, size: number, phase = 0) => (t >= STILL ? 0 : Math.sin((t / period) * Math.PI * 2 + phase) * size);
