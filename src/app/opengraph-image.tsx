import { ImageResponse } from 'next/og';

export const alt = 'DriveMechanic — Doorstep Car Mechanic & Luxury Auto Care in Delhi NCR';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '68px 76px',
          background: 'linear-gradient(125deg, #291744 0%, #482577 65%, #6233AD 100%)',
          color: '#FFFCF5',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: '#6233AD',
              border: '2px solid #FFCF54',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: 800,
              color: '#FFCF54',
            }}
          >
            D
          </div>
          <div style={{ fontSize: '38px', fontWeight: 800, display: 'flex' }}>
            <span>Drive</span>
            <span style={{ color: '#FFCF54' }}>Mechanic</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: '66px',
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
            }}
          >
            <span>Showroom-grade care,</span>
            <span style={{ display: 'flex', gap: '16px' }}>
              <span>right in your</span>
              <span style={{ color: '#FFCF54' }}>driveway.</span>
            </span>
          </div>
          <div style={{ display: 'flex', fontSize: '27px', color: '#E3D9F1' }}>
            Mobile Vans + Gurugram Workshop · Genuine OEM Spares · Delhi NCR
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', fontSize: '22px', fontWeight: 700 }}>
          <div
            style={{
              display: 'flex',
              padding: '12px 24px',
              borderRadius: '999px',
              background: '#FFCF54',
              color: '#291744',
            }}
          >
            4.9/5 Google Rating
          </div>
          <div
            style={{
              display: 'flex',
              padding: '12px 24px',
              borderRadius: '999px',
              border: '2px solid rgba(255,207,84,0.6)',
              color: '#FFCF54',
            }}
          >
            Luxury &amp; Everyday Specialists
          </div>
          <div
            style={{
              display: 'flex',
              padding: '12px 24px',
              borderRadius: '999px',
              border: '2px solid rgba(255,255,255,0.35)',
              color: '#FFFFFF',
            }}
          >
            30-Day Warranty
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
