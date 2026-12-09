import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { TextTyping } from '../../../../source/components/text/text-typing/index.js'

const shown = (container: HTMLElement): string | null | undefined =>
  container.querySelector('[aria-hidden="true"]')?.textContent

const wait = (milliseconds: number): void => {
  for (let passed = 0; passed < milliseconds; passed += 10) {
    act(() => {
      vi.advanceTimersByTime(10)
    })
  }
}

describe('TextTyping', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('IntersectionObserver', undefined)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('writes one phrase and leaves it', () => {
    const { container } = render(<TextTyping speed={10}>Hi</TextTyping>)

    wait(500)

    expect(shown(container)).toBe('Hi')
  })

  it('erases a phrase to write the next', () => {
    const { container } = render(
      <TextTyping pause={100} speed={10}>
        {['ab', 'cd']}
      </TextTyping>,
    )

    wait(60)
    expect(shown(container)).toBe('ab')
    wait(180)
    expect(shown(container)).toBe('cd')
  })
})
