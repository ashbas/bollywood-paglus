"use client";
import { useEffect, useReducer, useRef, useState } from "react";
import type { DataConnection, Peer } from "peerjs";
import { ANSWER_SECONDS, initial, reduce, view } from "@/lib/game";
import { peerOptions, roomId, type ToHost, type ToPlayer } from "@/lib/net";
import type { Card } from "@/lib/types";
import Scores from "./Scores";
import { getJson, useApi, Waiting } from "./useApi";

const newCode = () => Array.from({ length: 4 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ"[Math.floor(Math.random() * 23)]).join("");

export default function Host({ onExit }: { onExit: () => void }) {
  const [s, dispatch] = useReducer(reduce, initial);
  const themes = useApi<string[]>("/api/trivia");
  const [starting, setStarting] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [left, setLeft] = useState(ANSWER_SECONDS);
  const seats = useRef(new Map<string, { id: string; conn: DataConnection; seen: number }>());
  const latest = useRef(s);
  latest.current = s;

  const send = (conn: DataConnection) => {
    if (conn.open) conn.send({ type: "view", view: view(latest.current) } satisfies ToPlayer);
  };

  useEffect(() => {
    let peer: Peer | undefined;
    let closed = false;
    const open = async () => {
      const { Peer } = await import("peerjs");
      if (closed) return;
      const next = newCode();
      peer = new Peer(roomId(next), peerOptions);
      peer.on("open", () => { setCode(next); setError(""); });
      peer.on("disconnected", () => { if (!closed && peer && !peer.destroyed) peer.reconnect(); });
      peer.on("error", (e) => {
        if (e.type === "unavailable-id") { peer?.destroy(); open(); }
        else setError("Can’t reach the game server. Check your internet connection.");
      });
      peer.on("connection", (conn) => {
        let name = "";
        conn.on("data", (data) => {
          const m = data as ToHost;
          if (m?.type === "hello") {
            const wanted = String(m.name).trim().slice(0, 16);
            const seat = seats.current.get(wanted);
            if (!wanted) return;
            if (seat && seat.id !== m.id && seat.conn.open && Date.now() - seat.seen < 10000) {
              conn.send({ type: "taken" } satisfies ToPlayer);
              return;
            }
            name = wanted;
            seats.current.set(name, { id: m.id, conn, seen: Date.now() });
            dispatch({ type: "join", name });
            setTimeout(() => send(conn), 0);
            return;
          }
          const seat = seats.current.get(name);
          if (!seat || seat.conn !== conn) return;
          seat.seen = Date.now();
          if (latest.current.players.some((p) => p.name === name && !p.online)) dispatch({ type: "join", name });
          if (m.type === "buzz") dispatch({ type: "buzz", name, i: m.i });
          else if (m.type === "answer" && m.choice) dispatch({ type: "answer", name, i: m.i, choice: m.choice });
        });
        conn.on("close", () => {
          if (seats.current.get(name)?.conn === conn) dispatch({ type: "leave", name });
        });
      });
    };
    open();
    // A closed tab or locked phone often says nothing, so watch for silence.
    const sweep = setInterval(() => {
      for (const p of latest.current.players) {
        if (p.online && Date.now() - (seats.current.get(p.name)?.seen ?? 0) > 10000) dispatch({ type: "leave", name: p.name });
      }
    }, 3000);
    const warn = (e: BeforeUnloadEvent) => e.preventDefault(); // leaving ends the game for everyone
    window.addEventListener("beforeunload", warn);
    return () => { closed = true; clearInterval(sweep); peer?.destroy(); window.removeEventListener("beforeunload", warn); };
  }, []);

  useEffect(() => { seats.current.forEach(({ conn }) => send(conn)); }, [s]);

  // Countdown for whoever buzzed
  useEffect(() => {
    if (s.phase !== "buzzed") return;
    setLeft(ANSWER_SECONDS);
    const tick = setInterval(() => setLeft((n) => n - 1), 1000);
    const timeUp = setTimeout(() => dispatch({ type: "answer", name: s.buzzed, i: s.i, choice: "" }), ANSWER_SECONDS * 1000);
    return () => { clearInterval(tick); clearTimeout(timeUp); };
  }, [s.phase, s.buzzed, s.i]);

  const v = view(s);
  const start = async (theme: string) => {
    setStarting(true);
    try {
      const cards = await getJson<Card[]>(`/api/trivia/round?theme=${encodeURIComponent(theme)}`);
      setError("");
      dispatch({ type: "start", theme, cards });
    } catch {
      setError("Couldn’t load the questions. Check your internet connection and try again.");
    }
    setStarting(false);
  };

  return (
    <>
      {error && <p role="alert" className="alert">{error}</p>}
      {s.phase === "lobby" || s.phase === "done" ? (
        <>
          {s.phase === "done" ? <h2>Final scores</h2> : (
            <>
              <p>On your phone, open this site, tap “Join a game” and enter</p>
              <p className="code">{code || "…"}</p>
            </>
          )}
          {s.players.length ? <Scores players={s.players} /> : <p>Waiting for players to join.</p>}
          {s.players.some((p) => p.online) && (
            <>
              <p>{s.phase === "done" ? "Play another round:" : "Everyone in? Pick a theme to start."}</p>
              {themes.data ? (
                <div className="stack">
                  {themes.data.map((t) => <button key={t} disabled={starting} onClick={() => start(t)}>{t}</button>)}
                </div>
              ) : <Waiting {...themes} />}
            </>
          )}
        </>
      ) : (
        <>
          <p>{v.theme}: question {v.i + 1} of {v.total}. Room {code}</p>
          <h2>{v.q}</h2>
          <ul className="stack options">
            {v.choices.map((c) => <li key={c} className={c === v.answer ? "right" : ""}>{c}{c === v.answer && " ✓"}</li>)}
          </ul>
          <p className="status" aria-live="polite">
            {s.phase === "open" && (s.locked.length ? "Wrong! Buzzers are open again." : "Buzzers are open!")}
            {s.phase === "buzzed" && `${s.buzzed} buzzed first! ${Math.max(left, 0)}s`}
            {s.phase === "reveal" && (s.buzzed ? `${s.buzzed} got it!` : "Nobody got that one.")}
          </p>
          {s.phase === "reveal"
            ? <button className="next" onClick={() => dispatch({ type: "next" })}>{s.i + 1 < v.total ? "Next question" : "Show final scores"}</button>
            : <button onClick={() => dispatch({ type: "reveal" })}>Reveal answer</button>}
          <Scores players={s.players} />
        </>
      )}
      <button className="link" onClick={() => { if (confirm("End the game for everyone?")) onExit(); }}>End game</button>
    </>
  );
}
