import { blob, box, cut, line } from "./draw";
import { C, Cut, Pen } from "./paper";
import { Logo } from "./logo";

export const SaathLogo = ({ light, width = 128 }: { light?: boolean; width?: number }) => (
  <svg className="logo" viewBox="0 0 170 53" width={width} role="img" aria-label="Saath"><Logo light={light} w={170} /></svg>
);

/** The lamp from the presentations' first scene. The stylesheet decides when it is lit. */
const GLASS = blob([[-16, -22], [16, -22], [38, 20], [26, 54], [0, 64], [-26, 54], [-38, 20]]), CAP = box(-15, -52, 30, 34, 4);
export const Lamp = () => (
  <svg className="lamp" viewBox="-160 -300 320 520" aria-hidden="true">
    <defs><radialGradient id="glow"><stop offset="0" stopColor={C.glow} stopOpacity=".75" /><stop offset=".35" stopColor={C.lamp} stopOpacity=".26" /><stop offset="1" stopColor={C.lamp} stopOpacity="0" /></radialGradient></defs>
    <circle className="lit" cy={20} r={160} fill="url(#glow)" />
    <Pen d="M0 -900V-40" w={5} c="#04201f" /><Cut d={CAP} fill={C.ink} sh={2} />
    <path d={GLASS} fill="#7fa79d" /><path className="lit" d={GLASS} fill={C.lamp} />
    <Pen d="M-10 -16L-8 18L0 6L8 18L10 -16" c={C.ink} w={3.5} /><g className="lit"><Pen d="M-10 -16L-8 18L0 6L8 18L10 -16" c="#fff" w={3.5} /></g>
  </svg>
);

const hill = (y: number, h: number) => `M0 ${y}Q300 ${y - h} 700 ${y - h * 0.3}T1600 ${y - h * 0.6}V400H0Z`;
/** Paper hills. They always reach both edges of the screen. */
export const Hills = ({ colours }: { colours: [string, string, string] }) => (
  <svg className="hills" viewBox="0 0 1600 200" preserveAspectRatio="none" aria-hidden="true">
    <path d={hill(90, 80)} fill={colours[0]} /><path d={hill(130, 46)} fill={colours[1]} /><path d={hill(168, 26)} fill={colours[2]} />
  </svg>
);
export const Stars = () => (
  <svg className="stars" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {Array.from({ length: 44 }, (_, i) => <circle key={i} cx={(i * 397) % 1600} cy={(i * 211) % 620} r={1.6 + (i % 3) * 0.9} fill="#fff" fillOpacity={0.2 + (i % 4) * 0.12} />)}
  </svg>
);

const WALL = cut([[250, 640], [250, 400], [650, 400], [650, 330], [800, 250], [950, 330], [950, 400], [1350, 400], [1350, 640]], 8);
/** A building that is still a pencil drawing, for one whose presentation isn't made yet. */
export const Sketch = ({ clinic }: { clinic?: boolean }) => (
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1600" height="900" fill="#c9ddd3" />
    <g fill="none" stroke={C.mid} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 17">
      <path d={WALL} /><path d={line([[90, 646], [500, 640], [1100, 646], [1510, 640]])} /><path d="M750 640V520Q800 470 850 520V640" />
      {[310, 420, 530, 1010, 1120, 1230].map((x) => <path key={x} d={box(x, 470, 62, 84, 3, 2)} />)}
      {clinic && <path d={cut([[782, 296], [818, 296], [818, 324], [846, 324], [846, 360], [818, 360], [818, 388], [782, 388], [782, 360], [754, 360], [754, 324], [782, 324]], 3, 1)} />}
      <path d="M1420 640V520M1420 520Q1340 470 1420 390Q1500 470 1420 520" />
    </g>
    <g transform="translate(1086 300) rotate(38)"><Cut d={box(-20, -210, 40, 210, 5)} fill={C.lamp} /><Cut d={cut([[-20, 0], [20, 0], [0, 48]], 3)} fill="#f0d9b5" sh={3} /><path d={cut([[-7, 31], [7, 31], [0, 48]], 1)} fill={C.ink} /><path d={box(-20, -236, 40, 30, 5)} fill={C.red} /></g>
  </svg>
);
