import { Field as BaseField } from '@base-ui/react/field'
import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type ReactElement } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import type {
  FieldBoxProps,
  FieldControlProps,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldLabelProps,
  FieldRootProps,
} from '../types.js'

export function FieldRoot({ className, ...props }: FieldRootProps): ReactElement {
  return <BaseField.Root {...props} className={classNames('frontier-field', className)} />
}

export function FieldLabel({ className, ...props }: FieldLabelProps): ReactElement {
  return <BaseField.Label {...props} className={classNames('frontier-field__label', className)} />
}

export function FieldControl({ className, ...props }: FieldControlProps): ReactElement {
  return (
    <BaseField.Control {...props} className={classNames('frontier-field__control', className)} />
  )
}

export function FieldDescription({ className, ...props }: FieldDescriptionProps): ReactElement {
  return (
    <BaseField.Description
      {...props}
      className={classNames('frontier-field__description', className)}
    />
  )
}

export function FieldError({ className, ...props }: FieldErrorProps): ReactElement {
  return <BaseField.Error {...props} className={classNames('frontier-field__error', className)} />
}

export const FieldBox = forwardRef<HTMLElement, FieldBoxProps>(function FieldBox(
  { className, render, ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'span',
    render,
    ref,
    props: {
      'data-icon-press': '',
      ...props,
      className: classNames('frontier-field__box', className),
    },
  })
})
