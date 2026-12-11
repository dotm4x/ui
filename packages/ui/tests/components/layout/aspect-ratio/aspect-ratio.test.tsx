import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { AspectRatio } from '../../../../source/components/layout/aspect-ratio/index.js'

describe('AspectRatio', () => {
  it('is square until told a ratio', () => {
    render(
      <>
        <AspectRatio data-testid="a" />
        <AspectRatio data-testid="b" ratio={16 / 9} />
      </>,
    )

    expect(screen.getByTestId('a').style.getPropertyValue('--_ratio')).toBe('1')
    expect(Number(screen.getByTestId('b').style.getPropertyValue('--_ratio'))).toBeCloseTo(1.778, 2)
  })
})
