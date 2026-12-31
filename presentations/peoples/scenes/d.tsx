import { C, G, HAND, Ink, Pen, TYPE, Words } from "../kit/ink";
import { Child, Grown } from "../kit/folk";
import { Horse } from "../kit/horse";
import { Back, Corners, Cycle, Envelope, Handset, Mark, Phone, Postbox, Say, Scribble, Thump, Tick } from "../kit/things";
import { Post } from "../kit/stamps";
import type { Pic } from "../kit/stamps";
import { blob, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Logo } from "../kit/logo";
import { saath } from "../saath";
import { Fill, HomeRoom, HostelRoom, Land, Note, Title, Two, Written, mum, son, still } from "./a";
import type { Scene } from "./types";

// ---------- 14. before a letter goes
const Rubber = ({ lines, c }: { lines: string[]; c: string }) => <g><path d={box(-118, -44, 236, 88, 8, 1.5)} fill="none" stroke={c} strokeWidth={5.5} /><path d={box(-108, -34, 216, 68, 6, 1.2)} fill="none" stroke={c} strokeWidth={2} /><Words x={0} y={lines.length > 1 ? -4 : 9} size={25} font={TYPE} a="middle" c={c} lh={1.08}>{lines}</Words></g>;
const Knob = () => <g><Ink d={box(-110, -26, 220, 40, 6, 1)} fill={C.brownD} /><Ink d={cut([[-24, -26], [-30, -120], [30, -120], [24, -26]], 8, 1)} fill={C.brown} /><Ink d={disc(0, -132, 44, 28, 9)} fill={C.brown} /></g>;
const RULES: { s: string[]; say: string[]; c: string }[] = [
  { s: ["PARENT SAID", "YES"], say: ["A written yes, for each use.", "They can take it back."], c: C.redD },
  { s: ["SOURCE", "AND YEAR"], say: ["Every number says", "where it came from."], c: C.blue },
  { s: ["NOT LIVE"], say: ["We post it later, so nobody knows", "where a child is right now."], c: C.leaf },
  { s: ["PRINCIPAL", "SIGNED"], say: ["No signature,", "no post."], c: C.navy },
];
const checks: Scene = {
  id: "checks", bg: "#d8c49a", steps: ["No letter leaves without four marks.", "The data law will ask for a parent’s yes. We begin now."],
  draw: (n) => {
    const { t, b, bt, tall } = n, ex = tall ? 450 : 520, ey = tall ? 660 : 470, es = tall ? 1.55 : 1.62;
    const spots: P[] = [[-108, -62], [112, -58], [-104, 70], [110, 74]];
    return (
      <g>
        <Fill c="#d8c49a" /><rect x={-3000} y={tall ? 1000 : 800} width={8000} height={3000} fill="#bfa673" />
        {b === 0 && <>
          <G x={ex} y={ey} r={-2} s={es}><path d={box(-250, -160, 500, 320, 10, 2)} fill={C.ink} opacity={0.2} transform="translate(8 11)" /><Envelope id="ck" />
            {RULES.map((q, i) => { const k = go(bt, 0.9 + i * 1.1, 0.18); return <G key={i} x={spots[i][0]} y={spots[i][1]} s={0.84}><Thump k={k} r={[-7, 5, 4, -5][i]}><Rubber lines={q.s} c={q.c} /></Thump></G>; })}
            {RULES.map((_, i) => { const at = 0.9 + i * 1.1, up = still(t) ? 1 : Math.abs(clamp((bt - at) / 0.45, -1, 1)); return up >= 1 ? null : <G key={i} x={spots[i][0]} y={spots[i][1] - up * 170} r={up * 8} s={0.84}><Knob /></G>; })}
          </G>
          {RULES.map((q, i) => { const k = go(bt, 1.1 + i * 1.1, 0.5); return <G key={i} x={(tall ? 90 : 970) + (1 - k) * 30} y={tall ? 1090 + i * 142 : 290 + i * 142} o={k}><circle r={25} cx={0} cy={-8} fill={q.c} stroke={C.ink} strokeWidth={3} /><G y={-8} s={0.62}><Tick c={C.white} w={9} /></G><Words x={48} y={-14} size={tall ? 34 : 30} lh={1.18}>{q.say}</Words></G>; })}
        </>}
        {b === 1 && <>
          <G x={tall ? 450 : 420} y={tall ? 680 : 490} r={-3} s={(tall ? 1.35 : 1.3) * pop(bt, 0.3, 0.7)}><Ink d={box(-170, -190, 340, 380, 8, 2)} fill={C.white} /><path d={box(-170, -190, 340, 88, 8, 1)} fill={C.red} /><Words x={0} y={-130} size={44} a="middle" c={C.white}>May 2027</Words>
            {Array.from({ length: 31 }, (_, i) => { const c = (i + 6) % 7, r = Math.floor((i + 6) / 7), on = i === 12; return <g key={i}>{on && <circle cx={-138 + c * 46} cy={-65 + r * 44} r={24} fill="none" stroke={C.red} strokeWidth={6} pathLength={1} strokeDasharray={`${smooth(bt, 1.1, 0.7)} 2`} />}<Words x={-138 + c * 46} y={-57 + r * 44} size={23} font={TYPE} a="middle" c={on ? C.red : C.ink}>{String(i + 1)}</Words></g>; })}</G>
          <G x={tall ? 450 : 1090} y={tall ? 1280 : 490} r={3} s={(tall ? 1.18 : 1.24) * pop(bt, 1.6, 0.7)}><Ink d={box(-230, -170, 460, 340, 6, 2)} fill={C.paper} /><Words x={-196} y={-112} size={31}>A parent’s yes</Words>
            {["This photo, on our page", "This film, on our page", "Anything else"].map((w, i) => <G key={w} x={-180} y={-62 + i * 50}><Ink d={box(-14, -14, 28, 28, 3, 0.6)} fill={C.white} w={3} />{i < 2 && <G s={0.7 * pop(bt, 2.4 + i * 0.5, 0.4)}><Tick c={C.redD} w={8} /></G>}<Words x={34} y={8} size={25} font={HAND} w={400}>{w}</Words></G>)}
            <Pen d="M40 132H196" c={C.khaki} w={3} /><Written k={smooth(bt, 3.6, 0.9)} id="sg" x={40} y={126} w={170} h={64}><path d={line([[48, 118], [70, 78], [80, 74], [74, 116], [98, 92], [112, 118], [130, 96], [142, 114], [184, 96]])} fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" /></Written><Words x={-196} y={132} size={17} font={TYPE} o={0.8}>I can take this back.</Words></G>
        </>}
        {b === 0 ? <Title n={n} lines={["No letter leaves without four marks."]} tall={["No letter leaves", "without four marks."]} y={130} size={70} ts={82} /> : <Title n={n} lines={["The data law will ask for a parent’s yes. We begin now."]} tall={["The data law will ask", "for a parent’s yes.", "We begin now."]} a="middle" x={800} y={130} size={52} ts={70} ty={170} />}
        {b === 1 && <Note n={n} a="middle" x={800} y={872}>DPDP Act, children’s data: from 13 May 2027.</Note>}
      </g>
    );
  },
};

