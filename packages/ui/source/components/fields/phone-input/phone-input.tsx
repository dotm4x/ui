import { getCountries, getCountryCallingCode, isValidPhoneNumber } from 'libphonenumber-js'
import { forwardRef, type ReactElement, useMemo, useRef, useState } from 'react'

import { ChevronDown } from '../../../icons/index.js'
import { Button } from '../../actions/button/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useLocale } from '../../internal/i18n/context.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Command, type CommandGroup, type CommandItem } from '../../overlays/command/index.js'
import { Popover } from '../../overlays/popover/index.js'
import { Field } from '../field/index.js'
import { InputGroup } from '../input-group/index.js'

import { findCaret, getFlag, type PhoneState, readPhone, showPhone } from './helpers/phone.js'
import { messages } from './messages.js'
import type { PhoneCountry, PhoneInputProps } from './types.js'

import './phone-input.css'

/**
 * A phone number with its country: it formats while people type, accepts a
 * pasted international number, and gives the value in E.164 form. It forwards its
 * ref to the input.
 */
export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(function PhoneInput(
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
    locale: localeProp,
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
  const providedLocale = useLocale()
  const locale = localeProp ?? providedLocale
  const text = useMessages(messages, labels)
  const [state, setState] = useState<PhoneState>(() =>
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

  const change = (next: PhoneState) => {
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

  const choose = (next: PhoneCountry) => {
    // The digits stay and take the calling code of the new country.
    const national = shown.text.startsWith('+')
      ? shown.value.slice(getCountryCallingCode(selected).length + 1)
      : shown.text

    change({ ...readPhone(national.replace(/\D/g, ''), next), country: next })
    setOpen(false)
    requestAnimationFrame(() => input.current?.focus())
  }

  const toItem = (code: PhoneCountry): CommandItem => ({
    value: code,
    label: names.get(code) ?? code,
    keywords: [code, `+${getCountryCallingCode(code)}`, getCountryCallingCode(code)],
    description: `+${getCountryCallingCode(code)}`,
    icon: <span className="m4x-phone-input__flag">{renderFlag(code)}</span>,
    onSelect: () => {
      choose(code)
    },
  })

  const offered = [...(countries ?? getCountries())].sort((first, second) =>
    (names.get(first) ?? first).localeCompare(names.get(second) ?? second, locale),
  )
  const preferred = (preferredCountries ?? []).filter((code) => offered.includes(code))
  const groups = (): CommandItem[] | CommandGroup[] => {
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
      className={classNames('m4x-phone-input', className)}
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
              className="m4x-phone-input__country"
              variant="ghost"
              size="small"
              disabled={disabled || readOnly}
              aria-label={`${text.country}: ${names.get(selected) ?? selected} +${getCountryCallingCode(selected)}`}
            >
              <span className="m4x-phone-input__flag" aria-hidden>
                {renderFlag(selected)}
              </span>
              <span>+{getCountryCallingCode(selected)}</span>
              <ChevronDown />
            </Button>
          </Popover.Trigger>
          <Popover.Content
            className="m4x-phone-input__popup"
            align="start"
            aria-label={text.country}
          >
            {open && (
              // A field of its own, or the search would take the label of the phone number.
              <Field>
                <Command items={groups()}>
                  <Command.Input aria-label={text.search} placeholder={text.search} />
                  <Command.List className="m4x-phone-input__list" aria-label={text.country} />
                  <Command.Empty>{text.empty}</Command.Empty>
                </Command>
              </Field>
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
