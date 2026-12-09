import { catalog } from '@dotm4x/ui-themes/options'
import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { ThemeCard } from '../../../source/components/theme-catalog/theme-catalog.tsx'

it('links Customize to the playground with the theme', () => {
  const item = catalog.find(({ theme }) => theme.name === 'ocean')

  if (!item) {
    throw new Error('no ocean theme')
  }

  render(<ThemeCard item={item} mode="light" />)

  expect(screen.getByRole('link', { name: 'Customize ocean' }).getAttribute('href')).toMatch(
    /^\/playground#theme=./,
  )
})
