import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { Backdrop } from '../../../../../source/components/internal/primitives/backdrop/backdrop.js'

afterEach(cleanup)

describe('Backdrop', () => {
  it('hides its layer from assistive technology and follows the pointer', () => {
    render(
      <Backdrop data-testid="backdrop" layer={<span>decoration</span>}>
        <button type="button">Go</button>
      </Backdrop>,
    )
    const backdrop = screen.getByTestId('backdrop')

    expect(screen.getByText('decoration').parentElement).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument()

    fireEvent.pointerMove(backdrop, { clientX: 20, clientY: 30 })
    expect(backdrop.style.getPropertyValue('--_x')).toBe('20px')
  })
})
