import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'

import { SiteSearch } from '#/components/site-search/index.ts'

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it('reads the pages only when the shortcut opens it', async () => {
  const groups = [{ label: 'Components', items: [{ label: 'Button', href: '/button' }] }]
  const fetch = vi.fn(() => Promise.resolve(Response.json(groups)))
  vi.stubGlobal('fetch', fetch)
  render(<SiteSearch />)

  expect(fetch).not.toHaveBeenCalled()
  await userEvent.keyboard('{Control>}k{/Control}')

  expect(
    await screen.findByRole('option', { name: 'Button' }, { timeout: 10_000 }),
  ).toBeInTheDocument()
}, 20_000)
