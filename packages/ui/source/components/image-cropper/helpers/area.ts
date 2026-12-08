/** A part of a picture, in the pixels of the picture itself. */
export interface ImageCropArea {
  height: number
  width: number
  x: number
  y: number
}

export interface ImageSize {
  height: number
  width: number
}

export interface ImagePoint {
  x: number
  y: number
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * The part of the picture that the frame shows. At zoom 1 it is the largest part with the shape of
 * the frame. Its center is moved as little as needed to keep it inside the picture.
 */
export function getCropArea(
  image: ImageSize,
  aspect: number,
  zoom: number,
  center: ImagePoint | null,
): ImageCropArea {
  const wider = image.width / image.height > aspect
  const width = (wider ? image.height * aspect : image.width) / zoom
  const height = (wider ? image.height : image.width / aspect) / zoom
  const x = clamp(center?.x ?? image.width / 2, width / 2, image.width - width / 2)
  const y = clamp(center?.y ?? image.height / 2, height / 2, image.height - height / 2)

  return { height, width, x: x - width / 2, y: y - height / 2 }
}
