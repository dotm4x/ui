import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { getPressMoveProps } from '../../../../source/components/internal/helpers/press-move.js'

describe('getPressMoveProps', () => {
  it('marks the element only once a press turns into a drag, until it ends', () => {
    render(<div data-testid="track" {...getPressMoveProps({})} />)
    const track = screen.getByTestId('track')
    const moving = (): boolean => track.hasAttribute('data-moving')
    const move = (clientX: number, buttons = 1): void => {
      fireEvent(
        track,
        new MouseEvent('pointermove', { bubbles: true, buttons, clientX, clientY: 0 }),
      )
    }

    const send = (type: string): void => {
      fireEvent(track, new MouseEvent(type, { bubbles: true, button: 0, clientX: 10 }))
    }

    move(50)
    expect(moving()).toBe(false)

    send('pointerdown')
    move(12)
    expect(moving()).toBe(false)

    move(30)
    expect(moving()).toBe(true)

    send('pointerup')
    expect(moving()).toBe(false)

    // A release that went unseen ends the drag at the next move.
    send('pointerdown')
    move(30)
    move(31, 0)
    expect(moving()).toBe(false)
  })
})
