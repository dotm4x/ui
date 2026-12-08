import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Banner } from '../../../../source/components/feedback/banner/index.js'

describe('Banner', () => {
  it('is an announcement with its message, variant, and actions', () => {
    render(
      <Banner variant="warning" actions={<a href="/upgrade">Upgrade</a>}>
        Your trial ends soon.
      </Banner>,
    )

    expect(screen.getByRole('region', { name: 'Announcement' })).toHaveAttribute(
      'data-variant',
      'warning',
    )
    expect(screen.getByRole('link', { name: 'Upgrade' })).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('closes and reports it', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(
      <Banner dismissible onOpenChange={onOpenChange}>
        Hello
      </Banner>,
    )

    await user.click(screen.getByRole('button', { name: 'Dismiss' }))

    expect(onOpenChange).toHaveBeenCalledWith(false)
    await waitFor(() => {
      expect(screen.queryByText('Hello')).not.toBeInTheDocument()
    })
  })

  it('stays while the parent keeps it open', async () => {
    const user = userEvent.setup()
    render(
      <Banner dismissible open>
        Hello
      </Banner>,
    )

    await user.click(screen.getByRole('button', { name: 'Dismiss' }))

    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
