'use client';

const FRAGMENTS = [
  '₹2,847 spent on biryani this quarter',
  '14 orders placed after midnight',
  '"healthy bowl" ordered exactly once, in January',
  'Maggi at 03:14 AM. Tuesday. Twice.',
  'Same restaurant. 47 weeks running.',
  'Dietician unfollowed you in March',
  'Average order: ₹343. Average shame: priceless',
  '6 unique items in 142 orders',
  'Group order subsidised by you: ₹14,200',
  'Late-night ratio: 38%',
];

export function ReceiptTicker() {
  const repeated = [...FRAGMENTS, ...FRAGMENTS];
  return (
    <div className="marquee-mask overflow-hidden border-y border-khaate-paper/10 py-3 bg-khaate-ink-2/40">
      <div className="flex gap-12 animate-marquee whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-khaate-paper/55">
        {repeated.map((f, i) => (
          <span key={i} className="flex items-center gap-12">
            <span>{f}</span>
            <span aria-hidden className="text-khaate-ember/60">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
