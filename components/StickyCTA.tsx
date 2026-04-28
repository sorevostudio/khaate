'use client';

import { useEffect, useState } from 'react';

/**
 * Mobile sticky CTA at the bottom — appears after hero scrolls out,
 * hides when footer enters view. Triggers the same RoastFlow.start.
 */
export function StickyCTA({ onClick }: { onClick: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.querySelector('#hero-cta-anchor');
    const footerEl = document.querySelector('#footer-anchor');
    if (!heroEl || !footerEl) return;

    let heroVisible = true;
    let footerVisible = false;

    const update = () => setVisible(!heroVisible && !footerVisible);

    const heroObs = new IntersectionObserver(
      ([entry]) => { heroVisible = !!entry?.isIntersecting; update(); },
      { threshold: 0 },
    );
    const footObs = new IntersectionObserver(
      ([entry]) => { footerVisible = !!entry?.isIntersecting; update(); },
      { threshold: 0 },
    );
    heroObs.observe(heroEl);
    footObs.observe(footerEl);
    return () => { heroObs.disconnect(); footObs.disconnect(); };
  }, []);

  return (
    <div
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 px-4 pb-4 pt-3 transition-transform duration-300 ${visible ? 'translate-y-0' : 'translate-y-full'}`}
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 16px)' }}
    >
      <div className="bg-khaate-ink/95 backdrop-blur-md rounded-full p-1 shadow-[0_-10px_40px_-5px_rgba(0,0,0,0.6)] border border-khaate-paper/10">
        <button
          type="button"
          onClick={onClick}
          className="w-full px-6 py-3.5 bg-khaate-ember text-khaate-ink rounded-full text-base font-semibold active:scale-[0.98] transition-transform touch-manipulation select-none"
        >
          Roast meri aukaat →
        </button>
      </div>
    </div>
  );
}
