/**
 * Pay-tokens: short-lived proof that a user paid ₹19 and is allowed to
 * generate a roast. Stored in an HTTP-only cookie set after Razorpay verify.
 *
 * Token = HMAC(secret, "roast" + nonce + expiresAt). Single-use enforced
 * via in-memory consumed-set.
 */

import crypto from 'node:crypto';

const SECRET = process.env.PAY_TOKEN_SECRET ?? 'khaate-dev-pay-secret-change-me';
const TTL_MS = 30 * 60 * 1000; // 30-min window to spend the token

declare global {

  var __khaateConsumedTokens: Set<string> | undefined;
}
const consumed: Set<string> = globalThis.__khaateConsumedTokens ?? (globalThis.__khaateConsumedTokens = new Set());

export interface IssuedToken {
  token: string;
  expiresAt: number;
}

export function issueRoastToken(): IssuedToken {
  const nonce = crypto.randomBytes(8).toString('hex');
  const expiresAt = Date.now() + TTL_MS;
  const sig = crypto.createHmac('sha256', SECRET).update(`roast.${nonce}.${expiresAt}`).digest('hex').slice(0, 24);
  return { token: `${nonce}.${expiresAt}.${sig}`, expiresAt };
}

export function verifyAndConsumeToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [nonce, expiresAtStr, sig] = parts as [string, string, string];
  const expiresAt = Number(expiresAtStr);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;
  const expected = crypto.createHmac('sha256', SECRET).update(`roast.${nonce}.${expiresAt}`).digest('hex').slice(0, 24);
  if (sig !== expected) return false;
  if (consumed.has(token)) return false;
  consumed.add(token);
  // GC old consumed tokens periodically
  if (consumed.size > 5000) {
    const cutoff = Date.now() - TTL_MS;
    for (const t of consumed) {
      const ts = Number(t.split('.')[1] ?? 0);
      if (ts < cutoff) consumed.delete(t);
    }
  }
  return true;
}

export const ROAST_TOKEN_COOKIE = 'kh_pay';
