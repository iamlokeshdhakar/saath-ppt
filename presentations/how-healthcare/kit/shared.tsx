// Scenes and parts that both decks use, so they feel like one family.
import type { ReactNode } from "react";
import { C, Card, Fill, G, Get, Head, It, Note, Pen, Phone, Ribbon, Tick, Title, Touch, Txt, Yes, width } from "./base";
import { along, clamp, go, len, line, mix, pop, sway } from "./draw";
import type { P } from "./draw";
import type { Now, Scene } from "./types";

/** The whole way on one screen: seven stops on a ribbon, then the client's yes at each. */
export function pathScene(o: { id: string; steps: [string, string]; lines: [string[], string[]]; tall: [string[], string[]]; stops: [string, string][] }): Scene {
  return { id: o.id, bg: C.dark, steps: o.steps, draw: (n) => {
    const { t, b, bt, tall } = n;
    const at: P[] = tall ? o.stops.map((_, i) => [i % 2 ? 236 : 146, 520 + i * 150]) : o.stops.map((_, i) => [150 + i * 217, 560 + (i % 2 ? 62 : -62)]);
    const road: P[] = tall ? [[190, 380], ...at, [190, 1700], [150, 2100]] : [[-300, 620], ...at, [1760, 620], [2300, 500]];
    const d = line(road), k = b ? 1 : go(t, 0.7, 2.6), L = len(road) * 1.15;
    return <g><Fill c={C.dark} />
      <path d={d} fill="none" stroke={C.deep} strokeWidth={tall ? 60 : 66} strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.sage} strokeWidth={9} strokeLinecap="round" strokeDasharray={k >= 1 ? undefined : `${k * L} ${L * 2}`} />
      {o.stops.map(([name, sub], i) => { const z = b ? 1 : pop(t, 0.9 + i * 0.3), [x, y] = at[i], up = i % 2 === 0; return <g key={name}>
        <G x={x} y={y} s={z}><circle r={46} fill={C.sage} /><circle r={36} fill={C.dark} /><Txt a="middle" y={14} size={40} w={800} c={C.white}>{String(i + 1)}</Txt></G>
        {tall ? <G x={x + 74} y={y} o={clamp(z)}><Txt x={0} y={2} size={42} w={800} c={C.white}>{name}</Txt><It x={0} y={44} size={40} c={C.sage}>{sub}</It></G>
          : <G x={x} y={up ? y - 96 : y + 92} o={clamp(z)}><Txt a="middle" y={up ? -26 : 20} size={31} w={800} c={C.white}>{name}</Txt><It a="middle" y={up ? 12 : 60} size={35} c={C.sage}>{sub}</It></G>}
        {b > 0 && <G x={x + (tall ? -34 : 36)} y={y - 34}><Tick s={tall ? 1 : 1.05} k={pop(bt, 0.3 + i * 0.17)} /></G>}
      </g>; })}
      <Title n={n} dark lines={o.lines[b]} tall={o.tall[b]} y={150} ty={190} size={74} />
    </g>;
  } };
}

