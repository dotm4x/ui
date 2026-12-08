import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Field } from '../../../../source/components/fields/field/index.js'

describe('Field', () => {
  it('labels a control placed inside the field', () => {
    render(
      <Field>
        <Field.Label>Email</Field.Label>
        <Field.Control />
      </Field>,
    )

    expect(screen.getByLabelText('Email')).toBeInstanceOf(HTMLInputElement)
  })

  it('describes the control with its description', () => {
    render(
      <Field>
        <Field.Label>Email</Field.Label>
        <Field.Control />
        <Field.Description>We never share it</Field.Description>
      </Field>,
    )

    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAccessibleDescription(
      'We never share it',
    )
  })

  it('describes the control with an error that is always shown when matched', () => {
    render(
      <Field invalid>
        <Field.Label>Email</Field.Label>
        <Field.Control />
        <Field.Error match>Enter an email address</Field.Error>
      </Field>,
    )

    const control = screen.getByRole('textbox', { name: 'Email' })
    expect(control).toHaveAccessibleDescription('Enter an email address')
    expect(control).toHaveAttribute('aria-invalid', 'true')
  })

  it('marks the root as invalid when the field is invalid', () => {
    render(
      <Field className="custom-field" data-testid="field" invalid>
        <Field.Control aria-label="Email" />
      </Field>,
    )

    expect(screen.getByTestId('field')).toHaveAttribute('data-invalid')
    expect(screen.getByTestId('field')).toHaveClass('m4x-field', 'custom-field')
  })

  it('disables the control when the field is disabled', () => {
    render(
      <Field disabled>
        <Field.Label>Email</Field.Label>
        <Field.Control />
      </Field>,
    )

    expect(screen.getByRole('textbox', { name: 'Email' })).toBeDisabled()
  })

  it('draws the box as the element given to render, keeping its ref', () => {
    const ref = createRef<HTMLElement>()
    render(
      <Field.Box ref={ref} className="own" render={<button type="button" />}>
        Pick
      </Field.Box>,
    )

    const button = screen.getByRole('button', { name: 'Pick' })
    expect(button).toHaveClass('m4x-field__box', 'own')
    expect(ref.current).toBe(button)
  })
})
