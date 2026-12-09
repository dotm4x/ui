import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { PasswordInput } from '../../../../source/components/fields/password-input/index.js'

describe('PasswordInput', () => {
  it('hides the password until its button shows it, and hides it again', async () => {
    const user = userEvent.setup()
    render(<PasswordInput label="Password" />)
    const input = screen.getByLabelText<HTMLInputElement>('Password')

    await user.type(input, 'secret')
    expect(input.type).toBe('password')

    await user.click(screen.getByRole('button', { name: 'Show password' }))
    expect(input.type).toBe('text')
    expect(input.value).toBe('secret')

    await user.click(screen.getByRole('button', { name: 'Hide password' }))
    expect(input.type).toBe('password')
  })

  it('does not send the form with its button', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(
      <form onSubmit={onSubmit}>
        <PasswordInput label="Password" />
      </form>,
    )

    await user.click(screen.getByRole('button'))

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('helps password managers, and passes on the attributes of an input', () => {
    const ref = createRef<HTMLInputElement>()
    const { rerender } = render(<PasswordInput ref={ref} className="extra" label="Password" />)

    expect(ref.current?.autocomplete).toBe('current-password')
    expect(ref.current?.className).toContain('extra')
    expect(ref.current?.getAttribute('spellcheck')).toBe('false')
    expect(screen.getByRole('button').getAttribute('aria-controls')).toBe(ref.current?.id)

    rerender(<PasswordInput autoComplete="new-password" label="Password" />)
    expect(screen.getByLabelText('Password').getAttribute('autocomplete')).toBe('new-password')
  })

  it('uses its own names, and cannot be shown while disabled', () => {
    render(<PasswordInput disabled label="Contraseña" showLabel="Mostrar" />)

    expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Mostrar' }).disabled).toBe(true)
  })
})
