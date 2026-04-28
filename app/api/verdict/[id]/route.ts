import { NextResponse } from 'next/server';
import { getVerdict } from '@/lib/verdictStore';

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const v = getVerdict(id);
  if (!v) return NextResponse.json({ error: { code: 'NOT_FOUND' } }, { status: 404 });
  return NextResponse.json({ verdict: v });
}
