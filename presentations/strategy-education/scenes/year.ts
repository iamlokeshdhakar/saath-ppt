import type { K } from "../kit/mandi";
/** The year, April first. One question a month, on the slate; then four topics. k: which bowl of the thali. */
export type Month = { q: string[]; posts: [K, string][] };
export const YEAR: Month[] = [
  { q: ["Will he find", "a friend?"], posts: [["h", "“I got lost too”: a senior’s note"], ["a", "Fees, books and bus, on one page"], ["c", "Week one, told by their work"], ["d", "Class 11: what to ask us"]] },
  { q: ["How much phone", "in the holidays?"], posts: [["h", "Sums at the sabzi shop"], ["h", "All phones sleep in the kitchen"], ["a", "Which stream? Three things to ask"], ["c", "Our teachers’ holiday reading"]] },
  { q: ["Will she cry", "at the gate?"], posts: [["a", "The first morning, minute by minute"], ["h", "Her shoe. Her hands."], ["c", "Meet the didi at the door"], ["b", "Reading Day, 19 June"]] },
  { q: ["Should I sit with", "him for homework?"], posts: [["h", "Sit near. Don’t do it."], ["h", "Fingers aren’t cheating"], ["c", "Class 3 measures the rain"], ["a", "The bus on a day of heavy rain"]] },
  { q: ["Does she speak", "up in class?"], posts: [["c", "One question a child asked today"], ["h", "Rakhi: never “look at your sister”"], ["b", "15 August, in children’s words"], ["a", "Whom to call, and when"]] },
  { q: ["How do you", "teach this?"], posts: [["b", "Teachers’ Day: a lesson, not a cake"], ["c", "One sum, taught three ways"], ["h", "Hindi at home helps English"], ["a", "How the half-yearly works"]] },
  { q: ["Do festivals", "teach anything?"], posts: [["c", "The maths inside a rangoli"], ["h", "Papers home: “What was hard?”"], ["b", "Dussehra 9, Diwali 29"], ["d", "Visit days for next year"]] },
  { q: ["When do", "the forms open?"], posts: [["d", "Form day: dates, papers, fees"], ["a", "What happens when you visit us"], ["b", "Children’s Day, run by children"], ["h", "One real job at home"]] },
  { q: ["What did the", "stage teach her?"], posts: [["c", "Behind the curtain, before the day"], ["h", "Mix the sums"], ["b", "Maths Day, 22 December"], ["d", "After the list: what happens next"]] },
  { q: ["How do I help", "before exams?"], posts: [["h", "Don’t borrow hours from sleep"], ["h", "A little today, a little Thursday"], ["d", "Which classes still have seats"], ["b", "Kites, sun and tired eyes"]] },
  { q: ["She’s nervous.", "What do I say?"], posts: [["a", "Exam morning: a very short list"], ["c", "Seniors write to juniors"], ["h", "“Your body is getting ready”"], ["d", "Come and see a normal Tuesday"]] },
  { q: ["What do I say", "about the marks?"], posts: [["h", "Tea first. Then the report card."], ["a", "Books and uniform: the full list"], ["c", "The whole year in one notebook"], ["d", "New parents ask: ten answers"]] },
];
/** Days that are fixed or announced, 2027. */
export const DAYS: string[][] = [["1 April: CBSE session begins", "Mid-April: Class 10 results (expected)"], ["Holidays from about 1 May (expected)", "CBSE Class 12 results (expected)"], ["Schools reopen mid-June (expected)"], ["Class 10 second result (expected)"], ["17 Aug: Raksha Bandhan"], ["5 Sep: Teachers’ Day (Sun)"], ["9 Oct: Dussehra", "29 Oct: Diwali"], ["Nursery forms open (2026 pattern)", "14 Nov: Children’s Day (Sun)"], ["Lists come out (2026 pattern)"], ["4 to 23 Jan: KV Class 1 forms", "26 Jan: Republic Day"], ["16 Feb: CBSE exams begin", "17 Feb: MP Board Class 12"], ["9 Mar: CBSE Class 10 ends", "23 Mar: Holi"]];
