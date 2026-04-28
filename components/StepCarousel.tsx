'use client';

import { useEffect, useRef, useState } from 'react';

interface Step { number: string; title: string; body: string; }

const STEPS: Step[] = [
  { number: '01', title: 'Connect Swiggy', body: 'OAuth karo. Hum sirf orders padhenge — payment ko haath nahi lagayenge.' },
  { number: '02', title: 'AI reads 247 orders', body: 'Biryani frequency, 3 AM cravings, group order pattern — sab.' },
  { number: '03', title: 'Receive verdict', body: 'Ek shareable card. Ek archetype. Ek roast jo tu screenshot lega.' },
];

export function StepCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const cardW = el.scrollWidth / STEPS.length;
      const idx = Math.round(el.scrollLeft / cardW);
      setActive(idx);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div>
      {/* Mobile horizontal scroll */}
      <div
        ref={trackRef}
        className="md:hidden no-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 pb-2 -mx-4"
        style={{ scrollPaddingLeft: 16 }}
      >
        {STEPS.map(s => (
          <div key={s.number} className="snap-center shrink-0 w-[78vw] paper rounded-sm p-6 h-[280px] flex flex-col justify-between">
            <div className="font-display font-light text-[64px] leading-none text-khaate-gold/80">{s.number}</div>
            <div>
              <h3 className="font-display text-xl leading-tight">{s.title}</h3>
              <p className="mt-2 text-sm text-khaate-ink/65 leading-relaxed">{s.body}</p>
            </div>
            <div className="border-t border-dashed border-khaate-ink/15 pt-3 font-mono text-[9px] tracking-[0.25em] text-khaate-ink/40">
              STEP {s.number} / 03
            </div>
          </div>
        ))}
      </div>

      {/* Mobile dots */}
      <div className="md:hidden flex justify-center gap-2 mt-5">
        {STEPS.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-khaate-ember' : 'w-1.5 bg-khaate-paper/25'}`} />
        ))}
      </div>

      {/* Desktop grid */}
      <div className="hidden md:grid grid-cols-3 gap-8">
        {STEPS.map((s, i) => (
          <div key={s.number} className={`paper rounded-sm p-7 ${i === 0 ? '-rotate-1' : i === 1 ? 'rotate-[0.5deg]' : '-rotate-[0.8deg]'} hover:rotate-0 transition-transform duration-300`}>
            <div className="font-display font-light text-[80px] leading-none text-khaate-gold/80">{s.number}</div>
            <h3 className="font-display text-2xl mt-2">{s.title}</h3>
            <p className="mt-3 text-sm text-khaate-ink/65 leading-relaxed">{s.body}</p>
            <div className="mt-6 border-t border-dashed border-khaate-ink/15 pt-3 font-mono text-[9px] tracking-[0.25em] text-khaate-ink/40">
              STEP {s.number} / 03
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
