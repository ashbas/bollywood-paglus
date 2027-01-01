"use client";
import { useState } from "react";
import Host from "./Host";
import KahaniTwist from "./KahaniTwist";
import Player from "./Player";
import Trivia from "./Trivia";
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
      ) : (
        <Trivia onHost={() => setMode("host")} onJoin={() => setMode("join")} onExit={() => setMode("games")} />
      )}
    </main>
  );
}
