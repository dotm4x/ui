import { describe, expect, it } from 'vitest'

import { bend, spanOf } from '../../../../../source/components/content/avatar/character/eyes.js'
import { superellipse } from '../../../../../source/components/content/avatar/character/paths.js'

describe('eyes', () => {
  it('arches an eye without changing how its path is made', () => {
    const eye = superellipse(40, 50, 6, 2)
    const smile = bend(eye, 6)

    expect(spanOf(eye)).toEqual({ x: 40, y: 50, width: 6, height: 2 })
    // The ends drop below the middle, and it is still an M and four curves.
    expect(spanOf(smile).height).toBeGreaterThan(2)
    expect(smile.match(/[A-Z]/g)).toEqual(eye.match(/[A-Z]/g))
  })
})
