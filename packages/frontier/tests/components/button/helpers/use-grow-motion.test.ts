import { act, renderHook } from '@testing-library/react'
import type { SyntheticEvent } from 'react'
import { expect, it } from 'vitest'

import { useGrowMotion } from '../../../../source/components/button/helpers/use-grow-motion.js'

const sized = (offsetWidth: number, offsetHeight: number) =>
  ({ currentTarget: { offsetWidth, offsetHeight } }) as unknown as SyntheticEvent<HTMLElement>

it('grows and shrinks by the same pixels whatever the width', () => {
  const { result } = renderHook(() => useGrowMotion())

  expect(result.current.hover).toEqual({ scaleX: 1, scaleY: 1 })

  for (const width of [100, 400]) {
    act(() => {
      result.current.measure(sized(width, 40))
    })

    expect(result.current.hover.scaleX * width - width).toBeCloseTo(2)
    expect(width - result.current.tap.scaleX * width).toBeCloseTo(2)
  }
})
