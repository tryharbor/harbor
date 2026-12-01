import { ImageResponse } from 'next/og';

/** Share images (1200×630) for the homepage, blog posts and guides: the mark, a label, the title and a line under it. */
export const OG_SIZE = { width: 1200, height: 630 };

/** The Harbor mark (same path as components/ui.tsx) and the pixel-key palette. Hex values match globals.css tokens. */
const MARK = 'M0 0H16L32 16V32H16L0 16ZM32 0H48L64 16V32H48L32 16ZM0 32H16L32 48V64H16L0 48ZM32 32H48L64 48V64H48L32 48Z';
const PIXELS = ['#f78ad9', '#c77dff', '#ff8670', '#ffc13b', '#ffde2e'];

/** Long titles step down in size so they fit in three lines. */
const titleSize = (t: string) => (t.length <= 40 ? 84 : t.length <= 70 ? 68 : 56);

export function ogCard({ label, title, sub }: { label?: string; title: string; sub?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0a0a0a',
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
          color: '#f5f5f4',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <svg width="56" height="56" viewBox="0 0 64 64" fill="#f5f5f4"><path d={MARK} /></svg>
          <span style={{ fontSize: 42, letterSpacing: '-0.03em' }}>Harbor</span>
          {label ? <span style={{ fontSize: 22, color: '#a1a1aa', letterSpacing: '0.08em', textTransform: 'uppercase', marginLeft: 12 }}>{label}</span> : null}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: titleSize(title), lineHeight: 1.05, letterSpacing: '-0.04em', maxWidth: 1040 }}>{title}</div>
          {sub ? <div style={{ fontSize: 28, color: '#a1a1aa', maxWidth: 980, lineHeight: 1.35 }}>{sub.length > 150 ? `${sub.slice(0, 147).replace(/\s+\S*$/, '')}…` : sub}</div> : null}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex' }}>
            {PIXELS.map((c) => <div key={c} style={{ width: 72, height: 14, background: c }} />)}
          </div>
          <span style={{ fontSize: 22, color: '#71717a', letterSpacing: '0.08em', textTransform: 'uppercase' }}>useharbor.io</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
