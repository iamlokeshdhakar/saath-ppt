import { partA } from "./a";
import { partB } from "./b";
import { partC } from "./c";
import type { Scene } from "./types";
/** The story, in order: their child's test, what it says about the page, how children learn, then their page, their years, the rules and how to begin. */
export const scenes: Scene[] = [
  partA.open, partA.film, partA.watched, partA.same, partA.gate, partA.join, partA.wonder,
  partB.guess, partB.atonce, partB.back, partB.pedal, partB.wires,
  partC.page, partC.thirty, partC.honest, partC.cover, partC.how, partC.month, partC.begin,
];
