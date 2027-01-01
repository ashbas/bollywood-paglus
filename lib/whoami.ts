// Rules of Who Am I?
import type { Title } from "./types";

export const MAX_POINTS = 5; // for a guess on the first clue, one less per extra clue
export type Progress = { shown: number; wrong: string[]; points: number | null }; // points is null until it ends
export const pointsFor = (cluesShown: number) => MAX_POINTS + 1 - cluesShown;

// "Chak De! India" and "chak de india" should match.
const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export function suggest(typed: string, titles: Title[], exclude: string[]): string[] {
  const t = plain(typed);
  if (t.length < 2) return [];
  const names = (m: Title) => [m.title, ...(m.aliases ?? [])].map(plain);
  const rank = (m: Title) => (names(m).some((n) => n.startsWith(t)) ? 0 : 1);
  return titles
    .filter((m) => !exclude.includes(m.title) && names(m).some((n) => n.includes(t)))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 5)
    .map((m) => m.title);
}
