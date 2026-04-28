'use client';

import { useEffect, useRef, useState } from 'react';

export function TabTitleGuilt() {
  useEffect(() => {
    const original = document.title;
    const taunts = [
      'Khaate is judging you...',
      'Wapas aao, baat baaki hai 👀',
      'Tera roast ready hai bhai',
      'Bhaag mat, samne aa',
    ];
    let i = 0;
    let interval: ReturnType<typeof setInterval> | null = null;

    function onHide() {
      interval = setInterval(() => {
        document.title = taunts[i % taunts.length] ?? original;
        i++;
      }, 3000);
    }
    function onShow() {
      if (interval) clearInterval(interval);
      document.title = original;
    }
    function onVis() {
      if (document.hidden) onHide();
      else onShow();
    }
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      if (interval) clearInterval(interval);
      document.title = original;
    };
  }, []);
  return null;
}

export function BiryaniEasterEgg() {
  const [active, setActive] = useState(false);
  const buf = useRef('');

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key.length !== 1) return;
      buf.current = (buf.current + e.key.toLowerCase()).slice(-7);
      if (buf.current.endsWith('biryani')) {
        setActive(true);
        try {
          // eslint-disable-next-line no-console
          console.log('%cBiryani mode unlocked. Aap asli desi ho. 🫡', 'color:#FF5A1F;font-size:14px;font-weight:bold');
        } catch {}
        setTimeout(() => setActive(false), 4000);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!active) return null;

  const drops = Array.from({ length: 14 });
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-b from-khaate-gold/30 to-transparent animate-flash" />
      {drops.map((_, i) => (
        <span
          key={i}
          className="absolute text-3xl"
          style={{
            left: `${(i / drops.length) * 100 + Math.random() * 6}%`,
            animation: `fall ${2 + Math.random() * 2}s linear`,
            top: '-50px',
          }}
        >
          🍛
        </span>
      ))}
      <style jsx>{`
        @keyframes fall {
          0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}

export function IdleNudge() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function reset() {
      clearTimeout(timer);
      setShow(false);
      timer = setTimeout(() => setShow(true), 60_000);
    }
    reset();
    ['mousemove', 'scroll', 'keydown', 'touchstart'].forEach(e => window.addEventListener(e, reset, { passive: true }));
    return () => {
      clearTimeout(timer);
      ['mousemove', 'scroll', 'keydown', 'touchstart'].forEach(e => window.removeEventListener(e, reset));
    };
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => setShow(false)}
      className="fixed bottom-5 right-5 z-40 max-w-[300px] paper rounded-md p-4 text-left shadow-2xl animate-spring-up"
    >
      <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.25em] text-khaate-blood mb-1">
        <span className="inline-block w-2 h-2 rounded-full bg-khaate-blood animate-pulse" />
        KHAATE NOTIFICATION
      </div>
      <p className="font-display text-base text-khaate-ink leading-snug">
        Bhai zinda hai? Ya Zomato pe order kar raha hai chupke se? 👀
      </p>
      <p className="mt-1 font-mono text-[9px] tracking-[0.2em] text-khaate-ink/50">tap to dismiss</p>
    </button>
  );
}