/** What each side does. The client's part is small and marigold; Saath's is the rest. */
export function partsScene(o: { id: string; steps: [string, string]; lines: [string[], string[]]; tall: [string[], string[]]; yours: { name: string[]; when: string; art: ReactNode }[]; ours: string[]; note: string }): Scene {
  return { id: o.id, bg: C.paper, steps: o.steps, draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? go(bt, 0, 0.9) : 0;
    return <g><Fill c={C.paper} />
      <G o={1}>{o.yours.map((y, i) => { const z = pop(t, 0.5 + i * 0.35), big: P = tall ? [450, 600 + i * 330] : [332 + i * 468, 520], small: P = tall ? [186 + i * 264, 1436] : [1330, 262 + i * 226], s = z * mix(1, tall ? 0.5 : 0.5, k);
        if (tall && b) return <G key={i} x={small[0]} y={small[1]} s={pop(bt, 0.5 + i * 0.12)}><Card w={248} h={250} r={24} fill={C.yesPale} /><G y={-24} s={0.62}>{y.art}</G><Txt a="middle" y={100} size={23} w={800}>{y.name}</Txt></G>;
        return <G key={i} x={mix(big[0], small[0], k)} y={mix(big[1], small[1], k)} s={s}><Card w={tall ? 760 : 440} h={tall ? 280 : 420} r={30} fill={C.yesPale} /><G x={tall ? -250 : 0} y={tall ? 10 : -80} s={tall ? 1 : 1.12}>{y.art}</G><Txt x={tall ? -100 : 0} y={tall ? -26 : 104} a={tall ? "start" : "middle"} size={38} w={800} c={C.ink}>{y.name}</Txt><It x={tall ? -100 : 0} y={tall ? 78 + (y.name.length - 1) * 14 : 152 + (y.name.length - 1) * 28} a={tall ? "start" : "middle"} size={38} c={C.yesDark}>{y.when}</It></G>; })}</G>
      {b > 0 && <G x={0} y={0}>{o.ours.map((w, i) => { const col = tall ? i % 2 : i % 3, row = Math.floor(i / (tall ? 2 : 3)), x = tall ? 70 + col * 390 : 110 + col * 350, y = tall ? 460 + row * 124 : 330 + row * 104, z = go(bt, 0.4 + i * 0.09, 0.5); return <G key={w} x={x + (1 - z) * -30} y={y} o={z}><rect y={-34} width={tall ? 368 : 330} height={tall ? 104 : 82} rx={20} fill={C.teal} /><Txt x={30} y={tall ? 28 : 16} size={tall ? 31 : 28} c={C.white}>{w}</Txt></G>; })}</G>}
      {b > 0 && <It x={tall ? 70 : 1330} y={tall ? 1282 : 132} a={tall ? "start" : "middle"} size={44} c={C.yesDark} o={go(bt, 0.7)}>your part</It>}
      <Title n={n} lines={o.lines[b]} tall={o.tall[b]} y={170} ty={240} size={74} />
      <Note n={n} y={850} ty={1610}>{tall ? ["Our suggestion. We agree it with you,", "in writing, before we start."] : o.note}</Note>
    </g>;
  } };
}
export const Clock = ({ a = 60, c = C.teal, hand = 0 }: { a?: number; c?: string; hand?: number }) => { const r = (a * Math.PI) / 180; return <g><circle r={78} fill={C.white} stroke={c} strokeWidth={11} />{a < 360 ? <path d={`M0 0V-60A60 60 0 ${a > 180 ? 1 : 0} 1 ${Math.sin(r) * 60} ${-Math.cos(r) * 60}Z`} fill={C.yes} opacity={0.55} /> : <circle r={60} fill={C.yes} opacity={0.55} />}{[0, 90, 180, 270].map((q) => <g key={q} transform={`rotate(${q})`}><path d="M0 -62V-52" stroke={c} strokeWidth={6} strokeLinecap="round" /></g>)}<g transform={`rotate(${hand})`}><Pen d="M0 0V-46" w={8} /></g><Pen d="M0 0L26 16" w={8} /><circle r={7} fill={C.ink} /></g>; };
export const Camera = ({ c = C.teal }: { c?: string }) => <g><rect x={-46} y={-92} width={92} height={150} rx={18} fill={C.ink} /><rect x={-37} y={-80} width={74} height={126} rx={9} fill={C.mint} /><circle cy={-28} r={17} fill="#c98a5e" /><path d="M-37 46V22Q0 -12 37 22V46Z" fill={c} /><Pen d="M0 58V78M0 78L-36 112M0 78L36 112" w={9} /></g>;

/** The first four weeks. */
export function weeksScene(o: { id: string; steps: string[]; lines: string[]; tall: string[]; weeks: [string, string, ReactNode][]; note: string[] }): Scene {
  return { id: o.id, bg: C.pale, steps: o.steps, draw: (n) => { const { t, tall } = n; return <g><Fill c={C.pale} />
    <Pen d={tall ? "M150 480V1500" : "M260 356H1340"} w={8} c={C.mist} />
    {o.weeks.map(([w, what, art], i) => { const z = pop(t, 0.5 + i * 0.45), x = tall ? 150 : 260 + i * 360, y = tall ? 540 + i * 275 : 356; return <g key={w}><G x={x} y={y} s={z}><circle r={34} fill={C.teal} /><Txt a="middle" y={11} size={32} w={800} c={C.white}>{String(i + 1)}</Txt></G>
      <G x={tall ? 540 : x} y={tall ? y : 600} s={z}><Card w={tall ? 620 : 316} h={tall ? 230 : 380} r={26} /><G x={tall ? -200 : 0} y={tall ? 0 : -54} s={tall ? 0.8 : 1}>{art}</G><Txt x={tall ? -70 : 0} y={tall ? -22 : 104} a={tall ? "start" : "middle"} size={23} c={C.mid}>{w}</Txt><Txt x={tall ? -70 : 0} y={tall ? 24 : 144} a={tall ? "start" : "middle"} size={tall ? 36 : 31} w={800}>{what}</Txt></G>
      <G x={x + (tall ? 0 : 0)} y={y}><G x={tall ? 26 : 26} y={-26}><Tick s={0.8} k={pop(t, 1.1 + i * 0.45)} /></G></G></g>; })}
    <Title n={n} lines={o.lines} tall={o.tall} y={170} ty={250} size={74} /><Note n={n} y={850} ty={1620}>{tall ? o.note : o.note.join(" ")}</Note></g>; } };
}

