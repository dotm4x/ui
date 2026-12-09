import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ColorPicker } from '../../../../source/components/fields/color-picker/index.js'

describe('ColorPicker', () => {
  it('opens the picker, takes a typed color and sends it with the form', async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    const { container } = render(
      <ColorPicker label="Brand" name="brand" onValueChange={change} placeholder="None" />,
    )
    const trigger = screen.getByLabelText('Brand')

    expect(trigger).toHaveTextContent('None')

    await user.click(trigger)
    const input = await screen.findByRole('textbox', { name: 'Color' })
    await user.clear(input)
    await user.type(input, '#ff5a1f{Enter}')

    expect(change).toHaveBeenLastCalledWith('#ff5a1f')
    expect(trigger).toHaveTextContent('#ff5a1f')
    expect(container.querySelector('input[name="brand"]')).toHaveValue('#ff5a1f')
  })
})
