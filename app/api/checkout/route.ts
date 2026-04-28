import { NextResponse } from 'next/server';
import { createOrder, type Product } from '@/lib/payments';
import { getVerdict } from '@/lib/verdictStore';

export async function POST(req: Request) {
  let body: { product?: Product; verdictId?: string };
  try { body = await req.json(); }
  catch { return NextResponse.json({ error: { code: 'BAD_JSON' } }, { status: 400 }); }

  const product: Product = body.product ?? 'directors_cut';

  if (product === 'directors_cut') {
    if (!body.verdictId) return NextResponse.json({ error: { code: 'MISSING_VERDICT' } }, { status: 400 });
    if (!getVerdict(body.verdictId)) return NextResponse.json({ error: { code: 'VERDICT_NOT_FOUND' } }, { status: 404 });
    const order = await createOrder({ product: 'directors_cut', refId: body.verdictId });
    return NextResponse.json(order);
  }

  // roast — gated paid generation. refId is just a random nonce.
  const refId = Math.random().toString(36).slice(2, 10);
  const order = await createOrder({ product: 'roast', refId });
  return NextResponse.json(order);
}
