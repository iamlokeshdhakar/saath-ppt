import { Ball, G, SANS, Thread, W, Words } from "../kit/wool";
import type { Yarn } from "../kit/wool";
import { Doll } from "../kit/dolls";
import { Basket, Glow, Say } from "../kit/things";
import { Square } from "../kit/squares";
import type { Pic } from "../kit/squares";
import { clamp, go, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Back, Floor, Note, Title } from "./bits";
import { OnNeedles } from "./a";
import type { Scene } from "./types";

// ---------- "Itna sab test zaroori hai kya?"
const KNOT: P[] = [[-230, 0], [-110, -8], [-40, -70], [60, -60], [70, 30], [-30, 60], [-70, -10], [20, -80], [90, -10], [10, 70], [-60, 40], [30, -20], [110, 6], [230, 0]];
const EASY: P[] = [[-230, 0], [-190, -8], [-150, -14], [-110, -12], [-70, -4], [-34, 4], [0, 8], [34, 6], [70, -2], [104, -10], [140, -14], [170, -10], [200, -4], [230, 0]];
const trust: Scene = {
  id: "trust", bg: W.cream, steps: ["You said it out loud: “Itna sab test zaroori hai kya?”", "Say why first, and the knot opens."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? smooth(bt, 0.3, 1.6) : 0;
    const base = tall ? 1430 : 860, cx = tall ? 450 : 830, ky = tall ? 1090 : 590;
    const pts = KNOT.map((p, i): P => [mix(p[0], EASY[i][0], k) * (tall ? 1.02 : 1.35), mix(p[1], EASY[i][1], k) * 1.25]);
    const why = [["What we", "check"], ["Why", "now"], ["What happens", "next"]];
    return (
      <g>
        <Back c={W.cream} /><Floor y={base - 40} c={W.sand} />
        <G x={cx - (tall ? 270 : 410)} y={base} s={tall ? 1.1 : 1.15}><Doll wear="coat" y="rust" hair="bun" look={1} mouth={k > 0.5 ? "smile" : "flat"} r={[[66, -166], [96, -190 + sway(t, 2.4, 3)]]} /></G>
        <G x={cx + (tall ? 270 : 410)} y={base} s={tall ? 1.05 : 1.1}><Doll wear="kurti" y="honey" hair="plait" skin={W.skin3} bindi look={-1} mouth={k > 0.5 ? "smile" : "flat"} l={[[-66, -166], [-96, -190 + sway(t, 2.4, 3, 1)]]} /></G>
        {!tall && <G x={cx + 560} y={base} s={1.12}><Doll wear="shirt" y="sand" hair="short" skin={W.skin2} look={-1} mouth={k > 0.5 ? "smile" : "flat"} /></G>}
        <G x={cx} y={ky + (tall ? 130 : 40)}><Thread y="rust" w={11} pts={pts} /></G>
        {b === 0 && <G x={cx + (tall ? 60 : 420)} y={(tall ? 900 : 440) + sway(t, 3.4, 5)} s={pop(t, 0.6)}><Say w={tall ? 640 : 560} h={tall ? 190 : 170} tx={tall ? 190 : 20} think><Words x={0} y={tall ? -112 : -100} size={tall ? 46 : 42} a="middle" c={W.ink} lh={1.2}>{["Itna sab test", "zaroori hai kya?"]}</Words></Say></G>}
        {b === 1 && why.map((q, i) => { const p = pop(bt, 1 + i * 0.35), x = cx + (i - 1) * (tall ? 284 : 310), y = tall ? 860 : 400; return <G key={i} x={x} y={y + sway(t, 3.4, 4, i)} s={p} o={clamp(p * 2)}><rect x={-127} y={-66} width={262} height={140} rx={16} fill="#000" opacity={0.13} /><rect x={-131} y={-72} width={262} height={140} rx={16} fill={i === 1 ? W.rust : W.white} /><Words x={0} y={-12} size={31} a="middle" c={i === 1 ? W.milk : W.ink}>{q}</Words></G>; })}
        {b === 0 ? <Title n={n} c={W.ink} lines={["You said it out loud."]} tallLines={["You said it", "out loud."]} y={150} /> : <Title n={n} c={W.ink} lines={["Say why first,", "and the knot opens."]} y={130} size={74} />}
        {b === 0 && <Words x={tall ? 450 : 114} y={tall ? 380 : 206} size={tall ? 32 : 28} font={SANS} a={tall ? "middle" : "start"} c={W.rustD} w={700} o={go(t, 0.9)}>On a cover on your Instagram, this summer.</Words>}
      </g>
    );
  },
};

