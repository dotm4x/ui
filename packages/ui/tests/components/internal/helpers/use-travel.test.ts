import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useTravel } from '../../../../source/components/internal/helpers/use-travel.js'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('useTravel', () => {
  it('marks only the move from one trigger to another, and only for a while', () => {
    vi.useFakeTimers()
    const { result, rerender } = renderHook(({ trigger }) => useTravel(trigger), {
      initialProps: { trigger: null as string | null },
    })

    rerender({ trigger: 'a' })
    expect(result.current).toBeUndefined()

    rerender({ trigger: 'b' })
    expect(result.current).toBe('')

    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(result.current).toBeUndefined()

    rerender({ trigger: 'a' })
    rerender({ trigger: null })
    expect(result.current).toBeUndefined()
  })
})
