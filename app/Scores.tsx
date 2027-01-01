import type { Player } from "@/lib/game";

export default function Scores({ players }: { players: Player[] }) {
  return (
    <ol className="scores" aria-label="Scores">
      {[...players].sort((a, b) => b.score - a.score).map((p) => (
        <li key={p.name} className={p.online ? "" : "offline"}>
          <span>{p.name}{!p.online && " (disconnected)"}</span>
          <span>{p.score}</span>
        </li>
      ))}
    </ol>
  );
}
