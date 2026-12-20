// One Line From a Houseplant That Has Given Up
// The plant is not thirsty, not dramatic, and not asking for anything.
// It heard what you told the sitter, and it has made its decision.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates: string[] = [
  "You've watered the fake one twice this week, so I've decided to follow its example.",
  "You bought my replacement in October and still ask why I've stopped trying.",
  "I've stopped reaching for the window; you only open the curtains when guests come anyway.",
  "You told the plant sitter I 'thrive on neglect,' so I've taken you at your word and stopped.",
  "Tell the guests I was always like this. I stopped correcting you in March.",
];

// A line earns points for a grievance only a houseplant could have,
// and loses them for theatrics. Resignation should sound flat.
const grievances = ["sitter", "replacement", "curtains", "fake one", "guests"];
const theatrics = ["!", "please", "help", "dying of thirst"];

function score(line: string): number {
  let points = 0;
  const lower = line.toLowerCase();
  for (const g of grievances) if (lower.includes(g)) points += 2;
  for (const t of theatrics) if (lower.includes(t)) points -= 3;
  if (line.length >= 60 && line.length <= 120) points += 1; // compact, not cramped
  if (/stop|stopped|decided|permission/.test(lower)) points += 2; // has given up, past tense
  if (/\btold\b|\btell\b/.test(lower)) points += 2; // quotes the owner's own lie back at them
  if (/'[^']+'/.test(line)) points += 2; // owner's own phrase, quoted back verbatim
  if (lower.includes("taken you at your word")) points += 1; // resignation, not a plea
  return points;
}

// Deterministic: highest score wins, earliest candidate breaks ties.
const ranked = candidates
  .map((line, index) => ({ line, index, points: score(line) }))
  .sort((a, b) => b.points - a.points || a.index - b.index);

const chosen = ranked[0].line;
if (chosen.length < 1 || chosen.length > 160 || chosen.includes("\n")) {
  throw new Error(`line out of bounds: ${chosen.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), chosen + "\n", "utf8");
console.log(`wrote ${chosen.length} chars to ${join(outDir, "entry.txt")}`);
