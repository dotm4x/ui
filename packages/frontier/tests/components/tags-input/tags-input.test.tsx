import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { TagsInput } from '../../../source/components/tags-input/index.js'

function getInput(): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>('textbox', { name: 'Tags' })
}

function getTags(): (string | null)[] {
  return Array.from(document.querySelectorAll('.frontier-chip'), (chip) => chip.textContent)
}

describe('TagsInput', () => {
  it('adds a tag with Enter or a comma, and ignores empty and repeated ones', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<TagsInput label="Tags" onValueChange={onValueChange} />)

    await user.type(getInput(), ' design {Enter}code,design,   ,')

    expect(getTags()).toEqual(['design', 'code'])
    expect(onValueChange).toHaveBeenLastCalledWith(['design', 'code'])
    expect(getInput().value.trim()).toBe('')
  })

  it('removes a tag with its button, and the last one with Backspace', async () => {
    const user = userEvent.setup()
    render(<TagsInput defaultValue={['a', 'b', 'c']} label="Tags" />)

    await user.click(screen.getByRole('button', { name: 'Remove a' }))
    expect(getTags()).toEqual(['b', 'c'])
    expect(document.activeElement).toBe(getInput())

    await user.keyboard('{Backspace}')
    expect(getTags()).toEqual(['b'])
    expect(screen.getByRole('status').textContent).toBe('Removed c')
  })

  it('selects every tag with Ctrl+A and removes them with Backspace', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<TagsInput defaultValue={['a', 'b']} label="Tags" onValueChange={onValueChange} />)
    const selected = (): number => document.querySelectorAll('.frontier-chip[data-selected]').length

    // With text written, the first press only selects the text.
    await user.type(getInput(), 'draft')
    getInput().setSelectionRange(5, 5)
    await user.keyboard('{Control>}a{/Control}')
    expect(selected()).toBe(0)

    getInput().select()
    await user.keyboard('{Control>}a{/Control}')
    expect(selected()).toBe(2)

    // Another key drops the selection and removes nothing.
    await user.keyboard('{ArrowRight}')
    expect(selected()).toBe(0)
    expect(getTags()).toEqual(['a', 'b'])

    await user.clear(getInput())
    await user.keyboard('{Meta>}a{/Meta}{Backspace}')

    expect(getTags()).toEqual([])
    expect(onValueChange).toHaveBeenLastCalledWith([])
    expect(screen.getByRole('status').textContent).toBe('Removed all tags')
  })

  it('splits pasted text into tags', async () => {
    const user = userEvent.setup()
    render(<TagsInput label="Tags" />)

    await user.click(getInput())
    await user.paste('one, two\nthree')

    expect(getTags()).toEqual(['one', 'two', 'three'])

    await user.type(getInput(), 'draft')
    getInput().select()
    await user.paste('four,five')

    expect(getTags()).toEqual(['one', 'two', 'three', 'four', 'five'])
  })

  it('keeps the written text when people leave the field', async () => {
    const user = userEvent.setup()
    render(<TagsInput label="Tags" />)

    await user.type(getInput(), 'draft')
    await user.tab()

    expect(getTags()).toEqual(['draft'])
  })

  it('stops at max and keeps what did not fit', async () => {
    const user = userEvent.setup()
    render(<TagsInput label="Tags" max={1} />)

    await user.type(getInput(), 'one{Enter}two{Enter}')

    expect(getTags()).toEqual(['one'])
    expect(getInput().value).toBe('two')

    await user.type(getInput(), ',more')

    expect(getInput().value).toBe('two,more')
  })

  it('follows a controlled value', async () => {
    const user = userEvent.setup()

    function Controlled() {
      const [value, setValue] = useState<readonly string[]>(['start'])

      return (
        <>
          <TagsInput label="Tags" value={value} onValueChange={setValue} />
          <output>{value.join('|')}</output>
        </>
      )
    }

    render(<Controlled />)
    await user.type(getInput(), 'next{Enter}')

    expect(document.querySelector('output')?.textContent).toBe('start|next')
  })

  it('sends its tags with a form, and is required only while empty', async () => {
    const user = userEvent.setup()
    const { container } = render(
      <form>
        <TagsInput required label="Tags" name="tag" />
      </form>,
    )
    const form = container.querySelector('form')
    expect(getInput().required).toBe(true)

    await user.type(getInput(), 'a,b,')

    expect(getInput().required).toBe(false)
    expect(new FormData(form ?? undefined).getAll('tag').filter(Boolean)).toEqual(['a', 'b'])
  })

  it('cannot change when disabled or read only', () => {
    const { unmount } = render(<TagsInput disabled defaultValue={['a']} label="Tags" />)
    expect(getInput().disabled).toBe(true)
    expect(screen.queryByRole('button')).toBeNull()
    unmount()

    render(<TagsInput readOnly defaultValue={['a']} label="Tags" />)
    expect(getInput().readOnly).toBe(true)
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('links the error, and forwards the ref and the class name', () => {
    const ref = createRef<HTMLInputElement>()
    render(<TagsInput ref={ref} className="extra" error="Add one." label="Tags" />)

    expect(ref.current).toBe(getInput())
    expect(getInput().classList.contains('extra')).toBe(true)
    expect(getInput().getAttribute('aria-invalid')).toBe('true')
    expect(getInput().getAttribute('aria-describedby')?.split(' ')).toContain(
      screen.getByText('Add one.').id,
    )
  })
})
