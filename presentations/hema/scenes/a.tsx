import { C, Cut, G, Pen, SANS, Words } from "../kit/paper";
import { Adult, Glow, Kid } from "../kit/people";
import type { Look } from "../kit/people";
import { Bulb, Palm, Peg, Phone, Say, School, Tree, Wheel, blend, wire } from "../kit/things";
import { BALOO, Drawn, PlainPost } from "../kit/posts";
import { blob, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import type { Now, Scene } from "./types";
import { Logo } from "../kit/logo";

/** The one sentence of a scene. It rises into place. */
export function Title({ n, lines, tallLines, x = 110, y = 150, size = 76, a = "start", c = C.white, at = 0.15, out, tx, ty = 230, ts = 78, ta }: { n: Now; lines: string[]; tallLines?: string[]; x?: number; y?: number; size?: number; a?: "start" | "middle"; c?: string; at?: number; out?: boolean; tx?: number; ty?: number; ts?: number; ta?: "start" | "middle" }) {
  const k = out ? 1 - go(n.bt, 0, 0.3) : go(n.bt, at, 0.8);
  const an = n.tall ? ta ?? "middle" : a;
  return <G y={(1 - k) * 26} o={k}><Words x={n.tall ? tx ?? (an === "middle" ? 450 : 70) : x} y={n.tall ? ty : y} size={n.tall ? ts : size} a={an} c={c}>{n.tall ? tallLines ?? lines : lines}</Words></G>;
}
export const Note = ({ n, children, c = C.white, o = 0.72, x, y, a = "start" }: { n: Now; children: string; c?: string; o?: number; x?: number; y?: number; a?: "start" | "middle" }) =>
  <Words x={n.tall ? 450 : x ?? 110} y={n.tall ? 1600 : y ?? 846} size={n.tall ? 28 : 21} w={500} a={n.tall ? "middle" : a} c={c} o={o * go(n.t, 0.8)}>{children}</Words>;
export const Ground = ({ d, fill }: { d: string; fill: string }) => <path d={d} fill={fill} />;
const hill = (y: number, h: number) => `M-2600 ${y}Q-900 ${y - h} 300 ${y - h * 0.3}T2300 ${y - h * 0.5}T4400 ${y}V4200H-2600Z`;
const HILLS = [hill(640, 60), hill(700, 30), hill(772, 14)];
const STARS = Array.from({ length: 46 }, (_, i) => [((i * 397) % 2600) - 500, ((i * 211) % 560) - 60, 1.6 + (i % 3) * 0.9]);

/** The same street, at night when we begin and in the morning when we end. */
export function Street({ n, day, lit, children }: { n: Now; day: number; lit: (i: number) => number; children?: React.ReactNode }) {
  const { tall, t } = n;
  const sky = blend(C.night, "#bfe3d2", day);
  const at = tall ? { x: 450, y: 1130, s: 0.8 } : { x: 1060, y: 706, s: 0.94 };
  const dy = tall ? 424 : 0;
  return (
    <g>
      <rect x={-2600} y={-2600} width={7000} height={6800} fill={sky} />
      <g>{STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y + (tall ? i % 2 ? 260 : 0 : 0)} r={r} fill="#fff" fillOpacity={(0.35 + sway(t, 3 + (i % 4), 0.25, i)) * (1 - day)} />)}</g>
      <G x={tall ? 730 : 1430} y={mix(tall ? 1200 : 760, tall ? 560 : 170, day)} o={clamp(day * 3)}><Glow id="sun" r={330} /><circle r={74} fill={C.lamp} /></G>
      <G x={tall ? 760 : 1420} y={tall ? 560 : 130} o={1 - day}><path d="M6 -36A36 36 0 1 0 34 14A31 31 0 0 1 6 -36Z" fill="#e9f2ec" /></G>
      <G y={dy}>
        <path d={HILLS[0]} fill={blend("#0d3435", "#9ccbb0", day)} />
        <path d={HILLS[1]} fill={blend("#0b2f30", "#7ab594", day)} />
      </G>
      <G x={at.x + (tall ? 380 : 500)} y={at.y + 6} s={tall ? 0.8 : 1}><Palm c={blend("#174a48", "#2f7a5c", day)} trunk={blend("#0f3839", "#7a5638", day)} /></G>
      <G x={at.x - (tall ? 400 : 545)} y={at.y + 10} s={tall ? 0.9 : 1}><Tree c={blend("#174a48", "#2f7a5c", day)} c2={blend("#1d5553", "#6fb48e", day)} trunk={blend("#0f3839", "#7a5638", day)} /></G>
      <G {...at}><School day={day} lit={lit} /></G>
      <G y={dy}><path d={HILLS[2]} fill={blend("#0a2829", "#58997a", day)} /></G>
      {children}
    </g>
  );
}

