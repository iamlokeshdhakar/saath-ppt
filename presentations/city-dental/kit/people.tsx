import type { ReactNode } from "react";
import { C, Dot, G, I, LINE, R, T, Tube, turn, wide } from "./ink";
import type { P } from "./draw";

type Hair = "bun" | "long" | "plait" | "short" | "sides" | "veil" | "tail" | "bob" | "cap";
export type Look = {
  skin?: string; hair?: Hair; hc?: string; wear?: "saree" | "kurta" | "shirt" | "scrub" | "frock" | "apron"; top?: string; low?: string; trim?: string;
  l?: [P, P]; r?: [P, P]; look?: number; lookY?: number; eyes?: "open" | "shut" | "wide" | "sly"; mouth?: "smile" | "big" | "o" | "flat" | "worry" | "say"; brow?: number;
  tash?: boolean; bindi?: boolean; specs?: boolean; cheek?: string; legs?: boolean; sit?: boolean;
};
/** The part of the hair, or the dupatta, that falls behind the shoulders. */
function Behind({ hair = "short", hc = C.hair, look = 0, cheek }: Look) {
  return (
    <>
      {hair === "bun" && <Dot x={-look * 10 + 16} y={-50} r={22} f={hc} />}
      {hair === "long" && <I d="M-46 -14C-54 30 -52 62 -44 78H44C52 62 54 30 46 -14Z" f={hc} />}
      {hair === "bob" && <I d="M-48 -10C-54 18 -50 36 -42 40H42C50 36 54 18 48 -10Z" f={hc} />}
      {hair === "tail" && <I d="M30 -30C66 -30 66 20 52 50C50 30 40 6 26 -4Z" f={hc} />}
      {hair === "veil" && <I d="M-54 4C-60 -40 -34 -66 0 -66C34 -66 60 -40 54 4L64 92H-64Z" f={cheek ?? C.pink} />}
    </>
  );
}
export function Head({ skin = C.skin1, hair = "short", hc = C.hair, look = 0, lookY = 0, eyes = "open", mouth = "smile", brow = 0, tash, bindi, specs, cheek, alone }: Look & { alone?: boolean }) {
  const e = look * 5;
  return (
    <g>
      {alone && <Behind hair={hair} hc={hc} look={look} cheek={cheek} />}
      <Dot x={-42} y={4} r={8} ry={11} f={skin} /><Dot x={42} y={4} r={8} ry={11} f={skin} />
      <I d="M-42 -10C-42 -40 -24 -50 0 -50C24 -50 42 -40 42 -10C42 24 26 46 0 46C-26 46 -42 24 -42 -10Z" f={skin} />
      {(hair === "short" || hair === "cap") && <I d="M-45 -6C-50 -44 -26 -62 4 -60C34 -60 50 -40 45 -6C40 -18 34 -26 24 -30C6 -22 -20 -24 -32 -30C-38 -22 -42 -14 -45 -6Z" f={hc} />}
      {hair === "sides" && <><I d="M-45 6C-54 -8 -50 -28 -38 -32C-38 -18 -40 -6 -45 6Z" f={hc} /><I d="M45 6C54 -8 50 -28 38 -32C38 -18 40 -6 45 6Z" f={hc} /></>}
      {["bun", "long", "plait", "tail", "bob", "veil"].includes(hair) && <I d="M-45 4C-50 -40 -28 -60 0 -60C28 -60 50 -40 45 4C40 -14 28 -28 2 -36C-26 -28 -40 -14 -45 4Z" f={hc} />}
      {hair === "plait" && <><I d="M36 20C54 26 54 60 46 92C42 100 36 100 34 92C32 66 26 40 36 20Z" f={hc} /><I d="M34 92L48 92L52 106L30 106Z" f={C.pink} w={4} /></>}
      {hair === "veil" && <path d="M-50 2C-54 -40 -32 -62 0 -62C32 -62 54 -40 50 2" fill="none" stroke={cheek ?? C.pink} strokeWidth={11} strokeLinecap="round" />}
      {eyes === "shut" ? <I d={`M${-24 + e} 0q8 7 16 0M${8 + e} 0q8 7 16 0`} w={4.5} /> : [-16, 16].map((x) => <g key={x}>
        <ellipse cx={x + e} cy={-2} rx={eyes === "wide" ? 11.5 : 9.5} ry={eyes === "wide" ? 13 : eyes === "sly" ? 7 : 10.5} fill="#fff" stroke={C.ink} strokeWidth={3.4} />
        <circle cx={x + e + look * 4.2} cy={-1 + lookY * 4} r={4.6} fill={C.ink} /></g>)}
      <I d={`M${-25 + e} ${-20 - brow * 5}q9 ${-5 + brow * 3} 17 ${-1 + brow * -3}M${8 + e} ${-21 - brow * 5 - 3 * brow}q9 ${-4 + brow * 3} 17 ${1 + brow * 3}`} w={4.4} />
      <I d={`M${2 + e * 1.5} 4q7 9 -3 11`} w={3.6} />
      {tash && <I d={`M${e - 18} 22q9 -10 18 -3q9 -7 18 3q-9 5 -18 1q-9 4 -18 -1Z`} f={hc} w={3} />}
      {!tash && mouth === "smile" && <I d={`M${-12 + e} 24q12 12 24 0`} w={4.4} />}
      {mouth === "big" && <I d={`M${-14 + e} 22q14 4 28 0q-2 17 -14 17t-14 -17Z`} f="#8f1f3a" w={4} />}
      {mouth === "o" && <Dot x={e} y={29} r={6.5} ry={8} f="#8f1f3a" w={4} />}
      {mouth === "say" && <Dot x={e + look * 8} y={27} r={9} ry={6} f="#8f1f3a" w={4} />}
      {!tash && mouth === "flat" && <I d={`M${-10 + e} 28h20`} w={4.4} />}
      {mouth === "worry" && <I d={`M${-12 + e} 31q6 -9 12 -3t12 -3`} w={4.4} />}
      {bindi && <circle cx={e} cy={-24} r={4} fill={C.red} />}
      {specs && <><circle cx={-16 + e} cy={-1} r={15} fill="#fff" fillOpacity={0.25} stroke={C.ink} strokeWidth={4} /><circle cx={16 + e} cy={-1} r={15} fill="#fff" fillOpacity={0.25} stroke={C.ink} strokeWidth={4} /><I d={`M${-2 + e} -2h4`} w={4} /></>}
    </g>
  );
}
const Hand = ({ p, skin }: { p: P; skin: string }) => <Dot x={p[0]} y={p[1]} r={12} f={skin} w={5} />;
function Arm({ from, a, sleeve, skin, long }: { from: P; a: [P, P]; sleeve: string; skin: string; long?: boolean }) {
  const [e, h] = a;
  return <g><Tube d={`M${from}L${e}L${h}`} c={long ? sleeve : skin} w={16} l={5} /><Hand p={h} skin={skin} />{!long && <Tube d={`M${from}L${from[0] + (e[0] - from[0]) * 0.62} ${from[1] + (e[1] - from[1]) * 0.62}`} c={sleeve} w={22} l={5} />}</g>;
}
/** A grown-up, about 340 high, feet at 0,0. */
export function Person(k: Look & { children?: ReactNode }) {
  const { skin = C.skin1, wear = "shirt", top = C.pink, low = C.navy, trim = C.yellow, legs = true } = k;
  const l = k.l ?? [[-58, -158], [-44, -116]], r = k.r ?? [[58, -158], [44, -116]];
  const long = wear === "kurta";
  return (
    <g>
      <G y={-272}><Behind {...k} /></G>
      {legs && wear !== "saree" && <>
        <Tube d={wear === "frock" ? "M-16 -70V-12M16 -70V-12" : "M-19 -112L-21 -14M19 -112L21 -14"} c={wear === "frock" ? skin : wear === "scrub" ? top : low} w={wear === "frock" ? 14 : 24} l={5} />
      </>}
      {legs && <><I d="M-42 0q0 -16 20 -16q16 0 16 16Z" f={C.ink} /><I d="M42 0q0 -16 -20 -16q-16 0 -16 16Z" f={C.ink} /></>}
      {wear === "saree" && <I d="M-36 -130H36L56 -8H-56Z" f={top} />}
      {wear === "saree" && <><path d="M-52 -26H52L55 -11H-55Z" fill={trim} /><I d="M-8 -122Q-16 -70 -18 -34M10 -122Q10 -70 6 -34" w={3.5} o={0.35} /></>}
      <Arm from={[-38, -200]} a={l} sleeve={wear === "saree" ? low : top} skin={skin} long={long} />
      <I d="M-12 -232H12V-206H-12Z" f={skin} />
      {wear === "saree" && <><I d="M-42 -208Q0 -226 42 -208L36 -126H-36Z" f={low} /><I d="M20 -216L44 -204L38 -178L-34 -124L-38 -150Z" f={top} /></>}
      {wear === "kurta" && <><I d="M-44 -208Q0 -226 44 -208L40 -130L50 -62H-50L-40 -130Z" f={top} /><I d="M0 -216V-170" c={trim} w={7} /></>}
      {wear === "shirt" && <><I d="M-44 -208Q0 -226 44 -208L40 -104H-40Z" f={top} /><I d="M0 -214V-108" w={3.5} o={0.5} /><I d="M-16 -218L0 -202L16 -218" f={trim} w={5} /></>}
      {wear === "scrub" && <><I d="M-46 -208Q0 -226 46 -208L42 -98H-42Z" f={top} /><I d="M-18 -218L0 -186L18 -218Z" f={skin} w={5} /><R x={8} y={-168} w={24} h={26} r={4} f={top} l={4} /></>}
      {wear === "apron" && <><I d="M-44 -208Q0 -226 44 -208L40 -104H-40Z" f={top} /><I d="M-26 -190H26L36 -70H-36Z" f={trim} /></>}
      {wear === "frock" && <I d="M-38 -206Q0 -222 38 -206L36 -150L58 -66H-58L-36 -150Z" f={top} />}
      <Arm from={[38, -200]} a={r} sleeve={wear === "saree" ? low : top} skin={skin} long={long} />
      <G y={-272}><Head {...k} skin={skin} /></G>
      {k.children}
    </g>
  );
}

