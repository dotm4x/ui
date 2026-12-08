// The tones are adapted from blobatar (MIT). See NOTICE.md.
import { contrast } from './color.js'
import type { Traits } from './seed.js'

/**
 * The colors of a character. They are its identity, so no theme and no mode changes them, and they
 * use no token.
 */
export interface Colors {
  /** `#rrggbb` of the body. */
  body: string
  /** `#rrggbb` of the eyes. Left out, a dark or light one that reads on the body. */
  eyes?: string | undefined
}

/** Both colors, once the eyes have theirs. */
export interface DrawnColors {
  body: string
  eyes: string
}

/** How light and how vivid a body is, in OKLCh: pastel, pale, mid, deep, bright and dark. */
const tones: readonly [upTo: number, lightness: number, chroma: number][] = [
  [0.2, 0.86, 0.085],
  [0.36, 0.9, 0.028],
  [0.62, 0.73, 0.135],
  [0.8, 0.62, 0.165],
  [0.93, 0.87, 0.16],
  [1, 0.46, 0.09],
]

/** `#rrggbb` of an OKLCh color, with what the screen cannot show clipped. */
export function oklchToHex(lightness: number, chroma: number, hue: number): string {
  const a = chroma * Math.cos((hue * Math.PI) / 180)
  const b = chroma * Math.sin((hue * Math.PI) / 180)
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
  const channels = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((linear) => {
    const value = linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055

    return Math.round(Math.min(1, Math.max(0, value)) * 255)
      .toString(16)
      .padStart(2, '0')
  })

  return `#${channels.join('')}`
}

/** The eyes that read on a body: nearly black or white, with a breath of its hue. */
export function eyesFor(body: string, hue = 0): string {
  const dark = oklchToHex(0.17, 0.02, hue)
  const light = oklchToHex(0.98, 0.008, hue)
  const best = contrast(body, dark) >= contrast(body, light) ? dark : light

  if (contrast(body, best) >= 4.5) {
    return best
  }

  return contrast(body, '#000000') > contrast(body, '#ffffff') ? '#000000' : '#ffffff'
}

/** A color of its own for every seed: any hue, around one of the tones. */
export function colorsFromSeed(read: Traits): DrawnColors {
  const pick = read('tone')
  const [, lightness, chroma] = tones.find(([upTo]) => pick < upTo) ?? [1, 0.73, 0.135]
  const hue = read('hue') * 360
  const body = oklchToHex(
    lightness + read.between('lightness', -0.03, 0.03),
    chroma * read.between('chroma', 0.85, 1.15),
    hue,
  )

  return { body, eyes: eyesFor(body, hue) }
}