const cover: Scene = {
  id: "light", bg: C.night, steps: ["There is a light inside HEMA."],
  draw: (n) => {
    const { t, tall } = n, on = smooth(t, 0.9, 1.3) * (0.93 + sway(t, 2.3, 0.05) + sway(t, 0.9, 0.02));
    const at = tall ? { x: 450, y: 1130, s: 0.8 } : { x: 1060, y: 706, s: 0.94 };
    const win: P = [at.x - 185 * at.s, at.y - 234 * at.s];
    const people = tall ? { x: 330, y: 1560, s: 1.15 } : { x: 330, y: 872, s: 0.98 };
    return (
      <Street n={n} day={0} lit={(i) => (i === 3 ? on : 0)}>
        <G x={win[0]} y={win[1]} o={on}><Glow id="w" r={tall ? 230 : 260} /></G>
        <G {...people}>
          <Adult top={C.red} low={C.lamp} trim={C.lamp} back hair="bun" r={[[56, -170], [74, -118]]} />
          <G x={116} y={4 + sway(t, 3.6, 1.5)}><Kid top={C.pale} low={C.sage} hair="plaits" back bag={C.dusk} l={[[-38, -118], [-46, -116]]} r={[[44, -160], [62, -192 + sway(t, 2.4, 4)]]} /></G>
        </G>
        <Title n={n} lines={["There is a light", "inside HEMA."]} size={92} y={232} ty={300} ts={98} at={1.2} />
        <G x={tall ? 450 : 110} y={tall ? 110 : 70} o={go(t, 0.3)}><Logo light x={tall ? -80 : 0} w={160} /></G>
        <Words x={tall ? 450 : 114} y={tall ? 470 : 386} size={tall ? 34 : 28} w={500} a={tall ? "middle" : "start"} c={C.sage} o={go(t, 2)}>A short story, for HEMA School</Words>
      </Street>
    );
  },
};

