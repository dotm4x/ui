import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ChoiceGrid, type TChoiceGridProps } from '../../../source/components/choice-grid/index.js'

const setup = (props: TChoiceGridProps = {}) => {
  render(
    <ChoiceGrid aria-label="Views" {...props}>
      {['Cards', 'Pricing', 'Store'].map((name) => (
        <ChoiceGrid.Item key={name} value={name.toLowerCase()}>
          <ChoiceGrid.Title>{name}</ChoiceGrid.Title>
        </ChoiceGrid.Item>
      ))}
    </ChoiceGrid>,
  )

  return { user: userEvent.setup(), item: (name: string) => screen.getByRole('button', { name }) }
}

describe('ChoiceGrid', () => {
  it('marks the chosen item and reports a press', async () => {
    const change = vi.fn()
    const { user, item } = setup({ defaultValue: 'cards', onValueChange: change })

    await user.click(item('Store'))

    expect(change).toHaveBeenCalledWith('store')
    expect(item('Store')).toHaveAttribute('aria-pressed', 'true')
    expect(item('Cards')).toHaveAttribute('aria-pressed', 'false')
  })

  it('moves with the arrows without choosing, and chooses with Enter', async () => {
    const change = vi.fn()
    const { user, item } = setup({ defaultValue: 'cards', onValueChange: change })

    await user.tab()
    await user.keyboard('{ArrowRight}')

    expect(item('Pricing')).toHaveFocus()
    expect(item('Pricing')).toHaveAttribute('data-highlighted')
    expect(change).not.toHaveBeenCalled()

    await user.keyboard('{Enter}')

    expect(change).toHaveBeenCalledWith('pricing')
  })

  it('is one stop for Tab once something is chosen', () => {
    const { item } = setup({ value: 'pricing' })

    expect(item('Pricing')).toHaveAttribute('tabindex', '0')
    expect(item('Cards')).toHaveAttribute('tabindex', '-1')
  })

  it('has one ring for the chosen item to travel on', () => {
    const { item } = setup({ defaultValue: 'cards' })

    expect(
      item('Cards').parentElement?.querySelectorAll('.frontier-choice-grid__ring'),
    ).toHaveLength(1)
  })
})

// Both surfaces look for their card among the children only; jsdom measures nothing to show it.
describe('ChoiceGrid inside another', () => {
  it('keeps the cards of the inner grid out of reach of the outer selectors', () => {
    const { container } = render(
      <ChoiceGrid aria-label="Outer">
        <ChoiceGrid.Item value="a">
          <ChoiceGrid aria-label="Inner" defaultValue="b">
            <ChoiceGrid.Item value="b">B</ChoiceGrid.Item>
          </ChoiceGrid>
        </ChoiceGrid.Item>
      </ChoiceGrid>,
    )
    const outer = container.firstElementChild

    expect(outer?.querySelector(":scope > [data-choice][aria-pressed='true']")).toBeNull()
  })
})

describe('ChoiceGrid links', () => {
  it('is a plain link, outside the content of the card, with no chosen state', async () => {
    const user = userEvent.setup()
    render(
      <ChoiceGrid aria-label="Pages">
        <ChoiceGrid.Item aria-label="Button" href="/button">
          <ChoiceGrid.Media>
            <a href="/elsewhere">demo</a>
          </ChoiceGrid.Media>
        </ChoiceGrid.Item>
      </ChoiceGrid>,
    )
    const link = screen.getByRole('link', { name: 'Button' })

    expect(link).toHaveAttribute('href', '/button')
    expect(link).not.toHaveAttribute('aria-pressed')
    expect(link).toBeEmptyDOMElement()

    await user.hover(link)

    expect(link.parentElement).toHaveAttribute('data-highlighted')
  })

  it('makes the only child the card with asChild', () => {
    const press = vi.fn()
    render(
      <ChoiceGrid aria-label="Icons">
        <ChoiceGrid.Item asChild onClick={press}>
          <a className="own" href="#activity">
            activity
          </a>
        </ChoiceGrid.Item>
      </ChoiceGrid>,
    )
    const link = screen.getByRole('link', { name: 'activity' })

    expect(link).toHaveClass('frontier-choice-grid__item', 'own')
    expect(link).not.toHaveAttribute('aria-pressed')
    fireEvent.pointerEnter(link)
    expect(link).toHaveAttribute('data-highlighted')
    fireEvent.click(link)
    expect(press).toHaveBeenCalledOnce()
  })
})
