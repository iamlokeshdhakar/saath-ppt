// The scissors: turns a few points into paper shapes with slightly uneven, hand-cut edges.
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

/** Moves every point of a closed shape inwards by d, for the row of stitches inside its edge. */
export function inset(pts: P[], d: number): P[] {
  const n = pts.length;
  let area = 0;
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
  const g = area > 0 ? 1 : -1;
  return pts.map((b, i): P => {
    const a = pts[(i + n - 1) % n], c = pts[(i + 1) % n];
    const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, l2 = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
    const n1 = [(-(b[1] - a[1]) / l1) * g, ((b[0] - a[0]) / l1) * g], n2 = [(-(c[1] - b[1]) / l2) * g, ((c[0] - b[0]) / l2) * g];
    const mx = n1[0] + n2[0], my = n1[1] + n2[1], q = Math.max(0.5, (mx * mx + my * my) / 2);
    return [b[0] + (mx / q) * d, b[1] + (my / q) * d];
  });
}
/** Points along a soft curve, evenly spaced. */
export function along(pts: P[], step = 4, sharp = false): P[] {
  const raw: P[] = sharp ? [...pts] : [];
  if (!sharp) for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < 40; k++) {
      const u = k / 40, u2 = u * u, u3 = u2 * u;
      const h = (p: number, q: number, r: number, s: number) => 0.5 * (2 * q + (r - p) * u + (2 * p - 5 * q + 4 * r - s) * u2 + (3 * q - p - 3 * r + s) * u3);
      raw.push([h(a[0], b[0], c[0], e[0]), h(a[1], b[1], c[1], e[1])]);
    }
  }
  if (!sharp) raw.push(pts[pts.length - 1]);
  const out: P[] = [raw[0]];
  let left = step;
  for (let i = 1; i < raw.length; i++) {
    let [x, y] = raw[i - 1]; const [X, Y] = raw[i];
    let l = Math.hypot(X - x, Y - y);
    while (l >= left) { const u = left / l; x += (X - x) * u; y += (Y - y) * u; out.push([x, y]); l -= left; left = step; }
    left -= l;
  }
  return out;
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
/** Height of a hanging rope at x. */
export const ropeAt = (x: number, x0: number, x1: number, y: number, sag: number) => { const u = (x - x0) / (x1 - x0); return y + sag * 4 * u * (1 - u); };
