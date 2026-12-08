import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import { forwardRef } from 'react'

import { Check } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import type {
  ComboboxGroupLabelProps,
  ComboboxGroupProps,
  ComboboxItemProps,
  ComboboxSeparatorProps,
} from '../types.js'

export const ComboboxItem = forwardRef<HTMLDivElement, ComboboxItemProps>(function ComboboxItem(
  { className, children, ...props },
  ref,
) {
  return (
    <BaseCombobox.Item
      ref={ref}
      className={classNames('frontier-combobox__item frontier-option', className)}
      {...props}
    >
      <span className="frontier-combobox__item-text frontier-option__text">{children}</span>
      <BaseCombobox.ItemIndicator className="frontier-combobox__item-indicator frontier-option__indicator">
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
      className={classNames('frontier-combobox__group frontier-option-group', className)}
      {...props}
    />
  )
})

export const ComboboxGroupLabel = forwardRef<HTMLDivElement, ComboboxGroupLabelProps>(
  function ComboboxGroupLabel({ className, ...props }, ref) {
    return (
      <BaseCombobox.GroupLabel
        ref={ref}
        className={classNames(
          'frontier-combobox__group-label frontier-option-group__label',
          className,
        )}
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
        className={classNames('frontier-combobox__separator frontier-option-separator', className)}
        {...props}
      />
    )
  },
)
