import { readFileSync } from 'node:fs'
import path from 'node:path'

import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { assertDefined } from '../../../../source/components/internal/helpers/assert-defined.js'
import { Command, type CommandItem } from '../../../../source/components/overlays/command/index.js'

function createItems(onSelect: () => void = () => undefined): CommandItem[] {
  return [
    {
      value: 'new-note',
      label: 'New note',
      description: 'Create a blank note',
      keywords: ['create'],
      shortcut: ['Mod', 'N'],
      onSelect,
    },
    { value: 'open-settings', label: 'Open settings', onSelect },
    { value: 'archive', label: 'Archive note', disabled: true, onSelect },
  ]
}

function openWithShortcut(options: { metaKey?: boolean; ctrlKey?: boolean } = {}) {
  fireEvent.keyDown(document, { key: 'k', ...options })
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Command.Dialog', () => {
  it('opens with the default Mod+K shortcut and closes with Escape', async () => {
    render(<Command.Dialog items={createItems()} />)
    expect(screen.queryByRole('dialog')).toBeNull()
    openWithShortcut({ ctrlKey: true })
    expect(await screen.findByRole('dialog', { name: 'Command palette' })).toBeTruthy()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })

  it('toggles closed when the shortcut is pressed again while open', async () => {
    render(<Command.Dialog items={createItems()} />)
    openWithShortcut({ ctrlKey: true })
    await screen.findByRole('dialog')
    openWithShortcut({ ctrlKey: true })
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })

  it('uses Meta+K instead of Ctrl+K for the Mod modifier on Apple platforms', async () => {
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)',
    )
    render(<Command.Dialog items={createItems()} />)
    openWithShortcut({ ctrlKey: true })
    expect(screen.queryByRole('dialog')).toBeNull()
    openWithShortcut({ metaKey: true })
    expect(await screen.findByRole('dialog')).toBeTruthy()
  })

  it('does not open from the shortcut when shortcut is null', () => {
    render(<Command.Dialog items={createItems()} shortcut={null} />)
    openWithShortcut({ ctrlKey: true })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('responds only to the most recently mounted instance for the same shortcut', async () => {
    render(
      <>
        <Command.Dialog items={createItems()} label="First palette" />
        <Command.Dialog items={createItems()} label="Second palette" />
      </>,
    )
    openWithShortcut({ ctrlKey: true })
    const dialog = await screen.findByRole('dialog')
    expect(dialog.getAttribute('aria-label')).toBe('Second palette')
    expect(screen.getAllByRole('dialog')).toHaveLength(1)
  })

  it('removes the shortcut listener when unmounted', () => {
    const { unmount } = render(<Command.Dialog items={createItems()} />)
    unmount()
    openWithShortcut({ ctrlKey: true })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('calls onOpenChange and respects a controlled open prop', async () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(
      <Command.Dialog items={createItems()} open={false} onOpenChange={onOpenChange} />,
    )
    openWithShortcut({ ctrlKey: true })
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.queryByRole('dialog')).toBeNull()
    rerender(<Command.Dialog items={createItems()} open onOpenChange={onOpenChange} />)
    expect(await screen.findByRole('dialog')).toBeTruthy()
  })

  it('closes the dialog before running the selected item and invokes it exactly once', async () => {
    const order: string[] = []
    const items: CommandItem[] = [
      {
        value: 'a',
        label: 'Alpha',
        onSelect: () => {
          order.push('select')
        },
      },
    ]
    render(
      <Command.Dialog
        items={items}
        defaultOpen
        onOpenChange={(open) => {
          order.push(open ? 'open' : 'close')
        }}
      />,
    )
    await userEvent.click(await screen.findByRole('option', { name: 'Alpha' }))
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
    expect(order.filter((step) => step === 'select')).toHaveLength(1)
    expect(order.indexOf('close')).toBeLessThan(order.indexOf('select'))
  })
})

