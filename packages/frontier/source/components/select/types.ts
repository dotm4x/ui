import type { Select as BaseSelect } from '@base-ui/react/select'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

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

/** Base UI props with `className` narrowed to a string, since One composes class names directly. */
type WithStringClassName<TProps extends { className?: unknown }> = Omit<TProps, 'className'> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type SelectLabelProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseSelect.Label>
>

export type SelectTriggerProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseSelect.Trigger>
>

export type SelectValueProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseSelect.Value>
> & {
  /**
   * Content shown while no option is selected.
   */
  placeholder?: ComponentPropsWithoutRef<typeof BaseSelect.Value>['placeholder'] | undefined
}

export type SelectIconProps = WithStringClassName<ComponentPropsWithoutRef<typeof BaseSelect.Icon>>

export type SelectContentProps = ComponentPropsWithoutRef<'div'> & FloatingPlacement

export type SelectListProps = WithStringClassName<ComponentPropsWithoutRef<typeof BaseSelect.List>>

export type SelectItemProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseSelect.Item>
> & {
  /**
   * Value of the option.
   */
  value?: unknown
  /**
   * Prevents the option from being chosen.
   * @default `false`
   */
  disabled?: ComponentPropsWithoutRef<typeof BaseSelect.Item>['disabled'] | undefined
}

export type SelectGroupProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseSelect.Group>
>

export type SelectGroupLabelProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseSelect.GroupLabel>
>

export type SelectSeparatorProps = WithStringClassName<
  ComponentPropsWithoutRef<typeof BaseSelect.Separator>
>
