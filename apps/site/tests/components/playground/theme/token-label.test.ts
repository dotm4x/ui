import { expect, it } from 'vitest'

import { rangeOf, tokenLabel } from '../../../../source/components/playground/theme/token-label.ts'

it('names a variable without what its group already says', () => {
  expect(tokenLabel('--m4x-color-on-primary')).toBe('On primary')
  expect(tokenLabel('--m4x-radius-2xl')).toBe('2xl')
  expect(tokenLabel('--m4x-border-width')).toBe('Border width')
})

it('gives each kind of number its range, stretched to hold the value', () => {
  expect(rangeOf('--m4x-duration-fast', 'ms', 120)).toEqual({ min: 0, max: 1600, step: 10 })
  expect(rangeOf('--m4x-radius-full', 'px', 9999).max).toBe(9999)
})
