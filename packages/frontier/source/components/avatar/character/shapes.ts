// Adapted from blobatar (MIT). See NOTICE.md.
import { blob, circle, polygon, superellipse } from './paths.js'
import type { TTraits } from './seed.js'

/** An area of the body: its center and its two radii, on a canvas of 100 by 100. */
export interface TArea {
  /** Horizontal center. */
  cx: number
  /** Vertical center. */
  cy: number
  /** Horizontal radius. */
  rx: number
  /** Vertical radius. */
  ry: number
}

/** The outline of a character. */
export interface TDrawing {
  /** Paths filled with the color of the body. */
  paths: string[]
  /** Where the eyes have room. */
  face: TArea
  /** The box of the body, which accessories hold on to. */
  body: TArea
}

/** A silhouette. Write your own to give your characters its outline. */
export interface TShape {
  /** How often it comes up beside the others. */
  weight: number
  /** Draws it from the choices of a seed. */
  draw: (traits: TTraits) => TDrawing
}

function base(traits: TTraits, core: number): TArea {
  const r = traits.between('body.r', 31, 38) * core

  return {
    cx: 50 + traits.between('body.x', -1.5, 1.5),
    cy: 50 + traits.between('body.y', -1.5, 1.5),
    rx: r,
    ry: r * traits.between('body.ratio', 0.92, 1.08),
  }
}

const scaled = (area: TArea, by: number): TArea => ({
  ...area,
  rx: area.rx * by,
  ry: area.ry * by,
})

const radiiOf = (traits: TTraits): number[] =>
  Array.from(
    { length: traits.whole('body.points', 6, 8) },
    (_, index) => 1 + traits.between(`body.r${String(index)}`, -0.16, 0.16),
  )

const superBody = (area: TArea, n: number, rotation = 0): string =>
  superellipse(area.cx, area.cy, area.rx, area.ry, n, rotation)

export const roundShape: TShape = {
  weight: 22,
  draw: (traits) => {
    const body = base(traits, 1)

    return { body, face: body, paths: [superBody(body, traits.between('body.n', 1.9, 2.5))] }
  },
}

export const organicShape: TShape = {
  weight: 26,
  draw: (traits) => {
    const body = base(traits, 0.98)
    const radii = radiiOf(traits)

    return {
      body,
      face: scaled(body, Math.min(...radii) * 0.95),
      paths: [blob(body.cx, body.cy, body.rx, body.ry, radii)],
    }
  },
}

export const boxyShape: TShape = {
  weight: 12,
  draw: (traits) => {
    const body = base(traits, 0.86)
    const path = superBody(
      body,
      traits.between('boxy.n', 3.4, 6),
      traits.between('boxy.turn', -20, 20),
    )

    return { body, face: body, paths: [path] }
  },
}

export const capsuleShape: TShape = {
  weight: 10,
  draw: (traits) => {
    const wide = base(traits, 1.02)
    const body = { ...wide, ry: wide.ry * traits.between('capsule.squat', 0.55, 0.68) }
    const reach = body.rx - body.ry
    const middle = `M${String(body.cx - reach)} ${String(body.cy - body.ry)}h${String(
      reach * 2,
    )}v${String(body.ry * 2)}h${String(-reach * 2)}Z`

    return {
      body,
      face: scaled(body, 0.94),
      paths: [
        middle,
        circle(body.cx - reach, body.cy, body.ry),
        circle(body.cx + reach, body.cy, body.ry),
      ],
    }
  },
}

export const nubShape: TShape = {
  weight: 9,
  draw: (traits) => {
    const body = base(traits, 0.88)
    const nubs = Array.from({ length: traits.whole('nub.n', 1, 2) }, (_, index) => {
      const angle = traits.between(`nub.a${String(index)}`, 0, 2 * Math.PI)

      return circle(
        body.cx + Math.cos(angle) * body.rx * 0.88,
        body.cy + Math.sin(angle) * body.rx * 0.88,
        body.rx * traits.between(`nub.r${String(index)}`, 0.24, 0.4),
      )
    })

    return { body, face: body, paths: [...nubs, superBody(body, 2.2)] }
  },
}

export const cloudShape: TShape = {
  weight: 7,
  draw: (traits) => {
    const body = base(traits, 0.78)
    const radii = radiiOf(traits)
    const count = traits.whole('cloud.n', 4, 6)
    const puffs = Array.from({ length: count }, (_, index) => {
      const angle = Math.PI + (Math.PI * (index + 0.5)) / count

      return circle(
        body.cx + Math.cos(angle) * body.rx * 0.8,
        body.cy + Math.sin(angle) * body.rx * 0.5,
        body.rx * traits.between(`cloud.r${String(index)}`, 0.44, 0.62),
      )
    })

    return {
      body,
      face: scaled(body, Math.min(...radii) * 0.95),
      paths: [...puffs, blob(body.cx, body.cy, body.rx, body.ry, radii)],
    }
  },
}

export const dropletShape: TShape = {
  weight: 5.5,
  draw: (traits) => {
    const area = base(traits, 0.78)
    const body = { ...area, cy: area.cy + 0.22 * area.ry }
    const tip = traits.between('droplet.tip', 1.4, 1.65)
    const x = body.rx * Math.sqrt(1 - 1 / tip ** 2)
    const y = body.cy - body.ry / tip
    const apex = body.cy - tip * body.ry
    const point = `M${String(body.cx - x)} ${String(y)}L${String(body.cx - x * 0.14)} ${String(
      y + 0.86 * (apex - y),
    )}Q${String(body.cx)} ${String(apex)} ${String(body.cx + x * 0.14)} ${String(
      y + 0.86 * (apex - y),
    )}L${String(body.cx + x)} ${String(y)}Z`

    return { body, face: scaled(body, 0.88), paths: [point, superBody(body, 2)] }
  },
}

const cornered = (weight: number, core: number, sides: number, turn: number): TShape => ({
  weight,
  draw: (traits) => {
    const body = base(traits, core)
    const path = polygon(
      body.cx,
      body.cy,
      body.rx,
      body.ry,
      sides,
      traits.between('poly.round', 0.24, 0.5),
      traits.between('poly.turn', -turn, turn),
    )
    // A triangle has little room, low down.
    const face =
      sides === 3
        ? { cx: body.cx, cy: body.cy + body.ry * 0.1, rx: body.rx * 0.54, ry: body.ry * 0.36 }
        : scaled(body, 0.84)

    return { body, face, paths: [path] }
  },
})

export const hexagonShape = cornered(3.5, 1.05, 6, 12)
export const triangleShape = cornered(2, 1.15, 3, 5)

export const sunShape: TShape = {
  weight: 3,
  draw: (traits) => {
    const body = base(traits, 0.7)
    const count = traits.whole('sun.n', 6, 9)
    const distance = body.rx * traits.between('sun.distance', 1, 1.08)
    const size = body.rx * traits.between('sun.r', 0.2, 0.26)
    const turn = traits.between('sun.turn', 0, 2 * Math.PI)
    const rays = Array.from({ length: count }, (_, index) => {
      const angle = turn + (2 * Math.PI * index) / count

      return circle(
        body.cx + Math.cos(angle) * distance,
        body.cy + Math.sin(angle) * distance,
        size,
      )
    })

    return { body, face: body, paths: [...rays, superBody(body, 2)] }
  },
}

export const characterShapes: readonly TShape[] = [
  roundShape,
  organicShape,
  boxyShape,
  capsuleShape,
  nubShape,
  cloudShape,
  dropletShape,
  hexagonShape,
  sunShape,
  triangleShape,
]
