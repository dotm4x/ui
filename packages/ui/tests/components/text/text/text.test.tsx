import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Text } from '../../../../source/components/text/text/index.js'

describe('Text', () => {
  it('adds only the classes of what it is given, and can be another element', () => {
    render(
      <>
        <Text data-testid="plain">plain</Text>
        <Text render={<em />} size="small" tone="muted" weight="bold">
          styled
        </Text>
      </>,
    )

    expect(screen.getByTestId('plain').className).toBe('m4x-text')
    expect(screen.getByText('styled').tagName).toBe('EM')
    expect(screen.getByText('styled')).toHaveClass(
      'm4x-size-small',
      'm4x-tone-muted',
      'm4x-weight-bold',
    )
  })
})
