'use client';

const ROW_A = [
  { headline: 'Sir, this is a Wendy\'s.', name: 'R. M.', no: '0247' },
  { headline: 'Tera dietician quit kar gaya. Confirm kiya hai.', name: 'A. K.', no: '0892' },
  { headline: 'Bhai, yeh craving nahi, marriage hai.', name: 'P. S.', no: '0156' },
  { headline: 'Chalees biryani. Ek salad. Salad ek personality thi.', name: 'V. P.', no: '0613' },
  { headline: 'Top hour 3 AM. Sooraj concerned hai.', name: 'N. T.', no: '1102' },
];
const ROW_B = [
  { headline: '₹14,200 group orders pe. Robin Hood, ulta.', name: 'M. J.', no: '0741' },
  { headline: 'Chhe items. Do sau orders. Ek personality.', name: 'I. S.', no: '0388' },
  { headline: 'Cart 84 baar abandon. Therapy time.', name: 'D. R.', no: '0921' },
  { headline: 'Spicy ek baar order kiya. Tab se recover ho raha hai.', name: 'T. B.', no: '0512' },
  { headline: 'Maggi Inc. ne Diwali card bheja hai.', name: 'S. C.', no: '1304' },
];
const ROW_C = [
  { headline: '47 weeks wahi restaurant. Marriages mein bhi divorce ho jaata hai.', name: 'A. R.', no: '0099' },
  { headline: 'Late-night ratio 64%. Subah ne missing person file kara di.', name: 'K. V.', no: '0456' },
  { headline: '47 baar ₹0 tip. Delivery boy yaad rakhta hai.', name: 'L. M.', no: '0833' },
  { headline: 'Quinoa ek baar, January mein. Receipt hai humare paas.', name: 'O. F.', no: '1011' },
  { headline: 'Most-ordered item: "Extra Mayo".', name: 'B. P.', no: '0277' },
];

interface Card { headline: string; name: string; no: string; }

function Card({ headline, name, no, mobile = false }: Card & { mobile?: boolean }) {
  return (
    <div className={`paper rounded-sm shrink-0 mx-2 ${mobile ? 'w-[260px] p-4' : 'w-[320px] p-5 mx-3'}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[9px] tracking-[0.25em] text-khaate-blood">VERIFIED №{no}</span>
        <span className="font-mono text-[9px] tracking-[0.25em] text-khaate-ink/40">{name}</span>
      </div>
      <p className={`font-display leading-snug ${mobile ? 'text-base' : 'text-lg'}`}>&ldquo;{headline}&rdquo;</p>
    </div>
  );
}

function Row({ items, reverse = false, slow = false, mobile = false }: { items: Card[]; reverse?: boolean; slow?: boolean; mobile?: boolean }) {
  const repeated = [...items, ...items];
  const cls = slow ? 'animate-marquee-slow' : reverse ? 'animate-marquee-reverse' : 'animate-marquee';
  return (
    <div className="marquee-mask overflow-hidden">
      <div className={`flex ${cls} hover:[animation-play-state:paused]`}>
        {repeated.map((c, i) => <Card key={i} {...c} mobile={mobile} />)}
      </div>
    </div>
  );
}

export function ShameMarquee() {
  return (
    <>
      {/* Mobile: single row only */}
      <div className="md:hidden">
        <Row items={ROW_A} mobile />
      </div>
      {/* Desktop: three rows */}
      <div className="hidden md:block space-y-4 py-2">
        <Row items={ROW_A} />
        <Row items={ROW_B} reverse />
        <Row items={ROW_C} slow />
      </div>
    </>
  );
}