// ---------- 15. the sorting rack
const KIND: { name: string; pics: Pic[] }[] = [{ name: "4 small films", pics: ["carrot", "night", "ball", "ride"] }, { name: "4 stamps", pics: ["dinner", "feed", "study", "touch"] }, { name: "4 cards for families", pics: ["count", "count", "count", "count"] }];
const month: Scene = {
  id: "month", bg: "#a8c6b0", steps: ["One month. Twelve letters.", "From you, three small things."],
  draw: (n) => {
    const { t, b, bt, tall } = n, cw = tall ? 188 : 216, ch = tall ? 250 : 206, x0 = tall ? 50 : 520, y0 = tall ? 480 : 196;
    const need = [
      { w: ["One evening with", "your warden"], s: "No camera. We listen.", d: <G s={0.62} y={106}><Grown wear="kurta" top={C.mauve} low={C.white} trim={C.gold} hair="short" hairC={C.grey} glasses tash /></G> },
      { w: ["One day to film,", "stable to dinner"], s: "You choose the day.", d: <G s={0.98}><G r={-90}><rect x={-60} y={-110} width={120} height={220} rx={16} fill={C.ink} /><rect x={-51} y={-100} width={102} height={200} rx={8} fill="#f6c27a" /></G><G x={-34} y={48} s={0.26}><Horse /></G><path d="M-100 48H100" stroke={C.grassD} strokeWidth={5} /><Pen d="M0 62L-52 150M0 62L52 150" w={11} /></G> },
      { w: ["Your", "signature"], s: "Once a week, all together.", d: <g><Ink d={box(-116, -76, 232, 160, 5, 1.5)} fill={C.white} /><Pen d="M-88 50H88" c={C.khaki} w={4} /><path d={line([[-74, 38], [-50, -10], [-36, -18], [-42, 36], [-16, 8], [2, 36], [24, 10], [40, 34], [80, 12]])} fill="none" stroke={C.blue} strokeWidth={6} strokeLinecap="round" /><G x={86} y={6} r={34}><Ink d={cut([[-9, -140], [9, -140], [9, -22], [0, 0], [-9, -22]], 3, 0.6)} fill={C.red} w={2.6} /></G></g> },
    ];
    const nx: P[] = tall ? [[220, 570], [220, 960], [220, 1350]] : [[300, 440], [800, 440], [1300, 440]];
    return (
      <g>
        <Fill c={b ? "#f2d79a" : "#a8c6b0"} />
        {b === 0 && <>
          {!tall && <G x={250} y={820} s={1.32}><Grown wear="shirt" top={C.khaki} low={C.khaki} hat="postman" hair="short" tash skin={C.skin2} look={1} r={[[66, -200], [112, -214 + sway(t, 2, 6)]]} /><G x={128} y={-232 + sway(t, 2, 6)} r={-8} s={0.72}><Back /></G></G>}
          <Ink d={box(x0 - 22, y0 - 22, cw * 4 + 44, ch * 3 + 44, 8, 2)} fill={C.brown} />
          {KIND.map((k, r) => k.pics.map((p, c) => { const i = c * 3 + r, q = pop(bt, 0.6 + i * 0.22, 0.5), x = x0 + c * cw, y = y0 + r * ch; return <g key={r + "-" + c}><path d={box(x + 6, y + 6, cw - 12, ch - 12, 4, 1)} fill={C.brownD} stroke={C.ink} strokeWidth={3} /><G x={x + cw / 2} y={y + ch / 2 + (1 - q) * -60} r={[-3, 2, 3, -2][(c + r) % 4]} s={(tall ? 0.52 : 0.47) * q} o={clamp(q * 2)}><Post p={p} id={`m${r}${c}`} t={900} />{r === 0 && <g><circle cx={0} cy={-26} r={50} fill={C.white} stroke={C.ink} strokeWidth={6} opacity={0.94} /><path d={cut([[-15, -54], [30, -26], [-15, 2]], 5, 0.5)} fill={C.red} /></g>}{r === 2 && c < 3 && <><path d={box(-126, -156, 252, 112, 5, 1.2)} fill={C.gold} /><Words x={0} y={-78} size={92} a="middle">{["28", "21", "14"][c]}</Words></>}</G></g>; }))}
          {[1, 2, 3, 4].map((w, c) => <Words key={w} x={x0 + c * cw + cw / 2} y={y0 - 38} size={22} font={TYPE} a="middle" o={go(t, 0.4)}>{`Week ${w}`}</Words>)}
          {tall ? KIND.map((k, i) => <Words key={k.name} x={450} y={y0 + 3 * ch + 84 + i * 56} size={42} a="middle" o={go(bt, 1.4 + i * 0.4)}>{k.name}</Words>) : KIND.map((k, i) => <Words key={k.name} x={x0 + cw * 4 + 48} y={y0 + i * ch + ch / 2 - 6} size={27} o={go(bt, 1.4 + i * 0.4)} lh={1.1}>{["4 small|films", "4|stamps", "4 cards for|families"][i].split("|")}</Words>)}
        </>}
        {b === 1 && need.map((q, i) => <g key={i}><G x={nx[i][0]} y={nx[i][1] + sway(t, 4, 4, i)} s={pop(bt, 0.3 + i * 0.5) * (tall ? 1.02 : 1.3)}>{q.d}</G><G o={go(bt, 0.6 + i * 0.5)}><Words x={tall ? 400 : nx[i][0]} y={nx[i][1] + (tall ? -30 : 266)} size={tall ? 42 : 38} a={tall ? "start" : "middle"}>{q.w}</Words><Words x={tall ? 400 : nx[i][0]} y={nx[i][1] + (tall ? 72 : 356)} size={tall ? 30 : 28} font={HAND} w={400} a={tall ? "start" : "middle"}>{q.s}</Words></G></g>)}
        {b === 0 ? <Title n={n} lines={["One month. Twelve letters."]} tall={["One month.", "Twelve letters."]} y={110} size={66} ts={92} /> : <Title n={n} lines={["From you, three small things."]} tall={["From you, three", "small things."]} a="middle" x={800} y={140} size={76} ts={86} />}
        {b === 0 && <Note n={n} x={tall ? 450 : 520} y={880}>Our suggestion for the first month. We can change it.</Note>}
      </g>
    );
  },
};

