import type { ReactNode } from "react";
import { C, Fill, Flat, G, HAND, HIND, Ink, Note, Pen, Rosette, Rupee, Stamp, TYPE, Title, Typed, Words } from "../kit/print";
import { Doctor, Person } from "../kit/people";
import type { Look } from "../kit/people";
import { Auto, BookCover, Building, Clock, Coin, FakeNote, Lens, OpenBook, Page, Phone, Say, Stack, Stall, Token } from "../kit/things";
import { blob, box, clamp, cut, disc, go, line, mix, pop, smooth, sway } from "../kit/draw";
import type { Scene } from "./types";
import { Logo } from "../kit/logo";

const Band = ({ y, c }: { y: number; c: string }) => <rect x={-3000} y={y} width={8000} height={5000} fill={c} />;
const Floor = ({ y, c, w = 5 }: { y: number; c: string; w?: number }) => <><Band y={y} c={c} /><path d={`M-3000 ${y}H5000`} stroke={C.ink} strokeWidth={w} /></>;
export { Band, Floor };

// ---------- 1. downstairs a bank, upstairs a clinic
export function Street({ t, tall, climb, shut, busy, children }: { t: number; tall: boolean; climb?: number; shut?: boolean; busy?: boolean; children?: ReactNode }) {
  const g = tall ? 1420 : 800;
  return (
    <g>
      <G x={tall ? 450 : 1090} y={tall ? 900 : 420}><Rosette t={t} c={C.red} o={0.5} s={tall ? 1.9 : 1.75} /></G>
      <Floor y={g} c={C.plum} /><Pen d={`M-900 ${g + 60}H3000`} c={C.sun} w={6} dash="50 46" o={0.8} />
      <G x={tall ? 450 : 1090} y={g} s={tall ? 1.04 : 1}><Building t={t} climb={climb} shut={shut} busy={busy} /></G>
      {!tall && <G x={1630} y={g}><Stall t={t} /></G>}
      <G x={tall ? 740 : 540} y={g + (tall ? 140 : 40)} s={tall ? 1.15 : 1}><Auto /></G>
      {children}
    </g>
  );
}
const cover: Scene = {
  id: "upstairs", bg: C.sun, steps: ["Downstairs, a bank. Upstairs, you."],
  draw: (n) => {
    const { t, tall } = n;
    return (
      <g><Fill c={C.sun} />
        <Street t={t} tall={tall} climb={smooth(t, 1.4, 3.6)}>
          <G x={tall ? 370 : 104} y={tall ? 76 : 70} o={go(t, 0.2)}><Logo w={150} /></G>
          <Title n={n} lines={["Downstairs,", "a bank."]} tallLines={["Downstairs, a bank."]} y={266} size={92} ty={270} ts={86} />
          <Title n={n} lines={["Upstairs,", "you."]} tallLines={["Upstairs, you."]} y={478} size={92} ty={374} ts={86} at={1.3} c={C.red} />
          <Words x={tall ? 450 : 106} y={tall ? 450 : 650} size={tall ? 34 : 27} font={HIND} w={500} a={tall ? "middle" : "start"} o={go(t, 2.2)}>{tall ? "A short story, for Dr. Shikha Shivhare" : ["A short story,", "for Dr. Shikha Shivhare"]}</Words>
        </Street>
      </g>
    );
  },
};

