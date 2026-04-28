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
  product: string;
  amountInr: number;
  name: string;
  description: string;
}

/**
 * Razorpay paywall trigger. Calls onPaid() when payment is verified.
 * Auto-falls back to instant stub flow when stub keys are present.
 */
export function usePaywall() {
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

  async function pay(opts: { product: 'roast' | 'directors_cut'; verdictId?: string; onPaid: () => void | Promise<void>; }) {
    setBusy(true);
    setError(null);
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product: opts.product, verdictId: opts.verdictId }),
      });
      const init = (await r.json()) as CheckoutInit;
      if (!r.ok) throw new Error('Checkout init failed');

      async function finalize(orderId: string, paymentId: string, signature: string) {
        const verify = await fetch('/api/checkout/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ product: opts.product, verdictId: opts.verdictId, orderId, paymentId, signature }),
        });
        if (!verify.ok) throw new Error('Verify failed');
        if ('vibrate' in navigator) navigator.vibrate?.([20, 40, 20]);
        await opts.onPaid();
      }

      if (init.stub) {
        await new Promise(r => setTimeout(r, 700));
        await finalize(init.orderId, `pay_stub_${Date.now()}`, 'stub-sig');
        return;
      }

      if (!window.Razorpay) throw new Error('Razorpay SDK loading — try again');
      const rzp = new window.Razorpay({
        key: init.keyId,
        amount: init.amount,
        currency: init.currency,
        name: init.name,
        description: init.description,
        order_id: init.orderId,
        theme: { color: '#FF5A1F' },
        handler: async resp => {
          try {
            await finalize(resp.razorpay_order_id, resp.razorpay_payment_id, resp.razorpay_signature);
          } catch (err) { setError((err as Error).message); }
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

  return { pay, busy, error };
}
