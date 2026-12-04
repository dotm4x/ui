import type { TRgb } from '@frontier/themes/theme'

/** Any CSS color as numbers, drawn by the browser itself, or nothing where it cannot draw. */
export function toRgb(color: string): TRgb | undefined {
  // The page is also rendered while the site is built, where there is nothing to draw on.
  if (!color || typeof document === 'undefined') {
    return undefined
  }

  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })

  if (!context) {
    return undefined
  }

  context.fillStyle = color
  context.fillRect(0, 0, 1, 1)
  const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data

  return [r, g, b]
}

export function toHex(color: string): string {
  const rgb = toRgb(color)

  return rgb ? `#${rgb.map((part) => part.toString(16).padStart(2, '0')).join('')}` : '#000000'
}
