import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#000000',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
        }}
      >
        <span
          style={{
            color: '#FFD200',
            fontWeight: 900,
            fontSize: 90,
            lineHeight: 1,
            fontFamily: 'sans-serif',
            letterSpacing: '-4px',
          }}
        >
          E
        </span>
        <span
          style={{
            color: '#ffffff',
            fontWeight: 900,
            fontSize: 28, 
            lineHeight: 1,
            fontFamily: 'sans-serif',
            letterSpacing: '6px',
            marginLeft: 6,
          }}
        >
          COMMONWEALTH
        </span>
      </div>
    ),
    { ...size },
  )
}
