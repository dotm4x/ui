/** A color of the theme: red, green and blue from 0 to 1. */
export type Rgb = [number, number, number]

/** The colors a background draws with: the theme's ground and ink, and its own picks. */
export interface Colors {
  surface: Rgb
  text: Rgb
  picks: Rgb[]
}

/** A theme color as CSS writes it, for the palette of a background. */
export function token(name: 'text' | 'info' | 'success' | 'danger'): string {
  return `var(--frontier-color-${name})`
}

/**
 * The colors as they are on an element. A probe resolves variables and a pixel turns any color
 * space into red, green and blue. A pick that is missing keeps the one of the palette.
 */
export function readColors(
  element: HTMLElement,
  palette: readonly string[],
  colors: readonly string[] = [],
): Colors {
  const probe = element.ownerDocument.createElement('span')
  const pixel = element.ownerDocument
    .createElement('canvas')
    .getContext('2d', { willReadFrequently: true })
  element.append(probe)

  const read = (value: string): Rgb => {
    probe.style.color = value

    if (!pixel) {
      return [0, 0, 0]
    }

    pixel.fillStyle = getComputedStyle(probe).color
    pixel.fillRect(0, 0, 1, 1)
    const [red = 0, green = 0, blue = 0] = pixel.getImageData(0, 0, 1, 1).data

    return [red / 255, green / 255, blue / 255]
  }

  const result = {
    surface: read('var(--frontier-color-surface)'),
    text: read(token('text')),
    picks: palette.map((fallback, index) => read(colors[index] ?? fallback)),
  }
  probe.remove()

  return result
}

/** A color as CSS writes it. */
export function rgb([red, green, blue]: Rgb): string {
  return `rgb(${String(red * 255)} ${String(green * 255)} ${String(blue * 255)})`
}
