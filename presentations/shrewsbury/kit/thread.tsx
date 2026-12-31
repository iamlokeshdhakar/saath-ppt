// Everything in this story is sewn: cloth, satin stitch, running stitch and cross stitch.
import { memo } from "react";
import type { ReactNode } from "react";
import type { P } from "./draw";
import { clamp } from "./draw";
import { Logo } from "./logo";

export const C = {
  night: "#17234f", deep: "#0f1838", indigo: "#24356f", blue: "#4a62a8", sky: "#93a8d8", pale: "#d5def2",
  linen: "#f5ebd7", linen2: "#e9dabb", white: "#fffaf0", ink: "#1b2140",
  gold: "#e9b949", gold2: "#c98f2c", madder: "#b93a2c", rose: "#e08a74", blush: "#f3c9b5", leaf: "#54794c", leaf2: "#93b277", straw: "#b98a4a", bark: "#7a5230",
  skin1: "#b9764a", skin2: "#8f5534", skin3: "#d39a6a", skin4: "#ecc4a0", hair: "#1c1719", grey: "#c4c2c4",
};
export const SERIF = "Young Serif, Georgia, serif", SANS = "Plus Jakarta Sans, system-ui, sans-serif", HAND = "Kalam, cursive";
const q = (n: number) => Math.round(n * 10) / 10;

/** The weaves and hatches that every scene uses. */
export const Defs = memo(function Defs() {
  const hatch = (id: string, r: number) => <pattern id={id} width={9} height={9} patternUnits="userSpaceOnUse" patternTransform={`rotate(${r})`}><path d="M0 1.6H9" stroke="#fff" strokeOpacity={0.17} strokeWidth={2} /><path d="M0 6.4H9" stroke="#0a0f24" strokeOpacity={0.09} strokeWidth={2.2} /></pattern>;
  const row = (id: string, c: string, o: number) => <pattern id={id} width={168} height={64} patternUnits="userSpaceOnUse"><path d="M4 15l15 -.8M28 14l16 1M53 15.4l14 -.6M76 14.6l16 .6M101 15.4l15 -1M125 14.4l16 .8M150 15l13 0M-6 47l15 .8M18 47.6l15 -.8M42 46.8l16 .6M67 47.4l14 -.4M90 47l16 .8M115 47.8l15 -.8M139 47l16 .4" stroke={c} strokeOpacity={o} strokeWidth={2.6} strokeLinecap="round" /></pattern>;
  return (
    <defs>
      {hatch("sa", 52)}{hatch("sb", -48)}{hatch("sh", 3)}{hatch("sv", 88)}
      <pattern id="weave" width={6} height={6} patternUnits="userSpaceOnUse"><path d="M0 1H3M3 4H6" stroke="#fff" strokeOpacity={0.06} strokeWidth={1.4} /><path d="M1 3V6M4.5 0V3" stroke="#000" strokeOpacity={0.08} strokeWidth={1.2} /></pattern>
      {row("rowl", "#ffffff", 0.1)}{row("rowd", "#5b3d1c", 0.13)}
    </defs>
  );
});
/** The cloth a scene is sewn on. light: for pale cloth. */
export const Cloth = memo(function Cloth({ fill, light, y = -2600, plain }: { fill: string; light?: boolean; y?: number; plain?: boolean }) {
  const r = { x: -2600, y, width: 7000, height: 7200 };
  return <><rect {...r} fill={fill} />{!plain && <><rect {...r} fill="url(#weave)" /><rect {...r} fill={`url(#row${light ? "d" : "l"})`} /></>}</>;
});

