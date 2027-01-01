"use client";
import { useState } from "react";
import { deal, type Card } from "@/lib/game";
import { themes } from "@/lib/questions";
import Host from "./Host";
import KahaniTwist from "./KahaniTwist";
import Player from "./Player";
import WhoAmI from "./WhoAmI";

type Mode = "games" | "trivia" | "host" | "join" | "whoami" | "twist";

const games: { icon: string; name: string; blurb: string; mode?: Mode }[] = [
  { icon: "🎬", name: "Bollywood Trivia", blurb: "Solo, or buzz in with friends", mode: "trivia" },
  { icon: "🕵️", name: "Who Am I?", blurb: "Guess the movie from clues", mode: "whoami" },
  { icon: "🤪", name: "Kahani Mein Twist", blurb: "Guess the movie from a silly plot", mode: "twist" },
  { icon: "🎭", name: "Dumb Charades", blurb: "Act it out" },
  { icon: "🎤", name: "Antakshari", blurb: "Sing it forward" },
  { icon: "💬", name: "Dialogue Baazi", blurb: "Name that line" },
];

export default function Home() {
  const [mode, setMode] = useState<Mode>("games");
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
        <Host onExit={() => setMode("trivia")} />
      ) : mode === "join" ? (
        <Player onExit={() => setMode("games")} />
      ) : mode === "whoami" ? (
        <WhoAmI onExit={() => setMode("games")} />
      ) : mode === "twist" ? (
        <KahaniTwist onExit={() => setMode("games")} />
      ) : mode === "games" ? (
        <>
          <h2>Pick your game</h2>
          <div className="games">
            {games.map((g) => (
              <button key={g.name} disabled={!g.mode} onClick={() => g.mode && setMode(g.mode)}>
                <span className="icon" aria-hidden="true">{g.icon}</span>
                <strong>{g.name}</strong>
                <span>{g.mode ? g.blurb : "Coming soon"}</span>
              </button>
            ))}
          </div>
          <button className="link" onClick={() => setMode("join")}>Have a room code? Join a game</button>
        </>
      ) : !theme ? (
        <>
          <h2>Bollywood Trivia</h2>
          <h3>Play with friends</h3>
          <p>One screen hosts. Everyone else buzzes in from their phone.</p>
          <div className="stack">
            <button className="next" onClick={() => setMode("host")}>Host a game</button>
            <button onClick={() => setMode("join")}>Join a game</button>
          </div>
          <h3>Play solo</h3>
          <div className="stack">
            {Object.keys(themes).map((t) => (
              <button key={t} onClick={() => start(t)}>{t}</button>
            ))}
          </div>
          <button className="link" onClick={() => setMode("games")}>All games</button>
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