// ---------- 16. the album
const NINE: Pic[] = ["feed", "dinner", "look", "carrot", "nurse", "night", "ball", "study", "ride"];
const album: Scene = {
  id: "album", bg: "#7a3d5c", steps: ["She looks for his evening.", "Now she sees his day. A sample."],
  draw: (n) => {
    const { t, b, bt, tall } = n, px = tall ? 450 : 1060, py = tall ? 860 : 450, ps = tall ? 1.32 : 1.14, cw = 122;
    return (
      <g>
        <Fill c="#7a3d5c" />{!tall && <rect x={-3000} y={800} width={8000} height={3000} fill="#5f2d47" />}
        {!tall && <><G x={250} y={850} s={1.5}><Grown {...mum} look={0.9} mouth={b ? "big" : "flat"} eyes="open" r={b ? [[58, -200], [26, -214]] : [[56, -196], [38, -240]]} /></G><G x={470} y={856} s={1.5}><Grown wear="shirt" top={C.sky} low={C.navy} hair="short" tash skin={C.skin2} look={0.9} mouth={b ? "big" : "flat"} /></G></>}
        <G x={px} y={py} s={ps}>
          <Phone id="alb" w={420} h={760} bg={C.white}>
            <path d={box(-210, -380, 420, 190, 2, 0)} fill={b ? C.navy : "#ebe6da"} /><circle cx={-138} cy={-262} r={40} fill={b ? C.white : "#d6cfbe"} stroke={C.ink} strokeWidth={3} />
            {b ? <><G x={-138} y={-266} s={1.25}><path d={cut([[-13, -8], [0, -4], [13, -8], [13, 8], [0, 12], [-13, 8]], 2, 0.2)} fill={C.navy} /><Pen d="M-22 -14Q-30 14 0 22Q30 14 22 -14" c={C.gold} w={4} /></G><Words x={-80} y={-272} size={25} c={C.white}>{["People’s", "Public School"]}</Words></> : <><path d={box(-80, -292, 190, 20, 6, 0.6)} fill="#d6cfbe" /><path d={box(-80, -260, 120, 16, 6, 0.6)} fill="#d6cfbe" /></>}
            {NINE.map((p, i) => { const x = -130 + (i % 3) * 130, y = -104 + Math.floor(i / 3) * 154, q = b ? pop(bt, 0.4 + i * 0.28, 0.5) : 0; return <g key={i}><G x={x} y={y}><Corners w={104} h={124} c={b ? "#d9ccaf" : C.khaki} />{b === 0 && <Words x={0} y={12} size={36} a="middle" c={C.khaki} o={0.6}>?</Words>}</G>{q > 0 && <G x={x} y={y} r={[-2, 1.5, -1, 2, -2, 1, -1.5, 2, -1][i] + (1 - q) * 20} s={(cw / 300) * q}><Post p={p} id={"al" + i} t={t} /></G>}</g>; })}
          </Phone>
        </G>
        {b === 0 ? <Title n={n} lines={["She looks for", "his evening."]} tall={["She looks for", "his evening."]} y={170} size={84} c={C.paper} ts={92} ty={150} /> : <Title n={n} lines={["Now she sees", "his day."]} tall={["Now she sees", "his day."]} y={170} size={84} c={C.paper} ts={92} ty={150} />}
        <Note n={n} c={C.paper} y={880} ty={1660}>{b ? "Nine samples by Saath. Not your real page." : "An empty album, drawn by us. Not your real page."}</Note>
      </g>
    );
  },
};

