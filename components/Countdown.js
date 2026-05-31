"use client";

import { useState, useEffect } from "react";

export default function Countdown() {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date();
      end.setHours(23, 59, 59, 999); // minuit ce soir : offre du jour
      const diff = Math.max(0, end - now);
      setTime({
        h: Math.floor(diff / 3_600_000),
        m: Math.floor((diff % 3_600_000) / 60_000),
        s: Math.floor((diff % 60_000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");
  const Box = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ink text-3xl font-extrabold tabular-nums text-gold shadow-inner md:h-20 md:w-20 md:text-4xl">
        {pad(value)}
      </div>
      <span className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-clay/70">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex items-center justify-center gap-3">
      <Box value={time.h} label="Heures" />
      <span className="-mt-4 text-3xl font-bold text-ember">:</span>
      <Box value={time.m} label="Minutes" />
      <span className="-mt-4 text-3xl font-bold text-ember">:</span>
      <Box value={time.s} label="Secondes" />
    </div>
  );
}
