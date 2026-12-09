import { act, render, screen } from '@testing-library/react'
import { useReducedMotion } from 'motion/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  type AnimatedIconComponent,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  Menu,
  MorphIcon,
  Pause,
  Play,
  Plus,
  Stop,
  X,
} from '../../../../source/icons/index.js'

interface Playback {
  onUpdate?: (progress: number) => void
  onComplete?: () => void
}

const animate = vi.hoisted(() =>
  vi.fn((..._: unknown[]) => ({ finished: Promise.resolve(), complete: vi.fn(), stop: vi.fn() })),
)

vi.mock('motion/react', () => ({ animate, useReducedMotion: vi.fn(() => false) }))

/** The playback that the latest morph asked for. */
function morph(): Playback {
  return animate.mock.lastCall?.[2] as Playback
}

function paths(): (string | null)[] {
  return [...screen.getByTestId('icon').querySelectorAll('path')].map((path) =>
    path.getAttribute('d'),
  )
}

const drawn = (icon: AnimatedIconComponent) => icon.iconNode.map(([, shape]) => shape.d)

describe('MorphIcon', () => {
  beforeEach(() => {
    animate.mockClear()
    vi.mocked(useReducedMotion).mockReturnValue(false)
  })

  it.each([
    ['Play', Play],
    ['Pause', Pause],
    ['X', X],
    ['Menu', Menu],
    ['Check', Check],
    ['Copy', Copy],
    ['ArrowUp', ArrowUp],
    ['ChevronDown', ChevronDown],
    ['Plus', Plus],
    ['Stop', Stop],
  ])('gives %s three strokes of five points to morph with', (_, icon) => {
    expect(icon.morph?.map((stroke) => stroke.length)).toEqual([10, 10, 10])
  })

  it('turns one icon into another, and ends as that icon is drawn', () => {
    const { rerender } = render(<MorphIcon icon={Menu} data-testid="icon" />)

    expect(paths()).toEqual(drawn(Menu))

    rerender(<MorphIcon icon={X} data-testid="icon" />)
    act(() => morph().onUpdate?.(0.5))

    // Half way from the top line of the menu to the first stroke of the cross.
    expect(paths()[0]).toBe('M5 6L8.5 7.5L12 9L15.5 10.5L19 12')

    act(() => morph().onComplete?.())

    expect(paths()).toEqual(drawn(X))
  })

  it('starts from where it was when the icon changes half way', () => {
    const { rerender } = render(<MorphIcon icon={Menu} data-testid="icon" />)

    rerender(<MorphIcon icon={X} data-testid="icon" />)
    act(() => morph().onUpdate?.(0.5))
    rerender(<MorphIcon icon={Menu} data-testid="icon" />)
    act(() => morph().onUpdate?.(0))

    expect(paths()[0]).toBe('M5 6L8.5 7.5L12 9L15.5 10.5L19 12')

    act(() => morph().onComplete?.())

    expect(paths()).toEqual(drawn(Menu))
  })

  it('brings in an icon it cannot morph, playing that icon', () => {
    const { rerender } = render(<MorphIcon icon={Eye} data-testid="icon" />)

    expect(screen.getByTestId('icon')).not.toHaveAttribute('data-enter')
    expect(animate).not.toHaveBeenCalled()

    rerender(<MorphIcon icon={EyeOff} data-testid="icon" />)

    expect(screen.getByTestId('icon')).toHaveAttribute('data-enter')
    expect(paths()).toEqual(drawn(EyeOff))
    expect(animate).toHaveBeenCalled()
  })

  it('plays the animation of the icon at rest, on the same element after a morph', () => {
    const { rerender } = render(<MorphIcon icon={Play} data-testid="icon" />)
    const element = screen.getByTestId('icon')

    expect(element).toHaveAttribute('data-own')

    rerender(<MorphIcon icon={Menu} data-testid="icon" />)
    act(() => morph().onComplete?.())

    // The same element, so a pointer that stays on its control does not replay it.
    expect(screen.getByTestId('icon')).toBe(element)

    animate.mockClear()
    rerender(<MorphIcon animate icon={Menu} data-testid="icon" />)

    expect(animate).toHaveBeenCalledTimes(Menu.iconNode.length)
  })

  it('swaps at once under reduced motion', () => {
    vi.mocked(useReducedMotion).mockReturnValue(true)
    const { rerender } = render(<MorphIcon icon={Check} data-testid="icon" />)

    rerender(<MorphIcon icon={Copy} data-testid="icon" />)

    expect(screen.getByTestId('icon').querySelector('rect')).toBeInTheDocument()
    expect(animate).not.toHaveBeenCalled()
  })

  it('measures the lines of icons with no morph form, and changes their shape', () => {
    // jsdom cannot measure a path, so every line is read as the same point.
    Object.assign(SVGElement.prototype, {
      getTotalLength: () => 1,
      getPointAtLength: () => ({ x: 12, y: 12 }),
    })
    const { rerender } = render(<MorphIcon icon={Eye} data-testid="icon" />)
    const element = screen.getByTestId('icon')

    rerender(<MorphIcon icon={EyeOff} data-testid="icon" />)
    act(() => morph().onUpdate?.(0.5))

    expect(paths()[0]).toMatch(/^M12\.00 12\.00L/)

    act(() => morph().onComplete?.())

    expect(paths()).toEqual(drawn(EyeOff))
    expect(screen.getByTestId('icon')).toBe(element)
    expect(element).not.toHaveAttribute('data-enter')
    Reflect.deleteProperty(SVGElement.prototype, 'getTotalLength')
    Reflect.deleteProperty(SVGElement.prototype, 'getPointAtLength')
  })
})
