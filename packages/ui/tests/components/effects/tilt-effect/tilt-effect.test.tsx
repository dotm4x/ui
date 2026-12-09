import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'

import { TiltEffect } from '../../../../source/components/effects/tilt-effect/index.js'

afterEach(cleanup)

it('tips by the whole of `max` at an edge, and comes back when the pointer leaves', () => {
  render(
    <TiltEffect data-testid="tilt" max={20}>
      <div>Card</div>
    </TiltEffect>,
  )
  const box = screen.getByTestId('tilt')
  box.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100 }) as DOMRect
  const surface = screen.getByText('Card').parentElement

  if (!surface) {
    throw new Error('The card has no surface')
  }

  fireEvent.pointerMove(box, { clientX: 200, clientY: 50 })

  expect(surface).toHaveAttribute('data-tilting')
  expect(surface.style.getPropertyValue('--_x')).toBe('1')
  expect(surface.style.getPropertyValue('--_y')).toBe('0')
  expect(surface.style.getPropertyValue('--_max')).toBe('20deg')

  fireEvent.pointerLeave(box)

  expect(surface).not.toHaveAttribute('data-tilting')
})
