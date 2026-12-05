import { type Field as BaseField } from '@base-ui/react/field'
import type { ComponentProps } from 'react'

type BaseFieldProps<TPart extends keyof typeof BaseField> = Omit<
  ComponentProps<(typeof BaseField)[TPart]>,
  'className'
> & {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type FieldRootProps = BaseFieldProps<'Root'> & {
  /**
   * Disables the control.
   * @default `false`
   */
  disabled?: BaseFieldProps<'Root'>['disabled'] | undefined
  /**
   * Marks the field as invalid.
   * @default `false`
   */
  invalid?: BaseFieldProps<'Root'>['invalid'] | undefined
  /**
   * Name of the control when the form is submitted.
   */
  name?: BaseFieldProps<'Root'>['name'] | undefined
}
export type FieldLabelProps = BaseFieldProps<'Label'>
export type FieldBoxProps = ComponentProps<'span'>
export type FieldControlProps = BaseFieldProps<'Control'> & {
  /**
   * Element rendered instead of the input.
   */
  render?: BaseFieldProps<'Control'>['render'] | undefined
}
export type FieldDescriptionProps = BaseFieldProps<'Description'>
export type FieldErrorProps = BaseFieldProps<'Error'> & {
  /**
   * Shows the message. Without it, the message follows the validity of the control.
   */
  match?: BaseFieldProps<'Error'>['match'] | undefined
}
