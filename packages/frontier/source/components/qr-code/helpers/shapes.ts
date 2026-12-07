import { encode } from 'uqr'

import type { TQRCodeEyeVariant, TQRCodeOptions, TQRCodeVariant } from '../types.js'

export interface TQRCodeShapes {
  /** Side of the whole drawing, in modules. */
  side: number
  /** Corner radius of the background. */
  radius: number
  /** Path of the data modules. */
  modules: string
  /** Path of the rings of the corner markers, to fill with the even-odd rule. */
  eyes: string
  /** Path of the centers of the corner markers. */
  pupils: string
  /** Where the logo goes. */
  logo?: { side: number; start: number } | undefined
}

const eyeFor: { [variant in TQRCodeVariant]: TQRCodeEyeVariant } = {
  rounded: 'rounded',
  tiles: 'rounded',
  square: 'square',
}

/** Corner radii of the ring, its hole, and the center of a marker. */
const eyeRadii: { [variant in TQRCodeEyeVariant]: [number, number, number] } = {
  rounded: [2.25, 1.25, 1],
  circle: [3.5, 2.5, 1.5],
  square: [0, 0, 0],
}

function format(value: number) {
  return String(Math.round(value * 1000) / 1000)
}

/** A square of one side whose corners can each be round. */
function box(
  x: number,
  y: number,
  side: number,
  [topLeft, topRight, bottomRight, bottomLeft]: [number, number, number, number],
) {
  const corner = (radius: number, dx: number, dy: number) =>
    radius > 0
      ? `a${format(radius)} ${format(radius)} 0 0 1 ${format(dx * radius)} ${format(dy * radius)}`
      : ''

  return [
    `M${format(x + topLeft)} ${format(y)}`,
    `H${format(x + side - topRight)}`,
    corner(topRight, 1, 1),
    `V${format(y + side - bottomRight)}`,
    corner(bottomRight, -1, 1),
    `H${format(x + bottomLeft)}`,
    corner(bottomLeft, -1, -1),
    `V${format(y + topLeft)}`,
    corner(topLeft, 1, -1),
    'Z',
  ].join('')
}

/** Turns a text into the paths of its QR code. */
export function getQRCodeShapes(
  value: string,
  {
    errorCorrection,
    eyeVariant,
    logo,
    logoSize = 0.22,
    margin = 4,
    variant = 'rounded',
  }: TQRCodeOptions = {},
): TQRCodeShapes {
  const code = encode(value, { ecc: errorCorrection ?? (logo ? 'H' : 'M'), border: 0 })
  const count = code.size
  const quiet = Math.max(margin, 0)
  let hole = 0

  if (logo) {
    hole = Math.round(count * Math.min(Math.max(logoSize, 0), 0.3))
    // The code has an odd count, so an odd hole sits exactly in the middle.
    hole += hole % 2 === 0 ? 1 : 0
  }

  const holeStart = (count - hole) / 2
  const inHole = (index: number) => index >= holeStart && index < holeStart + hole
  const inEye = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= count - 7 && y < 7) || (x < 7 && y >= count - 7)
  const dark = (x: number, y: number) =>
    code.data[y]?.[x] === true && !inEye(x, y) && !(inHole(x) && inHole(y))
  let modules = ''

  for (let y = 0; y < count; y += 1) {
    for (let x = 0; x < count; x += 1) {
      if (!dark(x, y)) {
        continue
      }

      if (variant === 'tiles') {
        // Rounder or smaller tiles, up to full dots, stop being read by some scanners.
        modules += box(x + quiet + 0.025, y + quiet + 0.025, 0.95, [0.3, 0.3, 0.3, 0.3])
        continue
      }

      // A corner is round only when nothing joins it on either side.
      const round = (dx: number, dy: number) =>
        variant === 'rounded' && !dark(x + dx, y) && !dark(x, y + dy) ? 0.5 : 0

      modules += box(x + quiet, y + quiet, 1, [
        round(-1, -1),
        round(1, -1),
        round(1, 1),
        round(-1, 1),
      ])
    }
  }

  const [ring, inner, center] = eyeRadii[eyeVariant ?? eyeFor[variant]]
  const all = (radius: number): [number, number, number, number] => [radius, radius, radius, radius]
  const corners: [number, number][] = [
    [quiet, quiet],
    [quiet + count - 7, quiet],
    [quiet, quiet + count - 7],
  ]

  return {
    side: count + quiet * 2,
    radius: variant === 'square' ? 0 : Math.min(quiet, 2),
    modules,
    eyes: corners
      .map(([x, y]) => box(x, y, 7, all(ring)) + box(x + 1, y + 1, 5, all(inner)))
      .join(''),
    pupils: corners.map(([x, y]) => box(x + 2, y + 2, 3, all(center))).join(''),
    ...(hole > 0 && { logo: { start: quiet + holeStart + 0.5, side: hole - 1 } }),
  }
}