// ---------- 17. the same call
const again: Scene = {
  id: "again", bg: C.night, steps: ["8 PM. She calls again. Nobody goes quiet.", "Shall we write the first letter?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, s = tall ? 1.02 : 1.08, feet = tall ? 330 : 370, g = tall ? 1400 : 770;
    const talk = [["“Aaj ghode ne kya khaya?”", 0.6, 0], ["“Gaajar! Aur phir…”", 1.9, 1], ["“Phir?”", 3.1, 0], ["“Phir usne chheenka!”", 4.2, 1]] as const;
    const spot = (who: number, k: number): P => tall ? (who ? [600, 1160 + k * 118] : [600, 490 + k * 122]) : (who ? [1010, 352 + k * 126] : [590, 270 + k * 126]);
    if (b === 0) return (
      <g>
        <Two n={n} moon={false} busy={go(bt, 1)} day={0.18} left={<HomeRoom><G x={tall ? -170 : -110} y={feet} s={s * 1.12}><Grown {...mum} look={0.8} eyes={bt > 4 || still(t) ? "closed" : "open"} mouth="big" r={[[62, -202], [40, -286]]} /><G x={42} y={-300}><Handset c={C.red} /></G></G></HomeRoom>}
          right={<HostelRoom><G x={tall ? -170 : 110} y={feet - 20 - (still(t) ? 0 : Math.abs(Math.sin(bt * 4.4)) * 8)} s={s * 1.3}><Child {...son} look={tall ? 0.8 : -0.8} mouth="big" l={tall ? [[-50, -160], [-70, -200 + sway(t, 0.8, 10)]] : [[-52, -140], [-36, -196]]} r={tall ? [[52, -140], [36, -196]] : [[50, -160], [70, -200 + sway(t, 0.8, 10)]]} /><G x={tall ? 38 : -38} y={-206} s={0.9} sx={tall ? 1 : -1}><Handset c={C.gold} /></G></G></HostelRoom>} />
        {talk.map(([w, at, who], i) => { const p = spot(who, i > 1 ? 1 : 0); return <G key={w} x={p[0]} y={p[1]} s={pop(bt, at, 0.45) * (tall ? 0.9 : 0.96)}><Say w={w.length * 15 + 50} h={80} tail={tall ? "left" : who ? "right" : "left"} fill={who ? C.letter : C.white}><Words x={0} y={12} size={33} font={HAND} a="middle">{w}</Words></Say></G>; })}
        <Title n={n} lines={["8 PM. This time, nobody goes quiet."]} tall={["8 PM. This time,", "nobody goes quiet."]} a="middle" x={800} y={140} size={68} c={C.paper} ty={190} ts={78} />
        <G x={tall ? 740 : 1450} y={tall ? 975 : 128} s={0.86}><Thump k={go(t, 0.7, 0.22)} r={-10}><Mark time="8:00 PM" c={C.gold} waves={false} /></Thump></G>
      </g>);
    const ride = still(t) ? 1 : go(bt, 0.2, 2.2), cx = mix(tall ? 1300 : 2000, tall ? 620 : 1240, ride);
    return (
      <g>
        <Fill c={C.red} /><Land y={g} c={C.redD} />
        <G x={tall ? 200 : 790} y={g + 30} s={tall ? 0.92 : 0.94}><Postbox mouth={1} /></G>
        <G x={cx} y={g + (tall ? 90 : 70)} s={tall ? 1.18 : 1.3} sx={-1}><G x={-8} y={0}><G x={-52} y={-6}><Grown wear="shirt" top={C.khaki} low={C.khaki} hat="postman" hair="short" tash skin={C.skin2} sit look={1} mouth="big" r={[[58, -196], [132, -196]]} l={[[-46, -196], [-40, -150]]} /><Pen d="M-4 -146L34 -84L42 -22" w={34} /><Pen d="M-4 -146L34 -84L42 -22" w={26} c={C.khaki} /><path d={disc(50, -14, 20, 9, 7)} fill={C.ink} /></G><Cycle turn={still(t) ? 0 : ride * 900} /></G><G x={138} y={-196} s={0.5} r={6}><Back /></G></G>
        <G x={tall ? 450 : 100} y={tall ? 640 : 380} s={pop(bt, 1.3, 0.6)}><Words x={0} y={0} size={tall ? 38 : 33} font={HAND} c={C.paper} w={400} a={tall ? "middle" : "start"} lh={1.35}>{["The first step:", "one evening in your hostel.", "No camera. We only listen."]}</Words></G>
        <G x={tall ? 450 : 100} y={tall ? 870 : 590} o={go(bt, 1.8)}><Logo light x={tall ? -82 : 0} w={164} /><Words x={tall ? 0 : 2} y={tall ? 102 : 104} size={30} font={TYPE} c={C.white} a={tall ? "middle" : "start"}>{saath.whatsappShown}</Words></G>
        <Title n={n} lines={["Shall we write", "the first letter?"]} tall={["Shall we write", "the first letter?"]} y={180} size={96} c={C.white} ty={300} ts={100} />
      </g>
    );
  },
};
export const partD: Scene[] = [checks, month, album, again];
void blob; void Scribble;
