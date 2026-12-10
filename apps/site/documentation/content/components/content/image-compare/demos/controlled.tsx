import { ImageCompare, Paragraph } from '@dotm4x/ui'
import { useState } from 'react'

/** Draws a landscape of three shapes, so both versions line up. */
function makePicture(sky: string, hill: string, sun: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="${sky}"/><circle cx="860" cy="240" r="120" fill="${sun}"/><path d="M0 620 360 300 640 600 860 440 1200 680V800H0Z" fill="${hill}"/></svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const day = makePicture('#7dd3fc', '#15803d', '#facc15')
const night = makePicture('#1e1b4b', '#052e16', '#e2e8f0')

export default function Controlled() {
  const [position, setPosition] = useState(30)

  return (
    <div style={{ width: '100%' }}>
      <ImageCompare
        after={<img alt="Landscape by night" src={night} />}
        before={<img alt="Landscape by day" src={day} />}
        position={position}
        onPositionChange={setPosition}
      />
      <Paragraph>{Math.round(position)}% day</Paragraph>
    </div>
  )
}
