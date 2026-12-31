import { C, G, HAND, Line, Paint, SANS, Wash, Words } from "../kit/paint";
import { Person, Stand } from "../kit/people";
import type { Look } from "../kit/people";
import { Bubble, Butterfly, Card, Hand, Mark, Page, Pencil, Sample, Shoe, Small, Spoon, Tiffin, Title } from "../kit/props";
import { clamp, curve, go, mix, oval, pop, smooth, soft, straight, sway, tip } from "../kit/pencil";
import type { P } from "../kit/pencil";
import type { Scene } from "./types";
import { Floor, girl } from "./a";

// ---------- 11. she takes a little time
const strike = curve([[-190, 4], [-60, -10], [60, 8], [190, -8]]), board = soft(-300, -190, 600, 250, 8), filmBox = soft(-560, -470, 1120, 640, 26);
const teacher: Look = { kind: "adult", hair: "bun", wear: "saree", top: C.sky, low: C.plum, bindi: true };
const shy: Scene = {
  id: "shy", bg: C.paper, steps: ["“She is shy.” Two words can stay with a child.", "“She takes a little time.” A kinder sentence opens a door.", "First she tells one friend. Then the class.", "That is one small film."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 450, y: 1260, s: 0.98 } : { x: 800, y: 700, s: 1.02 }, told = b === 2 ? bt : b > 2 ? 99 : 0, brave = go(told, 2.4, 1), film = b === 3 ? go(bt, 0.2, 1.1) : 0;
    const X = tall ? [-250, 60, 292] : [-430, 60, 330], up = brave * 1;
    const s = film ? mix(at.s, tall ? 0.7 : 0.82, film) : at.s;
    return <g>
      <Page />{!film && <Floor y={at.y + 170 * at.s} k={go(t, 0, 1.4)} />}
      <G x={at.x} y={mix(at.y, tall ? 1090 : 610, film)} s={s}>
        {film > 0 && <Paint p={tall ? soft(-560, -700, 1120, 900, 30) : filmBox} w={3} under="#f3e6cb" k={film} />}
        <G y={-260} x={tall ? 40 : 190} o={go(t, 0.1, 0.8)}><Paint p={board} c={C.moss} a={0.6} /><Words x={tall ? 30 : 130} y={tall ? -96 : -50} size={58} a="middle" font={HAND} c="#fffaf0">8 + 7 = ?</Words></G>
        <G o={go(t, 0.3, 0.8)}>
          <Stand x={X[2] + 6} y={168} s={0.98} kind="kid" hair="crop" top={C.page} low={C.night} skin={C.skin2} look={b >= 2 ? -0.8 : -0.4} eyes={brave > 0.5 ? "happy" : "open"} mouth={brave > 0.5 ? "grin" : "smile"} tilt={told > 0.8 ? -7 : 0} />
          <Stand x={mix(X[1], X[1] + 96, told ? go(told, 0.3, 0.8) * (1 - brave * 0.35) : 0)} y={168} s={mix(0.96, 1.02, up)} {...girl.kid} look={b === 0 ? -0.6 : told ? mix(0.8, 0, brave) : -0.5} eyes={b === 0 ? "down" : brave > 0.5 ? "happy" : "open"} mouth={b === 0 ? "flat" : brave > 0.5 ? "grin" : told ? "o" : "small"} tilt={b === 0 ? -8 : told ? mix(9, 0, brave) : -3} l={brave > 0.5 ? [[-66, 16], [-70, -56]] : [[-46, 50], [-16, 70]]} r={told && brave <= 0.5 ? [[52, 34], [56, -18]] : [[46, 50], [14, 74]]} />
          <G x={X[1] + (tall ? 60 : 130)} y={120}><Paint p={soft(tall ? -230 : -290, 0, tall ? 480 : 620, 30, 8)} c={C.wood} />{[-1, 1].map((q) => <Line key={q} p={straight([[q * (tall ? 190 : 250), 30], [q * (tall ? 190 : 250), 52]])} w={5} />)}</G>
          <Stand x={mix(X[0] - 60, X[0], go(b ? t : 0, 0, 1))} y={172} s={b ? 0.9 : 1.02} {...teacher} look={0.8} tilt={b ? 5 : 0} eyes={brave > 0.5 ? "happy" : "open"} mouth={b ? "smile" : "flat"} l={[[-54, 66], [-34, 116]]} r={b ? [[74, 50], [110, 40]] : [[60, 70], [44, 120]]} />
        </G>
        {b === 0 && <G x={X[0] + (tall ? 130 : 60)} y={tall ? -420 : -372} s={pop(t, 0.9)}><Bubble w={350} h={126} tail={[-50, 100]}><Words x={0} y={17} size={50} a="middle" font={HAND} w={700}>She is shy.</Words></Bubble></G>}
        {b === 1 && <><G x={X[0] + (tall ? 130 : 60)} y={tall ? -556 : -494} s={0.72} o={1 - go(bt, 1.6, 0.6) * 0.55}><Words x={0} y={17} size={50} a="middle" font={HAND} w={700} c={C.soft}>She is shy.</Words><Line p={strike} k={smooth(bt, 0.4, 0.6)} w={5} c={C.coral} /></G><G x={X[0] + (tall ? 180 : 110)} y={tall ? -412 : -372} s={pop(bt, 1)}><Bubble w={540} h={126} tail={[-130, 100]}><Words x={0} y={16} size={44} a="middle" font={HAND} w={700} c={C.moss}>She takes a little time.</Words></Bubble></G></>}
        {told > 0 && <><G x={X[1] + 200} y={-196} s={0.62 * pop(told, 0.9) * (1 - brave * 0.999)}><Bubble w={230} h={110} tail={[-20, 92]}><Words x={0} y={14} size={44} a="middle" font={HAND}>fifteen?</Words></Bubble></G><G x={X[1] - 40} y={-262} s={pop(told, 2.9) * 1.05}><Bubble w={330} h={136} tail={[50, 104]}><Words x={0} y={24} size={72} a="middle" font={HAND} w={700} c={C.coral}>Fifteen!</Words></Bubble></G></>}
        {film > 0 && <><G x={0} y={tall ? 176 : 148} o={film}><rect x={-500} y={0} width={1000} height={8} rx={4} fill={C.ink} opacity={0.2} /><rect x={-500} y={0} width={1000 * (t >= 900 ? 0.4 : clamp((bt / 14) % 1))} height={8} rx={4} fill={C.coral} /></G></>}
      </G>
      <Title n={n} step={0} lines={["Two words can stay with a child."]} tallLines={["Two words can", "stay with a child."]} y={110} ty={220} />
      <Title n={n} step={1} lines={["A kinder sentence opens a door."]} tallLines={["A kinder sentence", "opens a door."]} y={110} ty={220} />
      <Title n={n} step={2} lines={["First she tells one friend. Then the class."]} tallLines={["First she tells one", "friend. Then the class."]} y={110} size={62} ty={220} />
      <Title n={n} step={3} lines={["That is one small film."]} y={110} ty={250} />
      {b === 3 && <><Sample x={tall ? 450 : 800} y={tall ? 1330 : 804} o={go(bt, 1)} text="Sample by Saath. Your teacher has the last word." /></>}
    </g>;
  },
};

