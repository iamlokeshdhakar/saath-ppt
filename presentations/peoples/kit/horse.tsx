import { C, G, Ink, Pen } from "./ink";
import { blob, cut, line } from "./draw";
import type { P } from "./draw";

// A bay horse with a white blaze, like the one in the school's gallery. Faces right, feet at 0,0, about 380 high.
const COAT = "#9a5631", DARK = "#2c1f22", LEG = "#5f3522";
const H = {
  body: blob([[118, -216], [70, -246], [10, -236], [-60, -238], [-116, -238], [-148, -206], [-146, -162], [-112, -132], [-50, -124], [20, -112], [80, -122], [124, -160]], 1),
  neck: cut([[46, -244], [92, -300], [132, -362], [176, -372], [196, -330], [178, -286], [150, -230], [134, -170], [86, -150]], 24, 1),
  head: blob([[146, -372], [172, -386], [198, -368], [226, -326], [252, -290], [256, -266], [238, -254], [216, -262], [194, -290], [164, -300], [146, -330]], 0.8, 0.9),
  blaze: blob([[196, -362], [207, -352], [232, -310], [244, -290], [234, -292], [210, -330]], 0.4),
  muzzle: blob([[238, -294], [256, -288], [258, -266], [240, -253], [222, -262], [226, -282]], 0.5),
  ear: cut([[158, -376], [160, -416], [180, -382]], 4, 0.5), ear2: cut([[174, -380], [186, -414], [196, -374]], 4, 0.5),
  mane: blob([[164, -388], [142, -384], [112, -352], [84, -308], [52, -262], [40, -240], [64, -236], [96, -274], [120, -312], [142, -344], [160, -360]], 1.6),
  lock: blob([[160, -388], [184, -388], [196, -360], [184, -366], [170, -372]], 0.8),
  cloth: cut([[-40, -242], [54, -244], [60, -168], [-46, -166]], 8), saddle: blob([[-28, -244], [-20, -262], [8, -254], [34, -268], [46, -256], [44, -238], [14, -224], [6, -196], [-16, -198], [-22, -224]], 0.8),
  tail: blob([[-140, -226], [-166, -216], [-186, -170], [-190, -110], [-178, -66], [-160, -92], [-158, -140], [-150, -180]], 1.4),
};
const Leg = ({ pts, far, sock }: { pts: P[]; far?: boolean; sock?: boolean }) => {
  const [a, b, c] = pts, col = far ? "#7a4327" : COAT;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${a}L${b}`} stroke={C.ink} strokeWidth={36} /><path d={`M${b}L${c}`} stroke={C.ink} strokeWidth={23} />
      <path d={`M${a}L${b}`} stroke={col} strokeWidth={30} /><path d={`M${b}L${c}`} stroke={sock ? C.white : LEG} strokeWidth={17} />
      <path d={cut([[c[0] - 10, c[1] - 2], [c[0] + 10, c[1] - 2], [c[0] + 17, c[1] + 15], [c[0] - 13, c[1] + 15]], 3, 0.4)} fill={DARK} stroke={C.ink} strokeWidth={2.4} />
    </g>
  );
};
/** nod: how far the head comes down, 0 to 1. step: walking, in turns. tail: sideways swing. */
export function Horse({ nod = 0, step, tail = 0, tack = true, children, shut }: { nod?: number; step?: number; tail?: number; tack?: boolean; children?: React.ReactNode; shut?: boolean }) {
  const w = (o: number) => (step === undefined ? 0 : Math.sin((step + o) * Math.PI * 2)), lift = (o: number) => (step === undefined ? 0 : Math.max(0, Math.cos((step + o) * Math.PI * 2)) * 16);
  const front = (x: number, o: number): P[] => [[x, -150], [x + 2 + w(o) * 14, -84 - lift(o) * 0.6], [x + w(o) * 32, -16 - lift(o)]];
  const hind = (x: number, o: number): P[] => [[x, -168], [x - 24 + w(o) * 14, -92 - lift(o) * 0.6], [x - 14 + w(o) * 32, -16 - lift(o)]];
  return (
    <g>
      <G x={-144} y={-222} r={tail}><G x={144} y={222}><Ink d={H.tail} fill={DARK} /></G></G>
      <Leg pts={front(72, 0.5)} far /><Leg pts={hind(-82, 0)} far />
      <Ink d={H.body} fill={COAT} />
      <Leg pts={front(100, 0)} sock /><Leg pts={hind(-114, 0.5)} />
      <path d={blob([[-132, -206], [-104, -220], [-80, -190], [-92, -152], [-124, -150], [-138, -176]], 0.5)} fill={COAT} /><path d={blob([[84, -196], [112, -196], [120, -160], [104, -136], [82, -150]], 0.5)} fill={COAT} />
      <Pen d="M-60 -136Q-20 -124 30 -122M-126 -214Q-104 -224 -92 -206M66 -138Q72 -160 66 -180" w={2.4} o={0.55} />
      <G x={92} y={-206} r={nod * 62}><G x={-92} y={206}>
        <Ink d={H.neck} fill={COAT} /><path d={blob([[60, -230], [96, -262], [142, -204], [124, -176], [84, -160]], 0.4)} fill={COAT} /><Pen d="M137 -178Q138 -156 122 -140" />
        <Ink d={H.ear2} fill="#7a4327" />
        <G x={168} y={-348} r={nod * -26}><G x={-168} y={348}>
          <Ink d={H.head} fill={COAT} /><path d={H.blaze} fill={C.white} /><Ink d={H.muzzle} fill={LEG} w={0} /><Pen d={line([[222, -262], [238, -253], [256, -266], [256, -290]])} />
          <circle cx={247} cy={-280} r={3.6} fill={C.ink} /><Pen d="M232 -262q8 -2 14 -8" w={2.4} />
          {shut ? <Pen d="M186 -338q8 6 15 0" w={3.4} /> : <><circle cx={193} cy={-338} r={6.5} fill={C.ink} /><circle cx={195.5} cy={-340.5} r={2} fill={C.white} /></>}
          <Ink d={H.ear} fill={COAT} /><Ink d={H.lock} fill={DARK} w={2} />
          {tack && <><Pen d="M170 -376L176 -300M220 -330L204 -274M176 -318L212 -302M203 -362Q190 -372 176 -376" c={C.blue} w={6} /><circle cx={210} cy={-300} r={5} fill={C.gold} stroke={C.ink} strokeWidth={2} /></>}
        </G></G>
        <Ink d={H.mane} fill={DARK} />
      </G></G>
      {tack && <><Ink d={H.cloth} fill={C.letter} /><Pen d="M-34 -174L52 -176" c={C.white} w={5} /><Ink d={H.saddle} fill={C.brownD} /><Pen d="M2 -198L4 -118" w={7} c={C.brownD} /></>}
      {children}
    </g>
  );
}
