import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { Swap } from '../../../../source/components/content/swap/index.js'

afterEach(cleanup)

describe('Swap', () => {
  it('replaces its content when the value changes', async () => {
    const { rerender } = render(
      <Swap value="one" className="mine">
        <p>One</p>
      </Swap>,
    )
    expect(screen.getByText('One').closest('.m4x-swap')).toHaveClass('mine')

    rerender(
      <Swap value="two" direction="forward">
        <p>Two</p>
      </Swap>,
    )

    expect(screen.getByText('Two')).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.queryByText('One')).not.toBeInTheDocument()
    })
  })
})
