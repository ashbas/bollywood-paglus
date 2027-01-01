// Rules of the buzzer game. The host's browser is the only referee.
import { themes, type Question } from "./questions";

export const POINTS = 10;
export const ANSWER_SECONDS = 10;

export type Card = { q: string; answer: string; choices: string[] };
export type Player = { name: string; score: number; online: boolean };
export type State = {
  phase: "lobby" | "open" | "buzzed" | "reveal" | "done";
  theme: string;
  cards: Card[];
  i: number;
  players: Player[];
  buzzed: string; // who holds the buzzer
  locked: string[]; // answered wrong on this question
};
// What phones receive: no upcoming questions, and no answer until it is revealed.
export type View = Omit<State, "cards"> & { q: string; choices: string[]; total: number; answer: string };

export type Action =
  | { type: "join" | "leave"; name: string }
  | { type: "start"; theme: string; cards: Card[] }
  | { type: "buzz"; name: string; i: number }
  | { type: "answer"; name: string; i: number; choice: string } // "" means time ran out
  | { type: "reveal" | "next" };

export const shuffle = <T,>(a: readonly T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
export const deal = (theme: string): Card[] =>
  shuffle<Question>(themes[theme]).map(({ q, options }) => ({ q, answer: options[0], choices: shuffle(options) }));

export const initial: State = { phase: "lobby", theme: "", cards: [], i: 0, players: [], buzzed: "", locked: [] };

// A question closes once nobody who is online has a guess left.
const settle = (s: State): State =>
  s.phase === "open" && s.players.some((p) => p.online) && s.players.every((p) => !p.online || s.locked.includes(p.name))
    ? { ...s, phase: "reveal" }
    : s;
const miss = (s: State): State => settle({ ...s, phase: "open", buzzed: "", locked: [...s.locked, s.buzzed] });

export function reduce(s: State, a: Action): State {
  switch (a.type) {
    case "join":
      return {
        ...s,
        players: s.players.some((p) => p.name === a.name)
          ? s.players.map((p) => (p.name === a.name ? { ...p, online: true } : p))
          : [...s.players, { name: a.name, score: 0, online: true }],
      };
    case "leave": {
      const next = { ...s, players: s.players.map((p) => (p.name === a.name ? { ...p, online: false } : p)) };
      return next.buzzed === a.name && next.phase === "buzzed" ? miss(next) : settle(next);
    }
    case "start":
      return {
        ...s, phase: "open", theme: a.theme, cards: a.cards, i: 0, buzzed: "", locked: [],
        players: s.players.map((p) => ({ ...p, score: 0 })),
      };
    case "buzz":
      return s.phase === "open" && a.i === s.i && !s.locked.includes(a.name) ? { ...s, phase: "buzzed", buzzed: a.name } : s;
    case "answer":
      if (s.phase !== "buzzed" || a.i !== s.i || a.name !== s.buzzed) return s;
      if (a.choice !== s.cards[s.i].answer) return miss(s);
      return { ...s, phase: "reveal", players: s.players.map((p) => (p.name === a.name ? { ...p, score: p.score + POINTS } : p)) };
    case "reveal":
      return s.phase === "open" || s.phase === "buzzed" ? { ...s, phase: "reveal", buzzed: "" } : s;
    case "next":
      if (s.phase !== "reveal") return s;
      return s.i + 1 < s.cards.length
        ? { ...s, phase: "open", i: s.i + 1, buzzed: "", locked: [] }
        : { ...s, phase: "done", buzzed: "" };
  }
}

export function view({ cards, ...s }: State): View {
  const card = cards[s.i];
  return {
    ...s,
    q: card?.q ?? "",
    choices: card?.choices ?? [],
    total: cards.length,
    answer: s.phase === "reveal" ? (card?.answer ?? "") : "",
  };
}
