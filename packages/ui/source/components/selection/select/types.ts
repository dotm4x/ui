import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import type { SearchFieldProps } from '../../fields/search-field/index.js'
import type { FloatingPlacement } from '../../internal/primitives/floating-popup/floating-popup.js'

/** Props for the select root. Options are declared as `Select.Item` children. */
export interface SelectProps {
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
   * Prevents the select from opening.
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
  /** Field name used when the select is submitted with a form. */
  name?: string | undefined
  /**
   * Content of `Select`.
   */
  children?: ReactNode | undefined
}

export type SelectLabelProps = ComponentPropsWithoutRef<'div'>

export type SelectTriggerProps = ComponentPropsWithoutRef<'button'>

export type SelectValueProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  /**
   * Content shown while no option is selected.
   */
  placeholder?: ReactNode | undefined
  /**
   * Content of the value. A function receives the selected value, or `null`, and returns what to show.
   */
  children?: ReactNode | ((value: string | null) => ReactNode) | undefined
}

export type SelectIconProps = ComponentPropsWithoutRef<'span'>

export type SelectContentProps = ComponentPropsWithoutRef<'div'> & FloatingPlacement

export type SelectListProps = ComponentPropsWithoutRef<'div'>

export type SelectItemProps = ComponentPropsWithoutRef<'div'> & {
  /** A line under the text of the option, such as what it does. */
  description?: ReactNode | undefined
  /**
   * Text that `Select.Search` matches. Defaults to the children, when they are text.
   */
  label?: string | undefined
  /**
   * Value of the option.
   */
  value?: unknown
  /**
   * Prevents the option from being chosen.
   * @default `false`
   */
  disabled?: boolean | undefined
}

export type SelectGroupProps = ComponentPropsWithoutRef<'div'>

export type SelectGroupLabelProps = ComponentPropsWithoutRef<'div'>

export type SelectSeparatorProps = ComponentPropsWithoutRef<'div'>

/** Props for `Select.Media`: an icon or a picture at the start of an option. */
export type SelectMediaProps = ComponentPropsWithoutRef<'span'>

/** Props for `Select.Search`, a search field that filters the options. */
export type SelectSearchProps = Omit<SearchFieldProps, 'defaultValue' | 'onValueChange' | 'value'>
