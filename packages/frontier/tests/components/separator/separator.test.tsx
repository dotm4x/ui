import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Separator as PublicSeparator,
  Separator,
} from '../../../source/components/separator/index.js'

function renderSeparator(props: Parameters<typeof Separator>[0] = {}): HTMLElement {
  const { container } = render(<Separator {...props} />)
  const element = container.firstElementChild

  if (!(element instanceof HTMLElement)) {
    throw new Error('Expected Separator to render an HTML element')
  }

  return element
}

describe('Separator', () => {
  it('renders a horizontal semantic separator by default', () => {
    const separator = renderSeparator()
    expect(separator.tagName).toBe('DIV')
    expect(separator).toHaveClass('frontier-separator', 'frontier-separator--horizontal')
    expect(separator).toHaveAttribute('role', 'separator')
    expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
  })

  it('renders a vertical separator with matching orientation semantics', () => {
    const separator = renderSeparator({ orientation: 'vertical' })

    expect(separator).toHaveClass('frontier-separator', 'frontier-separator--vertical')
    expect(separator).not.toHaveClass('frontier-separator--horizontal')
    expect(separator).toHaveAttribute('role', 'separator')
    expect(separator).toHaveAttribute('aria-orientation', 'vertical')
  })

  it('is exposed as a separator to assistive technology when not decorative', () => {
    renderSeparator({ orientation: 'vertical' })

    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical')
  })

  it('removes a decorative separator from the semantic tree', () => {
    const separator = renderSeparator({ decorative: true })
    expect(separator).toHaveAttribute('role', 'none')
    expect(separator).not.toHaveAttribute('aria-orientation')
    expect(screen.queryByRole('separator')).not.toBeInTheDocument()
  })

  it('keeps decorative separators free of extra ARIA attributes', () => {
    const separator = renderSeparator({
      decorative: true,
      orientation: 'vertical',
    })

    expect(separator.getAttributeNames().filter((name) => name.startsWith('aria-'))).toEqual([])
  })

  it('is not focusable', () => {
    const separator = renderSeparator()

    expect(separator).not.toHaveAttribute('tabindex')
    expect(separator).toBeEmptyDOMElement()
  })

  it('merges custom class names and forwards HTML attributes', () => {
    const separator = renderSeparator({
      className: 'custom-divider',
      id: 'section-divider',
      title: 'Section divider',
    })

    expect(separator).toHaveClass('frontier-separator', 'custom-divider')
    expect(separator).toHaveAttribute('id', 'section-divider')
    expect(separator).toHaveAttribute('title', 'Section divider')
  })

  it('renders inside a flex layout as a direct flex item', () => {
    const { container } = render(
      <div style={{ display: 'flex', height: 80 }}>
        <Separator orientation="vertical" />
      </div>,
    )
    const separator = container.querySelector('.frontier-separator')

    expect(container.firstElementChild).toHaveStyle({ display: 'flex' })
    expect(separator?.parentElement).toBe(container.firstElementChild)
    expect(separator).toHaveClass('frontier-separator--vertical')
  })

  it('is exported from the package entry point', () => {
    expect(PublicSeparator).toBe(Separator)
  })
})

describe('Separator variant', () => {
  it('names how visible the line is in its class', () => {
    render(<Separator variant="strong" />)

    expect(screen.getByRole('separator')).toHaveClass('frontier-separator--strong')
  })
})
