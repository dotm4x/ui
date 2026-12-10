import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Heading } from '../../../../source/components/text/heading/index.js'

describe('Heading', () => {
  it('renders the element of its level, sized by it unless a size is given', () => {
    render(
      <>
        <Heading level={3}>Three</Heading>
        <Heading level={1} size="small">
          One
        </Heading>
      </>,
    )

    expect(screen.getByRole('heading', { level: 3 })).toHaveClass('m4x-heading--medium')
    expect(screen.getByRole('heading', { level: 1 })).toHaveClass('m4x-heading--small')
  })
})