// ---------- three baskets
const HEAPS: { label: string; sub: string; sq: [Pic, Yarn][] }[] = [
  { label: "Instagram", sub: "227 posts", sq: [["kick", "rust"], ["butterfly", "rust"], ["tube", "rust"], ["bundle", "leaf"]] },
  { label: "YouTube", sub: "the hospital, 69 videos", sq: [["shield", "leaf"], ["bowl", "leaf"], ["heart", "rust"], ["drop", "leaf"]] },
  { label: "JustKids", sub: "YouTube, 29 videos", sq: [["tooth", "leaf"], ["fever", "leaf"], ["drop", "leaf"], ["bowl", "leaf"]] },
];
const baskets: Scene = {
  id: "baskets", bg: W.leafD, steps: ["You have already knitted so much.", "But it lies in three baskets."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at: P[] = tall ? [[250, 720], [650, 720], [450, 1180]] : [[450, 560], [870, 560], [1290, 560]];
    const s = tall ? 1.08 : 1.1, spots: [number, number, number][] = [[-86, -64, -12], [8, -96, 6], [92, -60, 14], [10, -36, -4]];
    const ask = b ? pop(bt, 0.5) : 0;
    return (
      <g>
        <Back c={W.leafD} /><Floor y={tall ? 1390 : 730} c="#3d5b25" />
        {HEAPS.map((h, i) => (
          <G key={h.label} x={at[i][0]} y={at[i][1]} s={s}>
            <Basket label={h.label} sub={h.sub}>
              {h.sq.map(([p, y], j) => { const k = go(t, 0.3 + i * 0.35 + j * 0.16, 0.7), hot = b === 1 && i === 2 && j === 1; return <G key={j} x={spots[j][0]} y={spots[j][1] - (1 - k) * 520 - (hot ? go(bt, 1.4) * 58 + sway(t, 1.4, 6) : 0)} r={spots[j][2]} o={clamp(k * 3)}>{hot && <G><Glow id="hot" r={130} o={go(bt, 1.4)} /></G>}<G x={-58} y={-58}><Square p={p} y={y} size={116} /></G></G>; })}
            </Basket>
          </G>
        ))}
        {b === 1 && <G x={tall ? 200 : 140} y={tall ? 1640 : 860} s={(tall ? 1.05 : 1.12) * clamp(ask, 0, 1.1)}><Doll wear="shawl" y="rust" y2="cocoa" hair="plait" skin={W.skin3} bindi look={1} mouth="flat" r={[[66, -150], [86, -196]]} /><G x={90} y={-222} r={8}><rect x={-19} y={-32} width={38} height={64} rx={7} fill={W.night2} /><rect x={-14} y={-26} width={28} height={52} rx={3} fill={W.honeyL} /></G></G>}
        {b === 1 && <G x={tall ? 470 : 180} y={tall ? 1450 : 430} s={ask}><rect x={-96} y={-42} width={200} height={76} rx={30} fill={W.white} /><path d={tall ? "M-90 4L-122 34L-60 28Z" : "M-30 28L-20 66L6 28Z"} fill={W.white} /><Words x={4} y={8} size={36} a="middle" c={W.ink}>Bukhar?</Words></G>}
        {b === 0 ? <Title n={n} lines={["You have already knitted so much."]} tallLines={["You have already", "knitted so much."]} size={74} /> : <Title n={n} lines={["But it lies in three baskets."]} tallLines={["But it lies in", "three baskets."]} size={74} />}
        <Note n={n} x={tall ? 450 : 870} a="middle">{tall && b === 1 ? "" : "Counted on your public pages, 30 December 2026."}</Note>
      </g>
    );
  },
};

// ---------- who does what
const roles: Scene = {
  id: "wool", bg: W.milk, steps: ["You hold the needles.", "We hold the wool."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? smooth(bt, 0.2, 1.3) : 0, base = tall ? 1120 : 860;
    const cx = tall ? 450 : 430, cy = base - (tall ? 190 : 195), rows = Math.max(5, Math.min(22, 8 + Math.floor((t >= 900 ? 9 : t % 60) * 1.2)));
    return (
      <g>
        <Back c={W.milk} /><Floor y={base - 60} c={W.cream} />
        {k > 0 && <>
          <Thread y="rust" w={8} k={k} pts={tall ? [[290, 1360], [210, 1250], [330, 1170], [cx - 60, 1060]] : [[1110, 720], [1010, 850], [840, 800], [640, 872], [500, 850], [cx - 40, 780]]} />
          <Thread y="leaf" w={8} k={k} pts={tall ? [[610, 1360], [690, 1250], [570, 1170], [cx + 60, 1060]] : [[1400, 720], [1290, 886], [1060, 840], [860, 886], [600, 830], [cx + 60, 780]]} />
        </>}
        <G x={cx} y={cy} s={tall ? 0.56 : 0.5}><OnNeedles t={t} rows={rows} chart={PLAIN} s={15} /></G>
        <G x={cx - (tall ? 316 : 294)} y={base} s={tall ? 1.1 : 1.1}><Doll wear="coat" y="rust" hair="bun" look={0.8} r={[[66, -158], [90, -212 + sway(t, 0.9, 5)]]} /></G>
        <G x={cx + (tall ? 316 : 294)} y={base} s={tall ? 1.1 : 1.1}><Doll wear="coat" y="leaf" hair="short" skin={W.skin2} look={-0.8} l={[[-66, -158], [-90, -212 + sway(t, 0.9, 5, 1.4)]]} /></G>
        {k > 0 && <>
          <G x={tall ? 450 : 1270} y={tall ? 1590 : base} s={(tall ? 1.1 : 1.15)} o={k}><Doll wear="kurti" y="sand" hair="short" skin={W.skin3} look={-1} l={[[-72, -150], [-106, -170]]} r={[[72, -150], [106, -170]]} /></G>
          <G x={tall ? 312 : 1126} y={(tall ? 1408 : base - 190)} s={0.92 * k} r={sway(t, 1.6, 8)}><Ball y="rust" /></G><G x={tall ? 588 : 1414} y={(tall ? 1408 : base - 190)} s={0.92 * k} r={sway(t, 1.6, -8)}><Ball y="leaf" /></G>
        </>}
        {b === 0 ? <Title n={n} c={W.ink} x={860} y={210} lines={["You hold", "the needles."]} size={88} /> : <Title n={n} c={W.ink} x={860} y={210} lines={["We hold", "the wool."]} size={88} />}
        <Words x={tall ? 450 : 864} y={tall ? 400 : 390} size={tall ? 34 : 32} font={SANS} a={tall ? "middle" : "start"} c={W.rustD} w={700} lh={1.35} o={go(bt, 0.6)}>{b === 0 ? "The medicine, the words, the last yes." : ["Planning, filming, drawing,", "and keeping it going."]}</Words>
      </g>
    );
  },
};
const PLAIN = Array.from({ length: 24 }, (_, r) => Array.from({ length: 34 }, (_, c) => (r % 6 === 2 ? (c % 2 ? "m" : c < 17 ? "r" : "l") : c < 17 ? "r" : "l")).join(""));

