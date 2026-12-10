import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Container } from '../../../../source/components/layout/container/index.js'

describe('Container', () => {
  it('limits its width, large unless told otherwise', () => {
    render(
      <>
        <Container data-testid="a" />
        <Container data-testid="b" render={<main />} size="small" />
      </>,
    )

    expect(screen.getByTestId('a')).toHaveClass('m4x-container--large')
    expect(screen.getByTestId('b').tagName).toBe('MAIN')
    expect(screen.getByTestId('b')).toHaveClass('m4x-container--small')
  })
})
