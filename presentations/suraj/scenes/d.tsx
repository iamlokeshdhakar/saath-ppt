import { C, G, Glow, Page, Print, Tape, Words } from "../kit/ink";
import { Person } from "../kit/people";
import { Heart } from "../kit/things";
import { box, oval, pop, smooth, sway } from "../kit/draw";
import type { Scene } from "./types";
import { Note, Title } from "./parts";

/** A teacher in a sari serving food to a small child, in a 640 x 430 picture. */
export const Serve = ({ t, tight = false }: { t: number; tight?: boolean }) => { const dip = sway(t, 1.8, 7); return <g>
  <rect x={-400} y={-400} width={800} height={800} fill="#cfe3ea" /><path d="M-400 -400H400V-120H-400Z" fill="#e8f1f3" />{[-250, -90, 70, 230].map((x) => <path key={x} d={box(x - 46, -190, 92, 84, 4)} fill="#9fc3d1" />)}
  <G x={-104} y={346} s={1.32}><Person half wear="saree" top={C.maroon} low={C.yellow} hair="bun" bindi skin={C.skin2} mouth="smile" eyes="down" l={[[-62, -200], [-40, -130]]} r={[[70, -196], [112, -152 + dip]]} /></G>
  <path d="M-400 128H400V500H-400Z" fill="#c8873f" /><path d="M-400 128H400V140H-400Z" fill="#a96c2c" />
  <path d="M-222 60H-70L-84 168H-208Z" fill="#b9c0c8" /><path d={oval(-146, 60, 76, 16)} fill="#8f98a3" /><path d={oval(-146, 56, 62, 11)} fill={C.yellow} />
  <G x={52} y={124 + dip * 1.3} r={18}><path d="M-6 0L-34 -96" stroke="#8f98a3" strokeWidth={9} strokeLinecap="round" /><path d="M-30 -2H26C24 22 -26 24 -30 -2Z" fill="#b9c0c8" /></G>
  {!tight && <G x={206} y={330} s={1.12}><Person kid half wear="polo" hair="bob" skin={C.skin3} mouth="big" eyes="side" l={[[-60, -150], [-86, -146]]} r={[[56, -140], [-6, -120]]} /></G>}
  <path d={oval(tight ? 70 : 106, 176, 78, 17)} fill="#dfe4e9" /><path d={oval(tight ? 70 : 106, 171, 60, 11)} fill="#f3f5f7" /><path d="M66 170C76 146 122 144 138 170Z" fill={C.yellow} transform={tight ? "translate(-34 0)" : undefined} />
</g>; };
/** A plain greeting poster, nobody in it. */
const Greeting = () => <g><rect x={-300} y={-300} width={600} height={600} fill="#7a63b8" /><circle r={120} fill="#9a86d2" /><path d={box(-104, -20, 208, 14, 5)} fill="#fff" /><path d={box(-72, 8, 144, 12, 5)} fill="#fff" opacity={0.7} /><path d={box(-88, -54, 176, 20, 5)} fill={C.yellow} /></g>;
const spots = Array.from({ length: 11 }, (_, i) => ({ x: Math.sin(i * 2.4) * 420, d: i * 0.42, s: 1.5 + ((i * 7) % 5) * 0.32 }));

export const real: Scene = {
  id: "real", bg: "#f7d9c4", steps: ["People already love your real photos.", "A real moment, 187 likes. A poster, 22."],
  draw: (n) => {
    const { t, b, bt, tall } = n, still = t >= 900, a = tall ? { x: 450, y: 890, s: 1.12 } : { x: 800, y: 505, s: 1.08 }, L = tall ? { x: 270, y: 1330 } : { x: 520, y: 758 }, unit = tall ? 3.3 : 1.85;
    const bar = (v: number, d: number, x: number, k: number, real: boolean) => { const h = v * unit * k, w = tall ? 290 : 270, ph = 214; return <g key={x}><path d={box(x - w / 2, L.y - h, w, h, 10)} fill={real ? C.red : "#a79bc4"} />
      <G x={x} y={L.y - h - ph / 2 + 14} s={pop(bt, d)} r={real ? -2 : 2}><Print w={w + 24} h={ph} edge={11} vb={real ? "-300 -215 600 425" : "-150 -90 300 180"}>{real ? <Serve t={t} /> : <Greeting />}</Print></G>
      {real ? <g><G x={x - 74} y={L.y - 34} s={1.9}><Heart c={C.white} /></G><Words x={x + 24} y={L.y - 18} size={72} a="middle" c={C.white}>{String(Math.round(v * k))}</Words></g> : <G x={x + (tall ? 0 : 236)} y={tall ? L.y - h - ph - 24 : L.y - 60}><Words x={34} y={18} size={72} a="middle" c="#5a4c78">{String(Math.round(v * k))}</Words><G x={-44} y={2} s={1.9}><Heart c="#5a4c78" /></G></G>}
      <Words x={x + (real ? 0 : 0)} y={L.y + 54} size={34} a="middle" w={700} c={C.maroon}>{real ? "a real moment" : "a designed poster"}</Words></g>; };
    return (
      <g>
        <Page c="#f7d9c4" dots={C.red} o={0.1} id="re" />
        {b === 0 && <g><G x={a.x} y={a.y}><Glow id="reg" r={760} c="#ffffff" o={0.5} /></G>
          {spots.map((h, i) => { const u = still ? 0.25 + (i % 5) * 0.14 : ((t - 0.8 - h.d) / 4.6) % 1; return t < 0.8 + h.d ? null : <G key={i} x={a.x + h.x * (tall ? 0.8 : 1.3) + Math.sin(u * 7 + i) * 14} y={a.y + (tall ? 420 : 290) - u * (tall ? 860 : 560)} s={h.s * (tall ? 1.5 : 1.4)} o={Math.min(1, u * 6, (1 - u) * 4)}><Heart c={i % 3 ? C.red : "#ff7a6b"} /></G>; })}
          <G {...a} r={-1.6 + sway(t, 7, 0.4)} s={a.s * pop(t, 0.2)}><Print w={680} h={470} edge={20} vb="-320 -215 640 430"><Serve t={t} /></Print><G x={0} y={-236} r={-3}><Tape /></G></G>
        </g>}
        {b === 1 && <g><path d={`M${tall ? 60 : 300} ${L.y}H${tall ? 840 : 1300}`} stroke={C.maroon} strokeWidth={6} strokeLinecap="round" />{bar(187, 0.2, L.x, smooth(bt, 0.5, 1.5), true)}{bar(22, 0.35, tall ? 640 : 1080, smooth(bt, 0.5, 1.5), false)}</g>}
        {b === 0 ? <Title n={n} c={C.maroon} a="middle" x={800} y={134} lines={["People already love your real photos."]} tall={["People already love", "your real photos."]} /> : <Title n={n} c={C.maroon} a="middle" x={800} y={134} lines={["Real moments win, about eight times."]} tall={["Real moments win,", "about eight times."]} />}
        <Note n={n} c={C.maroon} a="middle" x={800} y={b ? 882 : 866} lines={[b ? "Middle value of likes, 28 of your latest Instagram posts. Counted by Saath on 31 December 2026." : "Your Instagram, 19 October: a teacher serves the school bhandara. 502 likes, shared 56 times. Drawn by Saath."]} tall={b ? ["Middle value of likes, 28 of your latest Instagram", "posts. Counted by Saath on 31 December 2026."] : ["Your Instagram, 19 October: a teacher serves the", "school bhandara. 502 likes, shared 56 times.", "Drawn by Saath."]} />
      </g>
    );
  },
};
