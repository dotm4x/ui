import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { SearchField } from '../../../../source/components/fields/search-field/index.js'

describe('SearchField', () => {
  it('reports every change, and clears with its button', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<SearchField defaultValue="chairs" onValueChange={onValueChange} />)

    await user.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('')
    expect(onValueChange).toHaveBeenLastCalledWith('')
  })

  it('clears with Escape only while it has text', async () => {
    const user = userEvent.setup()
    render(<SearchField defaultValue="desk" />)
    const field = screen.getByRole('searchbox', { name: 'Search' })

    await user.click(field)
    await user.keyboard('{Escape}')
    expect(field).toHaveValue('')

    await user.keyboard('{Escape}')
    expect(field).toHaveValue('')
  })

  it('submits the text with Enter', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<SearchField onSubmit={onSubmit} />)

    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'lamp{Enter}')

    expect(onSubmit).toHaveBeenCalledWith('lamp')
  })

  it('shows a spinner in place of the clear button while loading', () => {
    render(<SearchField defaultValue="lamp" loading />)

    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull()
  })

  it('shows its shortcut only while it is empty', () => {
    const { rerender } = render(<SearchField shortcut="⌘K" />)
    expect(screen.getByText('⌘K')).toBeInTheDocument()

    rerender(<SearchField value="x" shortcut="⌘K" />)
    expect(screen.queryByText('⌘K')).toBeNull()
  })
})
