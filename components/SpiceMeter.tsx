'use client';

import { useEffect, useState } from 'react';

const LEVELS = ['MILD', 'MEDIUM', 'SPICY', 'EXTRA SPICY', 'LETHAL'];

export function SpiceMeter() {
  const [level, setLevel] = useState(4); // start at LETHAL
  useEffect(() => {
    let i = 4;
    const t = setInterval(() => {
      i = (i + 1) % LEVELS.length;
      setLevel(i);
    }, 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 border border-khaate-blood/40 bg-khaate-blood/5 rounded-full">
      <span className="font-mono text-[9px] tracking-[0.3em] text-khaate-blood uppercase">today&rsquo;s heat</span>
      <span className="flex gap-1" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`text-base leading-none transition-all ${i <= level ? 'opacity-100 scale-110' : 'opacity-25 scale-90 grayscale'}`}
          >
            🌶️
          </span>
        ))}
      </span>
      <span className="font-mono text-[10px] tracking-[0.2em] text-khaate-ember uppercase tabular-nums w-[88px]">
        {LEVELS[level]}
      </span>
    </div>
  );
}
