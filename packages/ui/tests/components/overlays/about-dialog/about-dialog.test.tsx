import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { AboutDialog } from '../../../../source/components/overlays/about-dialog/index.js'

afterEach(cleanup)

describe('AboutDialog', () => {
  it('is named by the application and shows only the rows it has data for', () => {
    render(
      <AboutDialog defaultOpen>
        <AboutDialog.Content name="Notes" version="1.2.0" website="https://example.com" />
      </AboutDialog>,
    )

    expect(screen.getByRole('dialog', { name: 'Notes' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '1.2.0' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Website' })).toHaveAttribute('target', '_blank')
    expect(screen.queryByRole('button', { name: 'Credits' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Legal' })).not.toBeInTheDocument()
  })

  it('opens a page for what has one', async () => {
    const user = userEvent.setup()
    render(
      <AboutDialog defaultOpen>
        <AboutDialog.Content
          credits={[{ title: 'Design', people: ['Ada'] }]}
          license="MIT"
          name="Notes"
        />
      </AboutDialog>,
    )

    await user.click(screen.getByRole('button', { name: 'Credits' }))

    expect(screen.getByRole('group', { name: 'Credits' })).toHaveAttribute('data-state', 'current')
    expect(screen.getByRole('group', { name: 'Design' })).toHaveTextContent('Ada')
  })

  it('hands links to the application when it asks to open them', async () => {
    const user = userEvent.setup()
    const open = vi.fn()
    render(
      <AboutDialog defaultOpen>
        <AboutDialog.Content issueUrl="https://example.com/issues" name="Notes" onOpenLink={open} />
      </AboutDialog>,
    )

    await user.click(screen.getByRole('link', { name: 'Report an issue' }))

    expect(open).toHaveBeenCalledWith('https://example.com/issues')
  })
})
