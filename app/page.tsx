"use client";
import { useState } from "react";
import { deal, type Card } from "@/lib/game";
import { themes } from "@/lib/questions";
import Host from "./Host";
import Player from "./Player";

export default function Home() {
  const [mode, setMode] = useState<"menu" | "host" | "join">("menu");
  const [theme, setTheme] = useState("");
  const [cards, setCards] = useState<Card[]>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState("");
  const [score, setScore] = useState(0);

  const start = (name: string) => {
    setTheme(name);
    setCards(deal(name));
    setI(0);
    setScore(0);
    setPicked("");
  };
  const pick = (c: string) => {
    setPicked(c);
    if (c === cards[i].answer) setScore((s) => s + 1);
  };
  const card = cards[i];

  return (
    <main>
      <h1>Bollywood Paglus</h1>
      {mode === "host" ? (
        <Host onExit={() => setMode("menu")} />
      ) : mode === "join" ? (
        <Player onExit={() => setMode("menu")} />
      ) : !theme ? (
        <>
          <h2>Play with friends</h2>
          <p>One screen hosts. Everyone else buzzes in from their phone.</p>
          <div className="stack">
            <button className="next" onClick={() => setMode("host")}>Host a game</button>
            <button onClick={() => setMode("join")}>Join a game</button>
          </div>
          <h2>Play solo</h2>
          <div className="stack">
            {Object.keys(themes).map((t) => (
              <button key={t} onClick={() => start(t)}>{t}</button>
            ))}
          </div>
        </>
      ) : card ? (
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
          <div className="stack">
            <button className="next" onClick={() => start(theme)}>Play again</button>
            <button onClick={() => setTheme("")}>Choose another theme</button>
          </div>
        </>
      )}
    </main>
  );
}
