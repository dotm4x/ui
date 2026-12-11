import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Sticky } from '../../../../source/components/layout/sticky/index.js'

describe('Sticky', () => {
  it('holds at the start by default, and at the end when told, with an offset', () => {
    render(
      <>
        <Sticky data-testid="a" />
        <Sticky data-testid="b" side="end" offset={3} />
      </>,
    )

    expect(screen.getByTestId('a')).toHaveClass('m4x-sticky--start', 'm4x-offset-0')
    expect(screen.getByTestId('b')).toHaveClass('m4x-sticky--end', 'm4x-offset-3')
  })
})
