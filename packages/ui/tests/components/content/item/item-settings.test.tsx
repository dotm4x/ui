import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Item } from '../../../../source/components/content/item/index.js'
import { Select } from '../../../../source/components/selection/select/index.js'
import { Switch } from '../../../../source/components/selection/switch/index.js'

afterEach(cleanup)

describe('Item in a settings list', () => {
  it('names a boxed group by its title', () => {
    render(
      <Item.Group variant="boxed" title="Screen limits" description="For every day.">
        <Item>One</Item>
      </Item.Group>,
    )

    expect(screen.getByRole('group', { name: 'Screen limits' })).toHaveTextContent('For every day.')
  })

  it('presses the control of a pressable row from anywhere on it, once', async () => {
    const user = userEvent.setup()
    const change = vi.fn()
    render(
      <Item pressable>
        <Item.Content>
          <Item.Title>Sounds</Item.Title>
        </Item.Content>
        <Item.Actions>
          <Switch aria-label="Sounds" onChange={change} />
        </Item.Actions>
      </Item>,
    )

    await user.click(screen.getByText('Sounds'))
    expect(screen.getByRole('switch')).toBeChecked()

    await user.click(screen.getByRole('switch'))
    expect(screen.getByRole('switch')).not.toBeChecked()
    expect(change).toHaveBeenCalledTimes(2)
  })

  it('leaves the control alone when the row is not pressable', async () => {
    const user = userEvent.setup()
    const press = vi.fn()
    render(
      <Item>
        <Item.Content>
          <Item.Title>Ada</Item.Title>
        </Item.Content>
        <Item.Actions>
          <button type="button" onClick={press}>
            Invite
          </button>
        </Item.Actions>
      </Item>,
    )

    await user.click(screen.getByText('Ada'))
    expect(press).not.toHaveBeenCalled()
  })

  it('opens a select from its row, and choosing does not open it again', async () => {
    const user = userEvent.setup()
    render(
      <Item pressable>
        <Item.Content>
          <Item.Title>Daily limit</Item.Title>
        </Item.Content>
        <Item.Actions>
          <Select defaultValue="8 hours">
            <Select.Trigger aria-label="Daily limit">
              <Select.Value />
            </Select.Trigger>
            <Select.Content>
              <Select.List>
                <Select.Item value="4 hours">4 hours</Select.Item>
                <Select.Item value="8 hours">8 hours</Select.Item>
              </Select.List>
            </Select.Content>
          </Select>
        </Item.Actions>
      </Item>,
    )

    const trigger = screen.getByRole('combobox')
    const press = vi.fn()
    trigger.addEventListener('mousedown', press)

    await user.click(screen.getByText('Daily limit'))
    expect(press).toHaveBeenCalledTimes(1)
    await user.click(await screen.findByRole('option', { name: '4 hours' }))

    expect(screen.getByRole('combobox')).toHaveTextContent('4 hours')
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
  })

  it('hides the indicator from assistive technology', () => {
    const { container } = render(<Item.Indicator type="external" />)

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
  })
})
