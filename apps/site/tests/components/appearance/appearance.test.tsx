import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Appearance, themeScript } from '../../../source/components/appearance/index.ts'
import { ModeProvider } from '../../../source/components/mode/index.ts'

const root = document.documentElement

function open() {
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
  render(
    <ModeProvider>
      <Appearance />
    </ModeProvider>,
  )

  return userEvent.setup()
}

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.getElementById('site-theme')?.remove()
  delete root.dataset.theme
  vi.unstubAllGlobals()
})

describe('Appearance', () => {
  it('wears the chosen theme, remembers it, and goes back to the default', async () => {
    const user = open()
    await user.click(screen.getByRole('button', { name: 'Appearance' }))
    await user.click(await screen.findByRole('button', { name: /ocean/i }))

    expect(root.dataset.theme).toBe('ocean')
    expect(root).toHaveClass('smooth-change')
    expect(document.getElementById('site-theme')?.textContent).toContain("[data-theme='ocean']")
    expect(window.localStorage.getItem('m4x-theme')).toContain('ocean')

    await user.click(screen.getByRole('button', { name: /default/i }))

    expect(root.dataset.theme).toBeUndefined()
    expect(document.getElementById('site-theme')).toBeNull()
    expect(window.localStorage.getItem('m4x-theme')).toBeNull()
  })

  it('narrows the themes by a search, and says when none matches', async () => {
    const user = open()
    await user.click(screen.getByRole('button', { name: 'Appearance' }))

    const search = await screen.findByRole('searchbox', { name: 'Search themes' })
    await user.type(search, 'ocean')

    expect(screen.getByRole('button', { name: /ocean/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /candy/i })).not.toBeInTheDocument()

    await user.type(search, 'zzz')

    expect(screen.getByText('No theme matches.')).toBeInTheDocument()
  })

  it('applies the remembered theme before the page is drawn', () => {
    window.localStorage.setItem('m4x-theme', JSON.stringify({ name: 'ocean', css: 'a{}' }))

    // The script is a string that goes in the head of the document: run it as one.
    document.head.append(Object.assign(document.createElement('script'), { text: themeScript }))

    expect(root.dataset.theme).toBe('ocean')
    expect(document.getElementById('site-theme')?.textContent).toBe('a{}')
  })
})
