import { getCountries, getCountryCallingCode, isValidPhoneNumber } from 'libphonenumber-js'
import { forwardRef, type ReactElement, useMemo, useRef, useState } from 'react'

import { ChevronDown } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { Button } from '../button/index.js'
import { Command, type TCommandGroup, type TCommandItem } from '../command/index.js'
import { Field } from '../field/index.js'
import { InputGroup } from '../input-group/index.js'
import { Popover } from '../popover/index.js'

import { findCaret, getFlag, readPhone, showPhone, type TPhoneState } from './helpers/phone.js'
import type { TPhoneCountry, TPhoneInputLabels, TPhoneInputProps } from './types.js'

import './phone-input.css'

const defaultLabels: TPhoneInputLabels = {
  all: 'All countries',
  country: 'Country',
  empty: 'No country found',
  preferred: 'Suggested',
  search: 'Search by name or code',
}

/**
 * A phone number with its country: it formats while people type, accepts a
 * pasted international number, and gives the value in E.164 form. It forwards its
 * ref to the input.
 */
export const PhoneInput = forwardRef<HTMLInputElement, TPhoneInputProps>(function PhoneInput(
  {
    className,
    countries,
    country,
    defaultCountry = 'US',
    defaultValue = '',
    description,
    disabled = false,
    error,
    form,
    invalid = false,
    label,
    labels,
    locale,
    name,
    onCountryChange,
    onValueChange,
    placeholder,
    preferredCountries,
    readOnly = false,
    renderFlag = getFlag,
    required = false,
    value,
  },
  ref,
): ReactElement {
  const text = { ...defaultLabels, ...labels }
  const [state, setState] = useState<TPhoneState>(() =>
    showPhone(value ?? defaultValue, country ?? defaultCountry),
  )
  const [open, setOpen] = useState(false)
  const input = useRef<HTMLInputElement | null>(null)
  const selected = country ?? state.country
  // A value set from outside replaces what was typed.
  const shown = value !== undefined && value !== state.value ? showPhone(value, selected) : state

  const names = useMemo(() => {
    const display = new Intl.DisplayNames(locale ? [locale] : undefined, { type: 'region' })

    return new Map(getCountries().map((code) => [code, display.of(code) ?? code]))
  }, [locale])

  const change = (next: TPhoneState) => {
    setState(next)

    if (next.country !== selected) {
      onCountryChange?.(next.country)
    }

    if (next.value !== shown.value) {
      onValueChange?.(next.value, {
        country: next.country,
        valid: next.value !== '' && isValidPhoneNumber(next.value),
      })
    }
  }

  const choose = (next: TPhoneCountry) => {
    // The digits stay and take the calling code of the new country.
    const national = shown.text.startsWith('+')
      ? shown.value.slice(getCountryCallingCode(selected).length + 1)
      : shown.text

    change({ ...readPhone(national.replace(/\D/g, ''), next), country: next })
    setOpen(false)
    requestAnimationFrame(() => input.current?.focus())
  }

  const toItem = (code: TPhoneCountry): TCommandItem => ({
    value: code,
    label: names.get(code) ?? code,
    keywords: [code, `+${getCountryCallingCode(code)}`, getCountryCallingCode(code)],
    description: `+${getCountryCallingCode(code)}`,
    icon: <span className="frontier-phone-input__flag">{renderFlag(code)}</span>,
    onSelect: () => {
      choose(code)
    },
  })

  const offered = [...(countries ?? getCountries())].sort((first, second) =>
    (names.get(first) ?? first).localeCompare(names.get(second) ?? second, locale),
  )
  const preferred = (preferredCountries ?? []).filter((code) => offered.includes(code))
  const groups = (): TCommandItem[] | TCommandGroup[] => {
    const rest = offered.filter((code) => !preferred.includes(code)).map(toItem)

    return preferred.length > 0
      ? [
          { label: text.preferred, items: preferred.map(toItem) },
          { label: text.all, items: rest },
        ]
      : rest
  }

  return (
    <InputGroup
      className={classNames('frontier-phone-input', className)}
      label={label}
      description={description}
      error={error}
      invalid={invalid}
      disabled={disabled}
      readOnly={readOnly}
    >
      <InputGroup.Addon>
        <Popover open={open} onOpenChange={setOpen}>
          <Popover.Trigger>
            <Button
              className="frontier-phone-input__country"
              variant="ghost"
              size="small"
              disabled={disabled || readOnly}
              aria-label={`${text.country}: ${names.get(selected) ?? selected} +${getCountryCallingCode(selected)}`}
            >
              <span className="frontier-phone-input__flag" aria-hidden>
                {renderFlag(selected)}
              </span>
              <span>+{getCountryCallingCode(selected)}</span>
              <ChevronDown size={16} />
            </Button>
          </Popover.Trigger>
          <Popover.Content
            className="frontier-phone-input__popup"
            align="start"
            aria-label={text.country}
          >
            {open && (
              // A field of its own, or the search would take the label of the phone number.
              <Field.Root>
                <Command items={groups()}>
                  <Command.Input aria-label={text.search} placeholder={text.search} />
                  <Command.List className="frontier-phone-input__list" aria-label={text.country} />
                  <Command.Empty>{text.empty}</Command.Empty>
                </Command>
              </Field.Root>
            )}
          </Popover.Content>
        </Popover>
      </InputGroup.Addon>
      <InputGroup.Input
        ref={(element: HTMLInputElement | null) => {
          input.current = element

          if (typeof ref === 'function') {
            ref(element)
          } else if (ref) {
            ref.current = element
          }
        }}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder={placeholder}
        required={required}
        form={form}
        value={shown.text}
        onChange={(event) => {
          const element = event.currentTarget
          const typed = element.value
          const caret = element.selectionStart ?? typed.length
          const digits = typed.slice(0, caret).replace(/\D/g, '').length
          const next = readPhone(typed, selected)
          // Deleting a space or a bracket must not be undone by formatting it back.
          const stuck = typed.length < shown.text.length && next.text === shown.text

          change(stuck ? { ...next, text: typed } : next)

          if (caret < typed.length) {
            requestAnimationFrame(() => {
              const position = findCaret(element.value, digits)
              element.setSelectionRange(position, position)
            })
          }
        }}
      />
      {name && (
        <input type="hidden" name={name} form={form} disabled={disabled} value={shown.value} />
      )}
    </InputGroup>
  )
})
