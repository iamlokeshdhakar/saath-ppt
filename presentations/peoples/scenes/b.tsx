import { C, G, HAND, Ink, Pen, TYPE, Words } from "../kit/ink";
import { Child, Grown, Head } from "../kit/folk";
import { Horse } from "../kit/horse";
import { Back, Ball, Carrot, Envelope, Handset, Mark, Moon, Phone, Plate, Postbox, Say, School, Scribble, Thump, Tree, blend } from "../kit/things";
import { Post } from "../kit/stamps";
import type { Pic } from "../kit/stamps";
import { blob, box, clamp, cut, disc, go, line, mix, perf, pop, smooth, sway } from "../kit/draw";
import type { P } from "../kit/draw";
import { coachLook, Fill, Land, Note, Stars, Title, mum, son, still } from "./a";
import type { Now, Scene } from "./types";

// ---------- 6. what a post is
const Door = ({ open }: { open: number }) => <g><Ink d={box(-150, -520, 300, 520, 6, 2)} fill="#e9b892" /><Ink d={box(-110, -470, 220, 470, 4, 1)} fill="#8a4c63" /><G x={-110} sx={mix(1, 0.24, open)}><Ink d={box(0, -470, 220, 470, 4, 1)} fill={C.leaf} /><Pen d="M34 -430H186V-260H34ZM34 -220H186V-40H34Z" w={2.6} o={0.6} /><circle cx={194} cy={-230} r={8} fill={C.gold} stroke={C.ink} strokeWidth={2} /></G></g>;
const post: Scene = {
  id: "post", bg: "#f1c9a5", steps: ["Why is it called a post?", "Because it should reach someone’s door."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1440 : 780, bx = tall ? 230 : 420, dx = tall ? 670 : 1220, s = tall ? 0.94 : 1.06;
    const slip = b ? smooth(bt, 0.1, 0.8) : 0, fly = b ? smooth(bt, 1, 1.5) : 0, land = b ? go(bt, 2.4, 0.4) : 0;
    const ph: P = tall ? [590, 700] : [960, 480], slot: P = [bx, g - 340 * s];
    const from = slot, to: P = tall ? [dx + 14, g - 172] : [dx + 16, g - 196];
    return (
      <g>
        <Fill c="#f1c9a5" /><Land y={g - 20} c="#d9a274" />
        {b === 0 && <G x={ph[0] + (tall ? -60 : 0)} y={ph[1]} r={4 + sway(t, 5, 1)} s={(tall ? 1.02 : 0.84) * pop(t, 0.5)}>
          <Phone id="pp" w={330} h={620} bg={C.white}><rect x={-165} y={-190} width={330} height={300} fill={C.gold} /><circle cx={-60} cy={-60} r={46} fill={C.red} /><circle cx={70} cy={-100} r={30} fill={C.polo} /><Words x={0} y={50} size={30} a="middle">{["Admission", "Open"]}</Words><circle cx={-120} cy={-232} r={22} fill={C.letter} /><Scribble rows={2} w={250} k={1} o={0} /><G x={-140} y={160}><Scribble rows={3} w={260} /></G><path d="M-128 128c-12 -14 -30 4 0 24c30 -20 12 -38 0 -24z" fill={C.red} /></Phone></G>}
        <G x={dx} y={g} s={s}><G o={b ? go(bt, 0.2) : 0}><Door open={land} />{land > 0 && <G x={26} y={-4} s={1.06} o={land}><Grown {...mum} look={-0.7} mouth="big" r={[[56, -196], [16, -206]]} l={[[-58, -198], [-70, -206]]} /></G>}</G></G>
        <G x={bx} y={g} s={s}><Postbox mouth={b ? 1 - slip * 0.6 : 0.5 + sway(t, 2, 0.4)} /></G>
        {b > 0 && slip < 1 && <G x={mix(ph[0], slot[0], slip)} y={mix(ph[1], slot[1], slip) - Math.sin(slip * Math.PI) * 120} r={mix(4, 90, slip)} s={mix(0.7, 0.12, slip)}><Phone id="pq" w={330} h={620} bg={C.gold} /></G>}
        {b > 0 && fly > 0 && <G x={mix(from[0], to[0], fly)} y={mix(from[1], to[1], fly) - Math.sin(fly * Math.PI) * (tall ? 260 : 170)} r={mix(-30, 6, fly) + sway(t, 0.7, 5) * (1 - land)} s={mix(0.3, tall ? 0.33 : 0.37, fly)}><Envelope id="pe" /><G x={170} y={-60} s={0.42}><Post p="feed" id="pes" /></G><Words x={-200} y={20} size={56} font={HAND} c={C.blue}>To: Maa</Words></G>}
        {b > 0 && fly > 0 && fly < 1 && <Pen d={line(Array.from({ length: 9 }, (_, i): P => { const q = fly * (i / 8); return [mix(from[0], to[0], q), mix(from[1], to[1], q) - Math.sin(q * Math.PI) * (tall ? 260 : 170)]; }))} dash="4 16" c={C.white} w={5} />}
        {b === 0 ? <Title n={n} lines={["Why is it called a post?"]} tall={["Why is it", "called a post?"]} a="middle" x={800} y={140} size={76} ts={90} /> : <Title n={n} lines={["Because it should reach someone’s door."]} tall={["Because it should", "reach someone’s door."]} a="middle" x={800} y={140} size={68} ts={72} />}
      </g>
    );
  },
};

