import { render, screen, within } from '@testing-library/react'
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

  expect(code()).toContain('seed="ana" accessories={[Crown]} animated lookAt="pointer"')
  expect(code()).toContain("import { Avatar, Crown } from '@rayscale/frontier'")
})
