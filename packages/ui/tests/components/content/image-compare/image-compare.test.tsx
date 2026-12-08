import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import {
  ImageCompare,
  type ImageCompareProps,
} from '../../../../source/components/content/image-compare/index.js'

function renderCompare(props: Partial<ImageCompareProps> = {}) {
  return render(
    <ImageCompare
      after={<img alt="After" src="after.jpg" />}
      before={<img alt="Before" src="before.jpg" />}
      {...props}
    />,
  )
}

function getPosition(container: HTMLElement): string {
  return (
    container
      .querySelector<HTMLElement>('.m4x-image-compare')
      ?.style.getPropertyValue('--_image-compare-position') ?? ''
  )
}

describe('ImageCompare', () => {
  it('shows both pictures, with the divider halfway', () => {
    const { container } = renderCompare()

    expect(screen.getByAltText('Before')).toBeTruthy()
    expect(screen.getByAltText('After')).toBeTruthy()
    expect(getPosition(container)).toBe('50%')
    expect(screen.getByRole('slider', { name: 'Comparison' }).getAttribute('aria-valuetext')).toBe(
      '50% before',
    )
  })

  it('moves the divider with the keyboard', async () => {
    const user = userEvent.setup()
    const onPositionChange = vi.fn()
    const { container } = renderCompare({ onPositionChange })

    await user.tab()
    await user.keyboard('{ArrowRight}')
    expect(getPosition(container)).toBe('51%')

    await user.keyboard('{End}')
    expect(getPosition(container)).toBe('100%')
    expect(onPositionChange).toHaveBeenLastCalledWith(100)
  })

  it('stays where a controlled position says, kept between 0 and 100', async () => {
    const user = userEvent.setup()
    const onPositionChange = vi.fn()
    const { container } = renderCompare({ onPositionChange, position: 140 })

    expect(getPosition(container)).toBe('100%')

    await user.tab()
    await user.keyboard('{ArrowLeft}')

    expect(onPositionChange).toHaveBeenCalledWith(99)
    expect(getPosition(container)).toBe('100%')
  })

  it('takes its own names, and forwards the ref and the class name', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = render(
      <ImageCompare
        ref={ref}
        after="after"
        before="before"
        className="extra"
        getValueText={(position) => `${String(position)} antes`}
        label="Comparación"
      />,
    )

    expect(ref.current).toBe(container.firstChild)
    expect(ref.current?.className).toContain('extra')
    expect(screen.getByRole('slider', { name: 'Comparación' }).getAttribute('aria-valuetext')).toBe(
      '50 antes',
    )
  })

  it('moves up and down when vertical, with the position counted from the top', async () => {
    const user = userEvent.setup()
    const onPositionChange = vi.fn()
    const { container } = renderCompare({
      defaultPosition: 30,
      onPositionChange,
      orientation: 'vertical',
    })
    const divider = screen.getByRole('slider', { name: 'Comparison' })

    expect(divider.getAttribute('aria-orientation')).toBe('vertical')
    expect(divider.getAttribute('aria-valuetext')).toBe('30% before')

    await user.tab()
    await user.keyboard('{ArrowDown}')

    expect(getPosition(container)).toBe('31%')
    expect(onPositionChange).toHaveBeenLastCalledWith(31)
    expect(divider.getAttribute('aria-valuetext')).toBe('31% before')
  })

  it('cannot be moved while disabled', () => {
    renderCompare({ disabled: true })

    expect(screen.getByRole<HTMLInputElement>('slider').disabled).toBe(true)
  })
})
