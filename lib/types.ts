// Shapes shared by the APIs and the screens.
export type Card = { q: string; answer: string; choices: string[] };
export type Mystery = { title: string; aliases?: string[]; clues: string[] }; // hardest clue first
export type Title = { title: string; aliases?: string[] };
export type PlotCard = { title: string; plot: string; choices: string[] };
export type WhoAmIRound = { movies: Mystery[]; titles: Title[] };
