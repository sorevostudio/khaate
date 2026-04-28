'use client';

import { useEffect, useState } from 'react';

declare global {
  interface Window {
    Razorpay?: new (options: RzpOptions) => { open: () => void };
  }
}

interface RzpOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: Record<string, string>;
  theme?: { color: string };
  handler: (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => void;
  modal?: { ondismiss?: () => void };
}

interface CheckoutInit {
  orderId: string;
  amount: number;
  currency: 'INR';
  keyId: string;
  stub: boolean;
  amountInr: number;
  name: string;
  description: string;
}

export function DirectorsCut({ verdictId, alreadyPremium }: { verdictId: string; alreadyPremium?: boolean }) {
  const [premium, setPremium] = useState(!!alreadyPremium);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.querySelector('script[data-rzp]')) return;
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.async = true;
    s.dataset.rzp = '1';
    document.body.appendChild(s);
  }, []);

  async function startCheckout() {
    setBusy(true);
    setError(null);
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verdictId }),
      });
      const init = await r.json() as CheckoutInit;
      if (!r.ok) throw new Error('Checkout init failed');

      // Stub mode → simulate payment locally
      if (init.stub) {
        await new Promise(r => setTimeout(r, 800));
        const verify = await fetch('/api/checkout/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            verdictId,
            orderId: init.orderId,
            paymentId: `pay_stub_${Date.now()}`,
            signature: 'stub-sig',
          }),
        });
        if (!verify.ok) throw new Error('Verify failed');
        setPremium(true);
        if ('vibrate' in navigator) navigator.vibrate?.([20, 40, 20]);
        return;
      }

      // Real Razorpay
      if (!window.Razorpay) throw new Error('Razorpay SDK not loaded — try again');
      const rzp = new window.Razorpay({
        key: init.keyId,
        amount: init.amount,
        currency: init.currency,
        name: init.name,
        description: init.description,
        order_id: init.orderId,
        theme: { color: '#FF5A1F' },
        handler: async (resp) => {
          try {
            const verify = await fetch('/api/checkout/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                verdictId,
                orderId: resp.razorpay_order_id,
                paymentId: resp.razorpay_payment_id,
                signature: resp.razorpay_signature,
              }),
            });
            if (!verify.ok) throw new Error('Signature failed');
            setPremium(true);
            if ('vibrate' in navigator) navigator.vibrate?.([20, 40, 20]);
          } catch (err) {
            setError((err as Error).message);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.open();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (premium) {
    return (
      <aside className="mt-8 rounded-sm overflow-hidden bg-khaate-blood p-6 text-khaate-paper">
        <p className="font-mono text-[9px] tracking-[0.35em] text-khaate-gold mb-2 flex items-center gap-2">
          <span className="inline-block w-5 h-px bg-khaate-gold" />
          DIRECTOR&rsquo;S CUT · UNLOCKED ✓
        </p>
        <p className="font-display text-2xl font-light leading-tight">
          Saari band baj gayi. <span className="italic text-khaate-gold">Permanent record.</span>
        </p>
        <p className="text-sm text-khaate-paper/85 mt-3">
          Tera Director&rsquo;s Cut neeche hai. Audio aur meme templates jaldi aa rahe hain.
        </p>
      </aside>
    );
  }

  return (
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
        <button
          type="button"
          onClick={startCheckout}
          disabled={busy}
          className="px-5 py-2.5 bg-khaate-paper text-khaate-ink rounded-full text-xs font-medium hover:bg-khaate-gold transition-colors touch-manipulation select-none disabled:opacity-60"
        >
          {busy ? 'Razorpay khol raha hoon…' : '₹49 do, sab dikhao →'}
        </button>
        {error && <p className="mt-3 font-mono text-[10px] text-khaate-gold uppercase tracking-[0.2em]">{error}</p>}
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
  );
}
