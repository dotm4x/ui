import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Field } from '../../../../source/components/fields/field/field.js'
import { Fieldset } from '../../../../source/components/fields/fieldset/index.js'
import { Input } from '../../../../source/components/fields/input/input.js'
import { CheckboxGroup } from '../../../../source/components/selection/checkbox-group/checkbox-group.js'
import { Checkbox } from '../../../../source/components/selection/checkbox/checkbox.js'
import {
  RadioGroup,
  RadioGroupItem,
} from '../../../../source/components/selection/radio-group/radio-group.js'

describe('Fieldset', () => {
  it('names the group with its legend', () => {
    render(
      <Fieldset>
        <Fieldset.Legend>Contact</Fieldset.Legend>
        <Field>
          <Field.Label>Email</Field.Label>
          <Field.Control />
        </Field>
      </Fieldset>,
    )

    const group = screen.getByRole('group', { name: 'Contact' })
    expect(group.tagName).toBe('FIELDSET')
    expect(screen.getByRole('group', { name: 'Contact' })).toContainElement(
      screen.getByLabelText('Email'),
    )
  })

  it('renders the legend as a native legend element', () => {
    render(
      <Fieldset>
        <Fieldset.Legend>Contact</Fieldset.Legend>
      </Fieldset>,
    )

    expect(screen.getByText('Contact').tagName).toBe('LEGEND')
  })

  it('disables native controls and nested fields when disabled', () => {
    const { container } = render(
      <Fieldset disabled>
        <Fieldset.Legend>Notifications</Fieldset.Legend>
        <Checkbox label="Email" />
        <Field>
          <Field.Label>Name</Field.Label>
          <Field.Control />
        </Field>
      </Fieldset>,
    )

    expect(screen.getByRole('checkbox', { name: 'Email' })).toBeDisabled()
    expect(screen.getByLabelText('Name')).toBeDisabled()
    expect(container.querySelector('.m4x-field')).toHaveAttribute('data-disabled')
  })

  it('disables an Input nested in a disabled fieldset', () => {
    const { container } = render(
      <Fieldset disabled>
        <Fieldset.Legend>Profile</Fieldset.Legend>
        <Input label="Display name" />
      </Fieldset>,
    )

    expect(screen.getByLabelText('Display name')).toBeDisabled()
    expect(container.querySelector('.m4x-field')).toHaveAttribute('data-disabled')
  })

  it('keeps controls enabled when the fieldset is not disabled', () => {
    render(
      <Fieldset>
        <Fieldset.Legend>Notifications</Fieldset.Legend>
        <Checkbox label="Email" />
      </Fieldset>,
    )

    expect(screen.getByRole('checkbox', { name: 'Email' })).toBeEnabled()
  })

  it('disables only an individually disabled control', () => {
    render(
      <Fieldset>
        <Fieldset.Legend>Notifications</Fieldset.Legend>
        <Checkbox label="Email" disabled />
        <Checkbox label="Push" />
      </Fieldset>,
    )

    expect(screen.getByRole('checkbox', { name: 'Email' })).toBeDisabled()
    expect(screen.getByRole('checkbox', { name: 'Push' })).toBeEnabled()
  })

  it('contains nested checkbox and radio groups', () => {
    render(
      <Fieldset>
        <Fieldset.Legend>Preferences</Fieldset.Legend>
        <CheckboxGroup label="Channels">
          <CheckboxGroup.Item value="email" label="Email" />
        </CheckboxGroup>
        <RadioGroup label="Digest">
          <RadioGroupItem value="daily" label="Daily" />
        </RadioGroup>
      </Fieldset>,
    )

    expect(screen.getByRole('group', { name: 'Preferences' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Channels' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Daily' })).toBeInTheDocument()
  })

  it('forwards the ref to the fieldset element', () => {
    const ref = createRef<HTMLFieldSetElement>()
    render(
      <Fieldset ref={ref}>
        <Fieldset.Legend>Contact</Fieldset.Legend>
      </Fieldset>,
    )

    expect(ref.current).toBeInstanceOf(HTMLFieldSetElement)
    expect(ref.current).toBe(screen.getByRole('group', { name: 'Contact' }))
  })

  it('forwards the ref to the legend element', () => {
    const ref = createRef<HTMLLegendElement>()
    render(
      <Fieldset>
        <Fieldset.Legend ref={ref}>Contact</Fieldset.Legend>
      </Fieldset>,
    )

    expect(ref.current).toBeInstanceOf(HTMLLegendElement)
  })

  it('passes native attributes and class names through', () => {
    const { container } = render(
      <Fieldset name="contact" className="custom" data-testid="contact-fieldset">
        <Fieldset.Legend className="custom-legend">Contact</Fieldset.Legend>
      </Fieldset>,
    )

    const fieldset = screen.getByTestId('contact-fieldset')
    expect(fieldset).toHaveAttribute('name', 'contact')
    expect(fieldset).toHaveClass('m4x-fieldset', 'custom')
    expect(container.querySelector('legend')).toHaveClass('m4x-fieldset__legend', 'custom-legend')
  })
})
