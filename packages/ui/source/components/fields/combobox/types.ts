import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import type { FloatingPlacement } from '../../internal/primitives/floating-popup/floating-popup.js'
import type { InputProps } from '../input/input.js'

/** A selectable option. `value` identifies it; `label` is shown and matched against the query. */
export interface ComboboxOption {
  /**
   * Identifies the option.
   */
  value: string
  /**
   * Text shown and matched against what people type.
   */
  label: string
  /**
   * Prevents the option from being chosen.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** A line under the label of the option, such as what it does. Not matched by the search. */
  description?: ReactNode | undefined
}

/** A labeled set of options rendered under a group heading. */
export interface ComboboxOptionGroup {
  label: string
  items: readonly ComboboxOption[]
}

/** Props for the combobox root. `items` is either a flat list of options or a list of groups. */
export interface ComboboxProps {
  /**
   * The options, as a flat list or as groups. See the fields below.
   */
  items: readonly ComboboxOption[] | readonly ComboboxOptionGroup[]
  /** Selected option value. Pass `null` for no selection. */
  value?: string | null | undefined
  /**
   * Value selected at the start, in uncontrolled mode.
   */
  defaultValue?: string | null | undefined
  /**
   * Called when the selected value changes.
   */
  onValueChange?: ((value: string | null) => void) | undefined
  /**
   * Whether the list is open, in controlled mode.
   */
  open?: boolean | undefined
  /**
   * Whether the list starts open.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /**
   * Called when the list opens or closes.
   */
  onOpenChange?: ((open: boolean) => void) | undefined
  /**
   * Prevents interaction.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows the value without letting people change it.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /**
   * Requires a value before the form is submitted.
   * @default `false`
   */
  required?: boolean | undefined
  /**
   * Field name used when the form is submitted.
   */
  name?: string | undefined
  /**
   * Content of `Combobox`.
   */
  children?: ReactNode | undefined
}

export type ComboboxInputProps = Omit<InputProps, 'children' | 'trailingIcon'> & {
  /** Trailing controls, such as `Combobox.Clear` and `Combobox.Trigger`. */
  children?: ReactNode | undefined
}

export type ComboboxTriggerProps = ComponentPropsWithoutRef<'button'>

export type ComboboxClearProps = ComponentPropsWithoutRef<'button'>

export type ComboboxContentProps = ComponentPropsWithoutRef<'div'> & FloatingPlacement

export type ComboboxListProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  /**
   * Renders each option. Defaults to a plain item per option.
   * @default a plain item each
   */
  children?: ((option: ComboboxOption, index: number) => ReactNode) | undefined
}

export type ComboboxItemProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * Value of the option, reported when it is chosen.
   */
  value?: string | undefined
  /**
   * Prevents the option from being chosen.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** A line under the label, such as what it does. */
  description?: ReactNode | undefined
}

export type ComboboxEmptyProps = ComponentPropsWithoutRef<'div'>

export type ComboboxGroupProps = ComponentPropsWithoutRef<'div'>

export type ComboboxGroupLabelProps = ComponentPropsWithoutRef<'div'>

export type ComboboxSeparatorProps = ComponentPropsWithoutRef<'div'>