// ---------- 7. one stamp
const Odd = ({ i }: { i: number }) => [
  <g key={0}><Ink d={disc(0, 0, 70)} fill="#e85fa0" /><Words x={0} y={12} size={34} a="middle" c={C.white}>WOW!</Words></g>,
  <g key={1}><Ink d={box(-60, -70, 120, 140, 3, 1)} fill="#7be0c3" /><path d={blob([[0, 40], [-44, 0], [-34, -36], [0, -18], [34, -36], [44, 0]])} fill="#7a4fd0" /></g>,
  <g key={2}><Ink d={cut([[0, -80], [22, -24], [80, -20], [34, 16], [50, 74], [0, 40], [-50, 74], [-34, 16], [-80, -20], [-22, -24]], 3, 1)} fill={C.gold} /></g>,
  <g key={3}><Ink d={box(-76, -48, 152, 96, 20, 1)} fill={C.ink} /><Words x={0} y={10} size={26} font={TYPE} a="middle" c="#7be0c3">NEW NEW</Words></g>,
][i];
const PICS: Pic[] = ["feed", "dinner", "night", "ball"];
const stamp: Scene = {
  id: "stamp", bg: "#7fa9c9", steps: ["Four letters came. Who sent them?", "Same stamp. Now she knows before she opens it."],
  draw: (n) => {
    const { t, b, bt, tall } = n;
    const at: P[] = tall ? [[260, 640], [640, 800], [260, 1080], [640, 1240]] : [[290, 420], [630, 540], [970, 420], [1310, 540]];
    const fills = ["#fff3f8", "#fffbd6", "#e8e2ff", "#eef7ee"];
    return (
      <g>
        <Fill c="#7fa9c9" /><rect x={-3000} y={tall ? 1450 : 770} width={8000} height={3000} fill="#6793b5" />
        {at.map(([x, y], i) => { const k = pop(t, 0.2 + i * 0.22), sw = b ? pop(bt, 0.3 + i * 0.3, 0.55) : 0; return (
          <G key={i} x={x} y={y + (1 - k) * -700} r={[-5, 4, -3, 5][i] * (b ? 0.5 : 1)} s={tall ? 0.84 : 0.77}>
            <path d={box(-250, -160, 500, 320, 10, 2)} fill={C.ink} opacity={0.2} transform="translate(8 11)" />
            {b === 0 ? <g><Ink d={box(-250, -160, 500, 320, 10, 2)} fill={fills[i]} /><G x={-206} y={40}><Scribble rows={3} w={250} /></G><G x={150} y={-50} r={[8, -6, 12, -9][i]}><Odd i={i} /></G></g>
              : <g><Envelope id={"st" + i} /><G x={-206} y={30}><Scribble rows={3} w={210} /></G><G x={116} y={-14} s={0.86 * sw}><Post p={PICS[i]} id={"stp" + i} t={t} /></G><G x={-60} y={-70} s={0.9}><Thump k={go(bt, 0.8 + i * 0.3, 0.2)} r={-12}><Mark time={["6:00 AM", "8:00 PM", "10:00 PM", "4:00 PM"][i]} waves={false} /></Thump></G></g>}
          </G>); })}
        {b === 0 ? <><Title n={n} lines={["Four letters came. Who sent them?"]} tall={["Four letters came.", "Who sent them?"]} a="middle" x={800} y={140} size={70} ts={84} /><Note n={n} a="middle" x={800}>Drawn by us as examples. They are not your posts.</Note></>
          : <><Title n={n} lines={["Same stamp. Now she knows before she opens it."]} tall={["Same stamp. She knows", "before she opens it."]} a="middle" x={800} y={140} size={60} ts={68} /><Note n={n} a="middle" x={800}>Sample stamps by Saath. We would use your real crest.</Note></>}
      </g>
    );
  },
};

