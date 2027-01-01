"use client";
import { useState } from "react";
import { load, puzzleFor, puzzleNumber, record, shareText } from "@/lib/daily";
import MysteryCard from "./MysteryCard";

export default function Daily({ onExit }: { onExit: () => void }) {
  const [saved, setSaved] = useState(() => load(puzzleNumber())); // only mounted after a tap, so the browser is ready
  const [note, setNote] = useState("");

  const share = async () => {
    const text = shareText(saved, location.origin + location.pathname);
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setNote("Copied. Paste it to your friends.");
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setNote("Couldn’t share from this browser. Try a screenshot instead.");
    }
  };

  return (
    <>
      <h2>Daily Filmy Puzzle #{saved.n}</h2>
      <p>One mystery movie a day, the same for everyone.</p>
      <MysteryCard mystery={puzzleFor(saved.n)} start={saved.progress} onChange={(p) => setSaved(record(saved, p))}>
        <p>Streak: {saved.streak} {saved.streak === 1 ? "day" : "days"}. Best: {saved.best}.</p>
        <button className="next" onClick={share}>Share my result</button>
        <p aria-live="polite">{note || "A new movie arrives at midnight."}</p>
      </MysteryCard>
      <button className="link" onClick={onExit}>All games</button>
    </>
  );
}
