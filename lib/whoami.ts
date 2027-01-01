// Clue-guessing rules shared by Who Am I? and the Daily Filmy Puzzle.
import { dailies } from "./dailies";
import { decoys, mysteries, type Mystery } from "./mysteries";

export const ROUND = 5; // mysteries per game
export const MAX_POINTS = 5; // for a guess on the first clue, one less per extra clue
export type Progress = { shown: number; wrong: string[]; points: number | null }; // points is null until it ends
export const pointsFor = (cluesShown: number) => MAX_POINTS + 1 - cluesShown;

// "Chak De! India" and "chak de india" should match.
const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const answers = [...mysteries, ...dailies];
const titles = [...answers, ...decoys.filter((d) => !answers.some((m) => m.title === d)).map((title) => ({ title, aliases: [] }))]
  .map(({ title, aliases = [] }) => ({ title, names: [title, ...aliases] }))
  .map(({ title, names }) => ({ title, names: names.map(plain) }))
  .sort((a, b) => a.title.localeCompare(b.title));

export function suggest(typed: string, exclude: string[]): string[] {
  const t = plain(typed);
  if (t.length < 2) return [];
  const hits = titles.filter((m) => !exclude.includes(m.title) && m.names.some((n) => n.includes(t)));
  const starts = (m: (typeof hits)[number]) => (m.names.some((n) => n.startsWith(t)) ? 0 : 1);
  return hits.sort((a, b) => starts(a) - starts(b)).slice(0, 5).map((m) => m.title);
}

export const isRight = (m: Mystery, guess: string) => m.title === guess;
