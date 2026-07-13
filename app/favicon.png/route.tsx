import { ImageResponse } from 'next/og'
import fs from 'fs'
import path from 'path'

export const runtime = 'nodejs'

export async function GET() {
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
        {/*
         * Logo: 1536×1024. Displayed at 720×480 (scale 0.469).
         * Visual centre of BS mark ≈ (645, 450) in original.
         * In scaled image: (302, 211).
         * Shift so that centre lands on container centre (128,128):
         *   left = 128 - 302 = -174, top = 128 - 211 = -83
         */}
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
    { width: 256, height: 256 },
  )
}
