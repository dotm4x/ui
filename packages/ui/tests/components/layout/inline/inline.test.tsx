import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Inline } from '../../../../source/components/layout/inline/index.js'

describe('Inline', () => {
  it('wraps and centers its row unless told otherwise', () => {
    render(
      <>
        <Inline data-testid="a" />
        <Inline data-testid="b" justify="between" wrap={false} />
      </>,
    )

    expect(screen.getByTestId('a')).toHaveClass('m4x-inline--wrap', 'm4x-items-center', 'm4x-gap-2')
    expect(screen.getByTestId('b')).not.toHaveClass('m4x-inline--wrap')
    expect(screen.getByTestId('b')).toHaveClass('m4x-justify-between')
  })
})
