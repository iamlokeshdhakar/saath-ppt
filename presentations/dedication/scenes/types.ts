import type { ReactNode } from "react";
/** t: seconds since the scene opened. b: which step of the scene. bt: seconds since that step. */
export type Now = { t: number; b: number; bt: number; tall: boolean };
export type Scene = { id: string; steps: string[]; bg: string; draw: (n: Now) => ReactNode };
