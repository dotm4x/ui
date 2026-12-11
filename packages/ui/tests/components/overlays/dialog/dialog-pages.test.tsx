import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'

import { Dialog } from '../../../../source/components/overlays/dialog/index.js'

afterEach(cleanup)

function renderPages() {
  render(
    <Dialog defaultOpen>
      <Dialog.Content>
        <Dialog.Title>Settings</Dialog.Title>
        <Dialog.Pages>
          <Dialog.Page id="home">
            <Dialog.PageTrigger to="legal">Legal</Dialog.PageTrigger>
            <input aria-label="Note" />
          </Dialog.Page>
          <Dialog.Page id="legal" title="Legal notes">
            No warranty.
          </Dialog.Page>
        </Dialog.Pages>
      </Dialog.Content>
    </Dialog>,
  )

  return userEvent.setup()
}

describe('Dialog pages', () => {
  it('opens a page, moves the focus into it, and gives it back on return', async () => {
    const user = renderPages()
    const trigger = screen.getByRole('button', { name: 'Legal' })
    await user.type(screen.getByRole('textbox', { name: 'Note' }), 'kept')

    await user.click(trigger)

    const page = screen.getByRole('group', { name: 'Legal notes' })
    expect(page).toHaveAttribute('data-state', 'current')
    expect(page).not.toHaveAttribute('inert')
    expect(screen.getByRole('button', { name: 'Back' })).toHaveFocus()

    await user.click(screen.getByRole('button', { name: 'Back' }))

    expect(trigger).toHaveFocus()
    expect(screen.getByRole('textbox', { name: 'Note' })).toHaveValue('kept')
    expect(screen.getByRole('dialog', { name: 'Settings' })).toBeInTheDocument()
  })
})