// ---------- a friend says the name
const steam = [line([[0, 0], [8, -16], [-4, -32], [6, -50]]), line([[16, 0], [8, -14], [20, -30], [12, -46]])];
const cup = cut([[-26, -34], [26, -34], [20, 0], [-20, 0]], 6), saucer = disc(0, 2, 40, 8);
const Cup = ({ t, i }: { t: number; i: number }) => <g><path d={saucer} fill="#fff" /><Cut d={cup} fill={C.red} sh={3} /><path d="M26 -28q20 2 16 14q-4 8 -20 6" fill="none" stroke={C.red} strokeWidth={7} />{steam.map((d, k) => <G key={k} x={-8} y={-44 + sway(t, 3, 4, i + k)} o={0.4 + sway(t, 3, 0.25, i + k)}><Pen d={d} c="#fff" w={4} /></G>)}</g>;
const tableTop = box(-700, 0, 1400, 36, 10, 2), tableCloth = cut([[-670, 20], [670, 20], [684, 124], [-684, 124]], 8, 2);
const name: Scene = {
  id: "name", bg: C.teal, steps: ["A friend says your name.", "Then the phone comes out."],
  draw: (n) => {
    const { t, b, bt, tall } = n, up = b ? go(bt, 0.1, 0.8) : 0;
    const base = tall ? 1330 : 700;
    return (
      <g>
        <rect x={-2600} y={-2600} width={7000} height={7000} fill={C.teal} />
        <rect x={-2600} y={base + 20} width={7000} height={4000} fill={C.deep} />
        <G x={1420} y={110} s={0.85}>{!tall && <><Cut d={box(-170, 0, 340, 260, 6, 2)} fill={C.deep} /><path d={box(-156, 14, 312, 232, 4, 1)} fill={C.night2} /><path d={disc(76, 70, 26, 26, 10, 0.02)} fill="#e9f2ec" /><path d={cut([[-156, 246], [-156, 180], [-90, 180], [-90, 140], [-30, 140], [-30, 196], [60, 196], [60, 160], [120, 160], [120, 210], [156, 210], [156, 246]], 2)} fill="#174a48" /><Pen d="M0 14V246M-156 130H156" c={C.deep} w={8} /></>}</G>
        <G x={tall ? 180 : 420} y={base + 90} s={tall ? 1.25 : 1.3}>
          <Adult top={C.lamp} low={C.red} trim={C.red} wear="kurti" hair="plait" skin={C.skin3} look={1} mouth={b ? "smile" : "big"} l={[[-60, -176], [-52, -118]]} r={[[66, -182 + sway(t, 1.6, 4)], [88, -232 + sway(t, 1.6, 9)]]} />
        </G>
        {up > 0 && <G x={tall ? 660 : 1140} y={base - 190} o={up}><Glow id="ph" r={260} c="#bfeee0" /></G>}
        <G x={tall ? 690 : 1180} y={base + 90} s={tall ? 1.25 : 1.3}>
          <Adult top={C.red} low={C.night} trim={C.lamp} hair="bun" bindi look={b ? -0.6 : -1} eyes={b ? "down" : "open"} mouth={b ? "flat" : "smile"} r={[[52, -170], [mix(40, 10, up), mix(-120, -158, up)]]} l={[[-54, -170], [mix(-40, -26, up), mix(-120, -156, up)]]} />
          <G x={-8} y={-176} o={up} r={-4}><Cut d={box(-24, -40, 48, 78, 8, 0.6)} fill={C.ink} sh={3} /></G>
        </G>
        <G x={tall ? 450 : 800} y={base}><Cut d={tableCloth} fill="#79ab92" /><Cut d={tableTop} fill={C.sage} sh={4} />{[-560, -400, -240, -80, 80, 240, 400, 560].map((x) => <path key={x} d={cut([[x - 26, 78], [x, 62], [x + 26, 78], [x, 94]], 2, 1)} fill={C.lamp} />)}</G>
        <G x={tall ? 330 : 640} y={base - 2}><Cup t={t} i={0} /></G><G x={tall ? 520 : 940} y={base - 2}><Cup t={t} i={2} /></G>
        {/* what she hears */}
        <G x={tall ? 420 : 760} y={(tall ? 700 : 360) + sway(t, 4, 5)} s={pop(t, 0.7) * (1 - up)} o={1 - up}><Say w={440} h={210}><G y={92} s={0.38}><School day={1} lit={() => 0.9} /></G></Say></G>
        {/* what she types */}
        <G x={tall ? 450 : 800} y={(tall ? 680 : 340) + sway(t, 4, 4)} s={b ? pop(bt, 0.6) : 0} o={up}>
          <Cut d={box(-330, -48, 660, 96, 46, 2)} fill={C.white} />
          <circle cx={-276} cy={-4} r={15} fill="none" stroke={C.teal} strokeWidth={6} /><Pen d="M-265 8L-252 22" c={C.teal} w={7} />
          <Words x={-226} y={13} size={40} w={700} c={C.ink}>{"hema school bhopal".slice(0, Math.round(clamp((bt - 1) / 1.5) * 18))}</Words>
        </G>
        {b === 0 ? <Title n={n} lines={["A friend says your name."]} tallLines={["A friend", "says your name."]} /> : <Title n={n} lines={["Then the phone comes out."]} tallLines={["Then the phone", "comes out."]} />}
      </g>
    );
  },
};

