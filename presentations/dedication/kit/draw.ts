// Shapes and time. Everything in the presentation is drawn from these.
export type P = [number, number];
const f = (n: number) => Math.round(n * 10) / 10;

/** A closed curve through the points. */
export function blob(pts: P[], k = 1): string {
  const n = pts.length;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n], e = pts[(i + 2) % n];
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
/** Straight sides, rounded corners. */
export function poly(pts: P[], r = 14): string {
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
export const box = (x: number, y: number, w: number, h: number, r = 14) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r);
export const oval = (x: number, y: number, rx: number, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`;
export const star = (r: number, n = 5, inner = 0.5) => poly(Array.from({ length: n * 2 }, (_, i): P => { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? r * inner : r; return [Math.cos(a) * q, Math.sin(a) * q]; }), r * 0.14);
/** Many points along a smooth curve. */
export function along(pts: P[], closed = false, per = 14): P[] {
  const n = pts.length, out: P[] = [], last = closed ? n : n - 1;
  const at = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  for (let i = 0; i < last; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let j = 0; j < per; j++) {
      const t = j / per, q = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t * t * t);
      out.push([q(0), q(1)]);
    }
  }
  out.push(closed ? pts[0] : pts[n - 1]);
  return out;
}
// Time
export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 to 1 between start and start + dur, easing out. */
export const go = (t: number, start: number, dur = 0.7) => 1 - Math.pow(1 - clamp((t - start) / dur), 3);
/** Like go, with a small spring at the end. */
export const pop = (t: number, start: number, dur = 0.6) => { const x = clamp((t - start) / dur); return x === 0 || x === 1 ? x : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
export const smooth = (t: number, start: number, dur = 1) => { const x = clamp((t - start) / dur); return x * x * (3 - 2 * x); };
/** From time 900 on, everything is finished and still. */
export const STILL = 900;
export const sway = (t: number, period: number, size: number, phase = 0) => (t >= STILL ? 0 : Math.sin((t / period) * Math.PI * 2 + phase) * size);
/** A hop: up and down once. */
export const hop = (t: number, start: number, dur: number, high: number) => { const x = clamp((t - start) / dur); return -Math.sin(x * Math.PI) * high; };
export const seeded = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** Length of a drawn line, so a brush can paint along it. */
const lengths = new Map<string, number>();
export function long(d: string): number {
  const had = lengths.get(d); if (had !== undefined) return had;
  let x = 0, y = 0, sx = 0, sy = 0, sum = 0;
  for (const m of d.matchAll(/([MLCQAZHV])([^MLCQAZHV]*)/g)) {
    const n = (m[2].match(/-?\d*\.?\d+/g) ?? []).map(Number), step = { M: 2, L: 2, C: 6, Q: 4, A: 7, Z: 0, H: 1, V: 1 }[m[1]] ?? 0;
    if (m[1] === "Z") { sum += Math.hypot(sx - x, sy - y); x = sx; y = sy; continue; }
    for (let i = 0; i < n.length; i += step) {
      const p = n.slice(i, i + step), ex = m[1] === "H" ? p[0] : m[1] === "V" ? x : p[step - 2], ey = m[1] === "H" ? y : p[step - 1];
      if (m[1] === "M") { sx = ex; sy = ey; } else if (m[1] === "C") {
        let a = x, b = y; for (let j = 1; j <= 8; j++) { const t = j / 8, u = 1 - t, q = u * u * u * x + 3 * u * u * t * p[0] + 3 * u * t * t * p[2] + t * t * t * p[4], w = u * u * u * y + 3 * u * u * t * p[1] + 3 * u * t * t * p[3] + t * t * t * p[5]; sum += Math.hypot(q - a, w - b); a = q; b = w; }
      } else sum += Math.hypot(ex - x, ey - y) * (m[1] === "A" ? 1.57 : m[1] === "Q" ? 1.1 : 1);
      x = ex; y = ey;
    }
  }
  sum = Math.ceil(sum * 1.03) + 2; lengths.set(d, sum); return sum;
}
