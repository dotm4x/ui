import type { ComponentProps, ReactElement } from 'react'

/** Props for the field root. Its parts share the id and validity of the control. */
export type FieldRootProps = ComponentProps<'div'> & {
  /**
   * Disables the control.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Marks the field as invalid.
   * @default `false`
   */
  invalid?: boolean | undefined
  /**
   * Name of the control when the form is submitted.
   */
  name?: string | undefined
}

export type FieldLabelProps = ComponentProps<'label'> & {
  /**
   * Element rendered instead of the label, such as a `div` in a composite control. It is not a
   * native label then.
   */
  render?: ReactElement<{ [key: string]: unknown }> | undefined
}

export type FieldBoxProps = ComponentProps<'span'> & {
  /**
   * Element rendered instead of the span, such as a `button` that opens a popup.
   */
  render?: ReactElement<{ [key: string]: unknown }> | undefined
}

export type FieldControlProps = ComponentProps<'input'> & {
  /**
   * Element rendered instead of the input, such as a `textarea`.
   */
  render?: ReactElement<{ [key: string]: unknown }> | undefined
}

export type FieldDescriptionProps = ComponentProps<'p'>

export type FieldErrorProps = ComponentProps<'div'> & {
  /**
   * Shows the message. Without it, the message follows the validity of the control.
   */
  match?: boolean | keyof ValidityState | undefined
}
