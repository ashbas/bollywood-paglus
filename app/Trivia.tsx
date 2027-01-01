"use client";
import { useState } from "react";
import type { Card } from "@/lib/types";
import { useApi, Waiting } from "./useApi";

export default function Trivia({ onHost, onJoin, onExit }: { onHost: () => void; onJoin: () => void; onExit: () => void }) {
  const themes = useApi<string[]>("/api/trivia");
  const [theme, setTheme] = useState("");

  if (theme) return <SoloRound theme={theme} onExit={() => setTheme("")} />;
  return (
    <>
      <h2>Bollywood Trivia</h2>
      <h3>Play with friends</h3>
      <p>One screen hosts. Everyone else buzzes in from their phone.</p>
      <div className="stack">
        <button className="next" onClick={onHost}>Host a game</button>
        <button onClick={onJoin}>Join a game</button>
      </div>
      <h3>Play solo</h3>
      {themes.data ? (
        <div className="stack">
          {themes.data.map((t) => <button key={t} onClick={() => setTheme(t)}>{t}</button>)}
        </div>
      ) : <Waiting {...themes} />}
      <button className="link" onClick={onExit}>All games</button>
    </>
  );
}

function SoloRound({ theme, onExit }: { theme: string; onExit: () => void }) {
  const round = useApi<Card[]>(`/api/trivia/round?theme=${encodeURIComponent(theme)}`);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState("");
  const [score, setScore] = useState(0);
  const cards = round.data;
  const card = cards?.[i];

  const pick = (c: string) => {
    setPicked(c);
    if (c === card?.answer) setScore(score + 1);
  };

  return (
    <>
      {!cards ? <Waiting {...round} /> : card ? (
        <>
          <p>{theme}: question {i + 1} of {cards.length}</p>
          <h2>{card.q}</h2>
          <div className="stack">
            {card.choices.map((c) => (
              <button
                key={c}
                disabled={!!picked}
                className={!picked ? "" : c === card.answer ? "right" : c === picked ? "wrong" : ""}
                onClick={() => pick(c)}
              >
                {c}
                {picked && c === card.answer && " ✓"}
                {picked === c && c !== card.answer && " ✗"}
              </button>
            ))}
          </div>
          {picked && (
            <button className="next" onClick={() => { setI(i + 1); setPicked(""); }}>
              {i + 1 < cards.length ? "Next question" : "See my score"}
            </button>
          )}
        </>
      ) : (
        <>
          <h2 aria-live="polite">You scored {score} out of {cards.length}</h2>
          <button className="next" onClick={() => { setI(0); setScore(0); round.reload(); }}>Play again</button>
        </>
      )}
      <button className="link" onClick={onExit}>Choose another theme</button>
    </>
  );
}
