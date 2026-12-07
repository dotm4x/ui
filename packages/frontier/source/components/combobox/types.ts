import type { Combobox as BaseCombobox } from '@base-ui/react/combobox'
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

/** Base UI props with `className` narrowed to a string, since One composes class names directly. */
type WithStringClassName<TProps extends { className?: unknown }> = Omit<TProps, 'className'> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type ComboboxTriggerProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Trigger>
>

export type ComboboxClearProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Clear>
>

export type ComboboxContentProps = ComponentPropsWithoutRef<'div'> & FloatingPlacement

export type ComboboxListProps = Omit<
  WithStringClassName<ComponentPropsWithoutRef<typeof BaseCombobox.List>>,
  'children'
> & {
  /**
   * Renders each option. Defaults to a plain item per option.
   * @default a plain item each
   */
  children?: ((option: ComboboxOption, index: number) => ReactNode) | undefined
}

export type ComboboxItemProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Item>
>

export type ComboboxEmptyProps = ComponentPropsWithoutRef<'div'>

export type ComboboxGroupProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Group>
>

export type ComboboxGroupLabelProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.GroupLabel>
>

export type ComboboxSeparatorProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Separator>
>
