import { renderHook } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'

import { useSmoothChange } from '../../../../source/components/playground/theme/use-smooth-change.ts'

afterEach(() => {
  vi.useRealTimers()
})

it('turns transitions on for a moment', () => {
  vi.useFakeTimers()
  const stage = { current: document.createElement('div') }
  const { result } = renderHook(() => useSmoothChange(stage))

  result.current()
  expect(stage.current.className).toBe('theme-editor__stage--smooth')

  vi.advanceTimersByTime(300)
  expect(stage.current.className).toBe('')
})
