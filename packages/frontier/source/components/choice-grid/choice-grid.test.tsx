import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ChoiceGrid, type TChoiceGridProps } from './index.js'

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
