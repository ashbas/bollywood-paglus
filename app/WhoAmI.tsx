"use client";
import { useState } from "react";
import { shuffle } from "@/lib/game";
import { mysteries } from "@/lib/mysteries";
import { MAX_POINTS, ROUND } from "@/lib/whoami";
import MysteryCard from "./MysteryCard";

const deal = () => shuffle(mysteries).slice(0, ROUND);

export default function WhoAmI({ onExit }: { onExit: () => void }) {
  const [round, setRound] = useState(deal); // only mounted after a tap, so random is safe here
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const mystery = round[i];

  return (
    <>
      {mystery ? (
        <>
          <h2>Who Am I?</h2>
          <p>Movie {i + 1} of {round.length}. Score: {score}</p>
          <MysteryCard key={mystery.title} mystery={mystery} onChange={(p) => setScore((s) => s + (p.points ?? 0))}>
            <button className="next" onClick={() => setI(i + 1)}>{i + 1 < round.length ? "Next movie" : "See my score"}</button>
          </MysteryCard>
        </>
      ) : (
        <>
          <h2 aria-live="polite">You scored {score} out of {round.length * MAX_POINTS}</h2>
          <button className="next" onClick={() => { setRound(deal()); setI(0); setScore(0); }}>Play again</button>
        </>
      )}
      <button className="link" onClick={onExit}>All games</button>
    </>
  );
}
