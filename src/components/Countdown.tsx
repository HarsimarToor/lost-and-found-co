"use client";

import { useEffect, useState } from "react";

type Parts = { d: number; h: number; m: number; s: number };

function partsUntil(target: number): Parts {
  const diff = Math.max(0, target - Date.now());
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff / 3_600_000) % 24),
    m: Math.floor((diff / 60_000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

/** Live countdown to the next drop. Shows "Live now" once the date passes. */
export default function Countdown({ date }: { date: string }) {
  const target = new Date(date).getTime();
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    setParts(partsUntil(target));
    const id = setInterval(() => setParts(partsUntil(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (parts && parts.d + parts.h + parts.m + parts.s === 0) {
    return <p className="display text-5xl text-acid">Live now</p>;
  }

  return (
    <div className="flex gap-2 sm:gap-3" role="timer" aria-live="off">
      {(["d", "h", "m", "s"] as const).map((k) => (
        <div key={k} className="min-w-16 border-2 border-paper bg-ink px-3 py-2 text-center sm:min-w-20">
          <p className="display text-4xl tabular-nums sm:text-5xl">{parts ? String(parts[k]).padStart(2, "0") : "--"}</p>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-muted uppercase">{{ d: "Days", h: "Hrs", m: "Min", s: "Sec" }[k]}</p>
        </div>
      ))}
    </div>
  );
}
