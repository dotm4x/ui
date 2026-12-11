import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'

import { ShortcutsDialog } from '../../../../source/components/overlays/shortcuts-dialog/index.js'

afterEach(cleanup)

describe('ShortcutsDialog', () => {
  it('starts on the search and keeps only what matches by name or keys', async () => {
    const user = userEvent.setup()
    render(
      <ShortcutsDialog defaultOpen>
        <ShortcutsDialog.Content
          groups={[
            { title: 'General', shortcuts: [{ label: 'Search', keys: ['Ctrl', 'K'] }] },
            { title: 'Editing', shortcuts: [{ label: 'Undo', keys: ['Ctrl', 'Z'] }] },
          ]}
        />
      </ShortcutsDialog>,
    )
    const search = screen.getByRole('searchbox', { name: 'Search shortcuts' })

    expect(screen.getByRole('dialog', { name: 'Keyboard shortcuts' })).toBeInTheDocument()
    await waitFor(() => {
      expect(search).toHaveFocus()
    })

    await user.type(search, 'ctrl+z')

    expect(screen.getByRole('group', { name: 'Editing' })).toHaveTextContent('Undo')
    expect(screen.queryByRole('group', { name: 'General' })).toBeNull()

    await user.type(search, 'x')

    expect(screen.getByText('No shortcut matches.')).toBeInTheDocument()
  })
})
