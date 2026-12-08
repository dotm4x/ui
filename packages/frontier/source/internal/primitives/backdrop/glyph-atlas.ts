/** The characters of a font drawn side by side, for a shader to cut them out of. */
export interface Atlas {
  image: HTMLCanvasElement
  /** The size of each character, in pixels. */
  cell: [number, number]
  count: number
}

export function drawAtlas(host: HTMLElement, characters: string, size: number): Atlas | null {
  const image = host.ownerDocument.createElement('canvas')
  const context = image.getContext('2d')
  // A texture can be only so wide.
  const glyphs = Array.from(characters || ' ').slice(0, 96)

  if (!context) {
    return null
  }

  const family = getComputedStyle(host).getPropertyValue('--frontier-font-family-mono')
  const font = `${String(size)}px ${family || 'monospace'}`
  context.font = font
  const cell: [number, number] = [Math.ceil(size * 0.75), Math.ceil(size * 1.35)]
  image.width = cell[0] * glyphs.length
  image.height = cell[1]
  // Sizing a canvas resets its context.
  context.font = font
  context.fillStyle = '#fff'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  glyphs.forEach((glyph, index) => {
    context.fillText(glyph, (index + 0.5) * cell[0], cell[1] / 2)
  })

  return { image, cell, count: glyphs.length }
}
