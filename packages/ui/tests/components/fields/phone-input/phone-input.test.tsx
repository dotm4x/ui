import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
  findCaret,
  getFlag,
  readPhone,
  showPhone,
} from '../../../../source/components/fields/phone-input/helpers/phone.js'
import { PhoneInput } from '../../../../source/components/fields/phone-input/index.js'

const field = () => screen.getByRole('textbox', { name: 'Phone' })

describe('phone helpers', () => {
  it('reads a national number, dropping the trunk prefix', () => {
    expect(readPhone('07400 123456', 'GB').value).toBe('+447400123456')
  })

  it('reads an international number and its country', () => {
    expect(readPhone('+34 612 34 56 78', 'US')).toMatchObject({
      country: 'ES',
      value: '+34612345678',
    })
    expect(readPhone('', 'US')).toEqual({ country: 'US', text: '', value: '' })
  })

  it('shows a number in the national form of its country', () => {
    expect(showPhone('+14155552671', 'US')).toMatchObject({
      country: 'US',
      text: '(415) 555-2671',
    })
  })

  it('places the caret after the same digits', () => {
    expect(findCaret('(415) 555', 4)).toBe(7)
    expect(findCaret('12', 9)).toBe(2)
  })

  it('writes flags from country codes', () => {
    expect(getFlag('ES')).toBe('🇪🇸')
  })
})

describe('PhoneInput', () => {
  it('formats while typing and gives the E.164 number', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { container } = render(
      <PhoneInput label="Phone" name="phone" onValueChange={onValueChange} />,
    )

    await user.type(field(), '4155552671')

    expect(field()).toHaveValue('(415) 555-2671')
    expect(onValueChange).toHaveBeenLastCalledWith('+14155552671', {
      country: 'US',
      valid: true,
    })
    expect(container.querySelector('input[name="phone"]')).toHaveValue('+14155552671')
  })

  it('lets people delete the formatting', async () => {
    const user = userEvent.setup()
    render(<PhoneInput label="Phone" />)

    await user.type(field(), '415555')
    await user.keyboard('{Backspace>10/}')

    expect(field()).toHaveValue('')
  })

  it('picks the country of a pasted international number', async () => {
    const user = userEvent.setup()
    const onCountryChange = vi.fn()
    render(<PhoneInput label="Phone" locale="en" onCountryChange={onCountryChange} />)

    await user.click(field())
    await user.paste('+34612345678')

    expect(screen.getByRole('button', { name: 'Country: Spain +34' })).toBeInTheDocument()
    expect(onCountryChange).toHaveBeenCalledWith('ES')
  })

  it('searches the countries and keeps the digits', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <PhoneInput
        label="Phone"
        locale="en"
        countries={['US', 'ES', 'MX']}
        defaultValue="+1612345678"
        onValueChange={onValueChange}
      />,
    )

    await user.click(screen.getByRole('button', { name: /^Country/ }))
    await user.type(await screen.findByRole('combobox', { name: /Search/ }), 'spa')
    await user.click(await screen.findByRole('option', { name: /Spain/ }))

    expect(onValueChange).toHaveBeenLastCalledWith('+34612345678', {
      country: 'ES',
      valid: true,
    })
  })

  it('says when no country matches the search', async () => {
    const user = userEvent.setup()
    render(<PhoneInput label="Phone" locale="en" />)

    await user.click(screen.getByRole('button', { name: /^Country/ }))
    await user.type(await screen.findByRole('combobox', { name: /Search/ }), 'zzz')

    expect(await screen.findByText('No country found')).toBeInTheDocument()
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
  })

  it('follows a controlled value', () => {
    const { rerender } = render(<PhoneInput label="Phone" value="" />)

    rerender(<PhoneInput label="Phone" value="+34612345678" />)

    expect(field()).toHaveValue('612 34 56 78')
  })
})
