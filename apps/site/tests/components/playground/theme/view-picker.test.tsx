import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'

import { views } from '../../../../source/components/playground/theme/view-list.ts'
import { ViewPicker } from '../../../../source/components/playground/theme/view-picker.tsx'

afterEach(cleanup)

it('offers every preview and takes the one chosen', async () => {
  const user = userEvent.setup()
  const change = vi.fn()

  render(<ViewPicker mode="light" style={{}} value="cards" onChange={change} />)
  await user.click(screen.getByRole('button', { name: 'Preview: Cards' }))

  for (const view of views) {
    expect(screen.getByRole('button', { name: new RegExp(view.label) })).toBeInTheDocument()
  }

  await user.click(screen.getByRole('button', { name: /Typography/ }))

  expect(change).toHaveBeenCalledWith('typography')
})

it('walks through the previews, around both ends', async () => {
  const user = userEvent.setup()
  const change = vi.fn()

  render(<ViewPicker mode="light" style={{}} value="cards" onChange={change} />)
  await user.click(screen.getByRole('button', { name: 'Next preview' }))
  await user.click(screen.getByRole('button', { name: 'Previous preview' }))

  // What is written comes before the first screen.
  expect(change.mock.calls).toEqual([[views[1].value], ['code']])
})
