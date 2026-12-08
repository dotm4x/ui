import { describe, expect, it } from 'vitest'

import {
  type Body,
  stepBodies,
} from '../../../../../source/components/backgrounds/blobs-background/helpers/step-bodies.js'

const body = (x: number, y: number, held = false): Body => ({
  x,
  y,
  vx: 0,
  vy: 0,
  radius: 10,
  held,
})

describe('stepBodies', () => {
  it('lets bodies fall and keeps them in the box', () => {
    const [one] = [body(50, 20)]

    for (let frame = 0; frame < 600; frame += 1) {
      stepBodies([one], 100, 100, 1 / 60)
    }

    expect(one.y).toBeCloseTo(90, 0)
  })

  it('pushes overlapping bodies apart, and never the one that is held', () => {
    const held = body(50, 50, true)
    const other = body(55, 50)

    stepBodies([held, other], 100, 100, 0)

    expect(held.x).toBe(50)
    expect(other.x - held.x).toBeCloseTo(20, 5)
  })
})
