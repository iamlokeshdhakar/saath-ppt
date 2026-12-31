import type { ReactNode } from "react";
import { memo } from "react";
import { C, Cut, G, Pen, Words } from "./paper";
import { blob, box, cut, disc, gear, line, mix, rays, STILL } from "./draw";
import type { P } from "./draw";

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const blend = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], k))).join(" ")})`; };

// ---------- the school
const wx = [-452, -372, -292, -212, 176, 256, 336, 416];
const S = {
  wing: box(-490, -300, 980, 300, 4, 2), roof: box(-508, -322, 1016, 30, 4, 2), band: box(-490, -160, 980, 14, 2, 1),
  mid: box(-138, -372, 276, 372, 4, 2), gable: cut([[-168, -366], [0, -452], [168, -366], [168, -350], [-168, -350]], 6),
  door: cut([[-46, 0], [-46, -104], [-32, -128], [0, -138], [32, -128], [46, -104], [46, 0]], 6),
  step1: box(-104, -14, 208, 16, 3), step2: box(-84, -26, 168, 14, 3),
  win: box(0, 0, 54, 76, 3, 1), col: box(-9, -330, 18, 316, 3, 1), board: box(-104, -206, 208, 46, 5, 1),
  ray: rays(9, 16, 58, -172, -8, 0.5),
};
/** day: 0 night, 1 morning. lit: how bright each window is. */
export function School({ day, lit, name = 1 }: { day: number; lit: (i: number) => number; name?: number }) {
  const wall = blend("#1d5553", "#fff3d6", day), side = blend("#184947", "#ffe7b5", day), trim = blend("#2c6f6b", "#d9432f", day), dark = blend("#0b3032", "#2b6f6d", day);
  const pane = lit;
  return (
    <g>
      <Cut d={S.wing} fill={side} /><Cut d={S.roof} fill={trim} sh={4} /><path d={S.band} fill={wall} />
      {[0, 1].map((row) => wx.map((x, k) => {
        const i = row * 8 + k, on = pane(i);
        return (
          <G key={i} x={x - 2} y={row ? -120 : -272}>
            <path d={S.win} fill={dark} />
            {on > 0.01 && <path d={S.win} fill={C.lamp} opacity={on} />}
            <Pen d="M27 2V74M2 32H52" c={wall} w={4} />
          </G>
        );
      }))}
      <Cut d={S.mid} fill={wall} /><Cut d={S.gable} fill={trim} />
      <G y={-362}>{S.ray.map((d, i) => <path key={i} d={d} fill={blend("#2f7a74", C.lamp, Math.max(day, lit(16)))} />)}</G>
      {[-112, 112].map((x) => <G key={x} x={x}><Cut d={S.col} fill={side} sh={3} /></G>)}
      <Cut d={S.board} fill={blend("#0f3b3b", C.teal, day)} sh={3} />
      {name > 0 && <Words x={0} y={-172} size={36} a="middle" c={blend("#86b3a6", "#ffffff", Math.max(day, lit(16)))} o={name}>HEMA</Words>}
      <path d={S.door} fill={dark} />{lit(16) > 0.01 && <path d={S.door} fill={C.lamp} opacity={lit(16)} />}
      <Pen d="M0 -134V0" c={wall} w={4} />
      <Cut d={S.step2} fill={wall} sh={0} /><Cut d={S.step1} fill={side} sh={2} />
    </g>
  );
}

const leaf = [blob([[-60, -110], [-80, -170], [-40, -230], [10, -250], [60, -216], [78, -160], [56, -112], [0, -98]]), blob([[-30, -170], [-44, -206], [-10, -238], [30, -224], [40, -190], [10, -168]])];
export const Tree = memo(function Tree({ c = C.mid, c2 = C.sage, trunk = "#5a3a28" }: { c?: string; c2?: string; trunk?: string }) {
  return <><Cut d={cut([[-9, 0], [-6, -130], [8, -130], [11, 0]], 3)} fill={trunk} sh={3} /><Cut d={leaf[0]} fill={c} /><path d={leaf[1]} fill={c2} opacity={0.6} /></>;
});
const frond = blob([[0, 0], [40, -34], [96, -30], [130, 8], [90, -6], [44, -8]], 1);
export const Palm = memo(function Palm({ c = C.mid, trunk = "#6d4a31" }: { c?: string; trunk?: string }) {
  return <><Cut d={cut([[-12, 0], [2, -150], [14, -300], [30, -300], [22, -150], [12, 0]], 5)} fill={trunk} sh={4} /><G x={22} y={-300}>{[-168, -128, -84, -40, 2, 34].map((r, i) => <G key={r} r={r} sy={i < 2 ? -1 : 1}><Cut d={frond} fill={c} sh={3} /></G>)}</G></>;
});

// ---------- phone
export function Phone({ id, w = 300, h = 600, bg = C.white, children, head = true, name = "" }: { id: string; w?: number; h?: number; bg?: string; children?: ReactNode; head?: boolean; name?: string }) {
  return (
    <g>
      <defs><clipPath id={id}><rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={26} /></clipPath></defs>
      <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={38} fill="#04201f" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={38} fill={C.ink} />
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
        {children}
      </g>
      {head && <rect x={-34} y={-h / 2 + 20} width={68} height={14} rx={7} fill={C.ink} />}
      {name && <Words x={0} y={-h / 2 + 62} size={20} w={700} c={C.ink} a="middle">{name}</Words>}
    </g>
  );
}

// ---------- speech
export function Say({ w, h, fill = C.white, tail = "left", children }: { w: number; h: number; fill?: string; tail?: "left" | "right" | "none"; children?: ReactNode }) {
  const s = tail === "right" ? -1 : 1;
  const pts: P[] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  return (
    <g>
      {tail !== "none" && <Cut d={cut([[s * (-w / 4 - 14), h / 2 - 8], [s * (-w / 4 + 22), h / 2 - 8], [s * (-w / 4 - 26), h / 2 + 34]], 4)} fill={fill} />}
      <Cut d={cut(pts, 22, 2.5)} fill={fill} />
      {tail !== "none" && <path d={cut([[s * (-w / 4 - 14), h / 2 - 10], [s * (-w / 4 + 22), h / 2 - 10], [s * (-w / 4 - 26), h / 2 + 34]], 4)} fill={fill} />}
      {children}
    </g>
  );
}

// ---------- the emblem, piece by piece (Saath's own drawing of what the school describes)
const K = {
  halo: disc(0, -40, 118, 118, 14, 0.01), halo2: disc(0, -40, 96, 96, 14, 0.01),
  tier1: cut([[-70, -64], [70, -64], [56, -122], [-56, -122]], 8), tier2: cut([[-52, -118], [52, -118], [36, -164], [-36, -164]], 8), tier3: blob([[-26, -160], [26, -160], [16, -196], [0, -214], [-16, -196]]),
  white: blob([[-74, -40], [-82, 16], [-62, 66], [-24, 96], [0, 100], [24, 96], [62, 66], [82, 16], [74, -40], [0, -54]]),
  face: blob([[-56, -36], [-58, 12], [-42, 54], [0, 78], [42, 54], [58, 12], [56, -36], [0, -48]]),
  brow: cut([[-50, -22], [-12, -14], [-8, -6], [-30, -10], [-54, -8]], 5), eye: blob([[-46, 2], [-28, -10], [-8, 4], [-28, 12]]), lip: blob([[-20, 42], [-7, 36], [0, 40], [7, 36], [20, 42], [0, 56]]),
};
export const Crown = memo(function Crown() {
  return (
    <g>
      <Cut d={K.halo} fill={C.red} />{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 106} cy={-40 + Math.sin(a) * 106} r={7.5} fill={C.lamp} />; })}
      <path d={K.halo2} fill={C.lamp} />
      <Cut d={K.tier3} fill={C.red} sh={3} /><Cut d={K.tier2} fill={C.lamp} sh={3} /><Cut d={K.tier1} fill={C.red} sh={3} />
      {[-42, -14, 14, 42].map((x) => <circle key={x} cx={x} cy={-92} r={9} fill={C.lamp} />)}{[-22, 0, 22].map((x) => <circle key={x} cx={x} cy={-140} r={7} fill={C.red} />)}
      <Cut d={K.white} fill={C.white} sh={4} /><Cut d={K.face} fill="#1f8a4c" sh={0} />
      <path d={cut([[-58, -44], [58, -44], [60, -28], [0, -36], [-60, -28]], 5)} fill={C.lamp} />
      {[1, -1].map((s) => <G key={s} sx={s}><path d={K.brow} fill={C.ink} /><path d={K.eye} fill={C.ink} /><ellipse cx={-27} cy={1} rx={11} ry={6.5} fill="#fff" /><circle cx={-26} cy={1} r={5} fill={C.ink} /><path d={disc(-86, 24, 15, 19)} fill={C.lamp} /><circle cx={-86} cy={24} r={6} fill={C.red} /></G>)}
      <path d={blob([[0, -28], [7, -18], [0, -10], [-7, -18]])} fill={C.red} /><Pen d="M-5 26q5 6 10 0" w={3} /><path d={K.lip} fill={C.red} />
    </g>
  );
});
const bookL = cut([[0, -8], [-60, -34], [-124, -22], [-124, 40], [-60, 28], [0, 54]], 6), bookR = cut([[0, -8], [60, -34], [124, -22], [124, 40], [60, 28], [0, 54]], 6), cover = cut([[-134, -14], [134, -14], [134, 52], [0, 68], [-134, 52]], 6);
const bookRays = rays(9, 44, 190, -176, -4, 0.52);
export function Book({ light = 1, ray = C.lamp, coverC = C.red, long = 1 }: { light?: number; ray?: string; coverC?: string; long?: number }) {
  return (
    <g>
      <G y={-6}>{bookRays.map((d, i) => <G key={i} s={Math.max(0.001, Math.min(1, light * 1.6 - Math.abs(i - 4) * 0.14)) * long}><path d={d} fill={ray} /></G>)}</G>
      <Cut d={cover} fill={coverC} /><Cut d={bookL} fill={C.white} sh={0} /><Cut d={bookR} fill={C.pale} sh={0} />
      <Pen d="M-104 -4Q-64 -14 -18 6M-104 14Q-64 4 -18 24M104 -4Q64 -14 18 6M104 14Q64 4 18 24" c={C.sage} w={4} />
    </g>
  );
}
const g1 = gear(100), hub = disc(0, 0, 60, 60, 12, 0.01), hole = disc(0, 0, 18, 18, 9, 0.01);
const spokes = [0, 60, 120].map((r) => ({ r, d: box(-62, -9, 124, 18, 3, 0.8) }));
export function Wheel({ r = 0, s = 1, c = C.teal, inner = C.white, sh = 5 }: { r?: number; s?: number; c?: string; inner?: string; sh?: number }) {
  return <G s={s}><G r={r}><Cut d={g1} fill={c} sh={sh} /><path d={hub} fill={inner} />{spokes.map((q) => <G key={q.r} r={q.r}><path d={q.d} fill={c} /></G>)}<path d={disc(0, 0, 32, 32, 9, 0.01)} fill={c} /><path d={hole} fill={inner} /></G></G>;
}
export const Bulb = ({ on }: { on: number }) => (
  <g><Pen d="M0 -300V-40" w={5} c="#04201f" /><Cut d={box(-15, -52, 30, 34, 4)} fill={C.ink} sh={2} />
    <path d={blob([[-16, -22], [16, -22], [38, 20], [26, 54], [0, 64], [-26, 54], [-38, 20]])} fill={blend("#7fa79d", C.lamp, on)} /><Pen d="M-10 -16L-8 18L0 6L8 18L10 -16" c={on > 0.5 ? "#fff" : C.ink} w={3.5} /></g>
);
export const Peg = memo(function Peg() { return <Cut d={box(-7, -18, 14, 42, 3, 0.8)} fill={C.lamp} sh={2} />; });
export const Hand = memo(function Hand({ skin, sleeve, trim }: { skin: string; sleeve: string; trim: string }) {
  // comes in from the left; palm at 0,0
  return <g><Cut d={cut([[-1300, -100], [-120, -44], [-116, 46], [-1300, 110]], 8)} fill={sleeve} /><path d={cut([[-138, -46], [-114, -44], [-110, 46], [-134, 48]], 4)} fill={trim} />
    <Cut d={blob([[-124, -34], [-50, -44], [0, -50], [34, -40], [46, -6], [40, 30], [0, 46], [-50, 38], [-124, 34]], 0.6)} fill={skin} sh={5} /></g>;
});
export const still = (t: number) => t >= STILL;
export const wire = (a: P, b: P, sag: number) => line([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag], b]);

/** Marks a piece as a film. */
export const Play = ({ r = 22 }: { r?: number }) => <g><circle r={r} fill={C.ink} stroke={C.white} strokeWidth={r * 0.16} /><path d={`M${-r * 0.28} ${-r * 0.46}L${r * 0.5} 0L${-r * 0.28} ${r * 0.46}Z`} fill={C.lamp} /></g>;
