import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Center } from '../../../../source/components/layout/center/index.js'

describe('Center', () => {
  it('wears its class and renders the element it is told to', () => {
    render(<Center data-testid="a" render={<section />} />)

    expect(screen.getByTestId('a').tagName).toBe('SECTION')
    expect(screen.getByTestId('a')).toHaveClass('m4x-center')
  })
})