/** A piece of cloth or satin stitch, with stitches holding its edge. */
export const Felt = memo(function Felt({ d, c, e, h = "sa", sh = 5, w = 3.2, o }: { d: string; c: string; e?: string | null; h?: "sa" | "sb" | "sh" | "sv" | ""; sh?: number; w?: number; o?: number }) {
  return (
    <g opacity={o}>
      {sh > 0 && <path d={d} fill="#080d22" opacity={0.2} transform={`translate(${sh * 0.6} ${sh})`} />}
      <path d={d} fill={c} />
      {h && <path d={d} fill={`url(#${h})`} />}
      {e !== null && <path d={d} fill="none" stroke={e ?? "#fff"} strokeOpacity={e ? 1 : 0.42} strokeWidth={w} strokeDasharray={`${w * 3} ${w * 2.1}`} strokeLinecap="round" />}
    </g>
  );
});
/** Stem stitch: a line like a thin rope. */
export const Rope = memo(function Rope({ d, c, w = 6, o }: { d: string; c: string; w?: number; o?: number }) {
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeOpacity={0.35} strokeWidth={w * 0.36} strokeDasharray={`${w * 0.9} ${w * 1.1}`} /></g>;
});
export const Pen = memo(function Pen({ d, w = 3, c = C.ink, o }: { d: string; w?: number; c?: string; o?: number }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
});
export function G({ x = 0, y = 0, s = 1, r = 0, o, sx, sy, children }: { x?: number; y?: number; s?: number; r?: number; o?: number; sx?: number; sy?: number; children?: ReactNode }) {
  if ((o !== undefined && o <= 0.001) || Math.abs(s) < 0.004) return null;
  const z = (n: number) => Math.round(n * 1000) / 1000;
  return <g transform={`translate(${z(x)} ${z(y)})${r ? ` rotate(${z(r)})` : ""}${s !== 1 || sx !== undefined || sy !== undefined ? ` scale(${z(s * (sx ?? 1))} ${z(s * (sy ?? 1))})` : ""}`} opacity={o === undefined || o >= 0.999 ? undefined : z(o)}>{children}</g>;
}

// ---------- running stitch
type Way = { pts: P[]; at: number[]; len: number };
const ways = new Map<string, Way>();
/** Walks a smooth curve through the points, so stitches can be laid along it. */
export function way(pts: P[]): Way {
  const key = pts.join(";"), had = ways.get(key);
  if (had) return had;
  const out: P[] = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)];
    const b1: P = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], c1: P = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    const n = Math.max(6, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 9));
    for (let j = 1; j <= n; j++) { const t = j / n, u = 1 - t; out.push([0, 1].map((k) => u * u * u * b[k] + 3 * u * u * t * b1[k] + 3 * u * t * t * c1[k] + t * t * t * c[k]) as P); }
  }
  const at = [0];
  for (let i = 1; i < out.length; i++) at.push(at[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
  const w = { pts: out, at, len: at[at.length - 1] };
  if (ways.size > 900) ways.clear();
  ways.set(key, w);
  return w;
}
/** Where you are after walking s along the curve, and which way you face. */
export function spot(w: Way, s: number): { x: number; y: number; r: number } {
  s = clamp(s, 0, w.len);
  let lo = 0, hi = w.at.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (w.at[m] <= s) lo = m; else hi = m; }
  const k = (s - w.at[lo]) / (w.at[hi] - w.at[lo] || 1), a = w.pts[lo], b = w.pts[hi];
  return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, r: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI };
}
export const Needle = memo(function Needle({ s = 1 }: { s?: number }) {
  return <g transform={`scale(${s})`}><path d="M-8 6L104 6" stroke="#080d22" strokeOpacity={0.25} strokeWidth={6} strokeLinecap="round" /><path d="M0 -5Q8 -8 18 -5L118 0L18 5Q8 8 0 5Z" fill="#e8edf6" /><path d="M20 -3L112 0" stroke="#fff" strokeWidth={2} /><path d="M20 3L100 1" stroke="#8c97b5" strokeWidth={1.6} /><ellipse cx={11} cy={0} rx={6} ry={2.2} fill="#5c688c" /></g>;
});
/** A thread pulled through cloth, stitch by stitch. k: how much is sewn. */
export function Thread({ pts, k = 1, c = C.gold, w = 6, len = 17, gap = 10, needle, ns = 0.8, o }: { pts: P[]; k?: number; c?: string; w?: number; len?: number; gap?: number; needle?: boolean; ns?: number; o?: number }) {
  if (k <= 0) return null;
  const path = way(pts), end = path.len * clamp(k), each = len + gap;
  let d = "";
  for (let s = 0; s < end; s += each) { const a = spot(path, s), m = spot(path, Math.min(end, s + len / 2)), b = spot(path, Math.min(end, s + len)); d += `M${q(a.x)} ${q(a.y)}Q${q(2 * m.x - (a.x + b.x) / 2)} ${q(2 * m.y - (a.y + b.y) / 2)} ${q(b.x)} ${q(b.y)}`; }
  const h = spot(path, end);
  return (
    <g fill="none" strokeLinecap="round" opacity={o}>
      <path d={d} stroke="#080d22" strokeOpacity={0.28} strokeWidth={w} transform="translate(1.5 3)" />
      <path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeOpacity={0.4} strokeWidth={w * 0.3} />
      {needle && k < 1 && <g transform={`translate(${q(h.x)} ${q(h.y)}) rotate(${q(h.r - 8)})`}><path d="M0 0Q14 -8 30 -2" stroke={c} strokeWidth={w * 0.6} /><g transform="translate(18 -2)"><Needle s={ns} /></g></g>}
    </g>
  );
}

