/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from '@vercel/og';

export const runtime = 'edge';

/**
 * Instagram Story / 9:16 share card. 1080x1920.
 * Used for: navigator.share, "Story pe daal" button, manual download.
 */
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
          width: '1080px',
          height: '1920px',
          display: 'flex',
          flexDirection: 'column',
          background: '#0F0E0C',
          color: '#FAF7F2',
          fontFamily: 'serif',
          position: 'relative',
          padding: '0',
        }}
      >
        {/* Ambient ember radial */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 70% 20%, rgba(255,90,31,0.25) 0%, transparent 55%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 20% 90%, rgba(242,179,61,0.10) 0%, transparent 50%)',
            display: 'flex',
          }}
        />

        {/* Header strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '70px 70px 0 70px',
          }}
        >
          <div style={{ display: 'flex', fontSize: 56, fontWeight: 300, letterSpacing: '-0.02em' }}>khaate</div>
          <div
            style={{
              display: 'flex',
              padding: '10px 18px',
              borderWidth: 3,
              borderStyle: 'double',
              borderColor: '#C8341B',
              color: '#C8341B',
              fontSize: 18,
              fontFamily: 'monospace',
              textTransform: 'uppercase',
              letterSpacing: 4,
              fontWeight: 700,
              transform: 'rotate(-8deg)',
            }}
          >
            CLASSIFIED · EVIDENCE
          </div>
        </div>

        {/* Eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            padding: '0 70px',
            marginTop: 60,
          }}
        >
          <div style={{ display: 'flex', width: 40, height: 2, background: '#F2B33D' }} />
          <div style={{ display: 'flex', fontSize: 22, color: '#F2B33D', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 6 }}>
            FAISLA · CASE №{verdictNo}
          </div>
        </div>

        {/* Verdict label */}
        <div
          style={{
            display: 'flex',
            padding: '0 70px',
            marginTop: 36,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 32, color: '#FAF7F2bb', fontStyle: 'italic', marginBottom: 16 }}>The verdict is in.</div>
            <div
              style={{
                display: 'flex',
                fontSize: 96,
                color: '#FF5A1F',
                lineHeight: 1.0,
                fontWeight: 300,
                letterSpacing: '-0.03em',
                maxWidth: '940px',
              }}
            >
              {archetype}
            </div>
          </div>
        </div>

        {/* Roast paper card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            background: '#FAF7F2',
            color: '#0F0E0C',
            margin: '60px 70px',
            padding: '56px 56px 50px',
            borderRadius: 4,
            boxShadow: '12px 14px 0 rgba(0,0,0,0.85)',
            position: 'relative',
            flex: 1,
          }}
        >
          {/* Watermark numeral */}
          <div
            style={{
              position: 'absolute',
              top: -60,
              right: -10,
              fontSize: 460,
              color: 'rgba(200, 52, 27, 0.07)',
              fontWeight: 300,
              lineHeight: 1,
              display: 'flex',
            }}
          >
            {String(verdictNo).slice(0, 1)}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, color: '#0F0E0C66', textTransform: 'uppercase', letterSpacing: 4, fontFamily: 'monospace' }}>
            <span>VERDICT №{verdictNo}</span>
            <span style={{ color: '#C8341B' }}>certified · khaata</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
              marginTop: 50,
              flex: 1,
            }}
          >
            {lines.map((line, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  fontSize: 56,
                  lineHeight: 1.18,
                  color: '#0F0E0C',
                  fontWeight: 300,
                  letterSpacing: '-0.01em',
                }}
              >
                {line}
              </div>
            ))}
          </div>

          {/* Dashed divider + footer */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginTop: 40,
              paddingTop: 24,
              borderTopWidth: 2,
              borderTopStyle: 'dashed',
              borderTopColor: 'rgba(15,14,12,0.18)',
              fontSize: 18,
              color: '#0F0E0C99',
              fontFamily: 'monospace',
              textTransform: 'uppercase',
              letterSpacing: 4,
            }}
          >
            <span>khaate.app</span>
            <span style={{ color: '#C8341B' }}>tera bhi roast →</span>
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 70px 80px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 28, color: '#FAF7F2', fontWeight: 300 }}>India&rsquo;s meanest AI</div>
            <div style={{ display: 'flex', fontSize: 20, color: '#FAF7F2aa', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: 5, marginTop: 6 }}>
              receipt therapist · built on swiggy MCP
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              padding: '20px 36px',
              background: '#FF5A1F',
              color: '#0F0E0C',
              borderRadius: 999,
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: '-0.01em',
            }}
          >
            khaate.app →
          </div>
        </div>
      </div>
    ),
    { width: 1080, height: 1920 },
  );
}