// ---------- 2. both run on trust
const trust: Scene = {
  id: "trust", bg: C.sky, steps: ["One looks after money. One looks after skin.", "Both run on trust."],
  draw: (n) => {
    const { t, b, bt, tall } = n, W = tall ? 900 : 800, H = tall ? 850 : 900;
    const Half = ({ i }: { i: number }) => {
      const cx = tall ? 450 : 400, g = tall ? 790 : 800;
      return (
        <g>
          <rect x={i && !tall ? 0 : -3000} y={i || !tall ? 0 : -3000} width={i && !tall ? 4000 : tall ? 8000 : 3000 + W} height={i || !tall ? 4000 : 3000 + H} fill={i ? C.blush : C.sky} />{!tall && <rect x={i ? 0 : -3000} y={-3000} width={i ? 6000 : 3000 + W} height={7000} fill={i ? C.blush : C.sky} />}
          <Words x={cx} y={tall ? 150 : 150} size={tall ? 78 : 66} a="middle" o={go(t, 0.2 + i * 0.9)}>{i ? ["One looks", "after skin."] : ["One looks", "after money."]}</Words>
          {i ? <>
            <G x={cx + 130} y={g} s={tall ? 1.28 : 1.3}><Doctor look={-1} mouth="smile" l={[[-78, -214], [-104, -252]]} r={[[62, -204], [52, -156]]} /></G>
            <G x={cx - 130} y={g} s={tall ? 1.28 : 1.3}><Person top={C.blue} low={C.sun} hair="long" skin={C.skin2} look={1} eyes="open" cheek blush={false} mouth="flat" /></G>
            <G x={cx - 24 + sway(t, 3, 5)} y={g - (tall ? 350 : 356) + sway(t, 2.4, 4)} r={-16}><Lens s={1.25} /></G>
          </> : <>
            <G x={cx + 100} y={g - 24} s={tall ? 1.24 : 1.26}><Person top={C.mint} low={C.plum} trim={C.white} wear="shirt" hair="short" glasses tash look={-1} l={[[-66, -196], [-96, -190 + sway(t, 1.6, 6)]]} r={[[62, -200], [48, -168]]} /></G>
            <Ink d={box(cx - 250, g - 176, 520, 260, 4, 1)} fill={C.wood} /><Pen d={`M${cx - 250} ${g - 132}H${cx + 270}`} w={3} o={0.5} />
            <G x={cx - 80} y={g - 176} s={1.5}><Stack n={Math.round(3 + go(t, 0.5, 1.6) * 5)} /></G><G x={cx + 210} y={g - 176} s={1.5}><Stack n={4} /></G>
            <G x={cx - 170} y={g - 420 + sway(t, 3, 8)} r={sway(t, 4, 6)}><Coin s={0.95} /></G>
          </>}
          {tall ? <Band y={g + (i ? 0 : 60)} c={i ? C.rose : "#93b2dd"} /> : <rect x={i ? 0 : -3000} y={g} width={i ? 5000 : 3800} height={4000} fill={i ? C.rose : "#93b2dd"} />}
        </g>
      );
    };
    return <g><Half i={0} /><G x={tall ? 0 : 800} y={tall ? 850 : 0}>{tall && <rect x={-3000} y={0} width={8000} height={5000} fill={C.blush} />}<Half i={1} /></G>
      <path d={tall ? "M-3000 850H5000" : "M800 -3000V5000"} stroke={C.ink} strokeWidth={8} />
      {b === 1 && <G x={tall ? 748 : 800} y={tall ? 800 : 690} s={tall ? 0.68 : 0.86}><circle r={(tall ? 215 : 205) * go(bt, 0, 0.3)} fill={C.paper} stroke={C.ink} strokeWidth={6} /><Stamp t={bt} at={0.25} lines={["BOTH RUN", "ON TRUST"]} size={tall ? 50 : 48} round /></G>}
    </g>;
  },
};