// ---------- the uniform
const mixed: Look[] = [
  { top: C.dusk, wear: "frock", hair: "bob", skin: C.skin3 }, { top: "#e9f2ec", low: C.red, wear: "shirt", hair: "crop", skin: C.skin2 }, { top: C.red, low: C.ink, wear: "shirt", hair: "crop", skin: C.skin1, mouth: "big" },
  { top: "#9fd0ea", wear: "frock", hair: "plaits", skin: C.skin1 }, { top: C.ink, low: "#caa36b", wear: "shirt", hair: "crop", skin: C.skin3 }, { top: "#f3a6b4", wear: "frock", hair: "plaits", skin: C.skin2, mouth: "big" },
];
const pillar = box(-34, -400, 68, 400, 5, 2), cap = box(-46, -424, 92, 32, 5, 1.5), arch = cut([[-420, -402], [-420, -466], [0, -540], [420, -466], [420, -402], [0, -474]], 8), sign = box(-200, -470, 400, 92, 10, 2);
const uniform: Scene = {
  id: "uniform", bg: C.sage, steps: ["Whose children are these?", "The uniform tells you."],
  draw: (n) => {
    const { t, b, bt, tall } = n, sweep = b ? clamp((bt - 0.3) / 1.9) : 0;
    const gate = tall ? { x: 450, y: 1010, s: 0.92 } : { x: 800, y: 660, s: 1 };
    return (
      <g>
        <rect x={-2600} y={-2600} width={7000} height={7000} fill="#cfe4d8" />
        <path d={hill(gate.y + 10, 40)} fill={C.sage} />
        <G x={gate.x - (tall ? 380 : 640)} y={gate.y + 6} s={1.1}><Tree /></G><G x={gate.x + (tall ? 400 : 660)} y={gate.y + 6} s={1.25}><Tree /></G>{!tall && <G x={gate.x - 820} y={gate.y + 20}><Palm /></G>}
        <G {...gate}><Cut d={arch} fill={C.teal} />{[-386, 386].map((x) => <G key={x} x={x}><Cut d={pillar} fill={C.white} /><Cut d={cap} fill={C.teal} sh={3} /></G>)}
          <Pen d="M-350 0V-270M-300 0V-290M-250 0V-300M350 0V-270M300 0V-290M250 0V-300M-352 -120H-240M352 -120H240M-352 -240H-240M352 -240H240" c={C.deep} w={8} />
          <Cut d={sign} fill={C.deep} /><Words x={0} y={-405} size={56} a="middle" o={1 - go(sweep, 0.45, 0.2)}>?</Words><Words x={0} y={-405} size={56} a="middle" c={C.lamp} o={go(sweep, 0.5, 0.25)}>HEMA</Words></G>
        <path d={`M-2600 ${gate.y + (tall ? 330 : 178)}H4400V4400H-2600Z`} fill="#e9dcbf" />
        {mixed.map((k, i) => {
          const p: P = tall ? [(i < 3 ? 130 : 235) + (i % 3) * (i < 3 ? 270 : 270), 1270 + Math.floor(i / 3) * 300] : [230 + i * 228, 800 + (i % 2) * 34];
          const on = tall ? go(sweep, 0.12 + (i % 3) * 0.28, 0.16) : go(sweep, (i + 0.4) / 6.6, 0.12);
          const inn = go(t, 0.1 + i * 0.13, 0.8);
          const girl = k.hair !== "crop";
          const u: Look = { ...k, wear: "uniform", top: C.lamp, low: C.teal, tie: C.red, bag: i % 2 ? C.red : C.teal, mouth: "smile" };
          const wave: Look = i === 3 ? { ...u, r: [[44, -164], [54 + sway(t, 1.2, 7), -210]] } : u;
          return <G key={i} x={p[0] + (1 - inn) * -200} y={p[1] + Math.abs(sway(t, 1.9, 5, i))} o={inn} s={(tall ? 1.18 : 1.2) * (1 + Math.sin(on * Math.PI) * 0.1)}>{on < 0.5 ? <Kid {...k} look={i % 2 ? 1 : -1} /> : <Kid {...wave} legs={girl ? "skirt" : "pants"} />}</G>;
        })}
        {b > 0 && sweep < 1 && <G x={mix(-300, tall ? 1250 : 1950, sweep)} o={0.55}><path d="M-60 -600L60 -600L10 2400L-190 2400Z" fill={C.glow} /></G>}
        {b === 0 ? <Title n={n} c={C.deep} a="middle" x={800} y={100} size={70} lines={["Whose children are these?"]} tallLines={["Whose children", "are these?"]} /> : <Title n={n} c={C.deep} a="middle" x={800} y={100} size={70} lines={["The uniform tells you."]} tallLines={["The uniform", "tells you."]} />}
      </g>
    );
  },
};

