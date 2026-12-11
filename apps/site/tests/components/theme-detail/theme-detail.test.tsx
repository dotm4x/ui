import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it } from 'vitest'

import { ThemeDetail } from '../../../source/components/theme-detail/theme-detail.tsx'

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.getElementById('site-theme')?.remove()
  delete document.documentElement.dataset.theme
})

it('puts the theme of the page on the whole site', async () => {
  const user = userEvent.setup()
  render(<ThemeDetail name="ocean" />)

  await user.click(screen.getByRole('button', { name: 'Use' }))

  expect(document.documentElement.dataset.theme).toBe('ocean')
  expect(screen.getByRole('button', { name: 'In use' })).toHaveAttribute('aria-pressed', 'true')
})
