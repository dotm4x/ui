import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Toolbar } from '../../../../source/components/actions/toolbar/index.js'
import { DropdownMenu } from '../../../../source/components/overlays/dropdown-menu/index.js'
import { Checkbox } from '../../../../source/components/selection/checkbox/index.js'
import { SegmentedControl } from '../../../../source/components/selection/segmented-control/index.js'
import { Select } from '../../../../source/components/selection/select/index.js'
import { Switch } from '../../../../source/components/selection/switch/index.js'
import { ToggleGroup } from '../../../../source/components/selection/toggle-group/index.js'
import { Toggle } from '../../../../source/components/selection/toggle/index.js'

function expectFocus(element: HTMLElement): void {
  expect(document.activeElement).toBe(element)
}

describe('Toolbar', () => {
  it('is one Tab stop, and the arrow keys move between buttons, toggles, and groups', async () => {
    const user = userEvent.setup()
    render(
      <Toolbar aria-label="Format">
        <Toolbar.Button>Undo</Toolbar.Button>
        <Toolbar.Button render={<Toggle />}>Bold</Toolbar.Button>
        <ToggleGroup aria-label="Align" type="single">
          <ToggleGroup.Item value="start">Start</ToggleGroup.Item>
          <ToggleGroup.Item value="end">End</ToggleGroup.Item>
        </ToggleGroup>
      </Toolbar>,
    )
    const button = (name: string): HTMLElement => screen.getByRole('button', { name })

    await user.tab()
    expectFocus(button('Undo'))

    await user.keyboard('{ArrowRight}')
    expectFocus(button('Bold'))
    await user.keyboard(' ')
    expect(button('Bold').getAttribute('aria-pressed')).toBe('true')

    await user.keyboard('{ArrowRight}')
    expectFocus(button('Start'))
    await user.keyboard('{ArrowRight}')
    expectFocus(button('End'))
    await user.keyboard('{Enter}')
    expect(button('End').getAttribute('aria-pressed')).toBe('true')

    await user.tab()
    expectFocus(document.body)
  })

  it('takes a select and a menu as items', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <Toolbar aria-label="Tools">
        <Select defaultValue="12">
          <Toolbar.Button render={<Select.Trigger aria-label="Size" />}>
            <Select.Value />
          </Toolbar.Button>
          <Select.Content>
            <Select.Item value="12">12</Select.Item>
            <Select.Item value="14">14</Select.Item>
          </Select.Content>
        </Select>
        <DropdownMenu>
          <DropdownMenu.Trigger>
            <Toolbar.Button>More</Toolbar.Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item onClick={onSelect}>Print</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      </Toolbar>,
    )

    await user.tab()
    expectFocus(screen.getByRole('combobox', { name: 'Size' }))
    await user.keyboard('{ArrowRight}')
    expectFocus(screen.getByRole('button', { name: 'More' }))

    await user.keyboard('{Enter}')
    await user.click(await screen.findByRole('menuitem', { name: 'Print' }))

    expect(onSelect).toHaveBeenCalledOnce()
  })

  it('moves through a checkbox and a switch, keeping their roles', async () => {
    const user = userEvent.setup()
    render(
      <Toolbar aria-label="View">
        <Toolbar.Input render={<Checkbox label="Grid" />} />
        <Toolbar.Input render={<Switch label="Preview" />} />
      </Toolbar>,
    )
    const grid = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Grid' })
    const preview = screen.getByRole<HTMLInputElement>('switch', { name: 'Preview' })

    await user.tab()
    expectFocus(grid)
    await user.keyboard(' ')
    expect(grid.checked).toBe(true)

    await user.keyboard('{ArrowRight}')
    expectFocus(preview)
    await user.keyboard(' ')
    expect(preview.checked).toBe(true)
  })

  it('leaves the arrow keys to a control inside a widget', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <Toolbar aria-label="View">
        <Toolbar.Button>Undo</Toolbar.Button>
        <Toolbar.Widget>
          <SegmentedControl aria-label="Zoom" defaultValue="fit" onValueChange={onChange}>
            {[
              { label: 'Fit', value: 'fit' },
              { label: 'Full', value: 'full' },
            ].map(({ label, ...option }) => (
              <SegmentedControl.Item key={option.value} {...option}>
                {label}
              </SegmentedControl.Item>
            ))}
          </SegmentedControl>
        </Toolbar.Widget>
      </Toolbar>,
    )
    const fit = screen.getByRole('radio', { name: 'Fit' })

    fit.focus()
    await user.keyboard('{ArrowRight}')

    expectFocus(screen.getByRole('radio', { name: 'Full' }))
    expect(onChange).toHaveBeenCalledWith('full')
  })

  it('forwards the ref and the class names, and shows its orientation', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Toolbar ref={ref} aria-label="Tools" className="extra" orientation="vertical">
        <Toolbar.Group aria-label="History">
          <Toolbar.Button className="mine">Undo</Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Link href="#help">Help</Toolbar.Link>
      </Toolbar>,
    )

    expect(ref.current).toBe(screen.getByRole('toolbar', { name: 'Tools' }))
    expect(ref.current?.className).toBe('m4x-toolbar extra')
    expect(ref.current?.getAttribute('aria-orientation')).toBe('vertical')
    expect(screen.getByRole('button', { name: 'Undo' }).className).toContain('mine')
    expect(screen.getByRole('button', { name: 'Undo' }).className).toContain('m4x-button')
    expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe('horizontal')
  })
})
