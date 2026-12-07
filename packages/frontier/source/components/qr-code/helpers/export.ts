import type { TQRCodeOptions } from '../types.js'

import { getQRCodeShapes } from './shapes.js'

export type TQRCodeImageOptions = TQRCodeOptions & {
  /** Width and height of the picture, in pixels. Defaults to `1024`. */
  size?: number | undefined
}

function attribute(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
}

/** The code as a standalone SVG document. */
export function qrCodeToSvg(value: string, options: TQRCodeImageOptions = {}): string {
  const { background = '#ffffff', color = '#000000', logo, size = 1024 } = options
  const eyeColor = options.eyeColor ?? color
  const shapes = getQRCodeShapes(value, options)
  const side = String(shapes.side)
  const picture =
    logo && shapes.logo
      ? `<image href="${attribute(logo)}" x="${String(shapes.logo.start)}" y="${String(shapes.logo.start)}" width="${String(shapes.logo.side)}" height="${String(shapes.logo.side)}"/>`
      : ''

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${String(size)}" height="${String(size)}" viewBox="0 0 ${side} ${side}">`,
    `<rect width="${side}" height="${side}" rx="${String(shapes.radius)}" fill="${attribute(background)}"/>`,
    `<path d="${shapes.modules}" fill="${attribute(color)}"/>`,
    `<path d="${shapes.eyes}" fill="${attribute(eyeColor)}" fill-rule="evenodd"/>`,
    `<path d="${shapes.pupils}" fill="${attribute(eyeColor)}"/>`,
    picture,
    '</svg>',
  ].join('')
}

function loadImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    // Without CORS the canvas could not be read back.
    image.crossOrigin = 'anonymous'
    image.onload = () => {
      resolve(image)
    }

    image.onerror = () => {
      reject(new Error('The logo of the QR code could not be loaded.'))
    }

    image.src = source
  })
}

/** The code as a PNG. A logo from another origin needs to allow CORS. */
export async function qrCodeToImage(
  value: string,
  options: TQRCodeImageOptions = {},
): Promise<Blob> {
  const { background = '#ffffff', color = '#000000', logo, size = 1024 } = options
  const shapes = getQRCodeShapes(value, options)
  const picture = logo && shapes.logo ? await loadImage(logo) : undefined
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('This browser cannot draw the QR code.')
  }

  context.scale(size / shapes.side, size / shapes.side)

  if (background !== 'transparent') {
    context.fillStyle = background
    context.beginPath()
    context.roundRect(0, 0, shapes.side, shapes.side, shapes.radius)
    context.fill()
  }

  context.fillStyle = color
  context.fill(new Path2D(shapes.modules))
  context.fillStyle = options.eyeColor ?? color
  context.fill(new Path2D(shapes.eyes), 'evenodd')
  context.fill(new Path2D(shapes.pupils))

  if (picture && shapes.logo) {
    const { side, start } = shapes.logo
    context.drawImage(picture, start, start, side, side)
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob)
      } else {
        reject(new Error('The QR code could not be turned into an image.'))
      }
    }, 'image/png')
  })
}
