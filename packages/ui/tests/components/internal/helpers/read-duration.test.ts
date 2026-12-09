import { describe, expect, it } from 'vitest'

import { readDuration } from '../../../../source/components/internal/helpers/read-duration.js'

describe('readDuration', () => {
  it('reads milliseconds, and seconds as a minifier writes them', () => {
    expect(readDuration(' 360ms')).toBe(360)
    expect(readDuration('.36s')).toBe(360)
    expect(readDuration('1.2s')).toBe(1200)
    expect(readDuration('')).toBeUndefined()
  })
})
