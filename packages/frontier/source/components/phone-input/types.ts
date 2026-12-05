import type { CountryCode } from 'libphonenumber-js'
import type { ReactNode } from 'react'

/** An ISO 3166 country code that has phone numbers, such as `US` or `ES`. */
export type TPhoneCountry = CountryCode

export interface TPhoneDetails {
  country: TPhoneCountry
  /** Whether the number has a valid length and pattern for its country. */
  valid: boolean
}

export interface TPhoneInputLabels {
  all: string
  country: string
  empty: string
  preferred: string
  search: string
}

export interface TPhoneInputProps {
  /** The number in E.164 form, such as `+34612345678`, or empty. Controlled mode. */
  value?: string | undefined
  /**
   * Number to start with, in E.164 form.
   * @default `''`
   */
  defaultValue?: string | undefined
  /** Called as people type or change the country. */
  onValueChange?: ((value: string, details: TPhoneDetails) => void) | undefined
  /** Selected country, in controlled mode. */
  country?: TPhoneCountry | undefined
  /**
   * Country to start with when the value does not say. Defaults to `US`.
   * @default `'US'`
   */
  defaultCountry?: TPhoneCountry | undefined
  /** Called when the country changes, by choosing it or by writing its calling code. */
  onCountryChange?: ((country: TPhoneCountry) => void) | undefined
  /**
   * The countries offered. All of them by default.
   * @default all
   */
  countries?: readonly TPhoneCountry[] | undefined
  /** Countries listed first. */
  preferredCountries?: readonly TPhoneCountry[] | undefined
  /**
   * Language of the country names, such as `es`. Defaults to the browser's.
   * @default browser
   */
  locale?: string | undefined
  /**
   * Draws a flag. Defaults to the flag emoji, which Windows shows as two letters.
   * @default emoji
   */
  renderFlag?: ((country: TPhoneCountry) => ReactNode) | undefined
  /**
   * Visible name of the field.
   */
  label?: ReactNode | undefined
  /**
   * Help shown with the field.
   */
  description?: ReactNode | undefined
  /**
   * Message that says what is wrong.
   */
  error?: ReactNode | undefined
  /**
   * Marks the value as wrong.
   * @default `false`
   */
  invalid?: boolean | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows the value without letting it change.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /**
   * Whether a value must be given.
   * @default `false`
   */
  required?: boolean | undefined
  /**
   * Text shown while it is empty.
   */
  placeholder?: string | undefined
  /** Submits the E.164 number with a form under this name. */
  name?: string | undefined
  /** Id of the form it belongs to, when it is not inside it. */
  form?: string | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
  /** Translations of the names in the country list. */
  labels?: Partial<TPhoneInputLabels> | undefined
}
