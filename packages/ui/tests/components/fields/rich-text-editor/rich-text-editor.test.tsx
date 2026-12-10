import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import { findCommand } from '../../../../source/components/fields/rich-text-editor/helpers/find-command.js'
import {
  isSafeImage,
  isSafeLink,
  toLink,
} from '../../../../source/components/fields/rich-text-editor/helpers/safe-url.js'
import { RichTextEditor } from '../../../../source/components/fields/rich-text-editor/index.js'

const markdown = [
  '# Title',
  'Hello **world** and [a link](https://example.com)',
  '- [x] Done\n- [ ] Pending',
  '```\nconst one = 1\n```',
  '| Name | Size |\n| --- | --- |\n| Chair | **Big** |',
  '![A chair](https://example.com/chair.png)',
].join('\n\n')

const content = () => screen.getByRole('textbox', { name: 'Body' })

async function insertDivider(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: 'Insert' }))
  await user.click(await screen.findByRole('menuitem', { name: 'Divider' }))
}

describe('RichTextEditor', () => {
  it('leaves the placeholder out of the server markup, so hydration matches', () => {
    const html = renderToString(<RichTextEditor defaultValue="Hi." label="Body" />)

    expect(html).not.toContain('m4x-rich-text-editor__placeholder')
    // Nor the empty box Lexical draws around a placeholder.
    expect(html).not.toMatch(/__content"[^>]*><\/div><div aria-hidden/)
  })

  it('shows Markdown as formatted text', () => {
    render(<RichTextEditor aria-label="Body" defaultValue={markdown} />)

    expect(screen.getByRole('heading', { level: 1, name: 'Title' })).toBeInTheDocument()
    expect(content().querySelector('strong')).toHaveTextContent('world')
    expect(content().querySelector('a')).toHaveAttribute('href', 'https://example.com')
    expect(content().querySelector('th')).toHaveTextContent('Name')
    expect(content().querySelector('img')).toHaveAttribute('alt', 'A chair')
  })

  it('reports changes as Markdown and keeps what it was given', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn<(value: string) => void>()
    render(
      <RichTextEditor aria-label="Body" defaultValue={markdown} onValueChange={onValueChange} />,
    )

    expect(onValueChange).not.toHaveBeenCalled()

    await insertDivider(user)

    await vi.waitFor(() => {
      expect(onValueChange).toHaveBeenCalled()
    })
    const written = onValueChange.mock.lastCall?.[0] ?? ''

    for (const piece of [
      '# Title',
      'Hello **world** and [a link](https://example.com)',
      '- [x] Done',
      '```\nconst one = 1\n```',
      '| Name | Size |\n| --- | --- |\n| Chair | **Big** |',
      '![A chair](https://example.com/chair.png)',
      '---',
    ]) {
      expect(written).toContain(piece)
    }
  })

  it('edits the source by hand and shows it formatted again', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn<(value: string) => void>()
    render(<RichTextEditor aria-label="Body" name="body" onValueChange={onValueChange} />)

    await user.click(screen.getByRole('button', { name: 'Edit source' }))
    await user.type(screen.getByRole('textbox', { name: 'Edit source' }), '## Later')

    expect(onValueChange).toHaveBeenLastCalledWith('## Later')
    expect(document.querySelector('input[name="body"]')).toHaveValue('## Later')

    await user.click(screen.getByRole('button', { name: 'Edit source' }))

    expect(await screen.findByRole('heading', { level: 2, name: 'Later' })).toBeInTheDocument()
  })

  it('follows a controlled value without reporting it back', async () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <RichTextEditor aria-label="Body" value="First" onValueChange={onValueChange} />,
    )

    rerender(<RichTextEditor aria-label="Body" value="Second" onValueChange={onValueChange} />)

    await vi.waitFor(() => {
      expect(content()).toHaveTextContent('Second')
    })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('leaves out of HTML anything that could run code', () => {
    render(
      <RichTextEditor
        aria-label="Body"
        format="html"
        defaultValue={
          '<p><a href="javascript:alert(1)">Press</a></p><p><img src="javascript:alert(1)"></p>' +
          '<script>alert(1)</script>'
        }
      />,
    )

    expect(content()).toHaveTextContent('Press')
    expect(content().querySelector('a[href^="javascript"]')).toBeNull()
    expect(content().querySelector('img, script')).toBeNull()
  })

  it('reads a document stored as JSON', async () => {
    const onValueChange = vi.fn<(value: string) => void>()
    const user = userEvent.setup()
    const { unmount } = render(
      <RichTextEditor aria-label="Body" format="json" onValueChange={onValueChange} />,
    )
    await insertDivider(user)
    await vi.waitFor(() => {
      expect(onValueChange).toHaveBeenCalled()
    })
    const stored = onValueChange.mock.lastCall?.[0] ?? ''
    unmount()

    render(<RichTextEditor aria-label="Body" defaultValue={stored} format="json" />)

    await vi.waitFor(() => {
      expect(content().querySelector('hr')).toBeInTheDocument()
    })
  })

  it('offers only the controls its format can hold', () => {
    const { unmount } = render(<RichTextEditor aria-label="Body" />)

    expect(screen.queryByRole('button', { name: 'Underline' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Text color' })).not.toBeInTheDocument()

    unmount()
    render(<RichTextEditor aria-label="Body" format="html" />)

    expect(screen.getByRole('button', { name: 'Underline' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Text color' })).toBeInTheDocument()
  })

  it('refuses a link that could run code', async () => {
    const user = userEvent.setup()
    render(<RichTextEditor aria-label="Body" />)

    await user.click(screen.getByRole('button', { name: 'Link' }))
    await user.type(await screen.findByRole('textbox', { name: 'Address' }), 'javascript:alert(1)')
    await user.click(screen.getByRole('button', { name: 'Apply' }))

    expect(screen.getByText('This address cannot be used.')).toBeInTheDocument()
    expect(content().querySelector('a')).toBeNull()
  })

  it('turns its controls off while read only', () => {
    render(<RichTextEditor aria-label="Body" defaultValue="Fixed" readOnly />)

    expect(content()).toHaveAttribute('contenteditable', 'false')
    // A toolbar keeps its disabled buttons focusable, and says that they are off.
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-disabled', 'true')
  })

  it('opens the block menu for a slash that starts a word', () => {
    expect(findCommand('/')).toEqual({ query: '', start: 0 })
    expect(findCommand('Write /head')).toEqual({ query: 'head', start: 6 })
    expect(findCommand('and/or')).toBeUndefined()
    expect(findCommand('/ done')).toBeUndefined()
  })

  it('accepts only addresses that cannot run code', () => {
    expect(isSafeLink(' java\tscript:alert(1)')).toBe(false)
    expect(isSafeLink('data:text/html,hi')).toBe(false)
    expect(isSafeLink('/docs')).toBe(true)
    expect(isSafeImage('data:image/png;base64,AAAA')).toBe(true)
    expect(isSafeImage('data:image/svg+xml;base64,AAAA')).toBe(false)
    expect(toLink('example.com/a')).toBe('https://example.com/a')
    expect(toLink('me@example.com')).toBe('mailto:me@example.com')
    expect(toLink('')).toBeUndefined()
  })
})
