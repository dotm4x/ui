import { describe, expect, it } from 'vitest'

import { blend } from '../../../../../source/components/content/avatar/character/use-tween.js'

describe('blend', () => {
  it('moves every number of a nested value part of the way', () => {
    expect(
      blend({ top: { x: 0, y: 10 }, size: 2 }, { top: { x: 10, y: 20 }, size: 4 }, 0.5),
    ).toEqual({ top: { x: 5, y: 15 }, size: 3 })
  })
})
