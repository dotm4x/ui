import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'

import { ContrastBadge } from '../../../../source/components/playground/theme/contrast-badge.tsx'

// Reading a color draws on a canvas, which the test environment does not have.
vi.mock('../../../../source/components/playground/theme/colors.ts', () => ({
  toRgb: (value: string) => {
    const hex = /^#(..)(..)(..)$/.exec(value)

    return hex ? hex.slice(1).map((part) => Number.parseInt(part, 16)) : undefined
  },
}))

afterEach(cleanup)

const colors = {
  '--m4x-color-text': '#000000',
  '--m4x-color-text-muted': '#444444',
  '--m4x-color-surface': '#ffffff',
  '--m4x-color-on-primary': '#ffffff',
  '--m4x-color-primary': '#000000',
  '--m4x-color-on-secondary': '#ffffff',
  '--m4x-color-secondary': '#222222',
  '--m4x-color-focus': '#000000',
}

it('says what each pair reaches, in words, and explains what AA asks', async () => {
  const user = userEvent.setup()

  render(<ContrastBadge computed={colors} />)
  await user.click(screen.getByRole('button', { name: /Contrast: AA 5 of 5/ }))

  expect(await screen.findByText(/AA asks 4.5 for text/)).toBeInTheDocument()
  expect(screen.getAllByText('AAA').length).toBeGreaterThan(0)
  expect(screen.queryByText('Fail')).not.toBeInTheDocument()
  expect(screen.queryByText(/stand further apart/)).not.toBeInTheDocument()
})

it('marks what fails, says what it needs, and what to do', async () => {
  const user = userEvent.setup()

  render(<ContrastBadge computed={{ ...colors, '--m4x-color-text-muted': '#dddddd' }} />)
  await user.click(screen.getByRole('button', { name: /Contrast: AA 4 of 5/ }))

  expect(await screen.findByText('Fail')).toBeInTheDocument()
  expect(screen.getByText(/needs 4.5/)).toBeInTheDocument()
  expect(screen.getByText(/stand further apart/)).toBeInTheDocument()
})
