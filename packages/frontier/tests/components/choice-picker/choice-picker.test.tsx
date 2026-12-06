import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Badge } from '../../../source/components/badge/badge.js'
import { ChoicePicker } from '../../../source/components/choice-picker/index.js'

describe('ChoicePicker', () => {
  it('takes one option, shows it in the field, and closes', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <ChoicePicker label="Shape" onValueChange={onValueChange}>
        <ChoicePicker.Option preview={<svg />} value="round">
          Round
        </ChoicePicker.Option>
        <ChoicePicker.Option value="boxy">Boxy</ChoicePicker.Option>
      </ChoicePicker>,
    )

    const field = screen.getByRole('button', { name: 'Shape' })
    await user.click(field)
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Boxy' }))

    expect(onValueChange).toHaveBeenCalledWith('boxy')
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
    expect(field.textContent).toContain('Boxy')
  })

  it('takes one of each group, and takes it off when pressed again', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <ChoicePicker
        defaultValue={['cap']}
        label="Wear"
        type="multiple"
        onValueChange={onValueChange}
      >
        <ChoicePicker.Group label="Head">
          <ChoicePicker.Option value="cap">Cap</ChoicePicker.Option>
          <ChoicePicker.Option value="crown">Crown</ChoicePicker.Option>
        </ChoicePicker.Group>
        <ChoicePicker.Group label="Neck">
          <ChoicePicker.Option value="tie">Tie</ChoicePicker.Option>
        </ChoicePicker.Group>
      </ChoicePicker>,
    )

    await user.click(screen.getByRole('button', { name: 'Wear' }))
    const dialog = within(screen.getByRole('dialog'))
    await user.click(dialog.getByRole('button', { name: 'Crown' }))
    expect(onValueChange).toHaveBeenLastCalledWith(['crown'])
    await user.click(dialog.getByRole('tab', { name: 'Neck' }))
    await user.click(dialog.getByRole('button', { name: 'Tie' }))
    expect(onValueChange).toHaveBeenLastCalledWith(['crown', 'tie'])
    await user.click(dialog.getByRole('tab', { name: 'Head' }))
    await user.click(dialog.getByRole('button', { name: 'Crown' }))
    expect(onValueChange).toHaveBeenLastCalledWith(['tie'])
  })

  it('stays open until Done when asked to, and describes the options', async () => {
    const user = userEvent.setup()
    render(
      <ChoicePicker closeOnSelect={false} label="Plan">
        <ChoicePicker.Option description="For one person" value="solo">
          Solo
        </ChoicePicker.Option>
      </ChoicePicker>,
    )

    await user.click(screen.getByRole('button', { name: 'Plan' }))
    const dialog = within(screen.getByRole('dialog'))
    expect(dialog.getByText('For one person')).toBeInTheDocument()
    await user.click(dialog.getByRole('button', { name: /Solo/ }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await user.click(dialog.getByRole('button', { name: 'Done' }))
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  it('counts the previews it does not stack, and shows badges', async () => {
    const user = userEvent.setup()
    render(
      <ChoicePicker defaultValue={['a', 'b', 'c']} label="Wear" maxPreviews={1} type="multiple">
        <ChoicePicker.Group badge={<Badge dot aria-label="New" />} label="One">
          <ChoicePicker.Option preview={<svg />} value="a">
            A
          </ChoicePicker.Option>
        </ChoicePicker.Group>
        <ChoicePicker.Group label="Two">
          <ChoicePicker.Option badge={<Badge>3</Badge>} preview={<svg />} value="b">
            B
          </ChoicePicker.Option>
        </ChoicePicker.Group>
        <ChoicePicker.Group label="Three">
          <ChoicePicker.Option preview={<svg />} value="c">
            C
          </ChoicePicker.Option>
        </ChoicePicker.Group>
      </ChoicePicker>,
    )

    const field = screen.getByRole('button', { name: 'Wear' })
    expect(field.textContent).toContain('+2')
    await user.click(field)
    const dialog = within(screen.getByRole('dialog'))
    expect(dialog.getByRole('img', { name: 'New' })).toBeInTheDocument()
    await user.click(dialog.getByRole('tab', { name: 'Two' }))
    expect(dialog.getByText('3')).toBeInTheDocument()
  })
})