const bubble = (w: number, h: number) => { const a = w / 2, b = h / 2, k = Math.min(44, b); return `M${-a + k} ${-b}Q0 ${-b - 7} ${a - k} ${-b}Q${a} ${-b} ${a + 2} ${-b + k}Q${a + 5} 0 ${a} ${b - k}Q${a} ${b} ${a - k} ${b}Q0 ${b + 6} ${-a + k} ${b}Q${-a} ${b} ${-a} ${b - k}Q${-a - 5} 0 ${-a} ${-b + k}Q${-a} ${-b} ${-a + k} ${-b}Z`; };
const patch = (x: number, b: number, tail: P, up: boolean) => { const v = up ? -1 : 1, y = b + 12, k = (y - b + 4) / Math.max(20, Math.abs(tail[1]) - b + 4), at = (q: number) => q + (tail[0] - q) * k; return `M${x - 15} ${v * (b - 8)}H${x + 15}L${at(x + 14)} ${v * y}H${at(x - 14)}Z`; };
/** Someone speaking. tail: where the point goes, from the middle of the bubble. */
export function Say({ w, h, f = C.white, tail, children }: { w: number; h: number; f?: string; tail?: P; children?: ReactNode }) {
  const b = h / 2, up = tail && tail[1] < 0, x = tail ? Math.max(-w / 2 + 60, Math.min(w / 2 - 60, tail[0] * 0.55)) : 0, base = up ? -b + 4 : b - 4;
  return <g>{tail && <I d={`M${x - 20} ${base}L${tail[0]} ${tail[1]}L${x + 20} ${base}Z`} f={f} />}<I d={bubble(w, h)} f={f} />{tail && <path d={patch(x, b, tail, !!up)} fill={f} />}{children}</g>;
}
function Foot({ kind, r = 0 }: { kind: "chappal" | "shoe" | "bare"; r?: number }) {
  if (kind === "shoe") return <G r={r}><I d="M-15 -20H8Q12 -8 26 -6Q36 -3 35 8H-16Z" f={C.pink} w={5} /><path d="M-17 9H36" stroke={C.ink} strokeWidth={9} strokeLinecap="round" /><path d="M-13 9H32" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" /><I d="M4 -14l8 -3M8 -7l9 -3" c="#fff" w={3.5} /></G>;
  if (kind === "bare") return <Dot x={8} r={16} ry={9} f={C.yellowL} w={5} />;
  return <G r={r}><Dot x={8} y={-3} r={17} ry={9} f={C.lilacD} w={4.5} /><path d="M-13 9H31" stroke={C.ink} strokeWidth={13} strokeLinecap="round" /><path d="M-13 9H31" stroke="#fff" strokeWidth={5} strokeLinecap="round" /><I d="M-2 5L10 -11L22 5" c={C.sky2} w={7} /></G>;
}
/** A rumour, or an answer: a speech bubble that may have legs. Its feet stand at 0,0. */
export function Walker({ w, h, f = C.lilac, lines, size = 40, t, ph = 0, run = 1, kind = "chappal", legs = 1, look = 1, mood = "sly", tc = C.ink, len = 72, children, pace = 0.62 }: { w: number; h: number; f?: string; lines?: string[]; size?: number; t: number; ph?: number; run?: number; kind?: "chappal" | "shoe" | "bare"; legs?: number; look?: number; mood?: "sly" | "calm" | "glad" | "sad" | "sleep"; tc?: string; len?: number; children?: ReactNode; pace?: number }) {
  const a = turn(t, pace, ph), L = len * legs, hx = Math.min(w * 0.2, 70), y0 = -L - h / 2 - 12 - Math.abs(Math.sin(a)) * 8 * run;
  const leg = (s: number) => { const q = a + (s > 0 ? Math.PI : 0), fx = s * hx + Math.sin(q) * 40 * run, lift = Math.max(0, Math.cos(q)) * 30 * run * legs; return { fx, fy: -12 - lift, kx: (s * hx + fx) / 2 + 13 * run, r: -Math.max(0, Math.cos(q)) * 22 * run + (Math.sin(q) > 0 ? -8 * run : 12 * run) }; };
  const ty = lines ? -((lines.length - 1) * size * 1.02) / 2 + size * 0.33 : 0;
  return (
    <g>
      {legs > 0.05 && [-1, 1].map((s) => { const q = leg(s); return <g key={s}><Tube d={`M${s * hx} ${y0 + h / 2 - 12}Q${q.kx} ${(y0 + h / 2 + q.fy) / 2} ${q.fx} ${q.fy - 8}`} c={kind === "shoe" ? C.white : f} w={11} l={5} /><G x={q.fx} y={q.fy - 4}><Foot kind={kind} r={q.r} /></G></g>; })}
      <G y={y0} r={3 * run * Math.sin(a * 2)}>
        <I d={bubble(w, h)} f={f} />
        {[-1, 1].map((s) => <g key={s}><circle cx={s * 21 + w * 0.2 * look} cy={-h / 2 - 7} r={19} fill="#fff" stroke={C.ink} strokeWidth={LINE} />{mood === "sleep" ? <I d={`M${s * 21 + w * 0.2 * look - 9} ${-h / 2 - 6}q9 7 18 0`} w={4.5} /> : <circle cx={s * 21 + w * 0.2 * look + look * 7} cy={-h / 2 - (mood === "sad" ? 1 : 7)} r={7.5} fill={C.ink} />}</g>)}
        {mood === "sly" && <I d={`M${w * 0.2 * look - 42} ${-h / 2 - 38}l28 9M${w * 0.2 * look + 42} ${-h / 2 - 38}l-28 9`} w={6} />}
        {mood === "sad" && <I d={`M${w * 0.2 * look - 40} ${-h / 2 - 27}l25 -9M${w * 0.2 * look + 40} ${-h / 2 - 27}l-25 -9`} w={6} />}
        {lines && <T y={ty} size={size} c={tc} lh={1.02}>{lines}</T>}{children}
      </G>
    </g>
  );
}
/** How wide a bubble must be for its words. */
export const fit = (lines: string[], size: number, pad = 62) => Math.max(...lines.map((l) => wide(l, size))) + pad;
export const Puff = ({ t, x = 0, y = 0, s = 1 }: { t: number; x?: number; y?: number; s?: number }) => <G x={x} y={y} s={s}>{[0, 1, 2].map((i) => { const k = t >= 900 ? 0.3 + i * 0.25 : (t * 1.5 + i / 3) % 1; return <circle key={i} cx={-k * 70} cy={-8 - k * 18} r={7 + k * 13} fill="#fff" stroke={C.ink} strokeWidth={4} opacity={1 - k} />; })}<I d="M-60 -70h-60M-70 -108h-40" w={5} o={0.55} /></G>;
