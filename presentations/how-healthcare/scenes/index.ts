import type { Scene } from "../kit/types"; import { A } from "./a"; import { B } from "./b"; import { CC } from "./c"; import { D } from "./d";
/** No good doctor starts with the medicine: history, examination, manner, plan, consent, fixed days, follow-up. */
export const scenes: Scene[] = [A.first, A.same, A.worry, A.explain, A.story, A.history, A.exam, B.japan, B.walk, B.pick, B.sheet, B.tone, CC.plan, CC.rules, CC.ten, CC.visit, CC.never, CC.consent, D.days, D.follow, D.night, D.parts, D.weeks, D.begin];
