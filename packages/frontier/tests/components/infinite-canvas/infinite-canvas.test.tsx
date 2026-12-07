import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  InfiniteCanvas,
  type TInfiniteCanvasProps,
  useInfiniteCanvas,
} from '../../../source/components/infinite-canvas/index.js'

function Position() {
  const { view } = useInfiniteCanvas()

  return <output>{`${String(view.x)},${String(view.y)},${view.zoom.toFixed(2)}`}</output>
}

const setup = (props: TInfiniteCanvasProps = {}) => {
  render(
    <InfiniteCanvas.Root {...props}>
      <InfiniteCanvas.Content>
        <input aria-label="Name" />
      </InfiniteCanvas.Content>
      <InfiniteCanvas.Controls />
      <Position />
    </InfiniteCanvas.Root>,
  )

  return {
    canvas: screen.getByRole('application', { name: 'Canvas' }),
    view: () => screen.getByRole('status').textContent,
  }
}

describe('InfiniteCanvas', () => {
  it('zooms with its controls, within the limits, and resets', async () => {
    const user = userEvent.setup()
    const { view } = setup({ maxZoom: 1.5 })
    const zoomIn = screen.getByRole('button', { name: 'Zoom in' })

    await user.click(zoomIn)
    expect(view()).toBe('0,0,1.25')

    await user.click(zoomIn)
    expect(view()).toBe('0,0,1.50')

    await user.click(screen.getByRole('button', { name: /reset to 100%/ }))
    expect(view()).toBe('0,0,1.00')
  })

  it('moves with the arrows and the wheel', () => {
    const { canvas, view } = setup()

    fireEvent.keyDown(canvas, { key: 'ArrowRight' })
    expect(view()).toBe('-40,0,1.00')

    fireEvent.wheel(canvas, { deltaY: 25 })
    expect(view()).toBe('-40,-25,1.00')
  })

  it('leaves the keys typed in its content alone', () => {
    const { view } = setup()

    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'ArrowRight' })

    expect(view()).toBe('0,0,1.00')
  })

  it('drags with the middle button, not with a plain press', () => {
    const { canvas, view } = setup()
    const drag = (button: number) => {
      fireEvent.pointerDown(canvas, { button, pointerId: 1, clientX: 10, clientY: 10 })
      fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 30, clientY: 15 })
      fireEvent.pointerUp(canvas, { pointerId: 1 })
    }

    drag(0)
    expect(view()).toBe('0,0,1.00')

    drag(1)
    expect(view()).toBe('20,5,1.00')
  })

  it('reports a controlled view without changing it', () => {
    const change = vi.fn()
    const { canvas, view } = setup({ view: { x: 1, y: 2, zoom: 1 }, onViewChange: change })

    fireEvent.keyDown(canvas, { key: 'ArrowDown' })

    expect(change).toHaveBeenCalledWith({ x: 1, y: -38, zoom: 1 })
    expect(view()).toBe('1,2,1.00')
  })
})