// ---------- 8. a day
const skies = ["#f8c98b", "#a9d7ea", C.night];
const day: Scene = {
  id: "day", bg: "#f8c98b", steps: ["6 AM. The horse eats first.", "4 PM. Missed. One more try.", "8 PM. Second helping."],
  draw: (n) => {
    const { t, b, bt, tall } = n, k = b ? smooth(bt, 0, 0.9) : 1, sky = b ? blend(skies[b - 1], skies[b], k) : skies[0], g = tall ? 1190 : 700;
    const ang = (b === 0 ? mix(-0.95, -0.72, go(t, 0, 1.2)) : b === 1 ? mix(-0.72, 0.35, k) : mix(0.35, 1.25, k)) * (Math.PI / 2), cx = tall ? 450 : 800, rx = tall ? 380 : 700, ry = tall ? 520 : 470;
    const sun: P = [cx + Math.sin(ang) * rx, g + 20 - Math.cos(ang) * ry];
    const inX = b ? (1 - k) * 700 : 0;
    const album: Pic[] = ["feed", "ball", "dinner"];
    return (
      <g>
        <Fill c={sky} />{b === 2 && <Stars t={t} max={tall ? 1000 : 560} o={k} />}
        <circle cx={sun[0]} cy={sun[1]} r={tall ? 66 : 62} fill={b === 0 ? C.white : C.gold} opacity={b === 0 ? 0.85 : 1} stroke={C.ink} strokeWidth={3} />
        {b === 2 && <G x={tall ? 720 : 1330} y={tall ? 470 : 190} o={k}><Moon s={1.1} /></G>}
        <Land y={g} c={blend(blend(C.grass, "#a9c97b", b ? 1 : 0), "#2f3b63", b === 2 ? k : 0)} w={30} />
        <G x={inX}>
          {b === 0 && <><G x={tall ? 90 : 220} y={g + 4} s={tall ? 1 : 1}><Tree /></G><G x={tall ? 300 : 620} y={g + (tall ? 180 : 110)} s={tall ? 1.25 : 1.22}><Horse tack={false} nod={(still(t) ? 0.42 : 0.42 * smooth(t, 0.6, 1)) + sway(t, 0.9, 0.025)} tail={sway(t, 2, 9)} /></G>
            <G x={tall ? 700 : 1010} y={g + (tall ? 190 : 120)} s={tall ? 1.45 : 1.4}><Child hair="plaits" skin={C.skin3} look={-1} mouth={t > 1.8 ? "big" : "smile"} l={[[-52, -140], [-88, -146]]} /></G><G x={tall ? 560 : 872} y={g + (tall ? -30 : -92)} r={180}><Carrot s={1.05} /></G></>}
          {b === 1 && <><G x={tall ? 560 : 1120} y={g + 20} s={tall ? 1.05 : 1.15}><Pen d="M-200 0V-230H200V0" w={11} /><Pen d="M-200 0V-230H200V0" c={C.white} w={6} />{Array.from({ length: 9 }, (_, i) => <Pen key={i} d={`M${-160 + i * 40} -226V0`} c={C.white} w={2.4} />)}{[1, 2, 3, 4].map((i) => <Pen key={i} d={`M-196 ${-226 + i * 46}H196`} c={C.white} w={2.4} />)}</G>
            <G x={tall ? 640 : 1170} y={g + 40} s={1.05}><Child skin={C.skin3} mouth="big" l={[[-52, -170], [-60, -214 + sway(t, 1.4, 8)]]} r={[[52, -170], [60, -214 + sway(t, 1.4, 8, 1)]]} /></G>
            <G x={tall ? 220 : 520} y={g + (tall ? 200 : 130)} s={tall ? 1.45 : 1.42}><Child {...son} walk={0.9 + sway(t, 1.8, 0.2)} look={1} mouth="big" l={[[-52, -156], [-72, -186]]} r={[[50, -150], [74, -140]]} /></G>
            <G x={still(t) ? (tall ? 420 : 800) : mix(tall ? 330 : 640, tall ? 850 : 1430, (bt * 0.42) % 1)} y={(still(t) ? g + 90 : g + 150 - Math.sin(((bt * 0.42) % 1) * Math.PI) * 430)}><Ball r={still(t) ? 20 : bt * 400} s={1.25} /></G></>}
          {b === 2 && <><G x={tall ? 200 : 400} y={g + (tall ? 170 : 110)} s={tall ? 1.32 : 1.3}><Grown wear="apron" top={C.red} low={C.ink} hat="chef" hair="short" tash look={1} r={[[68, -196], [118, -178 + sway(t, 1.6, 8)]]} /></G>
            {(tall ? [[520, C.skin2], [760, C.skin3]] : [[760, C.skin2], [990, C.skin3], [1220, C.skin1]]).map(([x, c], i) => <G key={i} x={x as number} y={g + (tall ? 130 : 80)} s={tall ? 1.42 : 1.38}><Child skin={c as string} hair={i === 1 ? "plaits" : "crop"} look={i === 0 ? -0.8 : -0.5} mouth={i === 0 ? "big" : "smile"} eyes={i === 0 ? "closed" : "open"} r={i === 0 ? [[46, -132], [30, -110]] : undefined} /></G>)}
            <Ink d={box(tall ? 330 : 580, g + (tall ? 0 : -30), tall ? 900 : 1500, 40, 6, 2)} fill={C.brown} /><Ink d={box(tall ? 350 : 604, g + (tall ? 40 : 10), tall ? 900 : 1500, 500, 6, 2)} fill={C.brownD} />
            {(tall ? [520, 760] : [760, 990, 1220]).map((x) => <G key={x} x={x} y={g + (tall ? 0 : -30)} s={0.95}><Plate /></G>)}</>}
        </G>
        {/* each moment becomes a stamp */}
        {album.slice(0, b + 1).map((p, i) => { const nw = i === b, q = nw ? pop(bt, 2, 0.6) : 1; return <G key={p} x={tall ? 180 + i * 270 : 1452 - (2 - i) * 0} y={tall ? 1536 : 200 + i * 235} r={[-4, 3, -3][i]} s={(tall ? 0.58 : 0.58) * q}><Post p={p} id={"dy" + i} t={t} /></G>; })}
        {b === 0 && <Title n={n} lines={["6 AM.", "The horse", "eats first."]} tall={["6 AM. The horse", "eats first."]} y={130} size={74} ts={84} />}
        {b === 1 && <Title n={n} lines={["4 PM. Missed. One more try."]} tall={["4 PM. Missed.", "One more try."]} y={130} size={68} ts={88} />}
        {b === 2 && <Title n={n} lines={["8 PM. Second helping."]} tall={["8 PM.", "Second helping."]} y={130} size={72} ts={88} c={C.paper} />}
        <Note n={n} c={b === 2 ? C.paper : C.ink} y={878} ty={1682}>Sample moments and times. The real ones are yours.</Note>
      </g>
    );
  },
};