// ---------- 12. the night before Maths
const lamp = curve([[-60, 0], [-34, -58], [34, -58], [60, 0]], true), circ = oval(0, 0, 268, 236, -110, 385), circT = oval(0, 0, 292, 262, -110, 385);
const nightWide = straight([[-900, -700], [2500, -700], [2500, 1700], [-900, 1700]], true), nightTall = straight([[-900, -700], [1800, -700], [1800, 2500], [-900, 2500]], true), stars = Array.from({ length: 34 }, (_, i) => [40 + ((i * 467) % 1520), 30 + ((i * 263) % 840), 1.6 + (i % 3)] as const);
const inTxt = [["one", "page"], ["my", "bag"], ["sleep", ""]], outTxt = ["the paper", "the marks", "what others got", "what people say"];
const circle: Scene = {
  id: "circle", bg: C.night, steps: ["The night before Maths.", "Inside: what I can do tonight.", "Outside: let it wait.", "One post, on the night it helps."],
  draw: (n) => {
    const { t, b, bt, tall } = n, c = tall ? { x: 450, y: 960 } : { x: 800, y: 500 }, drawn = b === 0 ? 0 : b === 1 ? smooth(bt, 0.3, 1.6) : 1, gone = b === 2 ? go(bt, 0.3, 1.8) : b > 2 ? 1 : 0, post = b === 3 ? go(bt, 0.1, 1) : 0;
    const op: P[] = tall ? [[-250, -430], [230, -470], [-190, 420], [220, 470]] : [[-520, -190], [500, -210], [-540, 170], [540, 150]], near: P[] = [[-210, -190], [200, -210], [-240, 60], [236, 40]];
    return <g>
      <Page /><Wash p={tall ? nightTall : nightWide} c={C.night} a={0.78} o={go(t, 0, 1)} />{stars.map(([x, y, r], i) => <circle key={i} cx={tall ? x * 0.56 : x} cy={tall ? y * 1.9 : y} r={r} fill="#fff3cf" opacity={0.7 + sway(t, 3, 0.25, i)} />)}
      <G x={c.x} y={c.y} s={mix(1, tall ? 0.86 : 0.8, post)}>
        {post > 0 && <Paint p={tall ? soft(-400, -400, 800, 800, 20) : soft(-400, -400, 800, 800, 20)} k={post} w={3} />}
        {!post && <circle r={210} fill="#ffe9b4" opacity={0.2 * (1 - drawn)} />}<g opacity={drawn}><path d={`M-${tall ? 288 : 264} 0A${tall ? 288 : 264} ${tall ? 258 : 232} 0 1 0 ${tall ? 288 : 264} 0A${tall ? 288 : 264} ${tall ? 258 : 232} 0 1 0 -${tall ? 288 : 264} 0Z`} fill="#fdeec6" /></g>
        <G y={36} s={tall ? 1.02 : 0.94}>
          <G y={6}><Person {...girl.teen} legs={false} hair="crop" ribbon="" look={0} tilt={gone ? 0 : 5} eyes={b === 0 ? "wide" : gone > 0.6 ? "closed" : "down"} mouth={b === 0 ? "sad" : gone > 0.6 ? "smile" : "small"} l={[[-58, 70], [-26, 122]]} r={[[58, 70], [b ? 24 : 40, b ? 122 : 100]]} /></G>
          <Paint p={soft(-190, 120, 380, 24, 8)} c={C.wood} /><Paint p={straight([[-60, 120], [-54, 96], [0, 104], [54, 96], [60, 120]], true)} w={2.4} />
          <G x={136} y={120}><Line p={straight([[0, 0], [0, -46]])} w={4} /><G y={-44} s={0.6}><Paint p={lamp} c={C.sun} /></G></G>
        </G>
        <Line p={tall ? circT : circ} k={drawn} w={6} c={C.coral} />
        {drawn > 0 && drawn < 1 && (() => { const [x, y] = tip(tall ? circT : circ, drawn); return <G x={x} y={y} r={-50}><Pencil /></G>; })()}
        {outTxt.map((w, i) => { const k = pop(t, 0.8 + i * 0.35), x = mix(near[i][0], op[i][0], b === 0 ? 0 : gone ? 1 : drawn * 0.75), y = mix(near[i][1], op[i][1], b === 0 ? 0 : gone ? 1 : drawn * 0.75); return post ? null : <G key={w} x={x + sway(t, 4, 9, i * 1.7)} y={y + sway(t, 5, 9, i)} s={k * 0.98} o={mix(1, 0.3, gone)}><Paint p={curve([[-128, 0], [-110, -38], [0, -46], [110, -38], [128, 0], [110, 38], [0, 44], [-110, 38]], true)} c={C.sky} a={0.4} w={2.4} /><Words x={0} y={11} size={32} a="middle" font={HAND} w={700}>{w}</Words></G>; })}
        {b >= 1 && inTxt.map(([w, w2], i) => { const [x, y] = ([[-176, -76], [174, -78], [0, -196]] as P[])[i], k = b === 1 ? pop(bt, 1.9 + i * 0.4) : 1; return <G key={w} x={x * (tall ? 1.06 : 1)} y={y * (tall ? 1.05 : 1)} s={k}><Words x={0} y={0} size={38} a="middle" font={HAND} w={700} c={C.moss} lh={0.98}>{w2 ? [w, w2] : [w]}</Words></G>; })}
        {post > 0 && <G o={post}><Words x={0} y={-312} size={50} a="middle">Tonight, only this.</Words><Words x={0} y={330} size={32} a="middle" font={SANS} w={500} c={C.soft}>What is in your circle?</Words></G>}
      </G>
      <Title n={n} step={0} lines={["The night before Maths."]} tallLines={["The night", "before Maths."]} y={104} ty={210} c="#fffaf0" />
      <Title n={n} step={1} lines={["Inside: what I can do tonight."]} tallLines={["Inside: what", "I can do tonight."]} y={104} ty={210} c="#fffaf0" />
      <Title n={n} step={2} lines={["Outside: let it wait."]} tallLines={["Outside:", "let it wait."]} y={104} ty={210} c="#fffaf0" />
      <Title n={n} step={3} lines={["One post, on the night it helps."]} tallLines={["One post, on the", "night it helps."]} y={104} ty={210} c="#fffaf0" />
      {b === 3 ? <Sample x={c.x} y={tall ? 1370 : 846} o={go(bt, 1)} text="Sample by Saath. Your counsellor has the last word." /> : <Small x={c.x} y={tall ? 1590 : 850} o={b ? 1 : 0} c="#fff3dc">The Control Circle is on your school's own counselling page</Small>}
    </g>;
  },
};

// ---------- 13. this is not a spoon
const cardW = soft(-210, -270, 420, 540, 10), cardT = soft(-360, -165, 720, 330, 10);
const things = [
  { no: "This is not a spoon.", yes: ["This is", "a butterfly."], tag: "Grade 5 played this in July", tape: C.coral },
  { no: "This is not a tiffin.", yes: ["This is the day", "she shared it."], tag: "", tape: C.sun },
  { no: "This is not a shoe.", yes: ["This is the first lace", "she tied herself."], tag: "", tape: C.leaf },
];
const spoon: Scene = {
  id: "spoon", bg: C.paper, steps: ["In Grade 5, this was not a spoon.", "So a tiffin is not a tiffin.", "And a shoe is not a shoe.", "Your school already sees like this."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    return <g>
      <Page />
      {things.map((q, i) => {
        if (i > b) return null;
        const c = i === 0 ? (b === 0 ? t : 99) : b === i ? bt : 99, k = go(c, 0.1, 0.8), turn = go(c, 1.7, 0.9), alone = b === 0 && !tall;
        const x = tall ? 450 : alone ? 800 : b === 1 && i === 0 ? mix(800, 290, go(bt, 0, 0.8)) : 290 + i * 510, y = tall ? 480 + i * 405 : 500;
        return <G key={i} x={x} y={y + (1 - k) * 60} o={k} r={[-2, 1.4, -1.2][i]}>
          <Card p={tall ? cardT : cardW} top={tall ? -165 : -270} tape={q.tape}>
            <G x={tall ? -200 : 0} y={tall ? 10 : -96} s={tall ? 1.05 : 1.12}>
              {i === 0 && <G r={sway(t, 4, 5) + turn * 8}>{turn > 0 ? <Butterfly flap={t < 900 ? 0.5 + Math.sin(t * 6) * 0.5 : 0} k={turn} /> : <Spoon />}</G>}
              {i === 1 && <><Tiffin open={turn > 0.4} />{turn > 0.4 && <G x={mix(150, 70, turn)} y={mix(-150, -96, turn)} r={-150} s={0.72} o={turn}><Hand c={C.skin2} a={0.85} /></G>}</>}
              {i === 2 && <Shoe tied={turn > 0.4} />}
            </G>
            <Words x={tall ? 130 : 0} y={tall ? -42 : 92} size={33} a="middle" font={HAND} c={C.soft} o={go(c, 0.7)}>{q.no}</Words>
            <Words x={tall ? 130 : 0} y={tall ? 26 : 152} size={41} a="middle" font={HAND} w={700} c={[C.coral, C.sea, C.moss][i]} o={turn} lh={1.2}>{q.yes}</Words>
          </Card>
          {i === 0 ? <Small x={0} y={tall ? 210 : 318} o={go(c, 2.4)}>{q.tag}</Small> : <Sample x={0} y={tall ? 200 : 312} o={go(c, 2.4)} />}
        </G>;
      })}
      <Title n={n} step={0} lines={["In Grade 5, this was not a spoon."]} tallLines={["In Grade 5, this", "was not a spoon."]} y={130} ty={170} tsize={64} />
      <Title n={n} step={1} lines={["So a tiffin is not a tiffin."]} tallLines={["So a tiffin", "is not a tiffin."]} y={130} ty={170} tsize={64} />
      <Title n={n} step={2} lines={["And a shoe is not a shoe."]} tallLines={["And a shoe", "is not a shoe."]} y={130} ty={170} tsize={64} />
      <Title n={n} step={3} lines={["Your school already sees like this."]} tallLines={["Your school already", "sees like this."]} y={130} ty={170} tsize={64} />
    </g>;
  },
};

// ---------- 14. how we look after the child
const pad = soft(-270, -300, 540, 600, 12), padT = soft(-380, -290, 760, 560, 12), tick = curve([[-14, 0], [-4, 14], [20, -20]]), sign = curve([[-150, 6], [-130, -34], [-112, 10], [-96, -20], [-76, 8], [-54, -12], [-40, 8], [0, -8], [40, 6], [96, -14]]), form = soft(-190, -240, 380, 480, 8);
const promise = [["Hands, not faces."], ["A parent's written yes,", "for each use."], ["Every number has", "a source and a year."], ["No child is ever shown", "as a failure."]];
const care: Scene = {
  id: "care", bg: C.paper, steps: ["Hands, not faces.", "A parent's written yes, for each use.", "Every number has a source and a year.", "No child is ever shown as a failure.", "From May 2027, the data law asks for a parent's consent. We begin now."],
  draw: (n) => {
    const { t, b, bt, tall } = n, c = b === 0 ? t : bt, L = tall ? { x: 450, y: 1280 } : { x: 420, y: 500 }, R = tall ? { x: 450, y: 620, s: 1 } : { x: 1130, y: 500, s: 1.08 };
    return <g>
      <Page />
      <G {...L}><Paint p={tall ? padT : pad} k={go(t, 0.1, 0.9)} w={2.6} /><Wash p={straight([[tall ? -340 : -232, -270], [tall ? -340 : -232, 260]])} c={C.coral} a={0.3} />
        {promise.map((l, i) => { const k = b > i ? 1 : b === i ? go(c, 0.4, 0.8) : 0, y = (tall ? -210 : -214) + i * 128; return <G key={i} o={k * (b === i || b === 4 ? 1 : 0.6)}><G x={tall ? -290 : -200} y={y - 4}><Line p={tick} k={b > i ? 1 : b === i ? smooth(c, 0.9, 0.4) : 0} w={7} c={C.moss} /></G><Words x={tall ? -240 : -160} y={y + 6} size={tall ? 40 : 34} font={HAND} w={700} lh={1.12}>{l}</Words></G>; })}
      </G>
      <G {...R}>
        {b === 0 && <><G x={-10} y={40}>{([[-150, 40, 24, C.skin2, 1.1], [150, 46, -24, C.skin, 1.1]] as const).map(([x, y, r, col, s], i) => <G key={i} x={x * mix(1.8, 0.8, go(t, 0.4, 1))} y={y + sway(t, 2.6, 5, i * 2)} r={r} s={s * 1.7}><Hand c={col} a={0.85} /></G>)}<G y={-6 + sway(t, 3, 3)}><Paint p={curve([[-90, 80], [-110, 20], [-70, -40], [-40, -44], [-46, -84], [40, -84], [36, -44], [70, -40], [108, 20], [88, 80]], true)} c={C.coral} k={go(t, 0.5, 1)} /></G></G><Small x={0} y={tall ? 270 : 300} o={go(t, 1.4)} size={25}>The work says enough.</Small></>}
        {b === 1 && <><Paint p={form} k={go(bt, 0.1)} w={2.6} /><Words x={-150} y={-180} size={34}>One photo.</Words><Words x={-150} y={-136} size={34}>One use.</Words>{[-84, -52, -20].map((y) => <Line key={y} p={straight([[-150, y], [y === -20 ? 60 : 150, y]])} w={2} o={0.35} />)}<Words x={-150} y={56} size={28} font={SANS} w={700} c={C.moss}>Yes, you may.</Words><G x={0} y={146}><Line p={sign} k={smooth(bt, 0.9, 1.4)} w={5} c={C.sea} /><Line p={straight([[-150, 26], [150, 26]])} w={2} o={0.4} />{(() => { const [x, y] = tip(sign, smooth(bt, 0.9, 1.4)); return <G x={x} y={y} r={-42}><Pencil c={C.sea} /></G>; })()}</G><Small x={0} y={tall ? 288 : 300} o={go(bt, 2.4)} size={25}>And they can take it back.</Small></>}
        {b === 2 && <><Words x={0} y={-60} size={tall ? 130 : 140} a="middle" font={HAND} w={700} c={C.coral} o={go(bt, 0.2)}>36 of 36</Words><Words x={0} y={20} size={46} a="middle" font={HAND} w={700} o={go(bt, 0.6)}>passed Class 10</Words><G o={go(bt, 1.3)}><Line p={straight([[-220, 74], [220, 74]])} w={2.4} o={0.5} /><Words x={0} y={124} size={27} a="middle" font={SANS} w={500} c={C.soft} lh={1.4}>{["Year: 2025. Source: the school's own", "disclosure page. Seen 30 December 2026."]}</Words></G></>}
        {b === 3 && <G o={go(bt, 0.1)} y={tall ? -30 : 20}>{[0, 1, 2].map((i) => <G key={i} x={-190 + i * 190} y={-10}><Stand x={0} y={230} s={0.98 + (i === 1 ? 0.06 : 0)} {...([{ kind: "kid", hair: "curl", top: C.sun, low: C.night, skin: C.skin2 }, girl.kid, { kind: "kid", hair: "crop", top: C.sky, low: C.night }] as Look[])[i]} eyes="happy" mouth={i === 1 ? "smile" : "grin"} look={i - 1 ? (1 - i) * 0.6 : 0} l={i === 1 ? [[-60, 40], [-102, 28]] : undefined} r={i === 1 ? [[60, 40], [102, 28]] : undefined} /></G>)}</G>}
        {b === 4 && <G y={-10}><G r={-2}><Paint p={soft(-200, -230, 400, 420, 12)} k={go(bt, 0.1)} w={2.6} /><Paint p={soft(-200, -230, 400, 100, 12)} c={C.coral} off={0} k={go(bt, 0.1)} /><Words x={0} y={-160} size={52} a="middle" c="#fff" o={go(bt, 0.5)}>May 2027</Words>{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-140 + (i % 5) * 70} cy={-84 + Math.floor(i / 5) * 66} r={12} fill={C.ink} opacity={0.14} />)}</G><G x={0} y={70}><Line p={oval(0, 0, 176, 62, -120, 385)} k={smooth(bt, 1.4, 1)} w={6} c={C.moss} /><Paint p={soft(-122, -38, 244, 76, 10)} w={0} /><Words x={0} y={16} size={50} a="middle" font={HAND} w={700} c={C.moss} o={go(bt, 1.2)}>We begin now</Words></G></G>}
      </G>
      {b < 4 ? <Title n={n} lines={["We look after the child first."]} tallLines={["We look after", "the child first."]} y={116} ty={200} /> : <Title n={n} step={4} lines={["The data law will ask for a parent's consent."]} tallLines={["The data law will ask", "for a parent's consent."]} y={116} size={62} ty={200} tsize={62} />}
    </g>;
  },
};