// ---------- 3. her own passbook
const entries: [string, string][] = [["Agra", "MBBS"], ["Gorakhpur", "MD, 2013"], ["Bhopal", "senior resident"], ["Ahmedabad", "consultant"], ["Gurgaon", "visiting doctor"], ["Bhopal", "since 2018"]];
const passbook: Scene = {
  id: "passbook", bg: C.cream, steps: ["You have been making deposits for years.", "How much of it does a new patient see?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, bx = tall ? 450 : 1080, by = tall ? 860 : 520;
    return (
      <g><Fill c={b ? C.blush : C.cream} /><G x={bx} y={by}><Rosette t={t} c={b ? C.red : C.mint} o={b ? 0.35 : 0.9} s={1.9} /></G>
        {b === 0 && <>
          <G x={bx} y={by} s={tall ? 0.98 : 1.06} r={tall ? 0 : -2}><OpenBook>
            <Words x={-210} y={-216} size={36} a="middle">Deposits</Words><Words x={210} y={-216} size={36} a="middle">Trust, so far</Words>
            {entries.map(([p, what], i) => { const y = -140 + i * 50 + (i > 0 ? 0 : 0); return <g key={i}><Typed t={t} at={0.8 + i * 0.75} x={-386} y={y} size={27} c={C.blue}>{p}</Typed><Typed t={t} at={1 + i * 0.75} x={-24} y={y} size={23} a="end" c={C.ink} w={400}>{what}</Typed>
              {Array.from({ length: i + 1 }, (_, q) => <G key={q} x={52 + q * 46} y={y - 9} s={pop(t, 1.3 + i * 0.75 + q * 0.06, 0.4)}><circle r={18} fill={C.sun} stroke={C.ink} strokeWidth={3} /><G x={1} y={1} s={0.32}><Rupee /></G></G>)}</g>; })}
            <G x={214} y={218}><Stamp t={t} at={5.9} lines={["TRUSTED"]} size={34} r={-6} /></G>
          </OpenBook></G>
        </>}
        {b === 1 && <>
          <Floor y={tall ? 1440 : 800} c={C.rose} />
          <G x={tall ? 610 : 1130} y={tall ? 1020 : 480} r={5 - go(bt, 0) * 3}><BookCover s={tall ? 1.18 : 1.05} name={["Dr. Shikha Shivhare"]} /></G>
          <G x={tall ? 210 : 640} y={tall ? 1470 : 820} s={tall ? 1.6 : 1.5}><Person top={C.leaf} low={C.cream} hair="plait" look={1} eyes="wide" mouth="o" r={[[70, -210], [58, -262]]} l={[[-62, -206], [-50, -160]]} /></G>
          <G x={tall ? 330 : 760} y={tall ? 830 : 262} s={pop(bt, 0.7)}><Say w={150} h={130} tail={-1}><Words y={34} size={100} a="middle" c={C.red}>?</Words></Say></G>
        </>}
        {b === 0 ? <Title n={n} lines={["You’ve been", "making deposits", "for years."]} tallLines={["You’ve been", "making deposits", "for years."]} size={56} y={190} ty={190} ts={86} /> : <Title n={n} lines={["How much of it", "does a new", "patient see?"]} tallLines={["How much of it does", "a new patient see?"]} size={66} y={180} ty={210} ts={80} />}
        {b === 0 && <Note n={n} y={846} tallLines={["The places are from your own website.", "Please correct us."]} ty={1540}>From your own website. Please correct us.</Note>}
      </g>
    );
  },
};

