import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getVerdict } from '@/lib/verdictStore';
import { VerdictShareBar } from './ShareBar';

interface Params { id: string }

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const v = getVerdict(id);
  if (!v) return { title: 'Khaate — Verdict not found' };
  const title = `Khaate — ${v.archetype}`;
  return {
    title,
    description: v.text.split('\n')[0],
    openGraph: {
      title,
      description: v.text.split('\n')[0],
      images: [`/api/og?archetype=${encodeURIComponent(v.archetype)}&text=${encodeURIComponent(v.text)}`],
    },
    twitter: { card: 'summary_large_image', title, description: v.text.split('\n')[0] },
  };
}

export default async function VerdictPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const v = getVerdict(id);
  if (!v) notFound();

  return (
    <main className="relative min-h-screen bg-khaate-ink grain overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-ember-radial pointer-events-none" />

      {/* Slim verdict header */}
      <header className="relative z-20 w-full px-6 md:px-12 py-5 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-tight hover:text-khaate-ember transition-colors">khaate</Link>
        <Link
          href="/"
          className="px-4 py-2 border border-khaate-paper/20 rounded-full text-xs md:text-sm hover:bg-khaate-paper/5 transition-colors font-mono uppercase tracking-[0.15em]"
        >
          ← Roast someone else
        </Link>
      </header>

      <section className="relative z-10 w-full px-6 md:px-12 pt-6 md:pt-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT — dossier intro */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-8 self-start">
            <div className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-khaate-blood flex items-center gap-3 flex-wrap">
              <span className="inline-block w-8 h-px bg-khaate-blood" />
              <span>FILE OPENED</span>
              <span className="text-khaate-paper/30">·</span>
              <span className="text-khaate-paper/55">CASE №{v.verdictNo}</span>
            </div>

            <h1 className="font-display font-light display-tight text-[clamp(40px,5.5vw,76px)] bleed">
              <span className="block text-khaate-paper/65">The verdict</span>
              <span className="block italic text-khaate-ember">is in.</span>
            </h1>

            <p className="font-display text-lg md:text-2xl font-light text-khaate-paper/70 max-w-[36ch] leading-snug">
              We pulled <span className="text-khaate-paper">{v.stats.totalOrders} orders</span>, ran them through the AI, and assigned you to one of six archetypes.
              {' '}<span className="italic text-khaate-gold">It is not flattering.</span>
            </p>

            <div className="flex items-center gap-4 flex-wrap pt-2">
              <div className="stamp text-khaate-blood text-[11px] font-bold animate-stamp-slam">
                CERTIFIED · KHAATA
              </div>
              <span className="font-mono text-[10px] tracking-[0.25em] text-khaate-paper/40 uppercase">expires in 24 hrs</span>
            </div>

            <VerdictShareBar archetype={v.archetype} text={v.text} id={v.id} />

            {/* Director's Cut — compact */}
            <aside className="mt-8 grid grid-cols-1 md:grid-cols-5 rounded-sm overflow-hidden">
              <div className="md:col-span-3 bg-khaate-blood p-6 text-khaate-paper">
                <p className="font-mono text-[9px] tracking-[0.35em] text-khaate-gold mb-2 flex items-center gap-2">
                  <span className="inline-block w-5 h-px bg-khaate-gold" />
                  DIRECTOR&rsquo;S CUT · ₹49
                </p>
                <p className="font-display text-2xl font-light leading-tight mb-3">
                  Yeh toh <span className="italic text-khaate-gold">trailer</span> tha.
                </p>
                <ul className="text-[13px] text-khaate-paper/85 space-y-1 mb-4">
                  <li>· 3x lamba roast</li>
                  <li>· Audio version, apni awaaz mein</li>
                  <li>· 5 meme templates</li>
                </ul>
                <button className="px-5 py-2.5 bg-khaate-paper text-khaate-ink rounded-full text-xs font-medium hover:bg-khaate-gold transition-colors">
                  ₹49 do, sab dikhao →
                </button>
              </div>
              <div className="md:col-span-2 bg-khaate-ink-2 p-6 flex flex-col justify-center border-t md:border-t-0 md:border-l border-khaate-paper/10">
                <p className="font-display text-base text-khaate-paper/85 leading-snug">
                  Free deletes in <span className="text-khaate-ember">24 hrs.</span>
                </p>
                <p className="font-display text-base italic text-khaate-paper">
                  Director&rsquo;s Cut is forever.
                </p>
              </div>
            </aside>
          </aside>

          {/* RIGHT — the verdict card */}
          <div className="lg:col-span-7">
            <article aria-label="Your roast verdict" className="paper rounded-sm p-7 md:p-10 relative overflow-hidden">
              <div aria-hidden className="absolute -top-8 -right-6 font-display text-[180px] md:text-[240px] leading-none text-khaate-blood/[0.06] select-none pointer-events-none">
                {String(v.verdictNo).slice(0, 1)}
              </div>

              <div className="relative flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] tracking-[0.35em] text-khaate-blood">FAISLA</span>
                <span className="font-mono text-[10px] tracking-[0.25em] text-khaate-ink/45">VERDICT №{v.verdictNo}</span>
              </div>

              <p className="relative font-display text-3xl md:text-5xl text-khaate-blood font-light leading-[1.05] mb-6 tracking-tight">
                {v.archetype}
              </p>

              <div className="relative border-t border-dashed border-khaate-ink/20 pt-6">
                <pre className="font-display text-xl md:text-3xl leading-[1.25] whitespace-pre-wrap font-light text-khaate-ink">
                  {v.text}
                </pre>
              </div>

              <div className="relative mt-8 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-5 border-t border-dashed border-khaate-ink/20 pt-6">
                <Stat label="orders" value={v.stats.totalOrders} />
                <Stat label="spent" value={`₹${v.stats.totalSpent.toLocaleString('en-IN')}`} />
                <Stat label="late-night" value={v.stats.lateNightOrders} />
                <Stat label="avg / order" value={`₹${v.stats.avgOrderValue}`} />
                <Stat label="usual spot" value={v.stats.favoriteRestaurant} colSpan={2} />
                <Stat label="favourite" value={v.stats.favoriteItem} colSpan={3} />
              </div>

              <div className="relative mt-8 pt-4 border-t border-dashed border-khaate-ink/20 font-mono text-[9px] tracking-[0.3em] text-khaate-ink/45 flex flex-wrap gap-y-2 justify-between uppercase">
                <span>khaate.app/verdict/{v.id}</span>
                <span>khaate-certified khaata</span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value, colSpan = 1 }: { label: string; value: string | number; colSpan?: 1 | 2 | 3 }) {
  const span = colSpan === 3 ? 'col-span-2 md:col-span-3' : colSpan === 2 ? 'col-span-2' : '';
  return (
    <div className={span}>
      <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-khaate-ink/45">{label}</div>
      <div className="text-base font-medium mt-0.5">{value}</div>
    </div>
  );
}
