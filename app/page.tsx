"use client";
import { useState } from "react";
import { themes, type Question } from "@/lib/questions";

const shuffle = <T,>(a: readonly T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

type Card = { q: string; answer: string; choices: string[] };
const deal = (qs: Question[]): Card[] =>
  shuffle(qs).map(({ q, options }) => ({ q, answer: options[0], choices: shuffle(options) }));

export default function Home() {
  const [theme, setTheme] = useState("");
  const [cards, setCards] = useState<Card[]>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState("");
  const [score, setScore] = useState(0);

  const start = (name: string) => {
    setTheme(name);
    setCards(deal(themes[name]));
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
      {!theme ? (
        <>
          <p>Pick a theme and prove how filmy you are.</p>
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
