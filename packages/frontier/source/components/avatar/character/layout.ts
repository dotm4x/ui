// The shape bands and the placement of the eyes are adapted from blobatar (MIT). See NOTICE.md.
import type { TAccessory, TAnchors } from './accessories.js'
import type { TCast } from './cast.js'
import type { TColors } from './palette.js'
import { superellipse } from './paths.js'
import { traits, type TTraits } from './seed.js'
import { roundShape, type TArea, type TShape } from './shapes.js'

export interface TEye {
  cx: number
  cy: number
  /** Drawn upright: the lean is a turn applied after any squash, which would skew it before. */
  path: string
  /** Degrees. */
  lean: number
}

export interface TCharacterLayout {
  anchors: TAnchors
  colors: TColors
  eyes: readonly [TEye, TEye]
  paths: readonly string[]
  /** The one the seed brings, if any. */
  accessory: TAccessory | undefined
}

function pickShape(read: TTraits, shapes: readonly TShape[]): TShape {
  let left = read('shape') * shapes.reduce((sum, shape) => sum + shape.weight, 0)

  return shapes.find((shape) => (left -= shape.weight) < 0) ?? roundShape
}

function placeEyes(read: TTraits, face: TArea): { eyes: [TEye, TEye]; gap: number; size: number } {
  const wanted = read.between('eye.rx', 0.075, 0.105) * face.rx
  const ratio = read.between('eye.ratio', 1.9, 3.2)
  const scale = read.between('eye.scale', 0.78, 1.24)
  const stretch = read.between('eye.stretch', 0.85, 1.18)
  const clearance = read.between('eye.gap', 0.1, 0.24) * face.rx
  const wide = wanted * Math.max(1, scale)
  const tall = wanted * ratio * Math.max(1, scale * stretch)
  const apart = wide + face.rx * 0.03 + clearance
  const x = read.between('gaze.x', -0.09, 0.09) * face.rx
  const y = read.between('gaze.y', -0.2, 0.08) * face.ry
  const drop = read.between('eye.dy', -0.04, 0.04) * face.ry
  const reach = Math.hypot(wide, tall)
  const need = Math.hypot(
    (Math.abs(x) + apart + reach) / face.rx,
    (Math.abs(y) + Math.abs(drop) + reach) / face.ry,
  )
  // Shrinks the face of a small body until both eyes stay on it.
  const fit = need > 0.9 ? 0.9 / need : 1
  const r = wanted * fit
  const gap = apart * fit
  const cx = face.cx + x * fit
  const cy = face.cy + y * fit
  const lean = read.between('eye.lean', -6, 6)
  const eye = (
    ex: number,
    ey: number,
    rx: number,
    ry: number,
    turn: number,
    key: string,
  ): TEye => ({
    cx: ex,
    cy: ey,
    lean: turn,
    path: superellipse(ex, ey, rx, ry, read.between(key, 3.5, 6)),
  })

  return {
    gap,
    size: r,
    eyes: [
      eye(cx - gap, cy, r, r * ratio, lean, 'eye.n0'),
      eye(
        cx + gap,
        cy + drop * fit,
        r * scale,
        r * ratio * scale * stretch,
        lean + read.between('eye.lean2', -3.5, 3.5),
        'eye.n1',
      ),
    ],
  }
}

/** Everything a seed decides about a character of a cast. */
export function layoutCharacter(seed: string, cast: TCast): TCharacterLayout {
  const read = traits(seed)
  const drawing = pickShape(read, cast.shapes).draw(read)
  const { body, face } = drawing
  const { eyes, gap, size } = placeEyes(read, face)
  const [left, right] = eyes

  return {
    paths: drawing.paths,
    eyes,
    colors: read.pick('color', cast.palette) ?? { body: '#9fdcf5', eyes: '#06283a' },
    accessory: read('accessory.some') < 0.5 ? read.pick('accessory', cast.accessories) : undefined,
    anchors: {
      top: { x: body.cx, y: body.cy - body.ry, width: body.rx * 2 },
      eyes: { x: (left.cx + right.cx) / 2, y: (left.cy + right.cy) / 2, gap, size },
      sides: { left: body.cx - body.rx, right: body.cx + body.rx, y: body.cy },
    },
  }
}
