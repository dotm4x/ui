import type { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import type { TFloatingPlacement } from '../../internal/primitives/floating-popup/floating-popup.js'
import type { TInputProps } from '../input/input.js'

/** A selectable option. `value` identifies it; `label` is shown and matched against the query. */
export interface TComboboxOption {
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
export interface TComboboxOptionGroup {
  label: string
  items: readonly TComboboxOption[]
}

/** Props for the combobox root. `items` is either a flat list of options or a list of groups. */
export interface TComboboxProps {
  /**
   * The options, as a flat list or as groups. See the fields below.
   */
  items: readonly TComboboxOption[] | readonly TComboboxOptionGroup[]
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

export type TComboboxInputProps = Omit<TInputProps, 'children' | 'trailingIcon'> & {
  /** Trailing controls, such as `Combobox.Clear` and `Combobox.Trigger`. */
  children?: ReactNode | undefined
}

/** Base UI props with `className` narrowed to a string, since One composes class names directly. */
type TWithStringClassName<TProps extends { className?: unknown }> = Omit<TProps, 'className'> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type TComboboxTriggerProps = TWithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Trigger>
>

export type TComboboxClearProps = TWithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Clear>
>

export type TComboboxContentProps = ComponentPropsWithoutRef<'div'> & TFloatingPlacement

export type TComboboxListProps = Omit<
  TWithStringClassName<ComponentPropsWithoutRef<typeof BaseCombobox.List>>,
  'children'
> & {
  /**
   * Renders each option. Defaults to a plain item per option.
   * @default a plain item each
   */
  children?: ((option: TComboboxOption, index: number) => ReactNode) | undefined
}

export type TComboboxItemProps = TWithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Item>
>

export type TComboboxEmptyProps = ComponentPropsWithoutRef<'div'>

export type TComboboxGroupProps = TWithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Group>
>

export type TComboboxGroupLabelProps = TWithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.GroupLabel>
>

export type TComboboxSeparatorProps = TWithStringClassName<
  ComponentPropsWithoutRef<typeof BaseCombobox.Separator>
>
