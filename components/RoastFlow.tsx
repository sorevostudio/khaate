'use client';

import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { usePaywall } from './PaywallButton';

const LOADER_LINES = [
  'Tera Swiggy ki kundali nikaal raha hoon...',
  '458 orders mile. Hawww. Itna?',
  'Biryani count kar raha hoon... ruk yaar.',
  'Dietician ko email forward kar diya.',
  '3 AM Maggi wala scene highlight ho gaya.',
  'Roast taiyaar. Pehle saans le le, beta.',
];

type Phase = 'idle' | 'paying' | 'loading';

export interface RoastFlowHandle {
  start: () => void;
}

export const RoastFlow = forwardRef<RoastFlowHandle, object>(function RoastFlow(_props, ref) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('idle');
  const [lineIdx, setLineIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fetchRef = useRef<Promise<{ id: string } | null> | null>(null);
  const { pay, busy: paying, error: payError } = usePaywall();

  function startLoader() {
    setLineIdx(0);
    setPhase('loading');
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) navigator.vibrate?.(15);

    fetchRef.current = (async () => {
      try {
        const res = await fetch('/api/roast', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({}),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error?.message ?? 'Kuch toh gadbad hai');
        return { id: json.id as string };
      } catch (e) {
        setError((e as Error).message);
        return null;
      }
    })();
  }

  function start() {
    if (phase !== 'idle') return;
    setError(null);
    setPhase('paying');
    pay({
      product: 'roast',
      onPaid: () => {
        startLoader();
      },
    }).catch(() => {
      setPhase('idle');
    });
  }

  useImperativeHandle(ref, () => ({ start }));

  // Reset to idle if pay was cancelled
  useEffect(() => {
    if (phase === 'paying' && !paying) {
      // pay() returned but no roast started — modal was dismissed
      const t = setTimeout(() => {
        setPhase(p => (p === 'paying' ? 'idle' : p));
      }, 200);
      return () => clearTimeout(t);
    }
  }, [phase, paying]);

  useEffect(() => {
    if (phase !== 'loading') return;
    if (lineIdx >= LOADER_LINES.length - 1) {
      const t = setTimeout(async () => {
        const r = await fetchRef.current;
        if (r?.id) {
          if ('vibrate' in navigator) navigator.vibrate?.(40);
          router.push(`/verdict/${r.id}`);
        } else {
          setPhase('idle');
        }
      }, 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIdx(i => i + 1);
      if ('vibrate' in navigator) navigator.vibrate?.(15);
    }, 900);
    return () => clearTimeout(t);
  }, [phase, lineIdx, router]);

  const loadingOverlay = phase === 'loading' && typeof document !== 'undefined'
    ? createPortal(
        <div
          className="fixed inset-0 z-[9999] bg-khaate-ink/95 backdrop-blur-md flex items-center justify-center px-6"
          aria-live="polite"
          role="status"
          style={{ width: '100vw', height: '100vh' }}
        >
          <div className="text-center max-w-2xl">
            <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] text-khaate-ember mb-6 md:mb-8">processing evidence</p>
            <p className="font-display text-2xl md:text-5xl text-khaate-paper font-light leading-[1.18] min-h-[2em]">
              {LOADER_LINES[lineIdx]}
            </p>
            <div className="mt-10 md:mt-12 flex justify-center gap-1.5" aria-hidden>
              {LOADER_LINES.map((_, i) => (
                <span
                  key={i}
                  className={`h-[2px] transition-all duration-500 ${
                    i < lineIdx ? 'w-8 bg-khaate-ember' : i === lineIdx ? 'w-12 bg-khaate-gold' : 'w-8 bg-khaate-paper/15'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>,
        document.body,
      )
    : null;

  useEffect(() => {
    if (phase !== 'loading') return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = original; };
  }, [phase]);

  const isBusy = phase !== 'idle';

  return (
    <>
      {loadingOverlay}
      <div className="flex flex-col items-stretch md:items-start gap-2 w-full md:w-auto">
        <button
          type="button"
          onClick={start}
          disabled={isBusy}
          className="group spice-cursor relative w-full md:w-auto px-8 md:px-10 py-4 bg-khaate-ember text-khaate-ink font-semibold rounded-full text-base md:text-lg shadow-[0_0_0_1px_rgba(255,90,31,0.4),0_15px_40px_-10px_rgba(255,90,31,0.5)] hover:shadow-[0_0_0_1px_rgba(255,90,31,0.6),0_20px_50px_-10px_rgba(255,90,31,0.7)] md:hover:animate-wobble active:scale-[0.98] transition-all touch-manipulation select-none disabled:opacity-60"
        >
          {phase === 'paying' ? 'Razorpay khol raha hoon…' : 'Roast meri aukaat · ₹19 →'}
        </button>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-khaate-paper/45 text-center md:text-left">
          ₹19 · UPI accepted · single roast · screenshot ready
        </p>
        {(error || payError) && <p className="text-sm text-khaate-blood pt-2 font-mono">{error ?? payError}</p>}
      </div>
    </>
  );
});
