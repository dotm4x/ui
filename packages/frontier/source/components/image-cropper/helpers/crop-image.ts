import type { TImageCropArea } from './area.js'

/** How the cut picture is written. */
export interface TCropImageOptions {
  /** Quality from 0 to 1, for JPEG and WebP. */
  quality?: number | undefined
  /** Media type of the file. Defaults to `image/png`. */
  type?: string | undefined
  /** Width of the result in pixels. Its height follows. Defaults to the width of the area. */
  width?: number | undefined
}

async function load(source: string): Promise<HTMLImageElement> {
  const image = new Image()
  // A picture from another origin can only be cut when its server allows it.
  image.crossOrigin = 'anonymous'
  image.src = source
  await image.decode()

  return image
}

/** Cuts an area out of a picture, as reported by `ImageCropper`, and returns it as a file. */
export async function cropImage(
  source: HTMLImageElement | string,
  area: TImageCropArea,
  { quality, type = 'image/png', width = area.width }: TCropImageOptions = {},
): Promise<Blob> {
  const image = typeof source === 'string' ? await load(source) : source
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(width)
  canvas.height = Math.round((width * area.height) / area.width)
  const context = canvas.getContext('2d')

  if (context === null) {
    throw new Error('This browser cannot draw on a canvas.')
  }

  context.drawImage(
    image,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    canvas.width,
    canvas.height,
  )

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob === null) {
          reject(new Error('The picture could not be cut.'))
        } else {
          resolve(blob)
        }
      },
      type,
      quality,
    )
  })
}
