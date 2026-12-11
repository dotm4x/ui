import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import {
  WelcomeDialog,
  type WelcomeDialogContentProps,
} from '../../../../source/components/overlays/welcome-dialog/index.js'

afterEach(() => {
  cleanup()
  window.localStorage.clear()
})

function renderWelcome(props: Partial<WelcomeDialogContentProps> = {}) {
  render(
    <WelcomeDialog storageKey="welcome">
      <WelcomeDialog.Trigger>Again</WelcomeDialog.Trigger>
      <WelcomeDialog.Content {...props}>
        <WelcomeDialog.Step title="Hello">One.</WelcomeDialog.Step>
        <WelcomeDialog.Step title="Folders">Two.</WelcomeDialog.Step>
      </WelcomeDialog.Content>
    </WelcomeDialog>,
  )

  return userEvent.setup()
}

describe('WelcomeDialog', () => {
  it('opens by itself, steps forth and back, and is named by the step', async () => {
    const user = renderWelcome()

    expect(await screen.findByRole('dialog', { name: 'Hello' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(screen.getByRole('dialog', { name: 'Folders' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Step 2 of 2')
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Get started' })).toHaveFocus()
    })

    await user.click(screen.getByRole('button', { name: 'Back' }))

    expect(screen.getByRole('dialog', { name: 'Hello' })).toBeInTheDocument()
  })

  it('remembers that it was seen, and starts over when opened again', async () => {
    const user = renderWelcome()
    await user.click(await screen.findByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Get started' }))

    expect(window.localStorage.getItem('welcome')).toBe('seen')

    cleanup()
    const again = renderWelcome()
    expect(screen.queryByRole('dialog')).toBeNull()

    await again.click(screen.getByRole('button', { name: 'Again' }))

    expect(await screen.findByRole('dialog', { name: 'Hello' })).toBeInTheDocument()
  })

  it('closes and hands over to the tour', async () => {
    const tour = vi.fn()
    const user = renderWelcome({ onStartTour: tour })
    await user.click(await screen.findByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Take the tour' }))

    expect(tour).toHaveBeenCalledOnce()
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })
})
