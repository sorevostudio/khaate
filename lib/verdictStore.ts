// Tiny in-memory verdict store keyed by short id.
// In production this is the API + Mongo. For the demo we keep it
// process-local — survives navigations within the same Next dev server.

export interface StoredVerdict {
  id: string;
  archetype: string;
  text: string;
  premiumText?: string;
  premium?: boolean;
  stats: {
    totalOrders: number;
    totalSpent: number;
    favoriteRestaurant: string;
    favoriteItem: string;
    lateNightOrders: number;
    avgOrderValue: number;
  };
  verdictNo: number;
  createdAt: number;
}

const TTL_MS = 24 * 60 * 60 * 1000;

declare global {

  var __khaateVerdictStore: Map<string, StoredVerdict> | undefined;
}

const store: Map<string, StoredVerdict> =
  globalThis.__khaateVerdictStore ?? (globalThis.__khaateVerdictStore = new Map());

export function saveVerdict(v: Omit<StoredVerdict, 'createdAt'>): StoredVerdict {
  const stored: StoredVerdict = { ...v, createdAt: Date.now() };
  store.set(v.id, stored);
  return stored;
}

export function getVerdict(id: string): StoredVerdict | null {
  const v = store.get(id);
  if (!v) return null;
  if (Date.now() - v.createdAt > TTL_MS) {
    store.delete(id);
    return null;
  }
  return v;
}

export function shortId(): string {
  return Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 6);
}

export function markPremium(id: string): boolean {
  const v = store.get(id);
  if (!v) return false;
  v.premium = true;
  store.set(id, v);
  return true;
}
