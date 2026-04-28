/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from '@vercel/og';

export const runtime = 'edge';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const archetype = url.searchParams.get('archetype') ?? 'BIRYANI MONOGAMIST';
  const text = url.searchParams.get('text') ?? 'Wahi biryani. Wahi restaurant. Court-mandated lagta hai.';
  const verdictNo = url.searchParams.get('no') ?? String(Math.floor(Math.random() * 9000) + 1000);

  const lines = text.split('\n').slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          background: '#0F0E0C',
          color: '#FAF7F2',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        {/* Left blood-red dossier strip */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '420px',
            background: '#C8341B',
            padding: '52px 44px',
            color: '#FAF7F2',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 16, color: '#F2B33D', textTransform: 'uppercase', letterSpacing: 4, fontFamily: 'monospace', marginBottom: 18 }}>
              KHAATE · FAISLA
            </div>
            <div style={{ display: 'flex', fontSize: 22, color: '#FAF7F2cc', fontStyle: 'italic', marginBottom: 28 }}>
              The verdict is in.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: 64, lineHeight: 1.0, fontWeight: 300, letterSpacing: '-0.02em' }}>
              <span>{archetype}</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 14, color: '#FAF7F2aa', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 3, marginBottom: 10 }}>
              CASE №{verdictNo}
            </div>
            <div style={{ display: 'flex', fontSize: 14, color: '#F2B33D', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 3 }}>
              khaate.app
            </div>
          </div>
        </div>

        {/* Right paper card with roast text */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
            background: '#FAF7F2',
            color: '#0F0E0C',
            padding: '52px 56px',
            position: 'relative',
          }}
        >
          {/* Watermark */}
          <div
            style={{
              position: 'absolute',
              top: -40,
              right: -10,
              fontSize: 280,
              color: 'rgba(200, 52, 27, 0.08)',
              fontWeight: 300,
              lineHeight: 1,
              display: 'flex',
            }}
          >
            {String(verdictNo).slice(0, 1)}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#0F0E0C66', textTransform: 'uppercase', letterSpacing: 3, fontFamily: 'monospace' }}>
            <span>VERDICT №{verdictNo}</span>
            <span style={{ color: '#C8341B' }}>· · · ·</span>
            <span>certified khaata</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
            {lines.map((line, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  fontSize: 38,
                  lineHeight: 1.2,
                  color: '#0F0E0C',
                  fontWeight: 300,
                  letterSpacing: '-0.01em',
                }}
              >
                {line}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 16, color: '#0F0E0C99', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 3 }}>
            <span>khaate.app</span>
            <span style={{ color: '#C8341B' }}>tera bhi roast karwa →</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
