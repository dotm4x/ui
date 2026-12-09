import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { InlineEdit } from '../../../../source/components/fields/inline-edit/index.js'

const view = () => screen.getByRole('button', { name: /^Edit Name/ })

describe('InlineEdit', () => {
  it('saves with Enter and returns focus', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<InlineEdit label="Name" defaultValue="Draft" onValueChange={onValueChange} />)

    await user.click(view())
    await user.keyboard('Final{Enter}')

    expect(view()).toHaveTextContent('Final')
    expect(view()).toHaveFocus()
    expect(onValueChange.mock.calls).toEqual([['Final']])
  })

  it('cancels with Escape', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const onCancel = vi.fn()
    render(
      <InlineEdit
        label="Name"
        defaultValue="Draft"
        onValueChange={onValueChange}
        onCancel={onCancel}
      />,
    )

    await user.click(view())
    await user.keyboard('Other{Escape}')

    expect(view()).toHaveTextContent('Draft')
    expect(onValueChange).not.toHaveBeenCalled()
    expect(onCancel).toHaveBeenCalled()
  })

  it('saves when focus leaves, but not when it moves to its buttons', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <>
        <InlineEdit label="Name" onValueChange={onValueChange} />
        <button type="button">Elsewhere</button>
      </>,
    )

    await user.click(view())
    await user.keyboard('Ada')
    await user.tab()

    expect(onValueChange).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Elsewhere' }))

    expect(onValueChange).toHaveBeenCalledWith('Ada')
  })

  it('keeps editing while the text is not valid', async () => {
    const user = userEvent.setup()
    render(
      <InlineEdit
        label="Name"
        defaultValue="Draft"
        validate={(text) => (text ? undefined : 'Write a name')}
      />,
    )

    await user.click(view())
    await user.keyboard('{Backspace}{Enter}')

    expect(screen.getByRole('alert')).toHaveTextContent('Write a name')
    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveAttribute('aria-invalid', 'true')
  })

  it('writes several lines and saves with Control and Enter', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<InlineEdit label="Name" multiline onValueChange={onValueChange} />)

    await user.click(view())
    await user.keyboard('One{Enter}Two{Control>}{Enter}{/Control}')

    expect(onValueChange).toHaveBeenCalledWith('One\nTwo')
  })

  it('does not edit while read only', async () => {
    const user = userEvent.setup()
    render(<InlineEdit label="Name" defaultValue="Draft" readOnly />)

    await user.click(view())

    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })
})
