import { ImageResponse } from 'next/og'
import fs from 'fs'
import path from 'path'

export const size = { width: 256, height: 256 }
export const contentType = 'image/png'

export default function Icon() {
  const logoPath = path.join(process.cwd(), 'public', 'images', 'bloomstack_logo.png')
  const logoBuffer = fs.readFileSync(logoPath)
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: 256,
          height: 256,
          borderRadius: 128,
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
        }}
      >
        <img
          src={logoBase64}
          style={{
            position: 'absolute',
            width: 720,
            height: 480,
            left: -174,
            top: -83,
          }}
        />
      </div>
    ),
    { ...size },
  )
}
