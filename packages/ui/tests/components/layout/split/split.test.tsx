import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Split } from '../../../../source/components/layout/split/index.js'

describe('Split', () => {
  it('takes the side that is narrow and how wide it is', () => {
    render(
      <>
        <Split data-testid="a" />
        <Split data-testid="b" side="end" sideWidth="20rem" gap={2} />
      </>,
    )

    expect(screen.getByTestId('a')).toHaveClass('m4x-split--start', 'm4x-gap-4')
    expect(screen.getByTestId('b')).toHaveClass('m4x-split--end', 'm4x-gap-2')
    expect(screen.getByTestId('b').style.getPropertyValue('--_side')).toBe('20rem')
  })
})