// ---------- 9. the horse
const Fence = () => <g>{[-120, 0, 120].map((x) => <Ink key={x} d={box(x - 9, -150, 18, 150, 3, 0.8)} fill={C.brown} w={2.6} />)}<Ink d={box(-150, -128, 300, 16, 3, 1)} fill={C.brown} w={2.6} /><Ink d={box(-150, -76, 300, 16, 3, 1)} fill={C.brown} w={2.6} /></g>;
const horse: Scene = {
  id: "horse", bg: "#cfe3c0", steps: ["“Don’t be scared.” He still is.", "“Today, just say hello.”", "Small steps. Then one day, he rides."],
  draw: (n) => {
    const { t, b, bt, tall } = n, g = tall ? 1230 : 730;
    const hx = tall ? 330 : 560, near = b === 1 ? smooth(bt, 0.8, 1.6) : 0, kx = tall ? mix(760, 660, near) : mix(1240, 990, near);
    const steps: Pic[] = ["look", "carrot", "touch", "ride"];
    const rx = still(t) ? (tall ? 430 : 830) : (tall ? 430 : 830) + sway(t, 9, tall ? 60 : 190);
    return (
      <g>
        <Fill c="#cfe3c0" /><Land y={g - 60} c={C.grass} w={24} />
        {(tall ? [90, 820] : [90, 1500]).map((x) => <G key={x} x={x} y={g - 50} s={1.15}><Tree /></G>)}
        {b < 2 && <>
          <G x={hx} y={g + (tall ? 170 : 90)} s={tall ? 1.4 : 1.55}><Horse nod={b ? mix(0.05, 0.36, smooth(bt, 1.8, 0.9)) + sway(t, 2.6, 0.03) : 0.02 + sway(t, 3, 0.05)} tail={sway(t, 2, 9)} /></G>
          {b === 0 && <G x={tall ? 690 : 1200} y={g + (tall ? 200 : 100)} s={tall ? 1.3 : 1.35}><Fence /></G>}
          <G x={tall ? (b ? 830 : 810) : 1440} y={g + (tall ? 230 : 110)} s={tall ? 1.18 : 1.24}><Grown {...coachLook} look={-1} mouth={b ? "smile" : "big"} l={b ? [[-60, -196], [-84, -160]] : [[-62, -212], [-92, -250 + sway(t, 1, 6)]]} /></G>
          <G x={kx + (b ? 0 : sway(t, 0.16, 2))} y={g + (tall ? 210 : 104)} s={tall ? 1.25 : 1.35}>{b === 0 ? <Child {...son} look={-0.8} eyes="wide" mouth="o" tilt={4} l={[[-40, -122], [-16, -100]]} r={[[42, -122], [18, -98]]} /> : <Child {...son} look={-1} eyes={near > 0.9 ? "closed" : "open"} mouth={near > 0.9 ? "big" : "flat"} walk={near > 0 && near < 1 ? Math.sin(bt * 7) * 0.7 : 0} l={[[-54, -142], [-92, -152]]} />}</G>
          {b === 0 && <G x={tall ? 640 : 1210} y={tall ? 600 : 290} s={pop(bt, 0.6)}><Say w={400} h={104} tail="right"><Words x={0} y={15} size={42} font={HAND} a="middle">“Don’t be scared!”</Words></Say></G>}
          {b === 1 && <><G x={kx - (tall ? 122 : 134)} y={g + (tall ? 18 : -102)} r={180} o={go(bt, 0.4)}><Carrot s={1.1} /></G><G x={tall ? 640 : 1230} y={tall ? 600 : 290} s={pop(bt, 0.4)}><Say w={tall ? 400 : 420} h={150} tail="right" fill={C.white}><Words x={0} y={-10} size={40} font={HAND} a="middle">{["“Today, just say", "hello to him.”"]}</Words></Say></G></>}
        </>}
        {b === 2 && <>
          <G x={rx} y={g + (tall ? 40 : 124)} s={tall ? 1.05 : 0.98}><Horse step={still(t) ? 0.1 : (bt * 0.9) % 1} tail={sway(t, 1.4, 10)}><G y={-206}><G s={0.98}><Child {...son} hat="helmet" sit look={1} mouth="big" r={[[44, -120], [72, -104]]} l={[[-30, -118], [48, -98]]} /></G><Pen d="M4 -78Q32 -36 16 14" w={31} /><Pen d="M4 -78Q32 -36 16 14" w={23} c={C.khaki} /><path d={disc(24, 20, 20, 10, 7)} fill={C.ink} /></G></Horse></G>
          <G x={rx + (tall ? 330 : 380)} y={g + (tall ? 50 : 132)} s={tall ? 0.9 : 0.88}><Grown {...coachLook} look={-0.6} walk={still(t) ? 0.5 : Math.sin(bt * 5.6) * 0.7} l={[[-62, -200], [-96, -176]]} /></G>
          {steps.map((p, i) => <G key={p} x={tall ? 130 + i * 213 : 262 + i * 358} y={tall ? 1490 : 300} r={[-3, 2, -2, 3][i]} s={(tall ? 0.62 : 0.7) * pop(bt, 0.5 + i * 0.5, 0.55)}><Post p={p} id={"hs" + i} t={t} /></G>)}
        </>}
        {b === 0 && <Title n={n} lines={["“Don’t be scared.” He still is."]} tall={["“Don’t be scared.”", "He still is."]} y={130} ts={82} />}
        {b === 1 && <Title n={n} lines={["One small step he can do."]} tall={["One small step", "he can do."]} y={130} ts={88} />}
        {b === 2 && <Title n={n} lines={["Small steps. Then one day, he rides."]} tall={["Small steps. Then", "one day, he rides."]} y={106} size={62} ts={80} />}
        <Note n={n} y={884} ty={1674}>A sample. Your riding teacher confirms it.</Note>
      </g>
    );
  },
};
export const partB: Scene[] = [post, stamp, day, horse];
void Back; void Handset; void School; void Head; void perf; void clamp;
export type { Now };
