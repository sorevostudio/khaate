'use client';

import { useEffect, useState } from 'react';
import { ArchetypeCard } from './ArchetypeCard';
import { pickArchetypes, type Archetype } from '@/lib/archetypes';

export function ArchetypeGrid() {
  // Stable initial set (deterministic from a fixed seed) → no hydration mismatch
  const [items, setItems] = useState<Archetype[]>(() => pickArchetypes(6, 1));

  useEffect(() => {
    // After hydrate, reseed from random + page-load timestamp so every refresh = different 6
    const seed = Date.now() ^ Math.floor(Math.random() * 0xffffffff);
    setItems(pickArchetypes(6, seed));
  }, []);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
      {items.map(a => <ArchetypeCard key={a.name} {...a} />)}
    </div>
  );
}
