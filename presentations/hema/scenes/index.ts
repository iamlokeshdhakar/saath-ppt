import { partA } from "./a";
import { partB } from "./b";
import { partC } from "./c";
import { partD } from "./d";
import type { Scene } from "./types";

/**
 * Screenshots of HEMA School's own posts for the "cover the name" scene.
 * Put up to four square pictures in public/theirs and name them here, like "theirs/1.jpg".
 * Choose posts that show no child's face. While this list is empty, the scene shows a blank page.
 */
export const theirPosts: string[] = [];
/** The story, in order: the problem, their story, the easy questions, the deeper ones, then how we work and how to begin. */
export const scenes: Scene[] = [
  ...partA(theirPosts),
  partB.emblem, partB.ask, partB.film, partD.loved,
  partC.wonder, partC.door, partC.dont, partC.series, partD.grow, partC.festival,
  partB.timetable, partD.gate, partB.sign, partB.page,
  partC.offer, partB.begin,
];
