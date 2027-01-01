"use client";
import { useEffect, useRef, useState } from "react";
import type { DataConnection, Peer } from "peerjs";
import type { View } from "@/lib/game";
import { peerOptions, roomId, type ToHost, type ToPlayer } from "@/lib/net";
import Scores from "./Scores";

// Lets a phone that reloads take back its own seat.
const deviceId = () => {
  let id = "";
  try { id = sessionStorage.getItem("bp-id") ?? ""; } catch {}
  id ||= Math.random().toString(36).slice(2);
  try { sessionStorage.setItem("bp-id", id); } catch {}
  return id;
};

export default function Player({ onExit }: { onExit: () => void }) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"form" | "joining" | "in">("form");
  const [error, setError] = useState("");
  const [v, setView] = useState<View | null>(null);
  const peer = useRef<Peer | null>(null);
  const conn = useRef<DataConnection | null>(null);

  const drop = () => { const p = peer.current; peer.current = null; conn.current = null; p?.destroy(); };
  const fail = (message: string) => { drop(); setError(message); setStatus("form"); setView(null); };
  useEffect(() => {
    const beat = setInterval(() => { if (conn.current?.open) conn.current.send({ type: "ping" } satisfies ToHost); }, 3000);
    return () => { clearInterval(beat); drop(); };
  }, []);

  const join = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("joining");
    const { Peer } = await import("peerjs");
    const p = new Peer(peerOptions);
    peer.current = p;
    const timeout = setTimeout(() => { if (peer.current === p && !conn.current?.open) fail("Couldn’t connect. Try again, or put everyone on the same Wi-Fi."); }, 15000);
    p.on("error", (err) => {
      if (peer.current !== p) return;
      clearTimeout(timeout);
      fail(err.type === "peer-unavailable" ? "No game with that code. Check the host’s screen." : "Couldn’t connect. Check your internet and try again.");
    });
    p.on("open", () => {
      const c = p.connect(roomId(code), { reliable: true });
      conn.current = c;
      c.on("open", () => { clearTimeout(timeout); c.send({ type: "hello", name, id: deviceId() } satisfies ToHost); });
      c.on("data", (data) => {
        const m = data as ToPlayer;
        if (m.type === "taken") fail("Someone already has that name. Pick another.");
        else { setView(m.view); setStatus("in"); }
      });
      c.on("close", () => { if (peer.current === p) fail("Lost the connection to the host. Join again with the same name to keep your score."); });
    });
  };
  const say = (m: ToHost) => conn.current?.send(m);
  const me = name.trim();

  if (status !== "in" || !v)
    return (
      <>
        <form onSubmit={join} className="stack">
          <label>Room code
            <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z]/g, ""))} maxLength={4} minLength={4} required autoCapitalize="characters" autoComplete="off" />
          </label>
          <label>Your name
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={16} pattern=".*\S.*" required />
          </label>
          {error && <p role="alert" className="alert">{error}</p>}
          <button className="next" disabled={status === "joining"}>{status === "joining" ? "Joining…" : "Join game"}</button>
        </form>
        <button className="link" onClick={onExit}>Back</button>
      </>
    );

  const mine = v.buzzed === me;
  return (
    <>
      {v.phase === "lobby" && <p className="status">You’re in, {me}! Watch the host’s screen.</p>}
      {v.phase === "done" && <h2>Final scores</h2>}
      {["open", "buzzed", "reveal"].includes(v.phase) && (
        <>
          <p>Question {v.i + 1} of {v.total}</p>
          <h2>{v.q}</h2>
          <div className="stack">
            {v.choices.map((c) => (
              <button key={c} className={c === v.answer ? "right" : ""} disabled={!(v.phase === "buzzed" && mine)} onClick={() => say({ type: "answer", i: v.i, choice: c })}>
                {c}{c === v.answer && " ✓"}
              </button>
            ))}
          </div>
          {v.phase !== "reveal" && (
            <button className="buzzer" disabled={v.phase !== "open" || v.locked.includes(me)} onClick={() => say({ type: "buzz", i: v.i })}>BUZZ!</button>
          )}
          <p className="status" aria-live="polite">
            {v.phase === "open" && (v.locked.includes(me) ? "Not that one. Wait for the next question." : "Know it? Hit the buzzer.")}
            {v.phase === "buzzed" && (mine ? "You’re first! Pick your answer." : `${v.buzzed} buzzed first.`)}
            {v.phase === "reveal" && (v.buzzed ? `${mine ? "You" : v.buzzed} got it!` : "Nobody got that one.")}
          </p>
        </>
      )}
      <Scores players={v.players} />
      <button className="link" onClick={() => { drop(); onExit(); }}>Leave game</button>
    </>
  );
}
