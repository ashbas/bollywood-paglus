"use client";
import { useState } from "react";
import type { Mystery } from "@/lib/mysteries";
import { isRight, pointsFor, suggest } from "@/lib/whoami";

// One mystery, from first clue to reveal. Give it a new `key` for each mystery.
export default function MysteryCard({ mystery, onSolved, children }: {
  mystery: Mystery;
  onSolved: (points: number) => void; // 0 if they never got it
  children: React.ReactNode; // shown after the reveal
}) {
  const [shown, setShown] = useState(1);
  const [typed, setTyped] = useState("");
  const [wrong, setWrong] = useState<string[]>([]);
  const [points, setPoints] = useState<number | null>(null);
  const last = shown === mystery.clues.length;
  const done = points !== null;

  const finish = (p: number) => { setPoints(p); onSolved(p); };
  const nextClue = () => (last ? finish(0) : setShown(shown + 1));
  const guess = (title: string) => {
    setTyped("");
    if (isRight(mystery, title)) return finish(pointsFor(shown));
    setWrong([...wrong, title]);
    nextClue();
  };
  const matches = suggest(typed, wrong);

  return (
    <>
      <ol className="clues" aria-live="polite">
        {mystery.clues.slice(0, done ? undefined : shown).map((c) => <li key={c}>{c}</li>)}
      </ol>
      {done ? (
        <div aria-live="polite">
          <p className="status">{points ? `Yes! +${points} ${points === 1 ? "point" : "points"}` : "Not this time. No points."}</p>
          <h2>I am {mystery.title}</h2>
          {children}
        </div>
      ) : (
        <>
          <p className="status" aria-live="polite">
            {wrong.length > 0 && `Not ${wrong[wrong.length - 1]}. `}
            Guess now for {pointsFor(shown)} {pointsFor(shown) === 1 ? "point" : "points"}
          </p>
          <form className="stack" onSubmit={(e) => { e.preventDefault(); if (matches.length === 1) guess(matches[0]); }}>
            <label>Which movie am I?
              <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Start typing a title" autoComplete="off" autoCorrect="off" spellCheck={false} />
            </label>
            {matches.map((t) => <button type="button" key={t} onClick={() => guess(t)}>{t}</button>)}
            {typed.trim().length > 1 && !matches.length && <p className="hint">No movie in our list matches that. Try another title.</p>}
          </form>
          <button className="next" onClick={nextClue}>{last ? "Give up and reveal" : "Show next clue"}</button>
        </>
      )}
    </>
  );
}
