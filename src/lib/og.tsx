import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

const BLACK = '#212121';
const WHITE = '#ffffff';
const GOLD = '#d4af37';

/** Shared Open Graph card: white ground, black type; gold only as thin accents (same rule as the site). */
export function ogCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: WHITE, color: BLACK, padding: 80, borderTop: `16px solid ${BLACK}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 24, letterSpacing: 6, textTransform: 'uppercase' }}>
          <div style={{ width: 40, height: 2, background: GOLD }} />
          {eyebrow}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, fontWeight: 300, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 32, maxWidth: 960 }}>{subtitle}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 22, letterSpacing: 4, textTransform: 'uppercase' }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: GOLD }} />
          PT Selera Tata Sentosa
        </div>
      </div>
    ),
    ogSize,
  );
}
