// Daily Filmy Puzzle: which movie is today's, and the player's streak (kept only in their browser).
import { dailies } from "./dailies";
import { MAX_POINTS, type Progress } from "./whoami";

const DAY = 86_400_000;
const FIRST_DAY = Date.UTC(2027, 0, 1); // puzzle #1

// Counts calendar dates where the player is, so the puzzle changes at their midnight.
export const puzzleNumber = (now = new Date()) =>
  Math.max(1, Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - FIRST_DAY) / DAY) + 1);
export const puzzleFor = (n: number) => dailies[(n - 1) % dailies.length];

export type Saved = { n: number; progress: Progress | null; streak: number; best: number; lastSolved: number };
const KEY = "bp-daily";

export function load(n: number): Saved {
  let s: Saved = { n, progress: null, streak: 0, best: 0, lastSolved: 0 };
  try { s = { ...s, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch {}
  if (s.n !== n) s = { ...s, n, progress: null };
  if (s.lastSolved < n - 1) s = { ...s, streak: 0 }; // missed a day
  return s;
}

export function record(s: Saved, progress: Progress): Saved {
  let next: Saved = { ...s, progress };
  if (progress.points === 0) next = { ...next, streak: 0 };
  else if (progress.points && s.lastSolved !== s.n) {
    const streak = s.streak + 1;
    next = { ...next, streak, best: Math.max(s.best, streak), lastSolved: s.n };
  }
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  return next;
}

// Spoiler-free: one square per clue, green where they got it.
export function shareText(s: Saved, url: string) {
  const points = s.progress?.points ?? 0;
  const squares = Array.from({ length: MAX_POINTS }, (_, i) => {
    const solvedAt = points ? MAX_POINTS - points : MAX_POINTS;
    return i < solvedAt ? "🟥" : i === solvedAt ? "🟩" : "⬜";
  }).join("");
  return [
    `Bollywood Paglus Daily #${s.n}: ${points}/${MAX_POINTS}`,
    squares,
    ...(s.streak > 1 ? [`🔥 ${s.streak}-day streak`] : []),
    url,
  ].join("\n");
}
