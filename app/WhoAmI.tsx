"use client";
import { useState } from "react";
import type { WhoAmIRound } from "@/lib/types";
import { MAX_POINTS } from "@/lib/whoami";
import MysteryCard from "./MysteryCard";
import { useApi, Waiting } from "./useApi";

export default function WhoAmI({ onExit }: { onExit: () => void }) {
  const api = useApi<WhoAmIRound>("/api/who-am-i");
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const round = api.data?.movies;
  const mystery = round?.[i];

  return (
    <>
      {!api.data || !round ? <Waiting {...api} /> : mystery ? (
        <>
          <h2>Who Am I?</h2>
          <p>Movie {i + 1} of {round.length}. Score: {score}</p>
          <MysteryCard key={mystery.title} mystery={mystery} titles={api.data.titles} onChange={(p) => setScore((s) => s + (p.points ?? 0))}>
            <button className="next" onClick={() => setI(i + 1)}>{i + 1 < round.length ? "Next movie" : "See my score"}</button>
          </MysteryCard>
        </>
      ) : (
        <>
          <h2 aria-live="polite">You scored {score} out of {round.length * MAX_POINTS}</h2>
          <button className="next" onClick={() => { setI(0); setScore(0); api.reload(); }}>Play again</button>
        </>
      )}
      <button className="link" onClick={onExit}>All games</button>
    </>
  );
}