/** The approval on a phone, in three steps: see it, change it, say yes. */
export function approve(o: { id: string; steps: string[]; lines: string[][]; tall: string[][]; no: number; step: ReactNode; post: (key: string, changed: number) => ReactNode; caption: [string, string, string]; note: string[]; tallNote: string[]; from: string; art?: (n: Now) => ReactNode }): Scene {
  return { id: o.id, bg: C.deep, steps: o.steps, draw: (n) => {
    const { t, b, bt, tall } = n, w = tall ? 520 : 400, h = tall ? 960 : 770, X = tall ? 450 : 1130, Y = (tall ? 1010 : 470) + (b ? 0 : (1 - go(t, 0.2, 0.9)) * 700), u = w / 400;
    const ch = b === 0 ? 0 : b === 1 ? go(bt, 1.5, 0.5) : 1, yes = b > 1 ? pop(bt, 0.9, 0.7) : 0;
    return <g><Fill c={C.deep} /><Ribbon n={n} a={C.teal} b="#2f7a6d" />
      <G x={X} y={Y}><Phone id="ap" w={w} h={h} bg={C.pale}>
        <G s={u}><rect x={-200} y={-400} width={400} height={118} fill={C.white} /><circle cx={-146} cy={-312} r={20} fill={C.teal} /><path d="M-155 -306C-152 -318 -142 -320 -136 -322C-137 -310 -144 -304 -155 -306Z" fill={C.sage} /><Txt x={-114} y={-314} size={19} w={800}>Saath</Txt><Txt x={-114} y={-292} size={15} w={500} c={C.mid}>{o.from}</Txt>
          <G x={0} y={-108}><rect x={-168} y={-160} width={336} height={424} rx={18} fill={C.white} /><G x={-112} y={-146} s={0.747}>{o.post("ap", ch)}</G>
            <Txt x={-146} y={168} size={18} w={500}>{o.caption[0]}</Txt><g><Txt x={-146} y={194} size={18} w={500} o={1 - ch}>{o.caption[1]}</Txt><G o={ch}><rect x={-150} y={175} width={width(o.caption[2], 18, 700) + 10} height={26} rx={5} fill={C.yesPale} /><Txt x={-146} y={194} size={18} w={700} c={C.yesDark}>{o.caption[2]}</Txt></G></g>
            <Bar3 />
          </G>
          <G y={214}><rect x={-168} y={-32} width={160} height={64} rx={32} fill={C.white} stroke={C.line} strokeWidth={2.5} /><Txt a="middle" x={-88} y={8} size={21} c={C.ink}>Change it</Txt><rect x={8} y={-32} width={160} height={64} rx={32} fill={C.yes} /><Txt a="middle" x={88} y={8} size={22} w={800} c={C.white}>Yes, post it</Txt></G>
          <Txt a="middle" y={286} size={16} w={500} c={C.mid}>Nothing goes out until you press yes.</Txt>
          {b === 1 && <Touch t={bt} at={0.5} x={-88} y={214} />}{b === 2 && <Touch t={bt} at={0.4} x={88} y={214} />}</G>
      </Phone>
        <G x={tall ? 170 : 190} y={tall ? -390 : -250}><Yes k={yes} s={tall ? 1.7 : 1.5} /></G></G>
      {o.step}{o.art?.(n)}
      <Title n={n} dark lines={o.lines[b]} tall={o.tall[b]} y={230} ty={250} size={76} ts={74} />
      <Note n={n} dark ty={1610}>{tall ? o.tallNote : o.note}</Note>
    </g>;
  } };
}
const Bar3 = () => <g><rect x={-146} y={216} width={250} height={9} rx={4} fill={C.mint} /><rect x={-146} y={234} width={180} height={9} rx={4} fill={C.mint} /></g>;
export { along, sway, Head, Get };
