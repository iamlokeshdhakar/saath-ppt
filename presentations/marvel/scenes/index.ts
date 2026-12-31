import { partA } from "./a";
import { partB } from "./b";
import { partC } from "./c";
import { partD } from "./d";
import type { Scene } from "./types";

/** The story: two needles, her night, what they already made, how we join it, the rules, and how to begin. */
export const scenes: Scene[] = [...partA, ...partB, ...partC, partD.pattern, partD.month, partD.knot, partD.page, partD.home, partD.begin];
