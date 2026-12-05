import { ColorPicker } from '@rayscale/frontier'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'

import { LiveColorPicker } from '../../../source/components/theme-editor/live-color-picker.tsx'

afterEach(() => {
  vi.useRealTimers()
})

it('previews every step and commits only the color it stops on', () => {
  vi.useFakeTimers()
  const preview = vi.fn()
  const commit = vi.fn()

  render(
    <LiveColorPicker value="#000000" onCommit={commit} onPreview={preview}>
      <ColorPicker.Slider channel="hue" />
    </LiveColorPicker>,
  )
  const slider = screen.getByRole('slider')

  fireEvent.keyDown(slider, { key: 'ArrowRight' })
  fireEvent.keyDown(slider, { key: 'ArrowRight' })

  expect(preview).toHaveBeenCalled()
  expect(commit).not.toHaveBeenCalled()

  act(() => {
    vi.advanceTimersByTime(200)
  })

  expect(commit).toHaveBeenCalledExactlyOnceWith(preview.mock.lastCall?.[0])
})
