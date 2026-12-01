import { AsYouType, getCountries, getCountryCallingCode } from 'libphonenumber-js'

import type { TPhoneCountry } from '../types.js'

export interface TPhoneState {
  country: TPhoneCountry
  /** What the field shows. */
  text: string
  /** The E.164 number, or empty. */
  value: string
}

/** The flag emoji of a country: its two letters as regional indicators. */
export function getFlag(country: TPhoneCountry): string {
  // Country codes are two ASCII letters.
  return String.fromCodePoint(127397 + country.charCodeAt(0), 127397 + country.charCodeAt(1))
}

/**
 * Reads what was typed. A leading `+` writes the whole international number and
 * picks its country; anything else is a national number of the selected one.
 */
export function readPhone(typed: string, country: TPhoneCountry): TPhoneState {
  const international = typed.trimStart().startsWith('+')
  const digits = typed.replace(/\D/g, '')

  if (!digits) {
    return { country, text: international ? '+' : '', value: '' }
  }

  const formatter = new AsYouType(international ? undefined : country)
  const text = formatter.input(international ? `+${digits}` : digits)

  return {
    country: (international ? formatter.getCountry() : undefined) ?? country,
    text,
    value: formatter.getNumber()?.number ?? (international ? `+${digits}` : ''),
  }
}

/** What the field shows for an E.164 number, keeping the country when it shares the code. */
export function showPhone(value: string, country: TPhoneCountry): TPhoneState {
  if (!value) {
    return { country, text: '', value: '' }
  }

  const formatter = new AsYouType()
  formatter.input(value)
  const code = `+${getCountryCallingCode(country)}`
  const detected = formatter.getCountry()
  const shared = value.startsWith(code)
  const selected =
    detected ??
    (shared
      ? country
      : getCountries().find((item) => value.startsWith(`+${getCountryCallingCode(item)}`)))

  if (!selected) {
    return { country, text: value, value }
  }

  const national = value.slice(getCountryCallingCode(selected).length + 1)

  return { country: selected, text: new AsYouType(selected).input(national), value }
}

/** Where the caret goes in the new text: after as many digits as it had before it. */
export function findCaret(text: string, digits: number): number {
  let seen = 0

  for (let index = 0; index < text.length; index += 1) {
    if (seen === digits) {
      return index
    }

    if (/\d/.test(text.charAt(index))) {
      seen += 1
    }
  }

  return text.length
}
