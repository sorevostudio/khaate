import { NextResponse } from 'next/server';
import { verifyPayment } from '@/lib/payments';
import { getVerdict, markPremium } from '@/lib/verdictStore';

export async function POST(req: Request) {
  let body: { verdictId?: string; orderId?: string; paymentId?: string; signature?: string };
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: { code: 'BAD_JSON' } }, { status: 400 }); }
  const { verdictId, orderId, paymentId, signature } = body;
  if (!verdictId || !orderId || !paymentId || !signature) {
    return NextResponse.json({ error: { code: 'MISSING_FIELDS' } }, { status: 400 });
  }
  const verdict = getVerdict(verdictId);
  if (!verdict) return NextResponse.json({ error: { code: 'VERDICT_NOT_FOUND' } }, { status: 404 });

  if (!verifyPayment({ orderId, paymentId, signature })) {
    return NextResponse.json({ error: { code: 'BAD_SIGNATURE' } }, { status: 400 });
  }

  markPremium(verdictId);
  return NextResponse.json({ ok: true, premium: true });
}
