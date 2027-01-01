// The only file that knows where game content is kept. Used by the APIs, never by the screens.
// Today that is the JSON files in /data; to move to a database, change the insides of these functions.
import extraTitles from "@/data/extra-titles.json";
import mysteries from "@/data/mysteries.json";
import plots from "@/data/plots.json";
import trivia from "@/data/trivia.json";
import { shuffle } from "./shuffle";
import type { Card, PlotCard, WhoAmIRound } from "./types";

const MOVIES_PER_ROUND = 5;
const PLOTS_PER_ROUND = 10;
const questions = new Map(Object.entries(trivia));

export async function triviaThemes(): Promise<string[]> {
  return [...questions.keys()];
}

// null if there is no such theme
export async function triviaRound(theme: string): Promise<Card[] | null> {
  const qs = questions.get(theme);
  return qs ? shuffle(qs).map(({ q, options }) => ({ q, answer: options[0], choices: shuffle(options) })) : null;
}

export async function whoAmIRound(): Promise<WhoAmIRound> {
  const titles = [
    ...mysteries.map(({ title, aliases }) => ({ title, aliases })),
    ...extraTitles.filter((t) => !mysteries.some((m) => m.title === t)).map((title) => ({ title })),
  ].sort((a, b) => a.title.localeCompare(b.title));
  return { movies: shuffle(mysteries).slice(0, MOVIES_PER_ROUND), titles };
}

export async function plotRound(): Promise<PlotCard[]> {
  return shuffle(plots).slice(0, PLOTS_PER_ROUND).map((p) => ({
    ...p,
    choices: shuffle([p.title, ...shuffle(plots.filter((o) => o.title !== p.title)).slice(0, 3).map((o) => o.title)]),
  }));
}