// ---------- cross stitch letters
const FONT: Record<string, string> = { "0": "3E5149453E", "1": "427F40", "2": "4261514946", "3": "2141454B31", "4": "1814127F10", "5": "2745454539", "6": "3C4A494930", "7": "0171090503", "8": "3649494936", "9": "064949291E", A: "7E1111117E", B: "7F49494936", C: "3E41414122", D: "7F4141221C", E: "7F49494941", F: "7F09090901", G: "3E4149497A", H: "7F0808087F", I: "417F41", J: "2040413F01", K: "7F08142241", L: "7F40404040", M: "7F020C027F", N: "7F0408107F", O: "3E4141413E", P: "7F09090906", Q: "3E4151215E", R: "7F09192946", S: "4649494931", T: "01017F0101", U: "3F4040403F", V: "1F2040201F", W: "3F4038403F", X: "6314081463", Y: "0708700807", Z: "6151494543", " ": "000000", "-": "080808", ".": "6060", ":": "3636", "'": "0503", "?": "0201510906" };
/** Letters made of small crosses. s: the size of one cross. */
export function crossWidth(text: string, s: number) { return [...text].reduce((n, ch) => n + (FONT[ch] ?? FONT[" "]).length / 2 + 1, -1) * s; }
export const Cross = memo(function Cross({ text, x, y, s = 7, c = C.ink, k = 1, a = "middle", o }: { text: string; x: number; y: number; s?: number; c?: string; k?: number; a?: "start" | "middle"; o?: number }) {
  if (k <= 0) return null;
  const dots: P[] = [];
  let cx = 0;
  for (const ch of text) { const f = FONT[ch] ?? FONT[" "]; for (let i = 0; i < f.length; i += 2) { const col = parseInt(f.slice(i, i + 2), 16); for (let r = 0; r < 7; r++) if (col & (1 << r)) dots.push([cx, r]); cx++; } cx++; }
  const x0 = a === "middle" ? x - ((cx - 1) * s) / 2 : x, m = s * 0.8;
  const d = dots.slice(0, Math.ceil(dots.length * clamp(k))).map(([i, r]) => `M${q(x0 + i * s)} ${q(y + r * s)}l${q(m)} ${q(m)}m0 ${q(-m)}l${q(-m)} ${q(m)}`).join("");
  return <path d={d} fill="none" stroke={c} strokeWidth={s * 0.3} strokeLinecap="round" opacity={o} />;
});

/** Words. Each entry is one line. */
export function Words({ x, y, size = 64, c = C.white, a = "start", w = 400, lh = 1.12, o, children, font = SERIF }: { x: number; y: number; size?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; lh?: number; o?: number; children: string | string[]; font?: string }) {
  const lines = Array.isArray(children) ? children : [children];
  if (o !== undefined && o <= 0.001) return null;
  return <text x={x} y={y} fontSize={size} fontWeight={w} fontFamily={font} fill={c} textAnchor={a} opacity={o} letterSpacing={font === SERIF && size > 40 ? -size * 0.012 : 0}>{lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}</text>;
}
/** The little woven tag at the edge of the cloth: whose work this is. */
export const Tag = memo(function Tag({ tall }: { tall: boolean }) {
  return <g transform={tall ? "translate(752 -8)" : "translate(1448 -8)"}><path d="M3 3H105V84H3Z" fill="#080d22" opacity={0.22} /><path d="M0 0H102V80H0Z" fill={C.white} /><path d="M0 0H102V80H0Z" fill="url(#weave)" /><path d="M6 73H96" stroke={C.gold2} strokeWidth={2.4} strokeDasharray="7 5" strokeLinecap="round" /><Logo x={13} y={26} w={76} /></g>;
});