// ---------- cover the name
const strip = cut([[-140, -26], [142, -30], [138, 24], [-144, 28]], 4, 3);
export const coverName = (theirs: string[]): Scene => ({
  id: "cover", bg: C.deep, steps: ["Now cover the name.", "Let’s try it with your page."],
  draw: (n) => {
    const { t, b, bt, tall } = n, away = b ? go(bt, 0, 0.7) : 0;
    const spots: P[] = tall ? [[235, 760], [665, 800], [235, 1200], [665, 1240]] : [[245, 470], [612, 505], [988, 505], [1355, 470]];
    const pick = [0, 1, 2, 5];
    return (
      <g>
        <rect x={-2600} y={-2600} width={7000} height={7000} fill={C.deep} />
        <G y={away * -1800}>
          {tall ? <><Pen d={wire([-600, 520], [1500, 520], 90)} c={C.sage} w={5} /><Pen d={wire([-600, 960], [1500, 960], 90)} c={C.sage} w={5} /></> : <Pen d={wire([-1200, 170], [2800, 170], 330)} c={C.sage} w={5} />}
          {spots.map(([x, y], i) => {
            const k = pop(t, 0.2 + i * 0.16), tape = pop(t, 1.6 + i * 0.45, 0.45), top = -172;
            return <G key={i} x={x} y={y + top} r={sway(t, 4.2, 1.6, i) + (1 - k) * 12} o={clamp(k * 2)}><G x={-150 * 1.08} s={1.08}><PlainPost i={pick[i]} id={"cn" + i} /></G><Peg /><G y={302} s={mix(2.2, 1, tape)} o={clamp(tape * 1.5)} r={i % 2 ? 2 : -2}><Cut d={strip} fill={C.lamp} sh={4} /><Words x={0} y={14} size={40} a="middle" c={C.ink}>?</Words></G></G>;
          })}
        </G>
        {b === 0 && <Title n={n} a="middle" x={800} y={110} lines={["Now cover the name."]} tallLines={["Now cover", "the name."]} ty={210} />}
        {b === 0 && <G o={go(bt, 3.6)}><Words x={tall ? 450 : 800} y={tall ? 1500 : 780} size={tall ? 62 : 58} a="middle" c={C.lamp}>Which school is it?</Words></G>}
        {b === 0 && <Note n={n} a="middle" x={800} y={836}>We drew these as examples. They are not your posts.</Note>}
        {b === 1 && <>
          <Title n={n} a="start" x={150} y={theirs.length ? 150 : 350} size={84} lines={theirs.length ? ["Now, your page."] : ["Let’s try it", "with your page."]} tallLines={["Let’s try it", "with your page."]} />
          {theirs.length > 0 ? theirs.slice(0, tall ? 4 : 4).map((src, i) => <G key={src} x={spots[i][0]} y={spots[i][1]} s={pop(bt, 0.5 + i * 0.15)}><rect x={-160} y={-160} width={330} height={330} rx={8} fill="#04201f" opacity={0.25} /><image href={src} x={-165} y={-165} width={330} height={330} preserveAspectRatio="xMidYMid slice" /></G>) :
            <G x={tall ? 450 : 1100} y={(tall ? 900 : 450) + (1 - go(bt, 0.3)) * 700} r={tall ? 0 : 4 + sway(t, 5, 1)} s={tall ? 1.3 : 1.12}>
              <Phone id="blank" w={330} h={660} bg={C.pale}>
                <circle cx={-104} cy={-216} r={34} fill={C.sage} /><path d={box(-54, -240, 176, 20, 9, 0.5)} fill={C.sage} /><path d={box(-54, -210, 110, 16, 8, 0.5)} fill={C.mint} />
                {Array.from({ length: 12 }, (_, i) => <path key={i} d={box(-151 + (i % 3) * 102, -148 + Math.floor(i / 3) * 102, 96, 96, 4, 0.6)} fill={C.mint} />)}
              </Phone>
              <G y={-228} s={pop(bt, 1.1, 0.5)} r={-3}><Cut d={cut([[-150, -34], [152, -38], [148, 32], [-154, 36]], 4, 3)} fill={C.lamp} /><Words x={0} y={17} size={46} a="middle" c={C.ink}>?</Words></G>
            </G>}
          {!theirs.length && <G x={tall ? 450 : 154} y={tall ? 1530 : 510} o={go(bt, 1.4)}><Words x={0} y={0} size={tall ? 40 : 34} w={500} a={tall ? "middle" : "start"} c={C.sage}>{tall ? "Open it on a phone, thumb on the name." : ["Open it on a phone.", "Put a thumb over the name."]}</Words></G>}
        </>}
      </g>
    );
  },
});

