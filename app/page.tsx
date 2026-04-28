'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ReceiptTicker } from '@/components/ReceiptTicker';
import { RoastCounter } from '@/components/RoastCounter';
import { ArchetypeCard } from '@/components/ArchetypeCard';
import { ShameMarquee } from '@/components/ShameMarquee';
import { StepCarousel } from '@/components/StepCarousel';
import { RoastFlow, type RoastFlowHandle } from '@/components/RoastFlow';
import { SpiceMeter } from '@/components/SpiceMeter';
import { HeroBackdrop } from '@/components/HeroBackdrop';
import { StickyCTA } from '@/components/StickyCTA';
import { TabTitleGuilt, BiryaniEasterEgg, IdleNudge } from '@/components/EasterEggs';

const ARCHETYPES = [
  { numeral: 'I', name: 'Biryani Monogamist', flavor: 'Wahi restaurant. 47 Sundays.', stat: '87% repeat', back: 'Yeh craving nahi, marriage hai bhai.' },
  { numeral: 'II', name: 'Teen Baje Maggi Mafia', flavor: 'Tu sota nahi. Tu marinate hota hai.', stat: '64% late-night', back: 'Sooraj ne missing declare kara di.' },
  { numeral: 'III', name: 'Healthy Honesty Dushman', flavor: 'Ek quinoa. Chalees biryani.', stat: '1 salad / saal', back: 'Salad ek personality thi, meal nahi.' },
  { numeral: 'IV', name: 'Cart Chhod Dene Wala', flavor: 'Cart bharta. Checkout nahi.', stat: '84 abandons', back: 'Therapist iss ko unresolved bolte hain.' },
  { numeral: 'V', name: 'Wahi 4 Item Wala', flavor: 'Tera palate nahi, ek loop hai.', stat: '6 unique', back: 'Variety mar gayi. Tu funeral mein nahi gaya.' },
  { numeral: 'VI', name: 'Group Order Shikar', flavor: 'Hamesha tu hi pay. Bewakoof Robin Hood.', stat: '₹14k subsidise', back: 'Settle nahi karega koi. Bata diya.' },
];

