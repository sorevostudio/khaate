'use client';

import { useEffect, useState } from 'react';

export function RoastCounter() {
  const [count, setCount] = useState(47_392);
  const [showTip, setShowTip] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setCount(c => c + Math.floor(Math.random() * 3) + 1);
    }, 4000 + Math.random() * 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative inline-flex items-center gap-2">
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-khaate-paper/50">receipts roasted today</span>
      <button
        onClick={() => setShowTip(s => !s)}
        onMouseEnter={() => setShowTip(true)}
        onMouseLeave={() => setShowTip(false)}
        className="font-mono text-sm text-khaate-gold tabular-nums hover:text-khaate-ember transition-colors"
        aria-label="See breakdown of receipts roasted"
      >
        {count.toLocaleString('en-IN')}
      </button>
      {showTip && (
        <div role="tooltip" className="absolute left-1/2 -translate-x-1/2 -top-12 whitespace-nowrap bg-khaate-paper text-khaate-ink text-xs px-3 py-2 rounded shadow-lg font-sans">
          Including 1,204 who searched &ldquo;Maggi&rdquo; at 2 AM.
        </div>
      )}
    </div>
  );
}
