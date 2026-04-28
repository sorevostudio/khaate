import Link from 'next/link';

export default function VerdictNotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-khaate-ink">
      <div className="text-center max-w-md">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-khaate-blood mb-4">verdict not found</p>
        <h1 className="font-display text-5xl md:text-6xl font-light leading-tight mb-4">
          Yeh order <span className="italic text-khaate-ember">cancel</span> ho gaya.
        </h1>
        <p className="text-khaate-paper/60 mb-8">Refund mein 5-7 working days lagenge. Ya phir ek naya roast generate kar.</p>
        <Link href="/" className="px-6 py-3 bg-khaate-ember text-khaate-ink rounded-full font-medium inline-block hover:scale-[1.02] transition-transform">
          Roast me again →
        </Link>
        <p className="mt-6 font-mono text-[9px] tracking-[0.25em] text-khaate-paper/40">free roasts expire after 24 hours</p>
      </div>
    </main>
  );
}
