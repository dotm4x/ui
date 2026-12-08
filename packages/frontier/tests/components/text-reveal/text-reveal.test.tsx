import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { TextReveal } from '../../../source/components/text-reveal/index.js'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('TextReveal', () => {
  it('keeps the whole sentence to be read, beside the words that appear', () => {
    const { container } = render(<TextReveal>Made to be kept</TextReveal>)

    expect(screen.getByText('Made to be kept')).toBeInTheDocument()
    expect(container.querySelectorAll('.frontier-text-reveal__word')).toHaveLength(4)
  })

  it('waits until it is in view', () => {
    let show = (): void => undefined
    vi.stubGlobal(
      'IntersectionObserver',
      vi.fn(function observer(report: (entries: { isIntersecting: boolean }[]) => void) {
        show = () => {
          report([{ isIntersecting: true }])
        }

        return { observe: vi.fn(), disconnect: vi.fn() }
      }),
    )
    const { container } = render(<TextReveal>Made to be kept</TextReveal>)
    const reveal = container.querySelector('.frontier-text-reveal')
    expect(reveal).toHaveAttribute('data-waiting')

    act(show)

    expect(reveal).not.toHaveAttribute('data-waiting')
  })
})
