// The pencil: turns a few points into lines that draw themselves, a little shaky, the way a hand draws.
export type P = [number, number];
export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 to 1 between start and start + dur, easing out. */
export const go = (t: number, start: number, dur = 0.7) => 1 - Math.pow(1 - clamp((t - start) / dur), 3);
/** An even, unhurried hand. */
export const smooth = (t: number, start: number, dur = 1) => { const x = clamp((t - start) / dur); return x * x * (3 - 2 * x); };
/** Like go, with a small spring at the end. */
export const pop = (t: number, start: number, dur = 0.6) => { const x = clamp((t - start) / dur); return x === 0 || x === 1 ? x : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
/** Gentle movement that never stops. From 900 seconds on, everything holds still. */
export const sway = (t: number, period: number, size: number, phase = 0) => (t >= 900 ? 0 : Math.sin((t / period) * Math.PI * 2 + phase) * size);

const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const seedOf = (pts: P[]) => Math.round(Math.abs(pts.reduce((s, p, i) => s + p[0] * (i + 3) + p[1] * (i + 7), pts.length * 97)));

/** A curve through the points. */
export function curve(pts: P[], closed = false, step = 9): P[] {
  const n = pts.length, out: P[] = [], at = (i: number) => (closed ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2), m = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let j = 0; j < m; j++) {
      const u = j / m, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * u2 + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * u3)) as P);
    }
  }
  out.push(closed ? out[0] : pts[n - 1]);
  return out;
}
/** Straight lines, as straight as a hand gets them. */
export function straight(pts: P[], closed = false, step = 14): P[] {
  const all = closed ? [...pts, pts[0]] : pts, rand = rng(seedOf(pts)), out: P[] = [];
  for (let i = 0; i < all.length - 1; i++) {
    const [a, b] = [all[i], all[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, m = Math.max(1, Math.round(l / step)), bow = (rand() - 0.5) * Math.min(5, l * 0.014);
    for (let j = 0; j < m; j++) { const u = j / m, h = Math.sin(u * Math.PI) * bow; out.push([a[0] + (b[0] - a[0]) * u - ((b[1] - a[1]) / l) * h, a[1] + (b[1] - a[1]) * u + ((b[0] - a[0]) / l) * h]); }
  }
  out.push(all[all.length - 1]);
  return out;
}
export const box = (x: number, y: number, w: number, h: number) => straight([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true);
/** A box with soft corners. */
export const soft = (x: number, y: number, w: number, h: number, r = 14): P[] => {
  const out: P[] = [];
  for (const [cx, cy, a] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]] as const) for (let i = 0; i <= 5; i++) { const q = ((a + i * 18) * Math.PI) / 180; out.push([cx + Math.cos(q) * r, cy + Math.sin(q) * r]); }
  return straight(out, true, 22);
};
/** A round shape. The pencil goes a little past where it began. */
export const oval = (x: number, y: number, rx: number, ry = rx, from = -80, turn = 372): P[] => {
  const n = Math.max(10, Math.round((rx + ry) / 5)), out: P[] = [];
  for (let i = 0; i <= n; i++) { const a = ((from + (turn * i) / n) * Math.PI) / 180, g = 1 + Math.sin(a * 2 + rx) * 0.012 + (i / n - 0.5) * 0.02; out.push([x + Math.cos(a) * rx * g, y + Math.sin(a) * ry * g]); }
  return out;
};
export const move = (p: P[], x: number, y: number, s = 1): P[] => p.map(([a, b]) => [a * s + x, b * s + y]);
/** Back and forth, the way a child fills something in. */
export const scribble = (x: number, y: number, w: number, h: number, gap = 12): P[] => {
  const pts: P[] = [], n = Math.max(2, Math.round((w + h * 0.4) / gap));
  for (let i = 0; i <= n; i++) { const u = x + (w * i) / n; pts.push([clamp(u + h * 0.18, x, x + w), y + (i % 2 ? 0 : h * 0.06)], [clamp(u - h * 0.1, x, x + w), y + h - (i % 2 ? h * 0.07 : 0)]); }
  return straight(pts, false, 40);
};

const f = (n: number) => Math.round(n * 10) / 10;
type Made = { a: P[]; b: P[]; len: number[]; full: [string, string] };
const made = new WeakMap<P[], Made>();
const join = (p: P[]) => "M" + p.map(([x, y]) => `${f(x)} ${f(y)}`).join("L");
function make(p: P[]): Made {
  const old = made.get(p); if (old) return old;
  const rand = rng(seedOf(p.slice(0, 6)) + p.length), q1 = rand() * 6, q2 = rand() * 6, len = [0];
  for (let i = 1; i < p.length; i++) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const shake = (amp: number, ph: number) => p.map(([x, y], i): P => [x + Math.sin(len[i] / 31 + ph) * amp, y + Math.cos(len[i] / 26 + ph * 1.7) * amp]);
  const a = shake(0.7, q1), b = shake(2, q2), m = { a, b, len, full: [join(a), join(b)] as [string, string] };
  made.set(p, m); return m;
}
/** The first part of a line: k from 0 to 1. Gives the line and its fainter second stroke. */
export function trace(p: P[], k: number): [string, string] {
  const m = make(p);
  if (k >= 0.999) return m.full;
  if (k <= 0 || p.length < 2) return ["", ""];
  const end = m.len[m.len.length - 1] * k; let i = 1; while (i < p.length && m.len[i] < end) i++;
  const u = (end - m.len[i - 1]) / (m.len[i] - m.len[i - 1] || 1);
  const cut = (q: P[]) => join([...q.slice(0, i), [mix(q[i - 1][0], q[i][0], u), mix(q[i - 1][1], q[i][1], u)]]);
  return [cut(m.a), cut(m.b)];
}
/** Where the pencil's tip is at k. */
export function tip(p: P[], k: number): P {
  const m = make(p), end = m.len[m.len.length - 1] * clamp(k); let i = 1; while (i < p.length - 1 && m.len[i] < end) i++;
  const u = clamp((end - m.len[i - 1]) / (m.len[i] - m.len[i - 1] || 1));
  return [mix(p[i - 1][0], p[i][0], u), mix(p[i - 1][1], p[i][1], u)];
}
export const shape = (p: P[]) => make(p).full[0] + "Z";
