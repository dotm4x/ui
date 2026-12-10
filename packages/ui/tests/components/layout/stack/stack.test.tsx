import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Stack } from '../../../../source/components/layout/stack/index.js'

describe('Stack', () => {
  it('spaces by 4 unless told otherwise', () => {
    render(
      <>
        <Stack data-testid="a" />
        <Stack align="center" data-testid="b" gap={0} render={<section />} />
      </>,
    )

    expect(screen.getByTestId('a')).toHaveClass('m4x-stack', 'm4x-gap-4')
    expect(screen.getByTestId('b').tagName).toBe('SECTION')
    expect(screen.getByTestId('b')).toHaveClass('m4x-gap-0', 'm4x-items-center')
  })
})
