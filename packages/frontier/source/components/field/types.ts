import { type Field as BaseField } from '@base-ui/react/field'
import type { ComponentProps } from 'react'

type TBaseFieldProps<TPart extends keyof typeof BaseField> = Omit<
  ComponentProps<(typeof BaseField)[TPart]>,
  'className'
> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type TFieldRootProps = TBaseFieldProps<'Root'> & {
  /**
   * Disables the control.
   * @default `false`
   */
  disabled?: TBaseFieldProps<'Root'>['disabled'] | undefined
  /**
   * Marks the field as invalid.
   * @default `false`
   */
  invalid?: TBaseFieldProps<'Root'>['invalid'] | undefined
  /**
   * Name of the control when the form is submitted.
   */
  name?: TBaseFieldProps<'Root'>['name'] | undefined
}
export type TFieldLabelProps = TBaseFieldProps<'Label'>
export type TFieldBoxProps = ComponentProps<'span'>
export type TFieldControlProps = TBaseFieldProps<'Control'> & {
  /**
   * Element rendered instead of the input.
   */
  render?: TBaseFieldProps<'Control'>['render'] | undefined
}
export type TFieldDescriptionProps = TBaseFieldProps<'Description'>
export type TFieldErrorProps = TBaseFieldProps<'Error'> & {
  /**
   * Shows the message. Without it, the message follows the validity of the control.
   */
  match?: TBaseFieldProps<'Error'>['match'] | undefined
}
