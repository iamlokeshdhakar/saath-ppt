import { partA } from "./a";
import { partB } from "./b";
import { partC } from "./c";
import type { Scene } from "./types";

/** The story: what a parent feels, what only this school has, what parents wonder, how we would answer, and how to begin. */
export const scenes: Scene[] = [
  partA.label, partA.depart, partA.quiet, partA.zoom, partA.blazer, partA.nest,
  partB.patches, partB.bedtime, partB.gate, partB.note, partB.ask, partB.virtues,
  partC.sunday, partC.pune, partC.care, partC.hands, partC.callover, partC.begin,
];
