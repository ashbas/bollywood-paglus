"use client";
import { useState } from "react";
import { shuffle } from "@/lib/game";
import { plots } from "@/lib/plots";

const ROUND = 10;
const deal = () =>
  shuffle(plots).slice(0, ROUND).map((p) => ({
    ...p,
    choices: shuffle([p.title, ...shuffle(plots.filter((o) => o.title !== p.title)).slice(0, 3).map((o) => o.title)]),
  }));

export default function KahaniTwist({ onExit }: { onExit: () => void }) {
  const [round, setRound] = useState(deal); // only mounted after a tap, so random is safe here
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState("");
  const card = round[i];

  const pick = (c: string) => {
    setPicked(c);
    if (c === card.title) setScore(score + 1);
  };

  return (
    <>
      {card ? (
        <>
          <h2>Kahani Mein Twist</h2>
          <p>Plot {i + 1} of {round.length}. Score: {score}</p>
          <p className="plot">{card.plot}</p>
          <div className="stack">
            {card.choices.map((c) => (
              <button
                key={c}
                disabled={!!picked}
                className={!picked ? "" : c === card.title ? "right" : c === picked ? "wrong" : ""}
                onClick={() => pick(c)}
              >
                {c}
                {picked && c === card.title && " ✓"}
                {picked === c && c !== card.title && " ✗"}
              </button>
            ))}
          </div>
          <p className="status" aria-live="polite">{picked && (picked === card.title ? "Sahi jawab!" : `It was ${card.title}.`)}</p>
          {picked && (
            <button className="next" onClick={() => { setI(i + 1); setPicked(""); }}>
              {i + 1 < round.length ? "Next plot" : "See my score"}
            </button>
          )}
        </>
      ) : (
        <>
          <h2 aria-live="polite">You scored {score} out of {round.length}</h2>
          <button className="next" onClick={() => { setRound(deal()); setI(0); setScore(0); }}>Play again</button>
        </>
      )}
      <button className="link" onClick={onExit}>All games</button>
    </>
  );
}