// ---------- 4. three hours, and the same answer
const folk: Look[] = [{ top: C.leaf, low: C.cream, hair: "plait" }, { top: C.sun, low: C.blue, trim: C.white, wear: "shirt", hair: "short", skin: C.skin2 }, { top: C.red, low: C.sun, wear: "saree", hair: "greybun", glasses: true }, { top: C.blue, low: C.plum, wear: "tee", hair: "short", cheek: true, blush: false, skin: C.skin3 }, { top: C.plum2, low: C.cream, hair: "bob", trim: C.rose }];
const Board = ({ n }: { n: number }) => <g><Pen d="M-60 -92V-150M60 -92V-150" w={6} /><Ink d={box(-150, -92, 300, 176, 8, 0.8)} fill={C.ink} /><Words y={-42} size={28} a="middle" c={C.sun} font={HIND} w={700} ls={4}>TOKEN</Words><Words y={56} size={104} a="middle" c={C.red} font={TYPE} w={700}>{String(n)}</Words></g>;
const evening: Scene = {
  id: "tokens", bg: C.rose, steps: ["Token 11. Token 12. Token 13.", "How often do you say the same thing?"],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1430 : 800;
    const spots = tall ? [[210, 560], [680, 640], [200, 800], [700, 880], [190, 1040], [720, 1120]] : [[330, 330], [250, 560], [560, 440], [1050, 440], [1290, 330], [1370, 560]];
    const call = Math.min(4, Math.floor(clamp((t - 0.8) / 0.9, 0, 4)));
    return (
      <g><Fill c={b ? C.sun : C.rose} /><Floor y={g} c={b ? "#e39a22" : "#cf6a58"} />
        {b === 0 && <>
          <G x={tall ? 450 : 1330} y={tall ? 660 : 160} s={tall ? 1.35 : 1}><Board n={11 + call} /></G>
          {folk.map((p, i) => { const out = go(t, 0.2 + i * 0.15), x = tall ? 90 + i * 180 : 180 + i * 212, y = g + 24 + (tall && i % 2 ? 90 : 0), up = i === call; return <G key={i} x={x} y={y + (1 - out) * 80 - (up ? 14 : 0)} s={tall ? 1.02 : 1.16} o={out}><Person {...p} look={1} mouth={up ? "big" : "smile"} r={up ? [[66, -230], [70, -300]] : [[60, -206], [30, -172]]} /><G x={up ? 72 : 30} y={up ? -326 : -184} s={up ? 1.2 : 0.9} r={sway(t, 3, 3, i)}><Token n={11 + i} c={up ? C.paper : C.sun} /></G></G>; })}
          {!tall && <G x={1390} y={g + 24} s={1.16}><Doctor look={-1} l={[[-66, -214], [-92, -250 + sway(t, 1.4, 6)]]} /></G>}
        </>}
        {b === 1 && <>
          <G x={tall ? 450 : 800} y={tall ? 940 : 470}><Rosette t={t} c={C.red} o={0.45} s={1.5} /></G>
          <G x={tall ? 450 : 800} y={g + 30} s={tall ? 1.85 : 1.42}><Doctor eyes={bt > 3 ? "closed" : "open"} mouth="smile" l={[[-70, -196], [-60, -226]]} r={[[70, -196], [60, -226]]} /></G>
          {spots.map(([x, y], i) => <G key={i} x={x} y={y + sway(t, 4, 4, i)} s={pop(bt, 0.5 + i * 0.42)} r={(i % 3) * 2 - 2}><Say w={tall ? 350 : 330} h={104} tail={x < (tall ? 450 : 800) ? 1 : -1}><Words y={14} size={tall ? 39 : 37} a="middle">Sunscreen. Daily.</Words></Say></G>)}
        </>}
        {b === 0 ? <Title n={n} lines={["Token 11.", "Token 12. Token 13."]} tallLines={["Token 11.", "Token 12.", "Token 13."]} y={170} size={88} ty={190} ts={98} /> : <Title n={n} lines={["How often do you say the same thing?"]} tallLines={["How often do", "you say the", "same thing?"]} a="middle" x={800} y={140} size={72} ty={170} ts={90} />}
      </g>
    );
  },
};

