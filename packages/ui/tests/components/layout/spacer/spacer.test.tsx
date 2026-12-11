import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Spacer } from '../../../../source/components/layout/spacer/index.js'

describe('Spacer', () => {
  it('is hidden from assistive technology', () => {
    render(<Spacer data-testid="a" />)

    expect(screen.getByTestId('a')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByTestId('a')).toHaveClass('m4x-spacer')
  })
})
