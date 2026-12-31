import { Cloud, Dot, G, Hill, K, Patch, Peg, Pen, Rope, Sew, Stitch, Sun, TAG, Words, rect, roll } from "../kit/cloth";
import { Adult, BigHand, Elephant, Kid, Lump } from "../kit/people";
import { Atta, Button, Kite, Label, MiniTag, Phone, Pinafore, Say, Wheel, rowsHeight } from "../kit/things";
import type { Row } from "../kit/things";
import { clamp, cut, go, line, mix, pop, ropeAt, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { Logo } from "../kit/logo";
import { saath } from "../saath";
import { at, Drop, Hand, Note, Room, Title } from "./parts";
import type { Scene } from "./types";

const four: Row[] = [{ h: "What we did", d: ["The real thing, that day."] }, { h: "What it taught", d: ["The one thing that grew."] }, { h: "How we know", d: ["Where the idea comes from."] }, { h: "Try tonight", d: ["One small thing at home."] }];
const label: Scene = {
  id: "label", bg: K.sun, steps: ["Every story gets a label.", "Short enough to read at a red light."],
  draw: (n) => {
    const { b, bt, tall, t } = n, ky = b ? 99 : t, x = tall ? 150 : 880, y = tall ? 500 : 96, big = tall ? 1.42 : 1.35, h = rowsHeight(four, big) + 44 * big, w = tall ? 600 : 560;
    return (
      <Room cloth="sun">
        <G x={x + w / 2} y={y} r={sway(t, 5, 0.7)}><G x={-w / 2}><Patch p={rect(-60, tall ? -130 : -900, w + 120, tall ? 160 : 930)} fill={roll("check")} r={10} st={K.white} sh={8} /><G y={tall ? 0 : (1 - go(ky, 0.2, 0.9)) * -h} sy={tall ? go(ky, 0.2, 0.9) : 1}><Label w={w} rows={four} big={big} k={ky - 0.9} name="Name of the day" foot="" /></G><path d={cut(rect(-60, tall ? -130 : -900, w + 120, tall ? 160 : 930), 10, 0)} fill={roll("check")} /><Stitch d={`M-50 14H${w + 50}`} c={K.white} w={5} /></G></G>
        {b === 1 && <G x={tall ? 40 : 150} y={tall ? 1230 : 420}>
          <G x={mix(tall ? -500 : -700, 0, go(bt, 0, 0.7))}>
            {<G x={tall ? 610 : 0} s={tall ? 0.86 : 1}><path d="M60 300V480" stroke={K.navy} strokeWidth={22} /><Patch p={rect(0, 0, 120, 312)} fill={roll("denim")} r={20} sh={8} />{[K.red, "#6d5a2c", "#38502f"].map((c, i) => <G key={c} x={60} y={62 + i * 94}><Dot rx={35} fill={c} sh={0} />{i === 0 && <circle r={35} fill="#ff7a5c" opacity={0.35 + (t >= 900 ? 0.2 : Math.sin(t * 3) * 0.2)} />}</G>)}</G>}
            <G x={tall ? 300 : 420} y={tall ? 372 : 440} s={tall ? 1.1 : 1}><circle cx={-96} cy={0} r={42} fill={K.ink} /><circle cx={-96} cy={0} r={18} fill={K.grey} /><circle cx={110} cy={0} r={42} fill={K.ink} /><circle cx={110} cy={0} r={18} fill={K.grey} /><path d="M-130 -26Q-120 -76 -60 -76H-6L18 -30H66L82 -132H110" fill="none" stroke={K.red} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d="M74 -146H120" stroke={K.ink} strokeWidth={13} strokeLinecap="round" /><path d="M-112 -100H-26" stroke={K.ink} strokeWidth={22} strokeLinecap="round" />
              <path d="M-62 -112L-54 -210" stroke={roll("shirt")} strokeWidth={66} strokeLinecap="round" /><path d="M-56 -110L6 -98L14 -36" stroke={K.navy} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d="M-40 -196L16 -176L46 -214" stroke={K.shirt} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" fill="none" /><circle cx={48} cy={-218} r={14} fill={K.skin1} /><G x={58} y={-240} r={14}><path d={cut(rect(-16, -30, 34, 58), 6, 0)} fill={K.night} /><rect x={-11} y={-24} width={24} height={44} fill={K.white} /></G><circle cx={-42} cy={-282} r={42} fill={K.skin1} /><path d="M-88 -276A46 46 0 0 1 4 -290L0 -272Z" fill={K.orange} /><circle cx={-22} cy={-272} r={4.5} fill={K.ink} /><Pen d="M-26 -256Q-16 -250 -8 -258" w={4} /></G>
          </G></G>}
        {b === 0 ? <Title n={n} wide={["Every story", "gets a label."]} tall={["Every story", "gets a label."]} size={118} y={400} tsize={124} sew={[1, 410, 660]} /> : <Title n={n} wide={["Short enough to read", "at a red light."]} tall={["Short enough to", "read at a red light."]} size={68} y={170} tsize={88} />}
      </Room>
    );
  },
};

const mudRows: Row[] = [{ h: "What we did", d: ["Pressed and rolled wet clay."] }, { h: "What it taught", d: ["Stronger fingers.", "A pencil needs them."] }, { h: "How we know", d: ["India's early years framework", "uses clay for this too."] }, { h: "Try tonight", d: ["Hand over a ball of atta."] }];
const mud: Scene = {
  id: "mud", bg: K.cotton, steps: ["Press. Roll. Wait for your turn.", "Now the same photo teaches the parent too.", "And tonight, it goes home."],
  draw: (n) => {
    const { b, bt, tall, t } = n, k = b ? smooth(b > 1 ? 99 : bt, 0, 0.9) : 0, m = t >= 900 ? 1.6 : clamp(t / 4.5) * 1.6, squeeze = t >= 900 ? 0 : Math.sin(t * 5) * 5;
    const cx = mix(tall ? 450 : 800, tall ? 450 : 400, k), cy = mix(tall ? 1080 : 620, tall ? 760 : 610, k), s = mix(tall ? 1.35 : 1.4, tall ? 0.92 : 1.02, k), push = t >= 900 ? 0.5 : (Math.sin(t * 3) + 1) / 2;
    const hy = -mix(70, 140, m / 1.6), hx = mix(104, 92, m / 1.6);
    return (
      <Room cloth="cotton">
        {b < 2 ? <>
          <rect x={-3000} y={tall ? 1330 : 770} width={8000} height={4000} fill={roll("blue")} opacity={1 - k * (tall ? 1 : 0)} />
          <G x={cx} y={cy} s={s}><Wheel t={t} m={m} /><G x={-hx + squeeze} y={hy}><BigHand /></G><G x={hx - squeeze} y={hy} sx={-1}><BigHand skin={K.skin2} /></G></G>
          {b === 1 && <G x={at(n, 900, 120)} y={at(n, 208, 960)}><G y={(1 - go(bt, 0.5)) * 60} o={go(bt, 0.5)}><Label w={at(n, 560, 660)} rows={mudRows} big={at(n, 1.03, 1.12)} k={bt - 0.8} /></G></G>}
        </> : <>
          <G x={tall ? 660 : 1240} y={tall ? 1480 : 860} s={tall ? 1.4 : 1.3}><Adult mood="smile" look={-1} l={[[-120, -250], [-150, -190]]} r={[[110, -250], [90, -190]]} /></G>
          <G x={tall ? 290 : 520} y={tall ? 1350 : 810} s={tall ? 1.7 : 1.5}><Kid mood="grin" look={1} l={[[-84, -164], [-30, -134 + push * 5]]} r={[[84, -164], [30, -134 + push * 5]]} /></G>
          <Patch p={rect(-3000, tall ? 1150 : 650, 8000, 4000)} fill={roll("check-l")} r={0} st={K.white} sh={0} d={16} w={5} />
          <G x={tall ? 290 : 520} y={tall ? 1210 : 700} s={tall ? 1.3 : 1.15}><Atta squash={push} /><circle cx={-36} cy={-66 + push * 12} r={20} fill={K.skin1} /><circle cx={34} cy={-66 + push * 12} r={20} fill={K.skin1} /></G>
          {!tall && <Drop n={n} at={0.7} x={870} y={300}><Say w={540} h={134} tx={-240} ty={108}><Hand x={0} y={18} a="middle" size={48} w={700}>Mumma, it's like clay!</Hand></Say></Drop>}
          {tall && <Drop n={n} at={0.7} x={390} y={570}><Say w={660} h={150} tx={-60} ty={130}><Hand x={0} y={20} a="middle" size={56} w={700}>Mumma, it's like clay!</Hand></Say></Drop>}
        </>}
        {b === 0 ? <Title n={n} wide={["Press. Roll. Wait for your turn."]} tall={["Press. Roll.", "Wait for", "your turn."]} size={88} tsize={124} /> : b === 1 ? <Title n={n} wide={["Now the same photo", "teaches the parent too."]} tall={["Now the same", "photo teaches the", "parent too."]} size={74} y={104} tsize={96} ty={170} /> : <Title n={n} wide={["And tonight, it goes home."]} tall={["And tonight,", "it goes home."]} size={92} tsize={118} sew={[0, 640, 1130]} />}
        {b === 1 && <Note n={n} y={860} ty={1640} tall={["Sample. Your teachers confirm every tip."]}>Sample. Framework: NCF for the Foundational Stage, NCERT 2022. Your teachers confirm every tip.</Note>}
      </Room>
    );
  },
};

const tell: Scene = {
  id: "tell", bg: K.pink, steps: ["“What is it?”", "“Tell me about it.”"],
  draw: (n) => {
    const { b, bt, tall, t } = n, g = tall ? 1440 : 780, kx = tall ? 640 : 1090, k = b ? go(bt, 0.7, 0.8) : 0;
    return (
      <Room cloth="pink">
        <Hill y={g - 10} fill={roll("cotton")} st={K.red} h={10} />
        <G x={tall ? 230 : 480} y={g + 40} s={tall ? 1.3 : 1.22}><Adult wear="kurta" cloth={roll("tick")} trim={K.navy} hair="short" look={1} tilt={b ? 5 : 0} mood={b ? "smile" : "calm"} r={[[120, -270], [b ? 130 : 150, b ? -210 : -300]]} /></G>
        <G x={kx} y={g + 44} s={tall ? 1.34 : 1.3}><Kid mood={b ? "grin" : "sad"} tilt={b ? 0 : 9} look={-1} hair="bob" mud l={[[-84, mix(-150, -190, k)], [mix(-34, -92, k), mix(-122, -196, k)]]} r={[[84, mix(-150, -210, k)], [mix(34, 86, k), mix(-122, -286, k)]]} hop={b ? Math.abs(sway(t, 0.8, 10)) : 0} />
          {k < 0.5 ? <G y={-118} s={0.62 * (1 - k)}><Lump /></G> : <G x={-172} y={-204} s={0.86 * pop(bt, 1.1, 0.5)}><path d="M-96 6H124" stroke={K.skin1} strokeWidth={14} strokeLinecap="round" /><Elephant t={t} /></G>}
        </G>
        {b === 0 ? <Drop n={n} at={0.3} x={tall ? 330 : 500} y={tall ? 680 : 160}><Say w={tall ? 560 : 560} h={170} tx={tall ? -110 : -30} ty={tall ? 178 : 134}><Words x={0} y={26} a="middle" size={76}>“What is it?”</Words></Say></Drop>
          : <><Drop n={n} at={0.1} x={tall ? 400 : 500} y={tall ? 500 : 160}><Say w={tall ? 690 : 690} h={170} tx={tall ? -190 : -30} ty={tall ? 340 : 134} st={K.leaf2}><Words x={0} y={26} a="middle" size={74}>“Tell me about it.”</Words></Say></Drop>
            <Drop n={n} at={1.6} x={tall ? 588 : 1230} y={tall ? 810 : 250}><Say w={tall ? 560 : 560} h={tall ? 190 : 180} tx={tall ? 70 : -70} ty={tall ? 210 : 148} fill={roll("cotton")} st={K.orange}><Hand x={0} y={-12} a="middle" size={48} w={700}>{["He is lost. He's walking", "to his Nani's house."]}</Hand></Say></Drop></>}
        {b === 0 && !tall && <Words x={1090} y={378} size={50} w={700} a="middle" o={go(bt, 1.2)}>She stops talking.</Words>}{b === 0 && tall && <Words x={64} y={240} size={92} o={go(bt, 1)}>She stops talking.</Words>}
        {b === 1 && tall && <Words x={64} y={240} size={84} o={go(bt, 2)}>She can't stop now.</Words>}
        <Note n={n} y={866} ty={1600} tall={b ? ["Sample tip. The idea: Penn State's Better", "Kid Care, on children's art."] : ["A tip any parent can use tonight"]}>{b ? "Sample tip for parents. The idea is from Penn State's Better Kid Care, on children's art." : "A tip any parent can use tonight"}</Note>
      </Room>
    );
  },
};

const kiteRows: Row[] = [{ h: "What we did", d: ["Made kites. Some fell."] }, { h: "What it taught", d: ["Change one thing.", "Try again."] }, { h: "Try tonight", d: ["Wait before you fix it."] }];
const kite: Scene = {
  id: "kite", bg: K.sky, steps: ["7 January is Kite Making. One will fall.", "Nobody fixes it for her. We ask, what could you change?", "That is the post."],
  draw: (n) => {
    const { b, bt, tall, t } = n, g = tall ? 1400 : 770, kx = tall ? (b ? 400 : 260) : 420;
    const fall = b === 0 ? clamp((t - 1.2) / 1.5) : 1, fx = tall ? 620 : 1050;
    const x0 = fx - Math.sin(fall * 9) * 120 * (1 - fall), y0 = mix(tall ? 640 : 300, g + 6, fall * fall);
    const up = b === 1 ? smooth(bt, 2, 1.8) : b === 2 ? 1 : 0, X = b === 2 ? (tall ? 700 : 760) : mix(fx, tall ? 700 : 1160, up) + sway(t, 3.2, 20), Y = b === 2 ? (tall ? 560 : 330) : mix(g + 6, tall ? 480 : 330, up) + sway(t, 2.3, 14);
    const hand: P = b === 0 ? [kx + 150, g - 160] : [kx + 112, g - 330], S = tall ? 1.25 : 1.1;
    return (
      <Room cloth="sky">
        {!tall && <><G x={1380} y={210} o={b === 2 ? 0 : 1}><Cloud s={0.6} /></G></>}
        <Hill y={g} fill={roll("leaf")} h={12} />
        {(b === 0 || up < 1 || b === 1) && b < 2 && <Pen d={line([hand, [(hand[0] + (b ? X : x0)) / 2, Math.max(hand[1], b ? Y : y0) - 60 + (1 - up) * 90], [b ? X : x0, b ? Y : y0]])} c={K.white} w={3.5} />}
        {b === 0 && <G x={x0} y={y0} r={fall * 150 + Math.sin(t * 6) * 12 * (1 - fall)} s={fall > 0.98 ? 1.0 : 1.1}><Kite t={t} tail={0} /></G>}
        {b === 1 && <G x={X} y={Y} r={mix(150, sway(t, 2.6, 9), up)} s={tall ? 0.86 : 1.15}><Kite t={t} tail={go(bt, 1.1, 0.8)} /></G>}
        {b < 2 && <G x={kx} y={g + 70} s={S * 1.08}><Kid wear="blue" hair="plaits" skin={K.skin2} look={1} mood={b === 0 ? (fall > 0.9 ? "sad" : "smile") : up > 0.6 ? "grin" : "calm"} r={b ? [[92, -240], [100, -318]] : [[96, -170], [122, -170]]} /></G>}
        {b === 1 && <G x={mix(-250, tall ? 140 : 190, go(bt, 0, 0.7))} y={g + 40} s={tall ? 1.05 : S}><Adult wear="kurta" cloth={roll("dot")} trim={K.white} hair="long" skin={K.skin3} look={1} r={[[96, -240], [60, -200]]} /></G>}
        {b === 1 && <Drop n={n} at={0.5} x={tall ? 430 : 560} y={tall ? 846 : 250}><Say w={tall ? 700 : 640} h={130} tx={tall ? -270 : -300} ty={tall ? 110 : 96}><Hand x={0} y={18} a="middle" size={tall ? 56 : 50} w={700}>What could you change?</Hand></Say></Drop>}
        {b === 2 && <>
          <G x={tall ? 90 : 230} y={(tall ? 420 : 196) + (1 - go(bt, 0, 0.7)) * 200} s={tall ? 1.02 : 0.95} o={go(bt, 0, 0.4)}><Phone><rect y={66} width={330} height={340} fill={roll("sky")} /><rect y={330} width={330} height={80} fill={roll("leaf")} /><G x={196} y={186} s={0.62} r={8}><Kite t={t} /></G><G x={72} y={392} s={0.62}><Kid wear="blue" skin={K.skin2} look={1} mood="grin" r={[[92, -240], [100, -318]]} /></G><Words x={20} y={452} size={33} lh={1.12}>{["It fell. She added", "a tail. It flew."]}</Words><path d="M20 524H300M20 550H270M20 576H180" stroke={K.ink} strokeWidth={8} strokeLinecap="round" opacity={0.16} /></Phone></G>
          <G x={tall ? 466 : 860} y={(tall ? 960 : 210)} o={go(bt, 0.7)}>{!tall && <Sew pts={tall ? [[-20, 60], [-60, 20], [-90, 0]] : [[-260, 180], [-120, 120], [0, 160]]} k={go(bt, 0.8, 0.8)} needle={false} w={6} />}<G r={tall ? 0 : 1.2}><Label w={tall ? 392 : 520} rows={tall ? kiteRows : kiteRows} big={tall ? 0.98 : 1.24} k={bt - 1.1} name="Kite Making" /></G></G>
        </>}
        {b === 0 ? <Title n={n} wide={["7 January is Kite Making.", "One will fall."]} tall={["7 January is", "Kite Making.", "One will fall."]} size={80} y={120} tsize={108} ty={180} /> : b === 1 ? <Title n={n} wide={["Nobody fixes it for her."]} tall={["Nobody fixes", "it for her."]} size={86} tsize={118} /> : <Title n={n} wide={["That is the post."]} tall={["That is", "the post."]} size={92} tsize={124} />}
        <Note n={n} x={b === 2 ? 620 : 90} y={870} ty={1640} c={K.white} tall={b === 0 ? ["Date from your own school calendar"] : b === 1 ? ["In a 2021 study, four and five year olds gave up", "sooner when adults took over."] : ["Sample by Saath"]}>{b === 0 ? "Date from your own school calendar" : b === 1 ? "In a 2021 study, four and five year olds gave up sooner after adults took over. (Leonard and others, Child Development)" : "Sample by Saath. The words change to what really happens that day."}</Note>
      </Room>
    );
  },
};

const teach: Scene = {
  id: "teach", bg: K.night, steps: ["Your students taught the neighbours to use their phones.", "To explain it, they had to know it."],
  draw: (n) => {
    const { b, bt, tall, t } = n, g = tall ? 1430 : 790, ex = tall ? 250 : 880, kx = tall ? 640 : 1320, ky = b ? 99 : t;
    return (
      <Room cloth="night">
        <rect x={-3000} y={g} width={8000} height={4000} fill={roll("orange")} /><Stitch d={`M-3000 ${g + 18}H5000`} w={5} />
        <Patch p={tall ? rect(180, 1216, 560, 260) : rect(880, 610, 480, 230)} fill={roll("check")} r={12} st={K.white} sh={8} /><Patch p={tall ? rect(150, 1186, 620, 40) : rect(850, 584, 540, 36)} fill={K.wood} r={8} st={null} sh={5} /><Patch p={tall ? rect(290, 1296, 340, 104) : rect(980, 676, 280, 90)} fill={K.white} r={12} st={K.red} sh={4} /><Words x={tall ? 460 : 1120} y={tall ? 1367 : 737} a="middle" size={tall ? 56 : 46} c={K.maroon}>Help desk</Words>
        <G x={ex} y={tall ? 1240 : 634} s={tall ? 1.24 : 1.12}><clipPath id="bb-t1"><rect x={-300} y={-600} width={600} height={tall ? 558 : 556} /></clipPath><g clipPath="url(#bb-t1)"><Adult wear="kurta" cloth={roll("tick")} trim={K.white} hair="short" hairC="#d5cfc4" specs skin={K.skin2} look={1} mood={b ? "smile" : "oh"} l={[[-110, -240], [-70, -140]]} r={[[110, -230], [112, -170]]} /></g></G>
        <G x={kx} y={tall ? 1240 : 634} s={tall ? 1.42 : 1.34}><clipPath id="bb-t2"><rect x={-300} y={-600} width={600} height={tall ? 562 : 563} /></clipPath><g clipPath="url(#bb-t2)"><Kid wear="blue" hair="boy" look={-1} mood={b ? "grin" : "smile"} l={[[-100, -170], [-142, -150]]} r={[[90, -190], [70, b ? -250 : -160]]} /></g></G>
        <G x={tall ? 448 : 1102} y={tall ? 1050 : 452} r={-6 + sway(t, 3, 2)} s={tall ? 1 : 0.92}><path d={cut(rect(-34, -62, 68, 124), 12, 0)} fill={K.ink} /><rect x={-27} y={-52} width={54} height={104} rx={6} fill={K.white} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-21 + (i % 3) * 15} y={-42 + Math.floor(i / 3) * 18} width={11} height={11} rx={3} fill={[K.red, K.sun, K.leaf][i % 3]} />)}<circle cx={0} cy={28} r={10 + (t >= 900 ? 0 : (t % 1.2) * 12)} fill={K.orange} opacity={0.5} /></G>
        {b === 0 ? <Drop n={n} at={0.9} x={tall ? 350 : 1150} y={tall ? 580 : 92}><Say w={tall ? 540 : 470} h={tall ? 140 : 124} tx={tall ? -90 : -208} ty={tall ? 130 : 112}><Hand x={0} y={18} a="middle" size={tall ? 56 : 50} w={700}>Once more, beta?</Hand></Say></Drop>
          : <><Sew pts={tall ? [[448, 980], [500, 760], [640, 720]] : [[1106, 380], [1130, 200], [1300, 130]]} k={go(bt, 0.2, 1.4)} c={K.sun} w={7} needle={false} /><G x={tall ? 730 : 1410} y={tall ? 700 : 130} s={(tall ? 0.78 : 0.7) * pop(bt, 1.3)} r={t >= 900 ? 0 : t * 5}><Sun /></G></>}
        {b === 0 ? <Title n={n} wide={["Your students", "taught the", "neighbours to", "use their", "phones."]} tall={["Your students", "taught neighbours", "to use their phones."]} c={K.white} size={80} y={230} tsize={84} ty={180} /> : <Title n={n} wide={["To explain it,", "they had to", "know it."]} tall={["To explain it,", "they had to", "know it."]} c={K.white} size={100} y={300} tsize={116} ty={190} thread={K.sun} sew={[2, 90, 420]} />}
        <Note n={n} c={K.ink} y={868} ty={1560} tall={b || ky < 0 ? ["Research says explaining to others can help", "a child learn, when a teacher guides it."] : ["Digital Gurukul, 24 August 2026, from your website"]}>{b ? "Research says explaining to others can help a child learn, when a teacher guides it." : "Digital Gurukul, 24 August 2026, from your website"}</Note>
      </Room>
    );
  },
};

const checks = [["We read a", "trusted source."], ["Your teacher", "says yes."], ["We write it in", "plain words."]], bcol = [K.sun, K.red, K.leaf];
const check: Scene = {
  id: "check", bg: K.blue, steps: ["We aren't psychologists. So we check.", "One button missing? It doesn't go out."],
  draw: (n) => {
    const { b, bt, tall, t } = n, ky = b ? 99 : t, x = tall ? 210 : 860, ys = tall ? [640, 960, 1280] : [230, 470, 710], off = b ? smooth(bt, 0.5, 1) : 0;
    const drop = off * off * (tall ? 460 : 330);
    return (
      <Room cloth="blue">
        <Patch p={tall ? rect(110, 470, 1200, 1500) : rect(740, -60, 1200, 1200)} fill={roll("shirt")} r={20} sh={12} st={K.white} d={20} w={5} /><path d={tall ? "M310 480V1900" : "M980 -60V1200"} stroke={K.white} strokeWidth={4} strokeDasharray="12 9" />
        {checks.map((l, i) => { const s = ky - 0.7 - i * 0.7, gone = b === 1 && i === 1; return <g key={l[0]}>
          <path d={`M${x - 58} ${ys[i]}H${x + 58}`} stroke={K.navy} strokeWidth={9} strokeLinecap="round" opacity={0.45} />
          <G x={x + (gone ? off * (tall ? 0 : -230) : 0)} y={ys[i] + (gone ? drop : 0)} r={gone ? off * 200 : (1 - go(s, 0, 0.5)) * -90} s={pop(s, 0, 0.5) * (tall ? 1.05 : 1)}><Button fill={bcol[i]} /></G>
          {gone && <Pen d={`M${x} ${ys[i]}q-10 24 6 44q14 20 -4 40`} c={K.white} w={4} />}
          <G o={go(s, 0.25) * (gone ? 1 - off * 0.7 : 1)}><Words x={x + 150} y={ys[i] - (tall ? 8 : 6)} size={tall ? 66 : 58} w={700}>{l}</Words></G></g>; })}
        {b === 0 ? <Title n={n} wide={["We aren't", "psychologists.", "So we check."]} tall={["We aren't", "psychologists.", "So we check."]} size={88} y={330} tsize={108} ty={170} sew={[2, 310, 560]} tsew={[2, 335, 620]} /> : <Title n={n} wide={["One button", "missing? It", "doesn't go out."]} tall={["One button", "missing? It", "doesn't go out."]} size={90} y={330} tsize={104} ty={180} />}
        <Note n={n} y={820} ty={1660} tall={[""]}>For every tip about how children learn</Note>
      </Room>
    );
  },
};

const starP: P[] = Array.from({ length: 10 }, (_, i): P => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 44 : 94; return [Math.cos(a) * r, Math.sin(a) * r]; });
const Star = () => <Patch p={starP} fill={roll("sun")} r={8} st={K.red} sh={6} d={13} w={4} />;
const pins = [["No yes,", "no photo."], ["Hands before", "faces."], ["Every number", "has a source."], ["No borrowed", "songs."]];
const Pin = () => <g fill="none" stroke="#8c8f94" strokeWidth={6} strokeLinecap="round"><path d="M-44 0H36Q50 0 50 -12Q50 -24 36 -24H-30" /><circle cx={42} cy={-12} r={9} /></g>;
const rules: Scene = {
  id: "rules", bg: K.maroon, steps: ["17 January is open to every child in Bhopal.", "Your form already asks parents about photos. Good.", "Every story we make asks first too.", "From 13 May 2027, the data law asks for a parent's yes."],
  draw: (n) => {
    const { b, bt, tall, t } = n, g = tall ? 1420 : 780, xs = tall ? [150, 350, 550, 750] : [420, 650, 880, 1110, 1330];
    return (
      <Room cloth={b ? "maroon" : "phool"}>
        {b === 0 && <>
          <Patch p={rect(-3000, tall ? 90 : 40, 8000, tall ? 420 : 250)} fill={roll("cotton")} r={0} st={K.red} sh={6} d={14} />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-60 + i * 150} ${tall ? 520 : 296}h110l-55 78z`} fill={[K.sun, K.orange, K.white][i % 3]} />)}
          <Patch p={rect(-3000, g, 8000, 4000)} fill={K.wood} r={0} st={null} sh={0} /><Stitch d={`M-3000 ${g + 20}H5000`} c={K.white} w={5} />
          {tall && <G x={450} y={860} s={2.5 * pop(t, 0.4)} r={sway(t, 4, 4)}><Star /></G>}
          {xs.map((x, i) => <G key={x} x={x} y={g + 34} s={(tall ? 1.05 : 1.12) * pop(t, 0.5 + i * 0.2)}><Kid wear={i ? "blue" : "pinafore"} tee={[undefined, roll("sun"), undefined, roll("leaf"), roll("orange")][i]} hair={["plaits", "boy", "puffs", "bob", "boy"][i]} skin={[K.skin1, K.skin3, K.skin2, K.skin1, K.skin2][i]} mood={i % 2 ? "smile" : "grin"} hop={Math.abs(sway(t, 1.1, 12, i))} r={i % 2 ? [[82, -150], [74, -108]] : [[90, -240], [96, -300]]} l={i % 2 ? [[-90, -240], [-96, -300]] : [[-82, -150], [-74, -108]]} /></G>)}
        </>}
        {b === 1 && <G x={at(n, 860, 110)} y={at(n, 110, 620)}><G r={2}><Patch p={rect(0, 0, 680, tall ? 760 : 660)} fill={roll("white")} r={16} st={K.red} sh={12} d={16} w={4} /><Words x={50} y={90} size={46}>Rising Star 2.0</Words><Words x={50} y={132} size={32} w={600} font={TAG} c={K.grey}>Registration form, Parent Consent</Words>
          <path d="M50 190H560M50 226H470" stroke={K.ink} strokeWidth={9} strokeLinecap="round" opacity={0.14} />
          <Patch p={rect(40, 280, 600, 250)} fill={roll("cotton")} r={16} sh={4} st={K.orange} /><path d={cut(rect(72, 320, 84, 84), 12, 0)} fill={K.white} stroke={K.ink} strokeWidth={5} /><Sew pts={[[86, 364], [108, 388], [156, 312]]} k={go(bt, 0.7, 0.9)} c={K.leaf2} w={12} needle={false} sharp /><Words x={186} y={352} size={37}>Photography and Video</Words><Words x={186} y={402} size={34} w={600} font={TAG} lh={1.2}>{["“I give permission for my child's", "photographs and video to be used", "by the school…”"]}</Words></G></G>}
        {b === 2 && pins.map((p, i) => { const X = tall ? 90 : 110 + (i % 2) * 710, Y = tall ? 500 + i * 282 : 262 + Math.floor(i / 2) * 290, w = tall ? 720 : 670, k = pop(bt, 0.4 + i * 0.35); return <G key={p[0]} x={X + w / 2} y={Y + 110} r={(i % 2 ? 1.4 : -1.4) + (1 - k) * 14} s={k}><Patch p={rect(-w / 2, -110, w, 220)} fill={roll(["white", "cotton", "cotton", "white"][i])} r={18} st={bcol[i % 3]} sh={9} d={13} /><G x={-w / 2 + 84} y={-64} r={-12}><Pin /></G><Words x={-w / 2 + 180} y={-8} size={64}>{p}</Words></G>; })}
        {b === 3 && <G x={at(n, 830, 90)} y={at(n, 150, 640)}><Patch p={rect(0, 0, tall ? 720 : 680, tall ? 700 : 600)} fill={roll("white")} r={20} st={K.red} sh={12} d={16} w={4} />
          <Patch p={rect(0, 0, tall ? 720 : 680, 130)} fill={roll("red")} r={20} sh={0} /><Words x={(tall ? 720 : 680) / 2} y={88} a="middle" size={62} c={K.white}>May 2027</Words><G x={(tall ? 720 : 680) / 2} y={tall ? 370 : 330} s={pop(bt, 0.5)}><Words x={0} y={60} a="middle" size={250} c={K.maroon}>13</Words></G><Words x={(tall ? 720 : 680) / 2} y={tall ? 560 : 480} a="middle" size={44} w={600} font={TAG} lh={1.2} o={go(bt, 0.9)}>{["DPDP: a parent's verified yes for a", "child's data. They can take it back."]}</Words></G>}
        {b === 0 ? <Title n={n} wide={["17 January is open to", "every child in Bhopal."]} tall={["17 January is", "open to every", "child in Bhopal."]} size={84} y={150} tsize={108} ty={210} sew={[1, 90, 440]} />
          : b === 1 ? <Title n={n} c={K.white} wide={["Your form", "already asks", "about photos.", "Good."]} tall={["Your form", "already asks about", "photos. Good."]} size={100} y={270} tsize={84} ty={200} />
          : b === 2 ? <Title n={n} c={K.white} wide={["Every story we make asks first too."]} tall={["Every story we", "make asks first too."]} size={76} y={160} tsize={82} ty={220} />
          : <Title n={n} c={K.white} wide={["From this day,", "the data law", "asks for a", "parent's yes."]} tall={["From this day, the", "data law asks for", "a parent's yes."]} size={92} y={270} tsize={96} ty={210} />}
        <Note n={n} c={b === 0 ? K.ink : K.white} y={870} ty={1650} tall={b < 2 ? ["Rising Star 2.0, from your registration page"] : b === 2 ? ["What we follow. For law, please ask your lawyer."] : ["As the rules stand on 30 December 2026.", ""]}>{b < 2 ? "Rising Star 2.0, from your registration page" : b === 2 ? "The checklist we follow. For a legal question, please ask your lawyer." : "Digital Personal Data Protection Act 2023, Rules 2025. As the dates stand on 30 December 2026."}</Note>
      </Room>
    );
  },
};

type Item = { d: string; m: string; n: string[]; draw: (t: number) => React.ReactNode };
const Book = ({ c }: { c: string }) => <g><Patch p={rect(-34, -46, 68, 92)} fill={c} r={6} sh={4} d={8} w={2.6} /></g>;
const items: Item[] = [
  { d: "7", m: "Jan", n: ["Kite", "Making"], draw: (t) => <G y={86} s={0.62}><Kite t={t} tail={0.4} /></G> },
  { d: "9", m: "Jan", n: ["Learner Led", "Conference"], draw: () => <G y={84}><Patch p={rect(-62, -78, 124, 160)} fill={roll("check")} r={12} sh={5} st={K.white} /><Patch p={rect(-38, -24, 76, 44)} fill={K.white} r={6} sh={2} st={K.red} d={6} w={2.4} /></G> },
  { d: "11", m: "Jan", n: ["Visit to", "Farm"], draw: () => <G y={90}><path d="M0 -90Q-6 -40 -30 -20M0 -90Q6 -40 30 -20M0 -90V-14" stroke={K.leaf2} strokeWidth={9} strokeLinecap="round" fill="none" />{[-34, 0, 34].map((x, i) => <G key={x} x={x} y={i === 1 ? 16 : 8} r={(i - 1) * -12}><path d="M-19 -26Q0 -40 19 -26L3 66Q0 72 -3 66Z" fill={K.orange} /><path d="M-10 -8H4M-4 14H7" stroke={K.maroon} strokeWidth={3.4} opacity={0.6} strokeLinecap="round" /></G>)}</G> },
  { d: "17", m: "Jan", n: ["Rising Star", "2.0"], draw: () => <G y={90}><Star /></G> },
  { d: "26", m: "Jan", n: ["Republic Day", "songs"], draw: () => <G y={86} r={18}><rect x={-17} y={-10} width={34} height={104} rx={12} fill={K.navy} /><Stitch d="M0 4V82" c={K.sage} w={3} /><rect x={-24} y={-22} width={48} height={18} rx={7} fill={K.sun} /><Dot x={0} y={-56} rx={40} fill={K.grey} st={K.white} sh={4} d={10} w={3} /><path d="M-28 -70H28M-34 -54H34M-28 -38H28" stroke={K.white} strokeWidth={3} opacity={0.4} /></G> },
  { d: "27", m: "Jan", n: ["Book Donation", "Drive"], draw: () => <G y={92}><G x={-30} r={-9}><Book c={roll("red")} /></G><G x={26} y={4} r={8}><Book c={roll("leaf")} /></G></G> },
];
const month: Scene = {
  id: "month", bg: K.sky, steps: ["Your calendar is already full of stories.", "We only sew in the labels."],
  draw: (n) => {
    const { b, bt, tall, t } = n, ky = b ? 99 : t;
    const ropes = tall ? [410, 785, 1160] : [270], pos = (i: number): P => (tall ? [240 + (i % 2) * 420, ropes[Math.floor(i / 2)]] : [160 + i * 256, 270]);
    return (
      <Room cloth="sky">
        <Hill y={tall ? 1560 : 800} fill={roll("leaf")} h={16} />
        {ropes.map((y) => <Rope key={y} x0={-300} x1={1900} y={y} sag={tall ? 14 : 30} />)}
        {items.map((it, i) => { const [x, y0] = pos(i), y = ropeAt(x, -300, 1900, y0, tall ? 14 : 30), k = pop(ky, 0.4 + i * 0.22), lab = b ? pop(bt, 0.4 + i * 0.22) : 0; return <G key={it.d} x={x} y={y}>
          <G s={k} k={sway(t, 3.4, 2.2, i)}><G y={14} s={tall ? 1.02 : 1.08}>{it.draw(t)}</G></G><G o={k > 0.3 ? 1 : 0}><Peg y={0} /></G>
          {lab > 0 && <G x={48} y={tall ? 128 : 136} s={lab} r={6}><MiniTag s={0.92} /></G>}
          <G o={go(ky, 0.7 + i * 0.22)}><Words x={0} y={tall ? 262 : 300} a="middle" size={tall ? 46 : 46}>{`${it.d} ${it.m}`}</Words><Words x={0} y={tall ? 298 : 342} a="middle" size={tall ? 33 : 35} w={600} font={TAG} lh={1.08}>{it.n}</Words></G></G>; })}
        {b === 0 ? <Title n={n} wide={["Your calendar is already full of stories."]} tall={["Your calendar is", "already full of stories."]} size={78} y={138} tsize={74} ty={190} /> : <Title n={n} wide={["We only sew in the labels."]} tall={["We only sew", "in the labels."]} size={92} y={138} tsize={104} ty={200} thread={K.red} sew={[0, 870, 1130]} />}
        <Note n={n} y={866} ty={1650} c={K.white} tall={["January 2027, from your school calendar and website"]}>January 2027, from your own school calendar and website</Note>
      </Room>
    );
  },
};

const voice: Scene = {
  id: "voice", bg: K.cotton, steps: ["One line from a teacher is enough.", "Nothing goes out until you say yes."],
  draw: (n) => {
    const { b, bt, tall, t } = n, g = tall ? 1440 : 780, tx = tall ? 250 : 380;
    const bars = 13;
    return (
      <Room cloth="cotton">
        <rect x={-3000} y={g} width={8000} height={4000} fill={roll("red")} /><Stitch d={`M-3000 ${g + 18}H5000`} w={5} />
        {b === 0 ? <>
          <G x={tx} y={g + 50} s={tall ? 1.35 : 1.24}><Adult wear="kurta" cloth={roll("dot")} trim={K.white} hair="long" skin={K.skin3} specs look={1} mood="grin" r={[[116, -290], [68, -352]]} /><G x={82} y={-372} r={16}><path d={cut(rect(-17, -34, 34, 68), 7, 0)} fill={K.ink} /></G></G>
          <G x={tall ? 460 : 870} y={tall ? 640 : 330}><G s={pop(t, 0.5)}><Say w={tall ? 740 : 700} h={tall ? 250 : 220} tx={tall ? -90 : -330} ty={tall ? 220 : 90} st={K.orange}><Hand x={0} y={tall ? -34 : -38} a="middle" size={tall ? 58 : 52} w={700}>{["“Today she changed", "the tail herself.”"]}</Hand>
            <g>{Array.from({ length: bars }, (_, i) => { const h = 10 + (t >= 900 ? (i * 37) % 30 : Math.abs(Math.sin(t * 6 + i * 1.7)) * 30); return <rect key={i} x={-130 + i * 21} y={(tall ? 80 : 64) - h / 2} width={9} height={h} rx={4.5} fill={K.red} opacity={0.75} />; })}</g></Say></G></G>
          <Sew pts={tall ? [[520, 770], [650, 900], [640, 1010]] : [[1230, 380], [1330, 430], [1310, 520]]} k={go(t, 1.4, 1.2)} w={6} />
          <G x={tall ? 560 : 1220} y={tall ? 1020 : 520} sy={go(t, 2.5, 0.5)}><MiniTag s={tall ? 2.7 : 2.5} /></G>
        </> : <>
          <Rope x0={-300} x1={1900} y={tall ? 560 : 262} sag={20} />
          <G x={tall ? 330 : 1010} y={tall ? 592 : 296} k={sway(t, 3.6, 2)} s={tall ? 1.1 : 0.98}><Pinafore tag={1} /></G>
          {[-66, 66].map((x) => <Peg key={x} x={(tall ? 330 : 1010) + x * (tall ? 1.1 : 0.98)} y={ropeAt((tall ? 330 : 1010) + x, -300, 1900, tall ? 560 : 262, 20) + 2} />)}
          <G x={tall ? 660 : 430} y={g + 50} s={tall ? 1.35 : 1.06}><Adult hair="bun" hairC="#4a3b38" cloth={roll("leaf")} trim={K.sun} specs look={tall ? -1 : 1} mood="smile" l={tall ? [[-130, -300], [-150, -400]] : [[-104, -250], [-88, -178]]} r={tall ? [[104, -250], [88, -178]] : [[130, -300], [170, -390]]} /></G>
          <G x={tall ? 330 : 1010} y={tall ? 850 : 500} r={-9} s={pop(bt, 1, 0.5)}><Patch p={rect(-150, -70, 300, 140)} fill={K.white} r={24} st={K.leaf2} sh={10} d={13} w={5} /><Words x={0} y={34} a="middle" size={104} c={K.leaf2}>Yes</Words></G>
          {!tall && <Drop n={n} at={1.6} x={1390} y={400}><Hand x={0} y={0} size={46} a="middle" w={700}>{["Your yes.", "Then it goes out."]}</Hand></Drop>}
        </>}
        {b === 0 ? <Title n={n} wide={["One line from a teacher is enough."]} tall={["One line from", "a teacher", "is enough."]} size={82} y={136} tsize={112} ty={190} /> : <Title n={n} wide={["Nothing goes out until you say yes."]} tall={["Nothing goes", "out until you", "say yes."]} size={80} y={136} tsize={112} ty={190} />}
        <Note n={n} y={866} ty={1610} c={K.white} tall={b ? [""] : ["A voice note after class. We do the rest."]}>{b ? "" : "A voice note after class. We do the rest."}</Note>
      </Room>
    );
  },
};

const picks: [string, string, string[]][] = [["17", "January", ["Rising Star 2.0"]], ["12", "February", ["Circus Carnival"]], ["15", "February", ["Visit to Car", "Showroom"]]];
const offer: Scene = {
  id: "offer", bg: K.orange, steps: ["Every month: 4 films, 4 labelled stories, 4 Try Tonight cards.", "Or start with one day."],
  draw: (n) => {
    const { b, bt, tall, t } = n, rows = [["4", "films"], ["4", "labelled stories"], ["4", "Try Tonight cards"]];
    return (
      <Room cloth="orange">
        {b === 0 && rows.map((r, i) => { const x = tall ? 60 : 90 + i * 485, y = tall ? 420 + i * 400 : 246, w = tall ? 780 : 450, h = tall ? 360 : 500, k = pop(t, 0.4 + i * 0.35); return <G key={r[1]} x={x + w / 2} y={y + h / 2} s={k}><G x={-w / 2} y={-h / 2}><Patch p={rect(0, 0, w, h)} fill={roll("cotton")} r={24} st={K.red} sh={10} d={15} w={4} />
          <G x={tall ? 200 : w / 2} y={tall ? 180 : 190}>{[0, 1, 2, 3].map((q) => <G key={q} x={-93 + q * 62} y={(q % 2) * 16 - 8} r={(q - 1.5) * 5} s={pop(t, 0.8 + i * 0.35 + q * 0.12) * (tall ? 1.05 : 1.2)}>{i === 0 ? <><path d={cut(rect(-36, -62, 72, 124), 12, 0)} fill={K.night} /><rect x={-29} y={-52} width={58} height={104} rx={6} fill={roll("sky")} /><path d="M-10 -14L14 0L-10 14Z" fill={K.white} stroke={K.red} strokeWidth={4} strokeLinejoin="round" /></> : i === 1 ? <><Patch p={rect(-40, -60, 80, 92)} fill={roll("check-s")} r={8} st={null} sh={4} /><G x={-24} y={16} s={0.78}><MiniTag /></G></> : <><Patch p={rect(-40, -56, 80, 112)} fill={roll("sun")} r={10} sh={4} d={8} w={2.6} /><ellipse cx={0} cy={6} rx={26} ry={9} fill="#d5dbe1" /><path d="M-16 4Q-14 -20 0 -20Q16 -20 16 4Z" fill={K.white} /></>}</G>)}</G>
          <Words x={tall ? 430 : w / 2} y={tall ? 200 : 400} a={tall ? "start" : "middle"} size={tall ? 150 : 112} c={K.maroon}>{r[0]}</Words><Words x={tall ? 430 : w / 2} y={tall ? 268 : 456} a={tall ? "start" : "middle"} size={tall ? 40 : 44} w={700}>{r[1]}</Words></G></G>; })}
        {b === 1 && <><Rope x0={-300} x1={1900} y={tall ? 430 : 250} sag={18} />{picks.map(([d, m, w], i) => { const x = tall ? 450 : 300 + i * 500, y = tall ? 470 + i * 372 : 290, W = tall ? 700 : 420, H = tall ? 330 : 470, k = pop(bt, 0.3 + i * 0.3); return <G key={d} x={x} y={y} s={k} r={tall ? 0 : sway(t, 4, 1.4, i)}>{!tall && [-130, 130].map((q) => <Peg key={q} x={q} y={-12} />)}<Patch p={rect(-W / 2, 0, W, H)} fill={roll(["check", "tick", "dot"][i])} r={20} st={K.white} sh={10} d={14} w={4} /><Patch p={rect(-W / 2 + 34, 34, W - 68, H - 68)} fill={roll("white")} r={14} st={K.red} sh={4} d={11} /><Words x={0} y={tall ? 160 : 210} a="middle" size={tall ? 128 : 160} c={K.maroon}>{d}</Words><Words x={0} y={tall ? 206 : 262} a="middle" size={42} w={700}>{m}</Words><Words x={0} y={tall ? 254 : 326} a="middle" size={40} w={600} font={TAG} lh={1.08}>{tall ? [w.join(" ")] : w}</Words></G>; })}</>}
        {b === 0 ? <Title n={n} wide={["Every month"]} tall={["Every month"]} size={104} y={160} tsize={130} ty={250} thread={K.white} sew={[0, 350, 690]} /> : <Title n={n} wide={["Or start with one day."]} tall={["Or start with", "one day."]} size={104} y={160} tsize={124} ty={210} />}
        <Note n={n} y={842} ty={1650} tall={b ? ["Dates from your own school calendar and website"] : ["Our proposal. We can change it together."]}>{b ? "Dates from your own school calendar and website" : "Our proposal. We can change it together."}</Note>
      </Room>
    );
  },
};

const begin: Scene = {
  id: "begin", bg: K.sky, steps: ["Wash the stain. Keep the lesson."],
  draw: (n) => {
    const { t, tall } = n, px = tall ? 450 : 1160, py = tall ? 760 : 128, ps = tall ? 1.4 : 1.5, w = sway(t, 4.2, 2.4), y0 = tall ? 734 : 96, sag = tall ? 26 : 34, cx = px + 84 * ps, cy = py + 318 * ps;
    return (
      <Room cloth="sky">
        <G x={tall ? 770 : 1490} y={tall ? 540 : 250} r={t >= 900 ? 0 : t * 3} s={tall ? 0.55 : 0.6}><Sun /></G>
        <Hill y={tall ? 1520 : 770} fill={roll("leaf")} seed={1} /><Hill y={tall ? 1600 : 836} fill={K.leaf2} seed={3} h={24} />
        <Rope x0={-300} x1={1900} y={y0} sag={sag} />
        <G x={px} y={py} s={ps} k={w} r={w * 0.4}><Pinafore mud={1 - smooth(t, 0.6, 1.6)} fresh={go(t, 2)} /></G>
        {[-66, 66].map((x) => <Peg key={x} x={px + x * ps} y={ropeAt(px + x * ps, -300, 1900, y0, sag) + 4} r={w} />)}
        <G x={cx} y={cy} r={w * 1.4 + 3} sy={go(t, 1.6, 0.7)}><Patch p={rect(0, 0, tall ? 330 : 300, tall ? 250 : 226)} fill={roll("white")} r={8} st={K.red} sh={9} d={11} /><Words x={26} y={tall ? 70 : 62} size={tall ? 44 : 40} c={K.maroon}>Mud Day</Words><Words x={26} y={tall ? 122 : 110} size={tall ? 37 : 34} w={600} font={TAG} lh={1.14}>{["Stronger fingers.", "Your turn, my turn.", "Sample by Saath"]}</Words></G>
        <Title n={n} wide={["Wash the stain.", "Keep the", "lesson."]} tall={["Wash the stain.", "Keep the lesson."]} size={110} y={300} tsize={100} ty={200} sew={[2, 90, 450]} tsew={[1, 420, 770]} wait={1.2} />
        <G x={at(n, 94, 68)} y={at(n, 636, 420)} o={go(t, 2.2)}><Logo w={at(n, 210, 230)} /></G>
        <Words x={at(n, 340, 340)} y={at(n, 684, 474)} size={at(n, 38, 44)} w={600} font={TAG} o={go(t, 2.4)}>{saath.whatsappShown}</Words>
      </Room>
    );
  },
};
export const partB = { label, mud, tell, kite, teach, check, rules, month, voice, offer, begin };