// ---------- 5. after eight
const night: Scene = {
  id: "night", bg: C.plum, steps: ["At night, they ask the phone.", "Some advice is a fake note.", "You can tell. They can’t."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1440 : 800;
    const notes: [string[], number, number, number, string][] = tall ? [[["Toothpaste", "on pimples"], 470, 540, -6, C.mint], [["Lemon on", "dark spots"], 460, 800, 5, C.sun], [["Scrub it", "hard"], 520, 1040, -4, C.rose]] : [[["Toothpaste", "on pimples"], 1120, 190, -5, C.mint], [["Lemon on", "dark spots"], 1330, 400, 6, C.sun], [["Scrub it", "hard"], 1130, 610, -3, C.rose]];
    const k = b ? go(bt, 0, 0.9) : 0;
    return (
      <g><Fill c={C.plum} />
        <G x={tall ? 450 : 1100} y={tall ? 800 : 430}><Rosette t={t} c={C.rose} o={0.28} s={1.9} /></G>
        {b === 0 && <>
          <Floor y={g} c={C.ink} />
          <G x={tall ? 200 : 190} y={tall ? 1240 : 330} s={0.8}><Clock h={11.2} r={74} /></G>
          <G x={tall ? 330 : 420} y={g + 20}>
            <Ink d={box(-300, -120, 600, 130, 14, 1)} fill={C.wood} c={C.ink} /><Flat d={box(-316, -250, 60, 260, 12, 1)} fill={C.wood} /><Flat d={blob([[-270, -130], [-250, -190], [-120, -190], [-100, -130]], 0.6)} fill={C.white} />
            <G x={-150} y={-198} r={-14} s={1.25}><HeadIn /></G>
            <Ink d={blob([[-110, -118], [-90, -196], [40, -214], [220, -190], [296, -150], [300, -112]], 1)} fill={C.blue} /><Pen d="M-60 -190Q0 -150 -10 -118M80 -206Q130 -160 120 -116" c={C.ink} w={3} o={0.5} />
            <G x={-8} y={-268} r={16} s={0.36}><Phone><path d="M-117 -222H117V222H-117Z" fill={C.sky} /></Phone></G><Pen d="M-60 -170L-20 -214" c={C.ink} w={27} /><Pen d="M-60 -170L-20 -214" c={C.skin1} w={19} />
          </G>
        </>}
        {notes.map(([l, x, y, r, c], i) => { const p = b ? 1 : go(t, 0.8 + i * 0.7, 1), big = i === 0; if (b && !big) return <G key={i} x={x} y={y} o={1 - k}><FakeNote lines={l} r={r} s={tall ? 1.1 : 0.86} c={c} /></G>;
          const tx = tall ? 450 : 800, ty = tall ? 800 : 470, x0 = tall ? 330 : 420, y0 = tall ? 1190 : 560;
          return <G key={i} x={mix(mix(x0, x, p), tx, big ? k : 0)} y={mix(mix(y0, y + sway(t, 4, 7, i), p), ty, big ? k : 0)} s={Math.max(0.01, p)}><FakeNote lines={l} r={mix(r, tall ? 0 : -2, big ? k : 0)} s={mix(tall ? 1.1 : 0.86, tall ? 1.72 : 1.95, big ? k : 0)} c={c} quiet={b > 0} /></G>; })}
        {b >= 1 && <G x={tall ? 560 : 920} y={tall ? 906 : 594}><Stamp t={b === 1 ? bt : 900} at={1.1} lines={["NOT VALID"]} size={tall ? 62 : 74} r={-6} /></G>}
        {b === 2 && <>
          <G x={tall ? 160 : 240} y={tall ? 1560 : 880} s={tall ? 1.5 : 1.3} o={go(bt, 0.1)}><Doctor low={C.blue} look={1} r={[[78, -226], [112, -264]]} /></G><G x={tall ? 372 : 422} y={tall ? 1080 : 480} r={-20} s={go(bt, 0.3)}><Lens s={1.5} /></G>
          <G x={tall ? 740 : 1440} y={tall ? 1560 : 880} s={tall ? 1.5 : 1.3} o={go(bt, 0.5)}><Person top={C.leaf} low={C.cream} hair="plait" look={-1} eyes="wide" mouth="o" l={[[-62, -216], [-50, -262]]} /></G>
        </>}
        {b === 0 ? <Title n={n} c={C.cream} lines={["At night,", "they ask the phone."]} tallLines={["At night, they", "ask the phone."]} y={150} size={70} ts={90} ty={210} /> : b === 1 ? <Title n={n} c={C.cream} a="middle" x={800} lines={["Some advice is a fake note."]} tallLines={["Some advice", "is a fake note."]} y={150} size={80} ts={98} ty={240} /> : <Title n={n} c={C.cream} a="middle" x={800} lines={["You can tell. They can’t."]} tallLines={["You can tell.", "They can’t."]} y={150} size={80} ts={98} ty={240} />}
      </g>
    );
  },
};
import { Head } from "../kit/people";
const HeadIn = () => <Head hair="short" skin={C.skin1} eyes="wide" look={1} mouth="flat" />;

