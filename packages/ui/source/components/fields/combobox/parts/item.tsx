import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { forwardRef } from 'react'

import { Check } from '../../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import type {
  ComboboxGroupLabelProps,
  ComboboxGroupProps,
  ComboboxItemProps,
  ComboboxSeparatorProps,
} from '../types.js'

export const ComboboxItem = forwardRef<HTMLDivElement, ComboboxItemProps>(function ComboboxItem(
  { className, children, description, ...props },
  ref,
) {
  return (
    <BaseCombobox.Item
      ref={ref}
      className={classNames('m4x-combobox__item m4x-option', className)}
      {...props}
    >
      <span className="m4x-combobox__item-text m4x-option__text">
        {children}
        {description && <span className="m4x-combobox__item-description">{description}</span>}
      </span>
      <BaseCombobox.ItemIndicator className="m4x-combobox__item-indicator m4x-option__indicator">
        <Check aria-hidden="true" data-icon-still="" />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  )
})

export const ComboboxGroup = forwardRef<HTMLDivElement, ComboboxGroupProps>(function ComboboxGroup(
  { className, ...props },
  ref,
) {
  return (
    <BaseCombobox.Group
      ref={ref}
      className={classNames('m4x-combobox__group m4x-option-group', className)}
      {...props}
    />
  )
})

export const ComboboxGroupLabel = forwardRef<HTMLDivElement, ComboboxGroupLabelProps>(
  function ComboboxGroupLabel({ className, ...props }, ref) {
    return (
      <BaseCombobox.GroupLabel
        ref={ref}
        className={classNames('m4x-combobox__group-label m4x-option-group__label', className)}
        {...props}
      />
    )
  },
)

export const ComboboxSeparator = forwardRef<HTMLDivElement, ComboboxSeparatorProps>(
  function ComboboxSeparator({ className, ...props }, ref) {
    return (
      <BaseCombobox.Separator
        ref={ref}
        className={classNames('m4x-combobox__separator m4x-option-separator', className)}
        {...props}
      />
    )
  },
)
