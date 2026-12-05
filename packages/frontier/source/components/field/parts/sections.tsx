import { Field as BaseField } from '@base-ui/react/field'
import type { ReactElement } from 'react'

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

export function FieldBox({ className, ...props }: FieldBoxProps): ReactElement {
  return <span {...props} className={classNames('frontier-field__box', className)} />
}