// ---------- 6. every post is a cheque
function Cheque({ t, blank, hand = 0, stamp }: { t: number; blank?: boolean; hand?: number; stamp?: number }) {
  return (
    <g>
      <Ink d={box(-560, -240, 1120, 480, 8, 1)} fill={C.paper} off={10} /><G x={0} y={10} s={0.9}><Rosette t={900} c={C.mint} o={0.6} /></G>
      <path d="M-552 -232H552V-172H-552Z" fill={C.blue} /><Words x={-520} y={-190} size={34} c={C.white} font={HIND} w={700} ls={2}>YOUR GOOD NAME</Words><Words x={520} y={-190} size={26} c={C.sky} a="end" font={TYPE} w={700}>No. 000001</Words>
      <Words x={-510} y={-112} size={29} font={HIND} w={500}>To</Words><Pen d="M-450 -104H300" w={3} /><Words x={-430} y={-116} size={36} font={HAND} w={700} c={C.blue}>everyone who reads it</Words>
      <Words x={-510} y={-30} size={29} font={HIND} w={500}>Words</Words>{[-22, 48].map((y) => <Pen key={y} d={`M${y < 0 ? -400 : -510} ${y}H300`} w={3} />)}
      <G x={440} y={-70}><Flat d={box(-90, -56, 180, 112, 4, 0.5)} fill={C.cream} /><G x={-50} y={0} s={0.75}><Rupee /></G><Words x={26} y={10} size={34} a="middle">Trust</Words></G>
      {!blank && <Words x={-380} y={-34} size={34} font={HAND} w={700} c={C.blue}>Sunscreen isn’t only for summer.</Words>}
      {blank && hand > 0 && <><path d={line([[-390, -40], [-340, -60], [-300, -34], [-250, -62], [-200, -36], [-140, -60], [-80, -34], [-20, -58], [40, -36], [110, -56], [180, -36], [260, -52]])} fill="none" stroke={C.red} strokeWidth={6} strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 * (1 - hand)} />
        <G x={mix(-390, 260, hand)} y={-52 + Math.sin(hand * 50) * 14}><path d="M0 0L36 -70" stroke={C.ink} strokeWidth={20} strokeLinecap="round" /><path d="M6 -12L36 -70" stroke={C.sun} strokeWidth={12} strokeLinecap="round" /><path d="M30 -74L230 -230" stroke={C.ink} strokeWidth={62} strokeLinecap="round" /><path d="M30 -74L230 -230" stroke={C.grey} strokeWidth={54} strokeLinecap="round" /><circle cx={34} cy={-70} r={34} fill={C.grey} stroke={C.ink} strokeWidth={4} /></G></>}
      <Pen d="M80 176H520" w={3.5} /><Words x={300} y={216} size={27} a="middle" font={HIND} w={700}>Dr. Shikha Shivhare</Words>
      <Words x={-510} y={206} size={24} font={TYPE} w={700} c={C.ink} o={0.6}>SIGNATURE NEEDED</Words>
      {stamp !== undefined && <G x={-60} y={110}><Stamp t={t} at={stamp} lines={["WAITING FOR THE DOCTOR"]} size={40} r={-5} /></G>}
    </g>
  );
}
const cheque: Scene = {
  id: "cheque", bg: C.mint, steps: ["Every post is a cheque in your name.", "Would you ever sign a blank one?", "So nothing goes out until you sign."],
  draw: (n) => {
    const { t, b, bt, tall } = n, s = tall ? 0.76 : 1.02;
    return (
      <g><Fill c={[C.mint, C.rose, C.sun][b]} />
        <G x={tall ? 450 : 800} y={tall ? 880 : 500} s={s * (b ? 1 : pop(t, 0.3, 0.8))} r={tall ? -4 : -1.5}><Cheque t={bt} blank={b === 1} hand={b === 1 ? smooth(bt, 1, 2.6) : 0} stamp={b === 2 ? 0.9 : undefined} />
          {b === 2 && <G x={mix(620, tall ? 340 : 420, go(bt, 0.3))} y={mix(60, 150, go(bt, 0.3)) + sway(t, 2.6, 6)}><path d="M-60 8L22 -110" stroke={C.ink} strokeWidth={24} strokeLinecap="round" /><path d="M-48 -8L22 -110" stroke={C.red} strokeWidth={15} strokeLinecap="round" /><path d="M20 -104L230 60" stroke={C.ink} strokeWidth={82} strokeLinecap="round" /><path d="M20 -104L230 60" stroke={C.white} strokeWidth={73} strokeLinecap="round" /><path d="M0 -116L50 -80" stroke={C.ink} strokeWidth={64} strokeLinecap="round" /><path d="M0 -116L46 -82" stroke={C.skin3} strokeWidth={55} strokeLinecap="round" /></G>}
        </G>
        {tall && b < 2 && <G x={450} y={1640} s={1.42}><Doctor eyes={b ? "wide" : "open"} mouth={b ? "o" : "smile"} l={[[-72, -214], [-66, -262]]} r={b ? [[72, -214], [66, -262]] : [[62, -204], [52, -150]]} /></G>}
        {b === 0 ? <Title n={n} a="middle" x={800} lines={["Every post is a cheque in your name."]} tallLines={["Every post is", "a cheque in", "your name."]} y={150} size={74} ty={230} ts={104} /> : b === 1 ? <Title n={n} a="middle" x={800} lines={["Would you ever sign a blank one?"]} tallLines={["Would you", "ever sign a", "blank one?"]} y={150} size={78} ty={230} ts={104} /> : <Title n={n} a="middle" x={800} lines={["So nothing goes out until you sign."]} tallLines={["So nothing", "goes out until", "you sign."]} y={150} size={76} ty={230} ts={104} />}
        {b === 2 && tall && <Words x={450} y={1330} size={44} a="middle" font={HIND} w={500} lh={1.3} o={go(bt, 1.4)}>{["You read it. You change it.", "Or you say no."]}</Words>}
        {b === 2 && !tall && <Words x={800} y={830} size={32} a="middle" font={HIND} w={500} o={go(bt, 1.4)}>You read it. You change it. Or you say no.</Words>}
      </g>
    );
  },
};

