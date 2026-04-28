/**
 * Razorpay integration. Two products:
 *  1. ROAST_GENERATION (₹19) — gates the actual roast (the paywall)
 *  2. DIRECTORS_CUT (₹49) — premium upgrade on existing verdict
 *
 * In stub mode (no RAZORPAY_KEY_ID set) the verifyPayment accepts a
 * deterministic 'stub-sig' signature so dev/preview flows still work.
 */

import crypto from 'node:crypto';

export const ROAST_AMOUNT_INR = 19;
export const DIRECTOR_CUT_AMOUNT_INR = 49;

export type Product = 'roast' | 'directors_cut';

export interface OrderInit {
  orderId: string;
  amount: number; // paise
  currency: 'INR';
  keyId: string;
  stub: boolean;
  product: Product;
  amountInr: number;
  name: string;
  description: string;
}

const KEY_ID = process.env.RAZORPAY_KEY_ID ?? 'rzp_test_stub';
const KEY_SECRET = process.env.RAZORPAY_KEY_SECRET ?? 'stub_secret';
const isStub = !process.env.RAZORPAY_KEY_ID || KEY_ID === 'rzp_test_stub';

const PRODUCTS: Record<Product, { inr: number; name: string; description: string }> = {
  roast: { inr: ROAST_AMOUNT_INR, name: 'Khaate Roast', description: 'AI roast of your Swiggy receipts' },
  directors_cut: { inr: DIRECTOR_CUT_AMOUNT_INR, name: 'Khaate Director\'s Cut', description: 'Full roast + audio + meme templates' },
};

export async function createOrder(opts: { product: Product; refId: string }): Promise<OrderInit> {
  const meta = PRODUCTS[opts.product];
  const amountPaise = meta.inr * 100;

  if (isStub) {
    return {
      orderId: `order_stub_${opts.product}_${opts.refId}_${Date.now().toString(36)}`,
      amount: amountPaise,
      currency: 'INR',
      keyId: KEY_ID,
      stub: true,
      product: opts.product,
      amountInr: meta.inr,
      name: meta.name,
      description: meta.description,
    };
  }

  const auth = Buffer.from(`${KEY_ID}:${KEY_SECRET}`).toString('base64');
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Basic ${auth}` },
    body: JSON.stringify({
      amount: amountPaise,
      currency: 'INR',
      receipt: `kh_${opts.product}_${opts.refId}`.slice(0, 40),
      notes: { refId: opts.refId, product: `khaate_${opts.product}` },
    }),
  });
  if (!res.ok) throw new Error(`Razorpay create order failed: ${res.status}`);
  const json = await res.json() as { id: string; amount: number; currency: 'INR' };
  return {
    orderId: json.id, amount: json.amount, currency: json.currency, keyId: KEY_ID, stub: false,
    product: opts.product, amountInr: meta.inr, name: meta.name, description: meta.description,
  };
}

export interface VerifyInput {
  orderId: string;
  paymentId: string;
  signature: string;
}

export function verifyPayment({ orderId, paymentId, signature }: VerifyInput): boolean {
  if (isStub) {
    return signature === 'stub-sig' || /^[a-f0-9]{64}$/i.test(signature);
  }
  const expected = crypto
    .createHmac('sha256', KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  } catch {
    return false;
  }
}

export function isStubMode(): boolean {
  return isStub;
}
