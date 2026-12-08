import { act, render, screen } from '@testing-library/react'
import { useReducedMotion } from 'motion/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  Bell,
  createAnimatedIcon,
  type IconControls,
  useIconAnimation,
} from '../../../../source/icons/index.js'

const playback = vi.hoisted(() => ({
  finished: Promise.resolve(),
  cancel: vi.fn(),
  complete: vi.fn(),
}))
const animate = vi.hoisted(() => vi.fn(() => playback))

vi.mock('motion/react', () => ({ animate, useReducedMotion: vi.fn(() => false) }))

const Dot = createAnimatedIcon({
  name: 'Dot',
  iconNode: [
    ['path', { d: 'M4 12h16' }],
    ['circle', { cx: 12, cy: 12, r: 2 }],
  ],
  animation: [
    {
      parts: [1],
      origin: '12px 3px',
      keyframes: { transform: ['scale(1)', 'scale(2)', 'scale(1)'] },
      delay: 0.5,
      duration: 0.5,
    },
    { parts: [0], keyframes: { opacity: [0.5, 1] } },
  ],
})

function renderWithControls() {
  const captured: { controls?: IconControls } = {}

  function Example() {
    const controls = useIconAnimation()
    captured.controls = controls

    return <Dot controls={controls} data-testid="dot" />
  }

  const view = render(<Example />)

  return { ...view, play: () => act(() => captured.controls?.play()) }
}

describe('an animated icon', () => {
  beforeEach(() => {
    animate.mockClear()
    playback.cancel.mockClear()
    vi.mocked(useReducedMotion).mockReturnValue(false)
  })

  it('plays each track on its own shapes when told to', async () => {
    const { play } = renderWithControls()
    const icon = screen.getByTestId('dot')

    expect(animate).not.toHaveBeenCalled()

    await play()

    expect(animate.mock.calls).toEqual([
      [
        icon.querySelector('circle'),
        { transform: ['scale(1)', 'scale(2)', 'scale(1)'] },
        { delay: 0.4, duration: 0.4, ease: 'easeInOut', repeat: 0 },
      ],
      [
        icon.querySelector('path'),
        { opacity: [0.5, 1] },
        { delay: 0, duration: 0.8, ease: 'easeInOut', repeat: 0 },
      ],
    ])
    expect(icon.querySelector('circle')).toHaveStyle({ transformOrigin: '12px 3px' })
  })

  it('plays when it appears with animate set', () => {
    render(<Dot animate />)

    expect(animate).toHaveBeenCalledTimes(2)
  })

  it('repeats a looping animation for as long as animate is set', () => {
    const Loader = createAnimatedIcon({
      name: 'Loader',
      iconNode: [['path', { d: 'M4 12h16' }]],
      animation: [{ keyframes: { transform: ['rotate(0deg)', 'rotate(360deg)'] } }],
      loop: true,
    })
    const { rerender } = render(<Loader animate />)

    expect(animate.mock.lastCall).toMatchObject([{}, {}, { repeat: Infinity }])
    expect(playback.cancel).not.toHaveBeenCalled()

    rerender(<Loader animate={false} />)

    expect(playback.cancel).toHaveBeenCalled()
  })

  it('stays still under reduced motion', async () => {
    vi.mocked(useReducedMotion).mockReturnValue(true)
    const { play } = renderWithControls()

    await play()

    expect(animate).not.toHaveBeenCalled()
  })

  it('gives way to a generic movement chosen for one instance', () => {
    render(<Dot animate motion="turn" data-testid="dot" />)

    expect(screen.getByTestId('dot')).toHaveAttribute('data-motion', 'turn')
    expect(screen.getByTestId('dot')).not.toHaveAttribute('data-own')
    expect(animate).not.toHaveBeenCalled()
  })

  it('marks a built-in icon with its own animation, so its control can cue it', () => {
    render(<Bell data-testid="bell" />)

    expect(screen.getByTestId('bell')).toHaveAttribute('data-own')
    expect(screen.getByTestId('bell')).not.toHaveAttribute('data-motion')
  })
})
