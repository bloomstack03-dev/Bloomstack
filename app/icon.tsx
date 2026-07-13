import { ImageResponse } from 'next/og'

export const size = { width: 256, height: 256 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 256,
          height: 256,
          borderRadius: 128,
          background: 'linear-gradient(145deg, #6C2BD9 0%, #4a1d96 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Bloom star — matches the 4-point star used throughout the site */}
        <svg viewBox="0 0 100 100" width={136} height={136}>
          <path
            d="M50 4 C54 28 62 36 96 50 C62 64 54 72 50 96 C46 72 38 64 4 50 C38 36 46 28 50 4 Z"
            fill="#C5F23C"
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
