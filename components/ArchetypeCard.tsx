'use client';

import { useEffect, useRef, useState } from 'react';

interface Props {
  numeral: string;
  name: string;
  flavor: string;
  stat: string;
  back: string;
}

export function ArchetypeCard({ numeral, name, flavor, stat, back }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.localStorage.getItem('khaate.archetypeFlipped') === '1') setShowHint(false);
  }, []);

  function toggle() {
    setFlipped(f => !f);
    setShowHint(false);
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate?.(8);
    try { window.localStorage.setItem('khaate.archetypeFlipped', '1'); } catch {}
    // Auto-unflip siblings
    document.querySelectorAll<HTMLElement>('.flip-card-tap[data-flipped="true"]').forEach(el => {
      if (el !== ref.current?.parentElement) el.setAttribute('data-flipped', 'false');
    });
  }

  return (
    <div className="flip-card flip-card-tap h-[220px] md:h-[260px]" data-flipped={flipped ? 'true' : 'false'}>
      <button
        ref={ref}
        onClick={toggle}
        className="flip-card-inner block w-full h-full text-left focus:outline-none"
        aria-pressed={flipped}
        aria-label={`${name} archetype — tap to ${flipped ? 'see name' : 'reveal roast'}`}
      >
        <div className="flip-front paper rounded-sm p-4 md:p-6 flex flex-col justify-between border border-khaate-ember/30 relative">
          <div className="flex items-start justify-between">
            <span className="font-mono text-[10px] tracking-[0.3em] text-khaate-blood">{numeral}</span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-khaate-ink/40">{stat}</span>
          </div>
          <div>
            <h3 className="font-display text-lg md:text-2xl leading-[1.05] tracking-tight">{name}</h3>
            <p className="mt-2 italic text-[12px] md:text-sm text-khaate-ink/70 max-w-[28ch] leading-snug">{flavor}</p>
          </div>
          {showHint ? (
            <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-khaate-blood animate-pulse">tap →</div>
          ) : (
            <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-khaate-ink/30">{numeral} / VI</div>
          )}
        </div>
        <div className="flip-back rounded-sm p-4 md:p-6 flex items-center justify-center bg-khaate-blood text-khaate-paper text-center">
          <p className="font-display text-base md:text-2xl leading-snug">&ldquo;{back}&rdquo;</p>
        </div>
      </button>
    </div>
  );
}
