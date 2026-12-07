import { getStroke } from 'perfect-freehand'

import type { TSignature, TSignatureImageOptions, TSignatureStroke } from '../types.js'

export const padSize = { width: 600, height: 200 }

/** The outline of a stroke as an SVG path. */
export function getStrokePath(stroke: TSignatureStroke, strokeWidth: number): string {
  const first = stroke[0]
  const outline = getStroke(
    stroke.map(([x, y, pressure]) => [x, y, pressure]),
    {
      size: strokeWidth,
      thinning: 0.6,
      // A mouse or a finger reports one pressure throughout; the speed then shapes the line.
      simulatePressure: stroke.every((point) => point[2] === first?.[2]),
      last: true,
    },
  )

  if (outline.length === 0) {
    return ''
  }

  // Curves through the midpoints keep the outline round.
  const curves = outline.map(([x, y], index) => {
    const [nextX = 0, nextY = 0] = outline[(index + 1) % outline.length] ?? []

    return `${x.toFixed(2)} ${y.toFixed(2)} ${((x + nextX) / 2).toFixed(2)} ${((y + nextY) / 2).toFixed(2)}`
  })
  const [startX = 0, startY = 0] = outline[0] ?? []

  return `M ${startX.toFixed(2)} ${startY.toFixed(2)} Q ${curves.join(' ')} Z`
}

/** The signature as a standalone SVG document, with no background. */
export function signatureToSvg(
  signature: TSignature,
  { color = '#000000', strokeWidth = 8 }: TSignatureImageOptions = {},
): string {
  const { width, height } = padSize
  const paths = signature
    .map((stroke) => `<path d="${getStrokePath(stroke, strokeWidth)}"/>`)
    .join('')
  // The color goes into an attribute, so it cannot be allowed to close it.
  const fill = color.replaceAll(/["&<>]/g, '')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width)}" height="${String(height)}" viewBox="0 0 ${String(width)} ${String(height)}" fill="${fill}">${paths}</svg>`
}

/** The signature as a PNG with a transparent background, twice the pad's size by default. */
export function signatureToImage(
  signature: TSignature,
  {
    color = '#000000',
    scale = 2,
    strokeWidth = 8,
  }: TSignatureImageOptions & { scale?: number | undefined } = {},
): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = padSize.width * scale
  canvas.height = padSize.height * scale
  const context = canvas.getContext('2d')

  if (!context) {
    return Promise.reject(new Error('This browser cannot draw the signature.'))
  }

  context.scale(scale, scale)
  context.fillStyle = color
  signature.forEach((stroke) => {
    context.fill(new Path2D(getStrokePath(stroke, strokeWidth)))
  })

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob)
      } else {
        reject(new Error('The signature could not be turned into an image.'))
      }
    }, 'image/png')
  })
}
