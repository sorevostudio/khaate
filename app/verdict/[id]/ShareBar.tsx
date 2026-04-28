'use client';

import { useEffect, useState } from 'react';

const LABELS = [
  'Group mein bhej de',
  'Expose karo',
  'Bestie ko tag karo',
  'Apni izzat ki khair',
];

export function VerdictShareBar({ archetype, text, id }: { archetype: string; text: string; id: string }) {
  const [copied, setCopied] = useState(false);
  // Stable initial value — randomize after mount to avoid hydration mismatch
  const [label, setLabel] = useState<string>(LABELS[0]!);
  const [canShare, setCanShare] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && 'share' in navigator);
    setLabel(LABELS[Math.floor(Math.random() * LABELS.length)]!);
  }, []);

  const url = typeof window !== 'undefined' ? `${window.location.origin}/verdict/${id}` : `https://khaate.app/verdict/${id}`;
  const ogStoryUrl = `/api/og-story?archetype=${encodeURIComponent(archetype)}&text=${encodeURIComponent(text)}`;
  const ogLandscapeUrl = `/api/og?archetype=${encodeURIComponent(archetype)}&text=${encodeURIComponent(text)}`;
  const tweet = encodeURIComponent(`Khaate AI ne mera Swiggy roast kiya aur ab mujhe therapy chahiye 😭\n\n${url}`);
  const wa = encodeURIComponent(`Bhai Khaate ne meri band baja di 💀 tu bhi try kar: ${url}`);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt('Copy this link', url);
    }
  }

  async function shareToStory() {
    setShareError(null);
    setBusy(true);
    try {
      const res = await fetch(ogStoryUrl);
      const blob = await res.blob();
      const file = new File([blob], `khaate-${id}.png`, { type: 'image/png' });

      const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
      const shareData: ShareData = {
        files: [file],
        title: 'Khaate Verdict',
        text: `Khaate ne meri band baja di 💀 ${url}`,
      };

      if (nav.canShare?.(shareData)) {
        await nav.share(shareData);
      } else {
        // Fallback: download the PNG and copy a caption
        try { await navigator.clipboard.writeText(`Khaate ne meri band baja di 💀 ${url}`); } catch {}
        const a = document.createElement('a');
        a.href = ogStoryUrl;
        a.download = `khaate-story-${id}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setShareError('downloaded · caption copied · paste in Story');
      }
    } catch (err) {
      const e = err as Error;
      if (e.name !== 'AbortError') setShareError(e.message ?? 'share failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3 pt-2">
      {/* Primary — Instagram Story / native share */}
      <button
        onClick={shareToStory}
        disabled={busy}
        className="group relative w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium text-khaate-ink shadow-[0_0_0_1px_rgba(255,90,31,0.4),0_15px_40px_-10px_rgba(255,90,31,0.45)] hover:scale-[1.02] transition-transform disabled:opacity-50"
        style={{
          background: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)',
          color: '#FAF7F2',
        }}
      >
        {busy ? 'preparing card…' : (canShare ? 'Story pe daal · Instagram' : 'Story card download kar')}
      </button>

      {/* Secondary share row */}
      <div className="flex flex-wrap gap-2">
        <a
          href={ogLandscapeUrl}
          target="_blank" rel="noopener noreferrer"
          className="px-4 py-3 bg-khaate-ember text-khaate-ink rounded-full text-sm font-medium hover:scale-[1.02] transition-transform"
        >
          {label}
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${tweet}`}
          target="_blank" rel="noopener noreferrer"
          className="px-4 py-3 border border-khaate-paper/20 rounded-full text-sm hover:bg-khaate-paper/5 transition-colors"
        >
          X pe roast
        </a>
        <a
          href={`https://wa.me/?text=${wa}`}
          target="_blank" rel="noopener noreferrer"
          className="px-4 py-3 border border-khaate-paper/20 rounded-full text-sm hover:bg-khaate-paper/5 transition-colors"
        >
          WhatsApp
        </a>
        <button
          onClick={copyLink}
          className="px-4 py-3 border border-khaate-paper/20 rounded-full text-sm hover:bg-khaate-paper/5 transition-colors"
        >
          {copied ? 'copied ✓' : 'copy link'}
        </button>
      </div>

      {shareError && (
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-khaate-gold pt-1">
          {shareError}
        </p>
      )}

      <p className="font-mono text-[9px] tracking-[0.2em] text-khaate-paper/40 uppercase pt-1">
        story image is 9:16 · 1080×1920 · auto-fits insta
      </p>
    </div>
  );
}
