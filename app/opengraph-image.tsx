import { ImageResponse } from 'next/og'

export const alt = 'Portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(135deg, #000005 0%, #04061a 45%, #0a0e2e 100%)',
          color: '#e8eeff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: '#00ffc8', display: 'flex' }} />
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 10, textTransform: 'uppercase', color: '#00ffc8' }}>
            Portfolio
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: '#e8eeff' }}>
            A portfolio in progress
          </div>
          <div style={{ display: 'flex', fontSize: 34, color: '#00ffc8' }}>
            Work, story, and contact details
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: 'rgba(180,200,255,0.65)', maxWidth: 900 }}>
            A personal space ready for projects and details when they are ready to share.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 22, color: 'rgba(180,200,255,0.55)' }}>
          Add your work in the CMS
        </div>
      </div>
    ),
    { ...size },
  )
}
