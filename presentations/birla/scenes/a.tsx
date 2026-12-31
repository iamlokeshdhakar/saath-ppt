import { Cloud, G, Hill, K, Patch, Peg, Pen, Rope, Sew, Stitch, Sun, TAG, Words, rect, roll } from "../kit/cloth";
import { Adult, Kid } from "../kit/people";
import { Button, MiniTag, Pencil, Phone, Pinafore, Portfolio, Say, Shirt, Splat, Washer, Wheel } from "../kit/things";
import { blob, clamp, go, mix, pop, ropeAt, smooth, sway } from "../kit/draw";
import { Logo } from "../kit/logo";
import { at, Drop, Hand, Note, Room, Title } from "./parts";
import type { Scene } from "./types";

const lineScene: Scene = {
  id: "line", bg: K.sky, steps: ["What did the mud teach?", "It came home from Mud Day, 20 July 2026."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? smooth(bt, 0, 1.3) : 0;
    const px = tall ? 450 : 1150, py = tall ? 700 : 128, ps = tall ? 1.62 : 1.5, w = sway(t, 4.2, 2.6);
    // the muddy hand, in the scene's own numbers, comes to the middle
    const hx = px - 60 * ps, hy = py + 300 * ps, z = mix(1, tall ? 2 : 2.05, k), gx = mix(hx, tall ? 450 : 1110, k), gy = mix(hy, tall ? 1130 : 520, k);
    const y0 = tall ? 672 : 96, sag = tall ? 26 : 34;
    return (
      <Room cloth="sky">
        <G x={gx - hx * z} y={gy - hy * z} s={z}>
          <G x={tall ? 330 : 760} y={tall ? 590 : 560} o={1 - k}><Cloud s={0.56} /></G>
          <G x={tall ? 770 : 1490} y={tall ? 540 : 330} r={t >= 900 ? 0 : t * 3} s={tall ? 0.62 : 0.8} o={1 - k}><Sun /></G>
          <Hill y={tall ? 1500 : 760} fill={roll("leaf")} seed={1} /><Hill y={tall ? 1590 : 830} fill={K.leaf2} seed={3} h={26} />
          <Rope x0={-300} x1={1900} y={y0} sag={sag} />
          <G x={px} y={py} s={ps} k={w} r={w * 0.4}><Pinafore mud={1} print={b ? 1 : pop(t, 0.5, 0.7)} /></G>
          {[-66, 66].map((x) => <Peg key={x} x={px + x * ps} y={ropeAt(px + x * ps, -300, 1900, y0, sag) + 4} r={w} />)}
          {!tall && <><G x={820} y={ropeAt(820, -300, 1900, y0, sag)} k={sway(t, 3.4, 4)}><path d="M-22 0H22V74Q24 88 44 92Q66 98 62 116Q58 128 34 126L-6 122Q-22 118 -22 100Z" fill={K.white} /><path d="M-22 16H22M-22 30H22" stroke={K.red} strokeWidth={6} /></G><Peg x={820} y={ropeAt(820, -300, 1900, y0, sag)} /></>}
        </G>
        {b === 0 && <>
          <Title n={n} wide={["What did", "the mud", "teach?"]} tall={["What did the", "mud teach?"]} x={90} y={340} size={138} ty={200} tsize={128} sew={[1, 335, 590]} tsew={[1, 64, 330]} wait={0.7} />
          <G o={go(t, 1.8)}><Words x={at(n, 98, 68)} y={at(n, 694, 420)} size={at(n, 34, 38)} w={600} font={TAG}>A presentation by Saath, for Birla Open Minds, Neelbad</Words></G>
          <G x={at(n, 98, 68)} y={at(n, 716, 452)} o={go(t, 2)}><Logo w={150} /></G>
        </>}
        {b === 1 && <><G o={go(bt, 0.5)} x={tall ? 0 : -40}><Patch p={tall ? rect(-20, 90, 940, 330) : rect(-60, 250, 760, 360)} fill={roll("cotton")} r={24} st={K.red} sh={10} d={14} /></G><Title n={n} wide={["It came home", "from Mud Day."]} tall={["It came home", "from Mud Day."]} x={70} y={390} size={82} ty={230} tsize={100} wait={0.7} /><Words x={at(n, 74, 68)} y={at(n, 548, 390)} size={at(n, 36, 40)} w={600} font={TAG} o={go(bt, 1.2)}>Monday, 20 July 2026</Words></>}
      </Room>
    );
  },
};

