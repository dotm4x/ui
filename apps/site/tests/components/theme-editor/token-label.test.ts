import { expect, it } from 'vitest'

import { rangeOf, tokenLabel } from '../../../source/components/theme-editor/token-label.js'

it('names a variable without what its group already says', () => {
  expect(tokenLabel('--frontier-color-on-primary')).toBe('On primary')
  expect(tokenLabel('--frontier-radius-2xl')).toBe('2xl')
  expect(tokenLabel('--frontier-border-width')).toBe('Border width')
})

it('gives each kind of number its range, stretched to hold the value', () => {
  expect(rangeOf('--frontier-duration-fast', 'ms', 120)).toEqual({ min: 0, max: 1600, step: 10 })
  expect(rangeOf('--frontier-radius-full', 'px', 9999).max).toBe(9999)
})
