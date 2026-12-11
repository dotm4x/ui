import { afterEach, expect, it, vi } from 'vitest'

import { smoothChange } from '../../../source/components/appearance/smooth-change.ts'

afterEach(() => {
  vi.useRealTimers()
})

it('turns transitions on for a moment', () => {
  vi.useFakeTimers()
  const element = document.createElement('div')

  smoothChange(element)
  expect(element.className).toBe('smooth-change')

  vi.advanceTimersByTime(300)
  expect(element.className).toBe('')
})
