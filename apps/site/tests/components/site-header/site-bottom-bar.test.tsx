import { render, screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'

import { SiteBottomBar } from '../../../source/components/site-header/site-bottom-bar.tsx'

const path = vi.hoisted(() => ({ value: '/' }))

vi.mock('next/navigation', () => ({ usePathname: () => path.value }))

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
})

it('links the four sections and marks the deepest one the visitor is in', () => {
  path.value = '/documentation/icons/dice'
  render(<SiteBottomBar />)

  expect(screen.getAllByRole('link')).toHaveLength(4)
  expect(screen.getByRole('link', { name: 'Icons' })).toHaveAttribute('aria-current', 'page')
  expect(screen.getByRole('link', { name: 'Docs' })).not.toHaveAttribute('aria-current')
})

it('stays away from the editor', () => {
  path.value = '/themes/editor'
  render(<SiteBottomBar />)

  expect(screen.queryByRole('navigation')).toBeNull()
})