export default function Home() {
  const roastRef = useRef<RoastFlowHandle>(null);

  return (
    <>
      <TabTitleGuilt />
      <BiryaniEasterEgg />
      <IdleNudge />

      <main className="relative min-h-screen overflow-hidden bg-khaate-ink grain">
        <div aria-hidden className="absolute inset-0 bg-ember-radial pointer-events-none" />
        <div aria-hidden className="absolute inset-0 bg-gold-radial pointer-events-none" />

        {/* TOP NAV — sticky, transparent, slim on mobile */}
        <header className="fixed top-0 inset-x-0 z-30 w-full px-4 md:px-12 h-[52px] md:h-auto md:py-5 flex items-center justify-between bg-khaate-ink/60 md:bg-gradient-to-b md:from-khaate-ink/90 md:via-khaate-ink/50 md:to-transparent backdrop-blur-md md:backdrop-blur-[2px]">
          <Link href="/" className="font-display text-lg md:text-2xl tracking-tight">khaate</Link>
          <div className="flex items-center gap-3 md:gap-4">
            <RoastCounter />
            <span className="hidden md:inline font-mono text-[10px] uppercase tracking-[0.25em] text-khaate-paper/50">
              built on swiggy mcp
            </span>
          </div>
        </header>
        <div aria-hidden className="h-[52px] md:h-20" />

        {/* HERO — fits in one mobile viewport */}
        <section className="relative z-10 w-full px-4 md:px-12 pt-6 md:pt-14 pb-12 md:pb-14">
          <HeroBackdrop />

          <div className="relative w-full grid grid-cols-12 gap-6 items-start">
            {/* CLASSIFIED stamp — desktop only */}
            <div aria-hidden className="hidden md:block absolute top-0 right-0 origin-center animate-stamp-slam z-20">
              <div className="stamp text-khaate-blood font-bold text-[11px]">
                CLASSIFIED · EVIDENCE
              </div>
            </div>

            <div className="col-span-12 md:col-span-11">
              {/* Eyebrow */}
              <div className="font-mono text-[9px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.35em] text-khaate-gold mb-4 md:mb-5 flex items-center gap-2 md:gap-3 flex-wrap">
                <span className="inline-block w-6 md:w-8 h-px bg-khaate-gold" />
                <span>EST. 2026</span>
                <span className="text-khaate-paper/30">·</span>
                <span>VOL.01</span>
                <span className="hidden md:inline text-khaate-paper/30">·</span>
                <span className="hidden md:inline">BENGALURU</span>
                <span className="text-khaate-paper/30">·</span>
                <span className="text-khaate-blood">RECORDS</span>
              </div>

              {/* HEADLINE */}
              <h1 className="font-display font-light display-tight text-[clamp(36px,9vw,96px)] bleed">
                <span className="block animate-word-rise word-rise-delay-1">
                  <span className="text-khaate-paper/85">Tera</span>{' '}
                  <span className="text-khaate-paper">Swiggy</span>{' '}
                  <span className="italic text-khaate-paper/85">ki</span>{' '}
                  <span className="relative inline-block italic text-khaate-ember">
                    aukaat
                    <span aria-hidden className="absolute -bottom-1 md:-bottom-2 left-0 right-0 h-[2px] md:h-[4px] bg-khaate-gold origin-left animate-underline-draw" />
                  </span>
                  <span className="italic">,</span>{' '}
                  <span className="text-khaate-paper">ek</span>{' '}
                  <span className="italic text-khaate-blood">card</span>{' '}
                  <span className="text-khaate-paper">mein.</span>
                </span>
              </h1>

              {/* Devanagari accent */}
              <div className="mt-4 md:mt-7 flex items-center gap-3 animate-fade-up">
                <span className="text-khaate-blood/80 font-display text-lg md:text-2xl">खाते</span>
                <span className="h-px w-6 md:w-8 bg-khaate-blood/40" />
                <span className="font-mono text-[9px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.3em] text-khaate-blood">
                  receipt therapist
                </span>
              </div>

              {/* Subhead */}
              <div className="mt-5 md:mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end">
                <div className="md:col-span-7 space-y-1 font-display text-lg md:text-3xl font-light leading-[1.25] md:leading-[1.2] animate-word-rise word-rise-delay-3">
                  <p className="text-khaate-paper">
                    AI ne <span className="italic text-khaate-ember">sab</span> dekha hai.
                  </p>
                  <p className="text-khaate-paper/85">
                    Biryani count. 3 AM Maggi.{' '}
                    <span className="italic text-khaate-gold">Wo</span> wala order.
                  </p>
                  <p className="hidden md:block text-khaate-paper/65 italic">
                    Ab tu bhi dekh.
                  </p>
                </div>
                <div id="hero-cta-anchor" className="md:col-span-5 flex flex-col items-stretch md:items-start gap-4 md:gap-5 animate-word-rise word-rise-delay-4">
                  <RoastFlow ref={roastRef} />
                  <div className="self-center md:self-auto">
                    <SpiceMeter />
                  </div>
                </div>
              </div>

              {/* Caution-tape — desktop only */}
              <div className="hidden md:block mt-14 relative">
                <div className="caution-tape h-7 -rotate-[1.5deg] origin-left animate-tape-jitter" />
                <div className="absolute inset-0 flex items-center justify-center -rotate-[1.5deg]">
                  <span className="bg-khaate-ink px-4 py-0.5 font-mono text-[11px] uppercase tracking-[0.3em] text-khaate-gold">
                    crossing this line means you accept the verdict
                  </span>
                </div>
              </div>
            </div>

            {/* Vertical rail — desktop */}
            <div className="hidden md:flex col-span-1 justify-end self-stretch items-center pt-12">
              <div className="flex flex-col items-center gap-6">
                <div className="font-mono text-[10px] tracking-[0.35em] text-khaate-paper/40 [writing-mode:vertical-rl] rotate-180">
                  HYPERBRAIN · NOT YOUR FRIEND · NEVER WAS
                </div>
                <div className="w-px h-24 bg-gradient-to-b from-khaate-ember/60 via-khaate-gold/40 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <ReceiptTicker />

        {/* HOW IT WORKS */}
        <section className="relative z-10 w-full px-4 md:px-12 py-14 md:py-32">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-khaate-ember mb-3">section ii</div>
          <h2 className="font-display text-3xl md:text-6xl font-light display-tight max-w-3xl mb-8 md:mb-14">
            Three steps. <span className="italic text-khaate-gold">Zero dignity.</span>
          </h2>
          <StepCarousel />
        </section>

        {/* ARCHETYPES */}
        <section className="relative z-10 w-full px-4 md:px-12 py-14 md:py-28 border-t border-khaate-paper/10">
          <div className="flex items-end justify-between mb-8 md:mb-12 flex-wrap gap-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-khaate-ember mb-3">section iii</div>
              <h2 className="font-display text-3xl md:text-6xl font-light display-tight max-w-2xl">
                Six archetypes.<br className="md:hidden" />
                <span className="italic text-khaate-gold"> Pick your shame.</span>
              </h2>
            </div>
            <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-khaate-paper/50 max-w-[20ch]">
              tap any card. it gets worse.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {ARCHETYPES.map(a => <ArchetypeCard key={a.numeral} {...a} />)}
          </div>
        </section>

        {/* HALL OF SHAME */}
        <section className="relative z-10 py-14 md:py-28 border-t border-khaate-paper/10">
          <div className="w-full px-4 md:px-12 mb-6 md:mb-10">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-khaate-ember mb-3">section iv</div>
            <h2 className="font-display text-3xl md:text-6xl font-light display-tight">
              Hall of <span className="italic text-khaate-blood">shame.</span>
            </h2>
            <p className="mt-3 md:mt-4 font-sans text-sm md:text-base text-khaate-paper/60 max-w-xl">
              Real verdicts. Redacted names. Permanent record.
            </p>
          </div>
          <ShameMarquee />
        </section>

        {/* BRAND FLEX */}
        <div aria-hidden className="overflow-hidden mt-8 md:mt-12 px-2">
          <div className="font-display text-[28vw] md:text-[20vw] leading-[0.85] khaate-outline text-center select-none whitespace-nowrap">
            KHAATE
          </div>
          <p className="text-center mt-2 md:mt-4 font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-khaate-paper/40">
            ab screenshot le, group mein bhej.
          </p>
        </div>

        {/* FOOTER */}
        <footer id="footer-anchor" className="relative z-10 bg-khaate-ink-2 border-t border-khaate-paper/10 mt-12 md:mt-16">
          <div className="w-full px-4 md:px-12 py-8 md:py-10 flex flex-col md:grid md:grid-cols-3 gap-5 md:gap-6 text-sm">
            <div>
              <div className="font-display text-2xl mb-2">khaate</div>
              <p className="text-khaate-paper/55 max-w-[28ch] text-xs md:text-sm">A HyperBrain Labs experiment. Tera dietician warn ho gaya.</p>
            </div>
            <div className="text-khaate-paper/55 text-xs md:text-sm">
              Built on Swiggy MCP.<br />
              <span className="text-khaate-paper/40">Tera data roast hota hai, store nahi.</span>
            </div>
            <div className="flex md:flex-col md:items-end gap-4 md:gap-1 text-xs md:text-sm">
              <Link href="/privacy" className="hover:text-khaate-ember">Privacy</Link>
              <Link href="/terms" className="hover:text-khaate-ember">Terms</Link>
              <a href="https://twitter.com/khaate" className="hover:text-khaate-ember">@khaate</a>
            </div>
          </div>
        </footer>

        {/* MOBILE STICKY CTA */}
        <StickyCTA onClick={() => roastRef.current?.start(false)} />
      </main>
    </>
  );
}
