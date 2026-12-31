// Shapes, thread and time. Everything in the presentation is drawn from these.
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
/** The badge: a shield of our own. */
export const shield = (w: number, h: number) => blob([[0, -h / 2], [w * 0.3, -h * 0.47], [w / 2, -h * 0.36], [w * 0.47, h * 0.02], [w * 0.3, h * 0.3], [0, h / 2], [-w * 0.3, h * 0.3], [-w * 0.47, h * 0.02], [-w / 2, -h * 0.36], [-w * 0.3, -h * 0.47]]);
/** One feather, root at 0,0, tip up. */
export const feather = (l: number, w: number) => `M0 0C${f(-w * 0.7)} ${f(-l * 0.22)} ${f(-w * 0.62)} ${f(-l * 0.78)} 0 ${f(-l)}C${f(w * 0.62)} ${f(-l * 0.78)} ${f(w * 0.7)} ${f(-l * 0.22)} 0 0Z`;

/** Many points along a smooth curve, for sewing along it. */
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
/** Points around a box, for sewing its edge. */
export const edge = (x: number, y: number, w: number, h: number): P[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
/** Stitches along points, up to the share k. Also says where the needle is. */
export function sew(pts: P[], k = 1, on = 15, off = 10): { d: string; at: P; turn: number } {
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const stop = total * Math.max(0, Math.min(1, k));
  let d = "", gone = 0, left = on, down = true, open = false, at = pts[0], turn = 0;
  for (let i = 1; i < pts.length && gone < stop; i++) {
    let [x, y] = pts[i - 1];
    const [x1, y1] = pts[i];
    let len = Math.hypot(x1 - x, y1 - y);
    if (!len) continue;
    const ux = (x1 - x) / len, uy = (y1 - y) / len;
    turn = (Math.atan2(uy, ux) * 180) / Math.PI;
    while (len > 0.001 && gone < stop) {
      const s = Math.min(len, left, stop - gone);
      if (down && !open) { d += `M${f(x)} ${f(y)}`; open = true; }
      x += ux * s; y += uy * s; len -= s; gone += s; left -= s;
      if (down) d += `L${f(x)} ${f(y)}`;
      if (left <= 0.001) { down = !down; open = false; left = down ? on : off; }
    }
    at = [x, y];
  }
  return { d, at, turn };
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
