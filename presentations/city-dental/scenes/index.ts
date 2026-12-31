import { partA } from "./a";
import { partB } from "./b";
import { partC } from "./c";
import type { Scene } from "./types";
/** The story, in order: how a rumour travels, what it costs, the answer Dr. Sharma already gave, how Saath helps it walk, the rules, then how to begin. Take a line out to drop a scene. */
export const scenes: Scene[] = [...partA, ...partB, ...partC];
