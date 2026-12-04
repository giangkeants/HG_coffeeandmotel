import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    (
      <div style={{
        display: 'flex', position: 'relative', width: '100%', height: '100%',
        background: '#faf8f2', color: '#30291f', padding: '58px 64px',
        fontFamily: 'sans-serif',
      }}>
        <div style={{
          display: 'flex', flexDirection: 'column', width: 715,
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', color: '#3c4936', fontSize: 20, letterSpacing: 5 }}>
            COFFEE &amp; MOTEL
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 25 }}>
            <div style={{ display: 'flex', fontSize: 83, fontWeight: 700, letterSpacing: -3, lineHeight: 1.08 }}>
              HUONG GIANG
            </div>
            <div style={{ display: 'flex', width: 80, height: 3, background: '#3c4936', marginTop: 28, marginBottom: 27 }} />
            <div style={{ display: 'flex', flexDirection: 'column', fontSize: 36, color: '#3c4936', lineHeight: 1.35 }}>
              <span>STAY A LITTLE.</span>
              <span>SIP SLOWLY.</span>
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 18, letterSpacing: 2.5, marginTop: 35 }}>
            NUI SAP / AN GIANG / VIET NAM
          </div>
        </div>
        <div style={{
          display: 'flex', position: 'absolute', right: 64, top: 72,
          width: 286, height: 486, borderRadius: '150px 150px 8px 8px',
          background: '#3c4936', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="238" height="334" viewBox="0 0 238 334" fill="none">
            <circle cx="119" cy="70" r="30" stroke="#faf8f2" strokeWidth="2" />
            <path d="M119 20V8M119 132V120M69 70H57M181 70H169M84 35L75 26M163 114L154 105M154 35L163 26M75 114L84 105" stroke="#faf8f2" strokeWidth="2" />
            <path d="M69 195H163V237C163 263 143 280 116 280C89 280 69 263 69 237V195Z" fill="#faf8f2" />
            <path d="M164 205H180C213 205 213 251 180 251H164" stroke="#faf8f2" strokeWidth="8" />
            <path d="M53 295H183M97 177C81 162 113 152 97 137M126 177C110 162 142 152 126 137" stroke="#faf8f2" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