// ---------- 1973
const len = (p: P[]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0) * 1.12;
const housing = cut([[-250, 0], [-250, -120], [-190, -160], [190, -160], [250, -120], [250, 0]], 12), desk = box(-90, -86, 180, 20, 5), pole = box(-7, -430, 14, 430, 3), arm = box(-50, -416, 100, 12, 3);
const board = box(-170, -120, 340, 200, 8, 2);
const helmet = blob([[-40, -26], [-34, -54], [0, -68], [34, -54], [40, -26], [0, -32]]);
const start: Scene = {
  id: "start", bg: C.night, steps: ["1973. They built machines that make electricity.", "Then they lit a school."],
  draw: (n) => {
    const { t, b, bt, tall } = n, pulse = b ? clamp((bt - 0.2) / 1.3) : 0, on = b ? smooth(bt, 1.4, 0.7) : 0;
    const m = tall ? { x: 430, y: 880, s: 0.92 } : { x: 400, y: 790, s: 1.05 }, room = tall ? { x: 480, y: 1510, s: 1 } : { x: 1180, y: 790, s: 1.05 };
    const spin = t * (30 + on * 30);
    const cable: P[] = tall ? [[m.x + 160, m.y - 300], [800, m.y - 330], [850, m.y - 100], [770, 1010], [690, 1086]] : [[m.x + 170, m.y - 330], [600, 372], [780, 420], [1000, 268], [room.x, 256]];
    const cd = line(cable);
    return (
      <g>
        <rect x={-2600} y={-2600} width={7000} height={7000} fill={C.night} />
        <G {...{ x: room.x, y: room.y - 260, s: room.s }} o={on}><Glow id="room" r={tall ? 560 : 640} /></G>
        <rect x={-2600} y={m.y} width={7000} height={tall ? 60 : 4000} fill="#0a2829" />{tall && <rect x={-2600} y={room.y} width={7000} height={4000} fill="#0a2829" />}
        {!tall && <G x={800} y={790}><Cut d={pole} fill="#2c6f6b" /><Cut d={arm} fill="#2c6f6b" /></G>}
        <Pen d={cd} c="#2c6f6b" w={9} />
        {pulse > 0 && <path d={cd} fill="none" stroke={C.lamp} strokeWidth={9} strokeDasharray={`${Math.round(pulse * len(cable))} 4000`} />}
        {/* the machine hall */}
        <G {...m}>
          <Cut d={housing} fill={C.mid} /><G y={-250} s={1.95}><Wheel r={spin} c={C.lamp} inner={C.night} /></G><path d={box(-250, -44, 500, 16, 4)} fill={C.teal} />
          <G x={-262} y={6} s={0.98}><Adult top={C.dusk} low={C.teal} trim={C.white} wear="shirt" hair="short" skin={C.skin2} tash look={1} r={[[70, -200], [104, -238 + sway(t, 1.4, 8)]]} /><G y={-292}><Cut d={helmet} fill={C.lamp} sh={2} /></G></G>
          <G x={262} y={6} s={0.98}><Adult top={C.sage} low={C.night2} trim={C.white} wear="shirt" hair="short" skin={C.skin1} look={-1} l={[[-66, -190], [-94, -210]]} /><G y={-292}><Cut d={helmet} fill={C.red} sh={2} /></G></G>
        </G>
        {/* the classroom */}
        <G {...room} o={mix(0.2, 1, on)}>
          <G y={-250}><Cut d={board} fill={C.deep} /><G y={26} s={0.62}><path d="M0 0" /></G><Words x={0} y={6} size={66} a="middle" font={BALOO} c={C.white} w={800}>{tall ? "1973" : "1973"}</Words></G>
          <G x={-245} y={4}><Adult top={C.red} low={C.lamp} trim={C.lamp} bindi hair="bun" look={1} r={[[64, -206], [92, -236]]} /></G>
          {[-90, 110, 300].map((x, i) => <G key={x} x={x} y={10}><G y={-18} s={1.02}><Kid top={C.white} low={C.teal} hair={(["plaits", "crop", "plaits"] as const)[i]} skin={[C.skin1, C.skin2, C.skin3][i]} look={-0.8} mouth={on > 0.6 ? "big" : "flat"} tie={C.red} r={i === 1 && on > 0.6 ? [[42, -170], [48, -216 + sway(t, 1.3, 5)]] : undefined} /></G><Cut d={desk} fill="#a4693f" /><path d={box(-80, -66, 14, 66, 2)} fill="#8a5530" /><path d={box(66, -66, 14, 66, 2)} fill="#8a5530" /></G>)}
        </G>
        {tall ? null : <G x={room.x} y={306}><Bulb on={on} /></G>}
        {tall && <G x={room.x + 210} y={1140}><Bulb on={on} /></G>}
        {b === 0 ? <Title n={n} size={66} y={120} lines={["1973. They built machines", "that make electricity."]} tallLines={["1973. They built", "machines that", "make electricity."]} ty={180} ts={74} />
          : <><Title n={n} size={66} y={120} lines={["Then they lit a school."]} tallLines={["Then they", "lit a school."]} ty={180} ts={84} /><G o={go(bt, 2.2)}><Drawn word="motto" x={tall ? 450 : 114} y={tall ? 392 : 214} size={tall ? 74 : 60} c={C.lamp} a={tall ? "middle" : "start"} /></G></>}
        <Note n={n}>HEMA: Heavy Electricals Malayalee Association</Note>
      </g>
    );
  },
};
export const partA = (theirs: string[]): Scene[] => [cover, name, uniform, coverName(theirs), start];
void SANS;
