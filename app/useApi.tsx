"use client";
import { useCallback, useEffect, useState } from "react";

export async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(path, { cache: "no-store" });
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
}

export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let stale = false;
    getJson<T>(path).then((d) => { if (!stale) setData(d); }, () => { if (!stale) setFailed(true); });
    return () => { stale = true; };
  }, [path, attempt]);

  const reload = useCallback(() => { setData(null); setFailed(false); setAttempt((n) => n + 1); }, []);
  return { data, failed, reload };
}

// What to show until the data arrives
export function Waiting({ failed, reload }: { failed: boolean; reload: () => void }) {
  return failed ? (
    <>
      <p role="alert" className="alert">Couldn’t load the game. Check your internet connection.</p>
      <button className="next" onClick={reload}>Try again</button>
    </>
  ) : (
    <p className="status" aria-live="polite">Loading…</p>
  );
}
