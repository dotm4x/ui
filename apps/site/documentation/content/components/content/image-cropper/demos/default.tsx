import { ImageCropper } from '@rayscale/frontier'

/** Draws a landscape of three shapes, so that moving and zooming are easy to see. */
function makePicture(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#7dd3fc"/><circle cx="860" cy="240" r="120" fill="#facc15"/><path d="M0 620 360 300 640 600 860 440 1200 680V800H0Z" fill="#15803d"/></svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const picture = makePicture()

export default function Default() {
  return (
    <div style={{ width: 'min(22rem, 100%)' }}>
      <ImageCropper alt="Landscape" src={picture} />
    </div>
  )
}
