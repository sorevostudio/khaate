import { NextResponse } from 'next/server';
import { createOrder, DIRECTOR_CUT_AMOUNT_INR } from '@/lib/payments';
import { getVerdict } from '@/lib/verdictStore';

export async function POST(req: Request) {
  let body: { verdictId?: string };
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: { code: 'BAD_JSON' } }, { status: 400 }); }
  const { verdictId } = body;
  if (!verdictId) return NextResponse.json({ error: { code: 'MISSING_VERDICT' } }, { status: 400 });
  if (!getVerdict(verdictId)) return NextResponse.json({ error: { code: 'VERDICT_NOT_FOUND' } }, { status: 404 });

  const order = await createOrder(verdictId);
  return NextResponse.json({
    ...order,
    product: 'directors_cut',
    amountInr: DIRECTOR_CUT_AMOUNT_INR,
    name: 'Khaate Director’s Cut',
    description: 'Full roast + audio + meme templates',
  });
}