const lost = ["strong fingers", "my turn next", "I made this!"];
const wash: Scene = {
  id: "wash", bg: K.cotton, steps: ["At home, it's a stain.", "One wash, and the story is gone too."],
  draw: (n) => {
    const { t, b, bt, tall } = n, fy = tall ? 1450 : 770, wx = tall ? 210 : 1010, wy = tall ? 800 : 232, spin = b ? go(bt, 0.2, 0.8) : 0, clean = b ? smooth(bt, 1.6, 2.4) : 0;
    const mx = mix(tall ? 330 : 500, tall ? 300 : 440, spin);
    return (
      <Room cloth="cotton">
        <rect x={-3000} y={fy} width={8000} height={4000} fill={roll("tick")} /><rect x={-3000} y={fy - 14} width={8000} height={16} fill={K.blue} />
        {b === 0 ? <>
          {!tall && <G x={1080} y={wy} s={1.16}><Washer t={900} spin={0} load={false} /></G>}
          <G x={mx} y={fy + 40} s={tall ? 1.45 : 1.18}><Adult mood="oh" look={1} tilt={4} l={[[-60, -240], [30, -262]]} r={[[110, -290], [136, -278]]} /></G>
          <G x={mx + (tall ? 118 : 100)} y={fy - (tall ? 370 : 288)} s={tall ? 0.78 : 0.62} k={sway(t, 3, 3)}><Pinafore /></G>
          <G x={mx + (tall ? 118 : 100)} y={fy - (tall ? 372 : 290)}><circle cx={-46} cy={4} r={tall ? 24 : 20} fill={K.skin1} /><circle cx={46} cy={4} r={tall ? 24 : 20} fill={K.skin1} /></G>
          <G x={tall ? 720 : 860} y={fy + 60} s={tall ? 1.4 : 1.12}><Kid mood="grin" look={-1} mud hop={Math.abs(sway(t, 0.9, 9))} l={[[-90, -230], [-70, -276]]} r={[[90, -230], [72, -276]]} /></G>
          <G x={tall ? 120 : 210} y={tall ? 640 : 380} s={tall ? 0.9 : 0.9}><Drop n={n} at={0.9} x={tall ? 190 : 20} y={0}><Say w={350} h={124} tx={tall ? 60 : 120} ty={112}><Hand x={0} y={18} a="middle" size={52} w={700}>Mud? Again?</Hand></Say></Drop></G>
        </> : <>
          <G x={wx} y={wy} s={1.16} r={spin * (1 - go(bt, 4.6, 0.6)) * sway(t, 0.22, 0.5)}><Washer t={t} spin={1} clean={clean} /></G>
          {lost.map((l, i) => { const a = bt - 0.7 - i * 0.55, u = clamp(a / 3); return a > 0 && u < 1 ? <G key={l} x={wx + (tall ? 80 : -60) + i * 150 + Math.sin(a * 2 + i) * 22} y={wy + 240 - u * (tall ? 420 : 330)} o={Math.min(1, a * 3) * clamp((1 - u) * 5)} s={0.8 + u * 0.35}><circle r={112} fill={K.white} opacity={0.72} /><circle r={112} fill="none" stroke={K.blue} strokeWidth={4} /><path d="M-70 -46Q-52 -78 -20 -88" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" /><Hand x={0} y={12} a="middle" size={30} w={700}>{l}</Hand></G> : null; })}
          {!tall && <G x={420} y={fy + 50} s={1.12}><Kid mood="sad" look={1} /></G>}
          {tall && <G x={790} y={fy + 80} s={1.1}><Kid mood="sad" look={-1} /></G>}
        </>}
        {b === 0 ? <Title n={n} wide={["At home, it's a stain."]} tall={["At home,", "it's a stain."]} sew={[0, 640, 868]} tsew={[1, 262, 510]} size={96} y={150} tsize={112} /> : <Title n={n} wide={["One wash, and", "the story is gone too."]} tall={["One wash, and", "the story is", "gone too."]} y={150} tsize={108} />}
      </Room>
    );
  },
};

const two: Scene = {
  id: "two", bg: K.sky, steps: ["A parent sees mud.", "A teacher sees fingers getting ready to write."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1500 : 790, cx = tall ? 450 : 800, m = 0.4 + (t >= 900 ? 1 : Math.min(1, t / 4));
    return (
      <Room cloth="sky">
        <Hill y={g - 40} fill={roll("leaf")} h={14} />
        <G x={cx + (tall ? 0 : 0)} y={g - 10} s={tall ? 1.4 : 1.2}><G x={0} y={26}><Kid mud mood={b ? "smile" : "calm"} hair="puffs" l={[[-104, -160], [-56, -132]]} r={[[104, -160], [56, -132]]} /></G><G y={-66} s={0.6}><G y={0}><Wheel t={t} m={m} /></G></G></G>
        <G x={tall ? 160 : 330} y={g + 30} s={tall ? 1.12 : 1.02} o={b ? 0.45 : 1}><Adult look={1} mood="oh" l={[[-110, -260], [-60, -200]]} r={[[100, -270], [60, -222]]} /></G>
        <G o={b ? 0 : 1}><Drop n={{ ...n, bt: b ? 99 : bt }} at={0.6} x={tall ? 250 : 420} y={tall ? 760 : 252}><Say w={tall ? 300 : 250} h={tall ? 180 : 150} tx={tall ? -70 : -70} ty={tall ? 170 : 126}><Splat i={2} s={1.7} /></Say></Drop></G>
        <G x={mix(tall ? 1150 : 1900, tall ? 742 : 1262, b ? go(bt, 0, 0.7) : 0)} y={g + 30} s={tall ? 1.12 : 1.02}><Adult wear="kurta" cloth={roll("sun")} trim={K.orange} hair="long" skin={K.skin3} specs look={-1} l={[[-90, -230], [-20, -214]]} r={[[100, -240], [28, -206]]} /><G x={4} y={-214} r={-8}><Patch p={rect(-42, -50, 84, 100)} fill={K.white} r={6} sh={5} st={K.red} d={8} w={2.6} /><Pen d="M-24 -20H24M-24 0H18M-24 20H24" w={4} /></G></G>
        {b === 1 && <Drop n={n} at={0.7} x={tall ? 640 : 1150} y={tall ? 760 : 240}><Say w={tall ? 380 : 330} h={tall ? 230 : 190} tx={tall ? 60 : 70} ty={tall ? 190 : 150} st={K.orange}><G x={62} y={62} r={38} s={0.78}><Pencil /></G><Sew pts={[[-120, 50], [-90, 10], [-60, 54], [-30, 12], [0, 56], [40, 58]]} k={go(bt, 1.2, 1.6)} c={K.navy} w={5} needle={false} /></Say></Drop>}
        {b === 0 ? <Title n={n} wide={["A parent sees mud."]} tall={["A parent", "sees mud."]} size={92} tsize={124} /> : <Title n={n} wide={["A teacher sees fingers", "getting ready to write."]} tall={["A teacher sees", "fingers getting", "ready to write."]} size={76} y={120} tsize={104} />}
      </Room>
    );
  },
};

const book: Scene = {
  id: "book", bg: K.night, steps: ["Your teachers already write it down.", "A new parent never gets to read it."],
  draw: (n) => {
    const { t, b, bt, tall } = n, open = b ? 1 - smooth(bt, 0.1, 1.1) : smooth(t, 0.5, 1.2), k = b ? smooth(bt, 0.5, 1.1) : 0;
    const x = mix(tall ? 450 : 800, tall ? 250 : 900, k), y = mix(tall ? 600 : 238, tall ? 520 : 260, k), s = mix(tall ? 1.04 : 1.2, tall ? 0.96 : 0.92, k), ky = b ? 99 : t;
    return (
      <Room cloth="night">
        {b === 1 && <G o={k}><Patch p={tall ? rect(90, 978, 720, 36) : rect(700, 716, 760, 34)} fill={K.wood} r={8} st={null} /><path d={tall ? "M160 1014V1056M740 1014V1056" : "M770 750V790M1390 750V790"} stroke={K.wood2} strokeWidth={24} strokeLinecap="round" /><G x={tall ? 690 : 1370} y={tall ? 978 : 716}><path d="M-10 -160Q-30 -210 -8 -240M10 -160Q34 -200 26 -230M0 -160V-250" stroke={K.leaf} strokeWidth={9} strokeLinecap="round" fill="none" /><Patch p={[[-44, -100], [44, -100], [34, 0], [-34, 0]]} fill={roll("orange")} r={8} sh={5} /></G></G>}
        <G x={x} y={y} s={s}>
          <Portfolio open={open}
            left={<><Hand x={-346} y={96} size={43} o={go(ky, 1.7)}>{["“the day they", "first held a", "pencil properly”"]}</Hand><G x={-130} y={410} r={34} s={0.92 * go(ky, 2)}><Pencil /></G><Sew pts={[[-330, 380], [-300, 340], [-270, 384], [-240, 342], [-210, 386], [-150, 392]]} k={go(ky, 2.2, 1.4)} c={K.red} needle={false} /></>}
            right={<><Hand x={40} y={88} size={41} o={go(ky, 2.6)}>{["“the week they", "began playing", "alongside rather", "than beside”"]}</Hand><G o={go(ky, 3)}><G x={132} y={440} s={0.52}><Kid front={false} l={[[-70, -140], [-60, -100]]} r={[[70, -160], [100, -150]]} /></G><G x={246} y={440} s={0.52}><Kid hair="boy" skin={K.skin2} l={[[-70, -160], [-100, -150]]} /></G></G></>} />
        </G>
        {b === 1 && <><G x={mix(-200, tall ? 330 : 300, go(bt, 0.8, 0.9))} y={tall ? 1560 : 830} s={tall ? 1.02 : 0.98}><Adult wear="kurta" cloth={roll("leaf")} trim={K.white} hair="short" look={1} mood="calm" /></G><G x={mix(-60, tall ? 560 : 480, go(bt, 0.9, 0.9))} y={tall ? 1566 : 836} s={tall ? 1.08 : 1}><Kid hair="bob" look={1} mood="oh" skin={K.skin3} r={[[92, -210], [118, -236]]} /></G></>}
        {b === 0 ? <Title n={n} wide={["Your teachers already write it down."]} tall={["Your teachers", "already write", "it down."]} c={K.white} thread={K.sun} sew={[0, 90, 620]} tsew={[0, 64, 640]} size={80} y={132} tsize={106} ty={180} /> : <Title n={n} wide={["A new parent never", "gets to read it."]} tall={["A new parent", "never gets", "to read it."]} c={K.white} size={80} y={130} tsize={106} ty={180} />}
        <Note n={n} c={K.white} tall={b ? ["Your site says parents see the portfolio.", "Families still choosing a school don't."] : ["Both lines are from the Pre-Primary page", "of your website."]} x={b ? 1000 : 90} ty={b ? 1615 : 1240}>{b ? "Your site says parents see it. Families still choosing can't." : "Both lines are from the Pre-Primary page of your website."}</Note>
      </Room>
    );
  },
};

const almost: Scene = {
  id: "almost", bg: K.red, steps: ["You say it beautifully: behind every activity, something new is being discovered.", "One line is missing: what was it?"],
  draw: (n) => {
    const { b, bt, tall, t } = n, ky = b ? 99 : t, w = tall ? 780 : 1130, x = tall ? 60 : 235, y = tall ? 560 : 226, q = tall ? ["“behind every", "activity, something", "new is being", "discovered.”"] : ["“behind every activity,", "something new is being discovered.”"];
    const h = tall ? 510 : 250, py = y + h + (tall ? 70 : 42), ph = tall ? 220 : 146;
    return (
      <Room cloth="check-l">
        <Patch p={rect(-3000, tall ? 90 : 46, 8000, tall ? 1450 : 736)} fill={roll("cotton")} r={0} st={K.red} sh={0} d={18} w={5} />
        <G o={go(ky, 0.4)} y={(1 - go(ky, 0.4)) * 30}><Patch p={rect(x, y, w, h)} fill={roll("white")} r={18} st={K.red} sh={10} d={14} w={4} />{q.map((l, i) => <G key={l} o={go(ky, 0.8 + i * 0.5)}><Words x={x + 54} y={y + (tall ? 118 : 106) + i * (tall ? 94 : 84)} size={tall ? 74 : 59} w={700}>{l}</Words></G>)}</G>
        {b === 1 && <><Sew sharp pts={[[x + w * 0.5, y + h + 4], [x + w * 0.5, py]]} k={go(bt, 0.2, 0.7)} needle={false} /><path d={`M${x + 20} ${py}H${x + w - 20}V${py + ph}H${x + 20}Z`} fill={K.white} opacity={0.55 * go(bt, 0.5)} /><Sew pts={[[x + 20, py], [x + w - 20, py], [x + w - 19, py + ph], [x + 20, py + ph], [x + 20, py + 6]]} k={go(bt, 0.6, 2.2)} w={6} sharp /><G x={x + w / 2} y={py + ph / 2} s={pop(bt, 2)}><Hand x={0} y={tall ? 32 : 26} a="middle" size={tall ? 98 : 84} w={700} c={K.red}>What was it?</Hand></G></>}
        {b === 0 ? <Title n={n} wide={["You say it beautifully."]} tall={["You say it", "beautifully."]} size={92} y={170} tsize={122} ty={250} /> : <Title n={n} wide={["One line is missing."]} tall={["One line", "is missing."]} size={92} y={180} tsize={122} ty={250} />}
        <Note n={n} tall={["From your own film, When Play Becomes", "Learning, 26 November 2026"]} y={734} ty={1470} wait={1.6}>From your own film, When Play Becomes Learning, 26 November 2026</Note>
      </Room>
    );
  },
};

const lamp = [K.leaf, K.sun, K.red];
const cards: Scene = {
  id: "cards", bg: K.cotton, steps: ["One of your films already does it.", "Now a parent knows what happens in that room."],
  draw: (n) => {
    const { b, bt, tall, t } = n, g = tall ? 1430 : 800, ky = b ? 99 : t, xs = tall ? [170, 450, 730] : [640, 900, 1160], ox = b && !tall ? smooth(bt, 0, 0.9) * 150 : 0;
    return (
      <Room cloth="cotton">
        <Patch p={tall ? rect(60, 620, 780, 330) : rect(480, 236, 860, 236)} fill={K.leaf2} r={12} st={null} sh={8} /><path d={tall ? "M60 620H840V950H60Z" : "M480 236H1340V472H480Z"} fill="none" stroke={K.wood} strokeWidth={16} strokeLinejoin="round" /><Hand x={tall ? 100 : 520} y={tall ? 716 : 316} size={tall ? 62 : 56} c={K.white}>How are you doing?</Hand>
        <rect x={-3000} y={g} width={8000} height={4000} fill={roll("blue")} /><Stitch d={`M-3000 ${g + 16}H5000`} w={4} />
        {b === 1 && tall && <G x={590} y={1210} s={1 * pop(bt, 0.2)}><Adult wear="kurta" cloth={roll("dot")} trim={K.white} hair="long" skin={K.skin1} look={-1} /></G>}
        {xs.map((x, i) => { const up = go(ky, 0.6 + i * 0.45, 0.5); return <G key={x} x={x + ox} y={g + 40} s={tall ? 1.24 : 1.2}><Kid wear="blue" hair={["boy", "plaits", "puffs"][i]} skin={[K.skin1, K.skin3, K.skin2][i]} mood={i === 2 ? "calm" : "smile"} r={[[mix(82, 96, up), mix(-150, -226, up)], [mix(74, 74, up), mix(-108, -284, up)]]} /><G x={mix(74, 74, up)} y={mix(-108, -340, up)} r={sway(t, 2.6, 4, i)} s={up}><Patch p={rect(-42, -58, 84, 116)} fill={lamp[i]} r={12} sh={5} d={9} /></G></G>; })}
        {b === 1 && !tall && <G x={mix(-200, 330, go(bt, 0.2, 0.9))} y={g + 60} s={1.2}><Adult look={1} wear="kurta" cloth={roll("dot")} trim={K.white} hair="long" skin={K.skin1} l={[[-104, -230], [-60, -200]]} r={[[90, -240], [36, -224]]} /></G>}
        {b === 0 ? <Title n={n} wide={["One of your films already does it."]} tall={["One of your", "films already", "does it."]} size={80} tsize={112} ty={190} /> : <Title n={n} wide={["Now a parent knows what", "happens in that room."]} tall={["Now a parent", "knows what", "happens in", "that room."]} size={72} y={104} tsize={90} ty={170} />}
        <Note n={n} c={K.white} tall={["Your YouTube film on self assessment cards"]} y={862} ty={1570} x={b ? 500 : 90}>Your YouTube film on self assessment cards</Note>
      </Room>
    );
  },
};

const grid = Array.from({ length: 30 }, (_, i) => [i % 10, Math.floor(i / 10)]), tgrid = Array.from({ length: 30 }, (_, i) => [i % 5, Math.floor(i / 5)]);
const shirt: Scene = {
  id: "shirt", bg: K.sky, steps: ["Birla gives the shirt.", "Neelbad gives the story.", "We leave the shirt alone. We sew in the label."],
  draw: (n) => {
    const { b, bt, tall, t } = n, k = b === 0 ? 0 : b === 1 ? smooth(bt, 0, 1) : 1, cells = tall ? tgrid : grid, mine = tall ? 12 : 14;
    const pos = ([c, r]: number[]) => (tall ? [100 + c * 175, 560 + r * 176] : [104 + c * 155, 300 + r * 176]);
    const X = tall ? 450 : 800, Y = tall ? 640 : 250, S = tall ? 2.1 : 1.62, [mx, my] = pos(cells[mine]);
    const rows = tall ? 6 : 3;
    return (
      <Room cloth="sky">
        <G o={1 - k * 0.88}>
          {Array.from({ length: rows }, (_, r) => <Rope key={r} x0={-400} x1={2000} y={pos([0, r])[1] - 8} sag={10} />)}
          {cells.map((c, i) => { const [x, y] = pos(c); return i === mine ? null : <G key={i} x={x} y={y} s={0.46 * pop(b ? 99 : t, 0.3 + i * 0.035)} k={sway(t, 3.6, 3, i * 0.7)}><Shirt /></G>; })}
        </G>
        {k > 0.2 && <G o={go(k, 0.2, 0.6)}><Rope x0={-300} x1={1900} y={Y - 30} sag={20} /></G>}
        <G x={mix(mx, X, k)} y={mix(my, Y, k)} s={mix(0.46, S, k) * pop(b ? 99 : t, 0.3)} k={sway(t, 3.8, 1.6)}>
          <Shirt />
          {b > 0 && <><G x={-40} y={190} s={pop(b > 1 ? 99 : bt, 0.9)}><Splat i={0} s={1.3} /></G><G x={40} y={236} s={pop(b > 1 ? 99 : bt, 1.15)}><Splat i={2} s={0.7} /></G><G x={-52} y={102} s={pop(b > 1 ? 99 : bt, 1.35)}><Splat i={1} s={0.9} /></G></>}
          {b === 2 && <><G x={28} y={262} sy={go(bt, 0.9, 0.6)}><MiniTag s={1.15} /></G><Sew pts={[[24, 268], [104, 268]]} k={go(bt, 0.2, 1)} w={5} /></>}
        </G>
        {k > 0.5 && [-44, 44].map((x) => <Peg key={x} x={X + x * S} y={Y + 2} />)}
        {b === 0 ? <Title n={n} wide={["Birla gives the shirt."]} tall={["Birla gives", "the shirt."]} size={96} y={150} tsize={124} /> : b === 1 ? <Title n={n} wide={["Neelbad", "gives the", "story."]} tall={["Neelbad gives", "the story."]} size={92} y={330} tsize={112} /> : <Title n={n} wide={["We leave", "the shirt", "alone."]} tall={["We leave the", "shirt alone."]} size={92} y={330} tsize={112} />}
        {b === 1 && <G o={go(bt, 0.6)}><Words x={at(n, 1130, 64)} y={at(n, 380, 1470)} size={at(n, 44, 48)} w={700} lh={1.24}>{at(n, ["Your ground.", "Your children.", "Your teachers."], ["Your ground. Your children.", "Your teachers."])}</Words></G>}
        {b === 2 && <G o={go(bt, 1)}><Words x={at(n, 1130, 64)} y={at(n, 380, 1520)} size={at(n, 68, 84)} c={K.maroon}>{at(n, ["We sew in", "the label."], ["We sew in the label."])}</Words></G>}
        <Note n={n} tall={b ? ["Your brand book stays the boss."] : ["280+ institutions, 160+ cities,", "from your website"]} y={852} ty={1625}>{b ? "Your brand book stays the boss." : "280+ institutions in 160+ cities, from your website"}</Note>
      </Room>
    );
  },
};
export const partA = { line: lineScene, wash, two, book, almost, cards, shirt };
export { Button, Phone, blob };
