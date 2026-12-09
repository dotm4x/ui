import { describe, expect, it } from 'vitest'

import {
  between,
  outline,
} from '../../../../../source/components/content/avatar/character/outline.js'
import { circle } from '../../../../../source/components/content/avatar/character/paths.js'
import { traits } from '../../../../../source/components/content/avatar/character/seed.js'
import {
  boxyShape,
  capsuleShape,
  cloudShape,
  dropletShape,
  hexagonShape,
  nubShape,
  organicShape,
  roundShape,
  sunShape,
  triangleShape,
} from '../../../../../source/components/content/avatar/character/shapes.js'

describe('outline', () => {
  it('measures a circle as the same distance all round, and blends two', () => {
    const small = outline([circle(50, 50, 10)])
    const large = outline([circle(50, 50, 30)])

    expect(Math.min(...small)).toBeCloseTo(10, 0)
    expect(Math.max(...small)).toBeCloseTo(10, 0)
    expect(between(small, large, 0.5).startsWith('M70.')).toBe(true)
  })

  it('has no edge missing from any shape, so none breaks apart on the way', () => {
    const shapes = [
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

    for (const shape of shapes) {
      for (const seed of ['Ada', 'Grace', 'Alan']) {
        const { paths, body } = shape.draw(traits(seed))
        const straightUp = outline(paths)[72] ?? 0

        // Looking up from the center there is as much body as the shape says it has.
        expect(straightUp).toBeGreaterThan(body.ry * 0.7)
      }
    }
  })
})
