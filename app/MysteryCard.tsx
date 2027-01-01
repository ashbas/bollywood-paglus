"use client";
import { useState } from "react";
import type { Mystery } from "@/lib/mysteries";
import { isRight, pointsFor, suggest, type Progress } from "@/lib/whoami";

// One mystery, from first clue to reveal. Give it a new `key` for each mystery.
export default function MysteryCard({ mystery, start, onChange, children }: {
  mystery: Mystery;
  start?: Progress | null; // to pick up where they left off
  onChange: (p: Progress) => void;
  children: React.ReactNode; // shown after the reveal
}) {
  const [progress, setProgress] = useState<Progress>(start ?? { shown: 1, wrong: [], points: null });
  const [typed, setTyped] = useState("");
  const { shown, wrong, points } = progress;
  const last = shown === mystery.clues.length;
  const done = points !== null;

  const update = (p: Progress) => { setProgress(p); onChange(p); };
  const nextClue = (tried = wrong) => update(last ? { shown, wrong: tried, points: 0 } : { shown: shown + 1, wrong: tried, points: null });
  const guess = (title: string) => {
    setTyped("");
    if (isRight(mystery, title)) return update({ ...progress, points: pointsFor(shown) });
    nextClue([...wrong, title]);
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
          <button className="next" onClick={() => nextClue()}>{last ? "Give up and reveal" : "Show next clue"}</button>
        </>
      )}
    </>
  );
}
