import { partA } from "./a";
import { partB } from "./b";
import { partC } from "./c";
import { real } from "./d";
import type { Scene } from "./types";
export const scenes: Scene[] = [
  partA.back, real, partA.wall, partA.two, partA.car, partA.parent,
  partB.turn, partB.tell, partB.own, partB.lab, partB.stuck,
  partB.best, partC.series, partC.look, partC.yes, partC.rules, partC.work, partC.month, partC.begin,
];
