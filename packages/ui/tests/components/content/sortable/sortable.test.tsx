import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type ReactElement, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import {
  Sortable,
  type SortableProps,
} from '../../../../source/components/content/sortable/index.js'

type ExampleProps = Partial<SortableProps<string>>

function Example({ onValueChange, ...props }: ExampleProps): ReactElement {
  const [value, setValue] = useState(['One', 'Two', 'Three'])

  return (
    <Sortable<string>
      aria-label="Tasks"
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        onValueChange?.(next)
      }}
    >
      {value.map((item) => (
        <Sortable.Item key={item} label={item} value={item} />
      ))}
    </Sortable>
  )
}

function getOrder(): (string | null)[] {
  return screen.getAllByRole('listitem').map((item) => item.textContent)
}

function getHandle(name: string): HTMLButtonElement {
  return screen.getByRole<HTMLButtonElement>('button', { name: `Reorder ${name}` })
}

describe('Sortable', () => {
  it('moves a picked up item with the arrow keys, and drops it', async () => {
    const user = userEvent.setup()
    render(<Example />)

    await user.tab()
    await user.keyboard(' ')
    expect(getHandle('One').getAttribute('aria-pressed')).toBe('true')

    await user.keyboard('{ArrowDown}')
    expect(getOrder()).toEqual(['Two', 'One', 'Three'])
    expect(document.activeElement).toBe(getHandle('One'))

    await user.keyboard('{End}')
    expect(getOrder()).toEqual(['Two', 'Three', 'One'])
    expect(screen.getByRole('status').textContent).toBe('Moved One to position 3 of 3')

    await user.keyboard(' ')
    await user.keyboard('{ArrowUp}')
    expect(getOrder()).toEqual(['Two', 'Three', 'One'])
    expect(screen.getByRole('status').textContent).toBe('Dropped')
  })

  it('puts the item back with Escape', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Example onValueChange={onValueChange} />)

    await user.tab()
    await user.keyboard('{Enter}{ArrowDown}{ArrowDown}{Escape}')

    expect(getOrder()).toEqual(['One', 'Two', 'Three'])
    expect(onValueChange).toHaveBeenLastCalledWith(['One', 'Two', 'Three'])
    expect(getHandle('One').getAttribute('aria-pressed')).toBe('false')
  })

  it('does not move an item that was not picked up, and drops it when focus leaves', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Example onValueChange={onValueChange} />)

    await user.tab()
    await user.keyboard('{ArrowDown}')
    expect(onValueChange).not.toHaveBeenCalled()

    await user.keyboard(' ')
    await user.tab()
    expect(getHandle('One').getAttribute('aria-pressed')).toBe('false')
  })

  it('follows its axis when horizontal, and takes a class name', async () => {
    const user = userEvent.setup()
    render(<Example className="extra" orientation="horizontal" />)

    await user.tab()
    await user.keyboard(' {ArrowRight}')

    expect(getOrder()).toEqual(['Two', 'One', 'Three'])
    expect(screen.getByRole('list', { name: 'Tasks' }).className).toContain('extra')
  })

  it('keeps its order while disabled', () => {
    render(<Example disabled />)

    expect(getHandle('One').disabled).toBe(true)
  })
})
