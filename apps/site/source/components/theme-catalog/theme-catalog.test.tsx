import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { catalog } from '#/components/theme-editor/options.js'

import { ThemeCard } from './theme-catalog.js'

it('links Customize to the editor with the theme', () => {
  const item = catalog.find(({ theme }) => theme.name === 'ocean')

  if (!item) {
    throw new Error('no ocean theme')
  }

  render(<ThemeCard item={item} mode="light" />)

  expect(screen.getByRole('link', { name: 'Customize ocean' }).getAttribute('href')).toMatch(
    /^\/themes\/editor#theme=./,
  )
})
