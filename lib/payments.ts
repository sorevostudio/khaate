/**
 * Stub payments layer. In production this signs Razorpay orders + verifies
 * signatures with HMAC-SHA256. For the demo we keep it deterministic so the
 * unlock flow is testable end-to-end without real Razorpay credentials.
 *
 * To go live: set RAZORPAY_KEY_ID + RAZORPAY_KEY_SECRET env vars and the
 * stub branch is bypassed automatically.
 */

import crypto from 'node:crypto';

export const DIRECTOR_CUT_AMOUNT_INR = 49;

export interface OrderInit {
  orderId: string;
  amount: number; // paise
  currency: 'INR';
  keyId: string;
  stub: boolean;
}

const KEY_ID = process.env.RAZORPAY_KEY_ID ?? 'rzp_test_stub';
const KEY_SECRET = process.env.RAZORPAY_KEY_SECRET ?? 'stub_secret';
const isStub = !process.env.RAZORPAY_KEY_ID || KEY_ID === 'rzp_test_stub';

export async function createOrder(verdictId: string): Promise<OrderInit> {
  const amountPaise = DIRECTOR_CUT_AMOUNT_INR * 100;
  if (isStub) {
    return {
      orderId: `order_stub_${verdictId}_${Date.now().toString(36)}`,
      amount: amountPaise,
      currency: 'INR',
      keyId: KEY_ID,
      stub: true,
    };
  }
  // Real Razorpay order create
  const auth = Buffer.from(`${KEY_ID}:${KEY_SECRET}`).toString('base64');
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Basic ${auth}` },
    body: JSON.stringify({
      amount: amountPaise,
      currency: 'INR',
      receipt: `khaate_${verdictId}`.slice(0, 40),
      notes: { verdictId, product: 'khaate_directors_cut' },
    }),
  });
  if (!res.ok) throw new Error(`Razorpay create order failed: ${res.status}`);
  const json = await res.json() as { id: string; amount: number; currency: 'INR' };
  return { orderId: json.id, amount: json.amount, currency: json.currency, keyId: KEY_ID, stub: false };
}

export interface VerifyInput {
  orderId: string;
  paymentId: string;
  signature: string;
}

export function verifyPayment({ orderId, paymentId, signature }: VerifyInput): boolean {
  if (isStub) {
    // Stub: accept signatures that look like sha256 hex (64 chars) or "stub-sig"
    return signature === 'stub-sig' || /^[a-f0-9]{64}$/i.test(signature);
  }
  const expected = crypto
    .createHmac('sha256', KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export function isStubMode(): boolean {
  return isStub;
}
