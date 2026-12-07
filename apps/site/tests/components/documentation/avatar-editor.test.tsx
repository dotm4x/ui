import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import AvatarEditor from '../../../source/components/documentation/avatar-editor.tsx'

it('writes the code of what is chosen', async () => {
  const user = userEvent.setup()
  const { container } = render(<AvatarEditor />)
  const code = () => container.querySelector('.avatar-editor__code')?.textContent

  await user.click(screen.getByRole('button', { name: 'Accessories' }))
  await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Crown' }))
  await user.keyboard('{Escape}')
  await user.clear(screen.getByRole('textbox', { name: 'Name' }))
  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'ana')

  await user.click(screen.getByRole('tab', { name: 'Code' }))

  expect(code()).toContain('seed="ana" accessories={[Crown]} animated lookAt="pointer"')
  expect(code()).toContain("import { Avatar, Crown } from '@rayscale/frontier'")
})

it('starts with a random full name, and Reset keeps it while undoing the rest', async () => {
  const user = userEvent.setup()
  render(<AvatarEditor />)
  const name = () => screen.getByRole<HTMLInputElement>('textbox', { name: 'Name' }).value
  const first = name()
  expect(first).toMatch(/^\S+ \S+/)

  await user.click(screen.getByRole('button', { name: 'Random name' }))
  const rolled = name()
  expect(rolled).not.toBe(first)

  // The switch can be dragged, which jsdom has no pointer capture for.
  fireEvent.click(screen.getByRole('switch', { name: 'Animated' }))
  await user.click(screen.getByRole('button', { name: 'Reset' }))

  expect(name()).toBe(rolled)
  expect(screen.getByRole('switch', { name: 'Animated' })).toBeChecked()
})