// ---------- 7. a long article, one small page
const SEG = Array.from({ length: 46 }, (_, i) => 70 + ((i * 53) % 90));
const long: Scene = {
  id: "article", bg: C.sky, steps: ["You already have good advice.", "One line becomes one small page."],
  draw: (n) => {
    const { t, b, bt, tall } = n, X = tall ? 330 : 1080, roll = b ? 1 : smooth(t, 0.4, 4.2), pull = b ? go(bt, 0.1, 1.1) : 0;
    const w = tall ? 460 : 420, top = tall ? 430 : -60, H = tall ? 1090 : 1040, y0 = mix(260, -520, roll);
    const px = tall ? 600 : 520, py = tall ? 1010 : 540;
    return (
      <g><Fill c={C.sky} />
        <clipPath id="scroll"><rect x={X - w / 2 - 20} y={top} width={w + 60} height={H} /></clipPath>
        <g clipPath="url(#scroll)"><Ink d={box(X - w / 2, top - 40, w, H + 80, 3, 1)} fill={C.paper} off={9} />
          <G y={y0 + top + 60}>{SEG.map((s, i) => <g key={i}>{[0, 1].map((k) => <path key={k} d={`M${X - w / 2 + 34} ${i * 44 + k * 18}h${(w - 68) * (k ? s / 160 : 0.98)}`} stroke={C.grey} strokeWidth={i % 9 === 0 && !k ? 14 : 7} strokeLinecap="round" />)}</g>)}
            <G x={X} y={24 * 44 + 6} o={go(t, 3.6)}><path d={box(-w / 2 + 16, -30, w - 32, 72, 4, 0.8)} fill={C.sun} /><Words x={0} y={-2} size={22} a="middle" font={HIND} w={700}>{["Myth: Sunscreen is", "only for summer."]}</Words></G></G></g>
        {b === 1 && <>
          <Pen d={line([[X - w / 2 + 10, tall ? 1010 : 480], [mix(X - w / 2, px, 0.4 * pull), tall ? 940 : 420], [mix(X - w / 2, px + 150, pull), py - 40]])} c={C.red} w={7} dash="2 18" />
          <G x={mix(X, px, pull)} y={mix(tall ? 1010 : 480, py, pull)} s={pop(bt, 0.15, 0.9)} r={-3}><Page i={0} t={t} s={tall ? 1.62 : 1.22} /></G>
        </>}
        {!tall && <rect x={-3000} y={-3000} width={8000} height={2940} fill={C.sky} />}{tall && <><rect x={-3000} y={-1000} width={8000} height={1430} fill={C.sky} /></>}
        {b === 0 ? <Title n={n} lines={["You already have", "good advice."]} tallLines={["You already have", "good advice."]} y={200} size={78} ty={230} ts={92} /> : <Title n={n} lines={["One line becomes", "one small page."]} tallLines={["One line becomes", "one small page."]} y={130} size={68} ty={230} ts={92} />}
        {b === 0 && !tall && <Words x={106} y={400} size={34} font={HIND} w={500} lh={1.35} o={go(t, 1.6)}>{["It’s on your own website,", "a long way down a long page."]}</Words>}
        <Note n={n} x={104} y={846} ty={1640} c={C.ink}>{tall ? "From your website’s article of 12 December 2026." : "From your website’s article of 12 December 2026."}</Note>
      </g>
    );
  },
};
export const partA = [cover, trust, passbook, evening, night, cheque, long];
export { Cheque };