describe('Command filtering and navigation', () => {
  it('filters items by label, description, and keywords with every term required', async () => {
    render(<Command items={createItems()} />)
    const input = screen.getByRole('combobox', { name: 'Search commands' })
    await userEvent.type(input, 'create blank')
    expect(screen.getByRole('option', { name: /New note/ })).toBeTruthy()
    expect(screen.queryByRole('option', { name: /Open settings/ })).toBeNull()
  })

  it('uses a custom filter when provided', async () => {
    const filter = vi.fn((item: CommandItem, query: string) => item.value === query)
    render(<Command items={createItems()} filter={filter} />)
    await userEvent.type(screen.getByRole('combobox'), 'archive')
    expect(filter).toHaveBeenCalled()
    expect(screen.queryByRole('option', { name: /New note/ })).toBeNull()
  })

  it('shows the empty state when nothing matches', async () => {
    render(<Command items={createItems()} />)
    await userEvent.type(screen.getByRole('combobox'), 'zzzz')
    expect(await screen.findByText('No results found')).toBeTruthy()
  })

  it('keeps focus in the input while the results resize to the empty state', async () => {
    render(<Command items={createItems()} />)
    const input = screen.getByRole('combobox')
    await userEvent.type(input, 'zzzz')
    expect(await screen.findByText('No results found')).toBeTruthy()
    expect(input).toHaveFocus()
  })

  it('does not select disabled items', async () => {
    const onSelect = vi.fn()
    render(<Command items={createItems(onSelect)} />)
    await userEvent.click(screen.getByRole('option', { name: /Archive note/ }))
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('reports the chosen item to onItemSelect', async () => {
    const onSelect = vi.fn()
    const onItemSelect = vi.fn<(item: CommandItem) => void>()
    render(<Command items={createItems(onSelect)} onItemSelect={onItemSelect} />)
    await userEvent.type(screen.getByRole('combobox'), 'new')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(onItemSelect).toHaveBeenCalledOnce()
    expect(onItemSelect.mock.calls[0]?.[0]).toMatchObject({ value: 'new-note' })
  })

  it('selects the highlighted item with Enter exactly once', async () => {
    const onSelect = vi.fn()
    render(<Command items={createItems(onSelect)} />)
    const input = screen.getByRole('combobox')
    await userEvent.type(input, 'new')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('renders grouped items with group labels', () => {
    const groups = [
      { label: 'Notes', items: [assertDefined(createItems()[0])] },
      { label: 'App', items: [assertDefined(createItems()[1])] },
    ]
    render(<Command items={groups} />)
    const groupsList = screen.getAllByRole('group')
    expect(groupsList).toHaveLength(2)
    expect(within(assertDefined(groupsList[0])).getByText('Notes')).toBeTruthy()
    expect(within(assertDefined(groupsList[1])).getByText('App')).toBeTruthy()
  })

  it('renders item shortcuts as keyboard hints', () => {
    render(<Command items={createItems()} />)
    const option = screen.getByRole('option', { name: /New note/ })
    expect(within(option).getByText('Mod')).toBeTruthy()
    expect(within(option).getByText('N')).toBeTruthy()
  })

  it('renders no more commands than the limit, and still finds the rest', async () => {
    render(<Command items={createItems()} limit={1} />)
    expect(screen.getAllByRole('option')).toHaveLength(1)

    await userEvent.type(screen.getByRole('combobox'), 'settings')

    expect(await screen.findByRole('option', { name: /Open settings/ })).toBeTruthy()
  })

  it('takes no room for the empty message while there are results', () => {
    const styles = readFileSync(
      path.join(import.meta.dirname, '../../../../source/components/overlays/command/command.css'),
      'utf8',
    )
    render(<Command items={createItems()} />)

    expect(document.querySelector('.m4x-command__empty')).toBeEmptyDOMElement()
    expect(styles).toMatch(/\.m4x-command__empty:empty\s*\{\s*padding: 0;/)
  })
})

describe('Command before anything is typed', () => {
  it('highlights the option under the pointer', async () => {
    const user = userEvent.setup()
    render(<Command items={[{ value: 'new', label: 'New note' }]} />)

    await user.hover(screen.getByRole('option', { name: 'New note' }))

    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'New note' })).toHaveAttribute('data-highlighted')
    })
  })
})

describe('Command ranking', () => {
  it('runs the first command with Enter as soon as it opens', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Command.Dialog defaultOpen items={createItems(onSelect)} />)

    await screen.findByRole('dialog')
    await user.keyboard('{Enter}')

    expect(onSelect).toHaveBeenCalledOnce()
  })

  it('puts what is named after the query first, in its group too', async () => {
    const user = userEvent.setup()
    const entry = (label: string, keywords: string[] = []): CommandItem => ({
      value: label,
      label,
      keywords,
    })
    render(
      <Command.Dialog
        defaultOpen
        items={[
          { label: 'Guides', items: [entry('Forms', ['select a value'])] },
          { label: 'Components', items: [entry('Multi select'), entry('Select')] },
        ]}
      />,
    )

    await user.type(await screen.findByRole('combobox'), 'select')

    expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual([
      'Select',
      'Multi select',
      'Forms',
    ])
  })
})