// ---------- 15. ten weeks, ten small films
const films = ["The first bell", "The child who takes time", "The last bench", "The night before Maths", "The tiffin", "The match we lost", "The first lace", "The teacher who stayed back", "The class that became doctors", "“How was school?”"], dates = ["25 Jan", "1 Feb", "8 Feb", "15 Feb", "22 Feb", "1 Mar", "8 Mar", "15 Mar", "22 Mar", "29 Mar"];
const bigPost = straight([[0, 0], [96, 0], [96, -650], [0, -650]], true), bigPostT = straight([[0, 0], [96, 0], [96, -1010], [0, -1010]], true), flame = curve([[0, -34], [12, -12], [8, 4], [-8, 4], [-12, -12]], true);
const ten: Scene = {
  id: "ten", bg: C.paper, steps: ["Your birthday is the best day to aim for.", "Ten weeks. Ten small films. One for each year."],
  draw: (n) => {
    const { t, b, bt, tall } = n, at = tall ? { x: 130, y: 1620 } : { x: 700, y: 838 }, gap = tall ? 100 : 60, up = b ? clamp((bt - 0.5) / 4.6) * 10 : 0, cake = tall ? { x: b ? 450 : 450, y: b ? 420 : 900, s: b ? 0.66 : 1.5 } : { x: 380, y: 610, s: 1.24 };
    return <g>
      <Page />
      {b === 1 && <G {...at}><Paint p={tall ? bigPostT : bigPost} c={C.wood} a={0.5} k={go(bt, 0, 0.8)} />
        {films.map((f, i) => { const y = -36 - i * gap, k = clamp(up - i), last = i === 9; return <G key={f}><G x={8}><Mark y={y} k={k} c={last ? C.coral : C.ink} w={5} label={String(i + 1)} /></G><G o={k} x={128} y={y + 2}><Words x={0} y={0} size={tall ? 36 : 34} font={HAND} w={700} c={last ? C.coral : C.ink}>{f}</Words><Words x={tall ? 0 : 712} y={tall ? 34 : 0} size={23} a={tall ? "start" : "end"} font={SANS} w={500} c={C.soft}>{`week of ${dates[i]}`}</Words></G></G>; })}
        {up < 10 && <G x={74} y={-36 - Math.min(9, Math.floor(up)) * gap} r={-30}><Pencil /></G>}
      </G>}
      <G {...cake} o={go(t, 0.1, 0.9)}>
        <Paint p={soft(-150, -20, 300, 120, 16)} c={C.rose} a={0.8} k={go(t, 0.1, 0.8)} /><Paint p={curve([[-152, 14], [-150, -22], [0, -30], [150, -22], [152, 14], [116, 34], [84, 12], [44, 36], [6, 12], [-36, 34], [-76, 12], [-114, 34]], true)} c={C.page} a={1} k={go(t, 0.3, 0.8)} /><Paint p={oval(0, 104, 196, 18)} c={C.sky} a={0.4} k={go(t, 0.1, 0.8)} />
        {Array.from({ length: 10 }, (_, i) => { const k = pop(t, 0.9 + i * 0.13); return <G key={i} x={-126 + i * 28} y={-26} s={k}><Paint p={soft(-5, -64, 10, 64, 3)} c={i % 2 ? C.coral : C.sea} w={2} off={0} /><G y={-70} sx={1 + sway(t, 0.7, 0.14, i)}><Paint p={flame} c={C.sun} a={0.9} w={1.8} off={0} /></G></G>; })}
        <Words x={0} y={176} size={44} a="middle" font={HAND} w={700} o={go(t, 1.8)}>5 April 2027</Words>
      </G>
      {b === 0 && !tall && <G o={go(t, 0.6)}><Stand x={760} y={800} s={1.1} {...girl.small} look={-0.7} eyes="happy" mouth="grin" /><Stand x={950} y={800} s={1.1} kind="kid" hair="crop" top={C.page} low={C.night} skin={C.skin2} look={-0.7} mouth="grin" /><Stand x={1160} y={800} s={1.14} {...teacher} look={-0.7} eyes="happy" /><Stand x={1370} y={800} s={1.1} {...girl.teen} look={-0.7} eyes="happy" mouth="grin" l={[[-60, 24], [-70, -40]]} /></G>}
      <Title n={n} step={0} lines={["Your birthday is the best day to aim for."]} tallLines={["Your birthday is the", "best day to aim for."]} y={120} size={62} ty={230} tsize={66} />
      <Title n={n} step={1} lines={["Ten weeks. Ten small films."]} tallLines={["Ten weeks.", "Ten small films."]} y={116} ty={180} />
      {b === 1 && <Sample x={tall ? 740 : 380} y={tall ? 660 : 370} o={go(bt, 4.6)} text="Our proposal" />}
    </g>;
  },
};
export const partC = { shy, circle, spoon, care, ten };