// ---------- joined
export const BLANKET: [Pic, Yarn][] = [["kick", "rust"], ["bundle", "leaf"], ["fever", "leaf"], ["tube", "rust"], ["pin", "honey"], ["file", "rust"], ["drop", "leaf"], ["bowl", "leaf"], ["butterfly", "rust"], ["clock", "honey"], ["heart", "rust"], ["shield", "leaf"], ["tooth", "leaf"], ["ask", "rust"], ["rupee", "honey"]];
const GROUPS = ["Expecting", "First weeks", "Growing up", "Tests, and why", "Reaching us"];
const join: Scene = {
  id: "join", bg: W.night, steps: ["So first, we join them.", "Now she can find it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, u = tall ? 156 : 188, x0 = 450 - u * 2.5, X0 = tall ? x0 : 800 - u * 2.5, Y0 = 262;
    const lx = tall ? 450 - u * 1.5 : X0;
    return (
      <g>
        <Back c={W.night} /><G x={tall ? 480 : 800} y={tall ? 1040 : 530}><Glow id="jg" r={tall ? 700 : 760} o={0.5} /></G>
        {BLANKET.map(([p, y], i) => {
          const c = i % 5, r = Math.floor(i / 5), k = go(t, 0.2 + ((i * 7) % 15) * 0.13, 0.9);
          const tx = tall ? lx + r * u + u / 2 : X0 + c * u + u / 2, ty = tall ? 500 + c * (u + 58) + u / 2 : Y0 + r * u + u / 2;
          const fx = [120, 800, 1480][i % 3] * (tall ? 0.56 : 1), fy = tall ? 1900 : 1080;
          const hot = b === 1 && i === 2, z = hot ? 1 + (tall ? 0.06 : 0.16) * pop(bt, 1.2) : 1;
          return <G key={i} x={mix(fx, tx, k)} y={mix(fy, ty, k) - Math.sin(k * Math.PI) * 120} r={(1 - k) * (i % 2 ? 80 : -80)} s={z}>{hot && <Glow id="jh" r={190} o={go(bt, 1.2)} />}<G x={-u / 2 + 1} y={-u / 2 + 1}><Square p={p} y={y} size={u - 2} /></G></G>;
        })}
        {b === 1 && (() => { const c = 2, tx = tall ? lx + u / 2 : X0 + c * u + u / 2, ty = tall ? 500 + c * (u + 58) + u / 2 : Y0 + u / 2, z = 1 + (tall ? 0.06 : 0.16) * pop(bt, 1.2); return <G x={tx} y={ty} s={z}><G x={-u / 2 + 1} y={-u / 2 + 1}><Square p="fever" y="leaf" size={u - 2} /></G></G>; })()}
        {b === 1 && GROUPS.map((g, i) => { const k = go(bt, 0.2 + i * 0.16); return <G key={g} o={k} y={(1 - k) * 14}>{tall ? <Words x={lx} y={478 + i * (u + 58)} size={31} c={i === 2 ? W.honeyL : W.milk} w={600}>{g}</Words> : <Words x={X0 + i * u + u / 2} y={234} size={25} a="middle" c={i === 2 ? W.honeyL : W.milk} w={600}>{g}</Words>}</G>; })}
        {b === 0 ? <Title n={n} a="middle" x={800} y={130} lines={["So first, we join them."]} tallLines={["So first,", "we join them."]} ty={180} /> : <Title n={n} a="middle" x={800} y={130} lines={["Now she can find it."]} tallLines={["Now she", "can find it."]} ty={180} />}
      </g>
    );
  },
};
export const partB: Scene[] = [trust, baskets, roles, join];
