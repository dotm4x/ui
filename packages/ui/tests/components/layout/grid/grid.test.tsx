import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Grid } from '../../../../source/components/layout/grid/index.js'

describe('Grid', () => {
  it('takes a number of columns or a narrowest item', () => {
    render(
      <>
        <Grid columns={3} data-testid="a" />
        <Grid data-testid="b" minItemWidth="16rem" />
      </>,
    )

    expect(screen.getByTestId('a').style.getPropertyValue('--_columns')).toBe('3')
    expect(screen.getByTestId('b')).toHaveClass('m4x-grid--fit')
    expect(screen.getByTestId('b').style.getPropertyValue('--_item')).toBe('16rem')
  })
})
