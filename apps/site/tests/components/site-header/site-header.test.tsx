import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SiteHeader } from '#/components/site-header/index.ts'

vi.mock('next/navigation', () => ({
  usePathname: () => '/documentation/installation',
  useRouter: () => ({ push: vi.fn() }),
}))

vi.mock('#/components/mode/index.ts', () => ({ ModeToggle: () => null }))

afterEach(cleanup)

describe('SiteHeader', () => {
  it('opens the guides from Documentation, with the current one marked', async () => {
    const user = userEvent.setup()
    render(<SiteHeader search={[]} />)

    await user.click(screen.getByRole('button', { name: 'Documentation' }))

    expect(await screen.findByRole('link', { name: /Installation/ })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: /Theming/ })).toBeInTheDocument()
  })

  it('opens the categories from Components', async () => {
    const user = userEvent.setup()
    render(<SiteHeader search={[]} />)

    await user.click(screen.getByRole('button', { name: 'Components' }))

    expect(await screen.findByRole('link', { name: /Overlays/ })).toHaveAttribute(
      'href',
      '/documentation/components/overlays',
    )
  })
})
