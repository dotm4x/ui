import { Select as BaseSelect } from '@base-ui/react/select'
import { forwardRef } from 'react'

import { Check } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import type {
  SelectGroupLabelProps,
  SelectGroupProps,
  SelectItemProps,
  SelectSeparatorProps,
} from '../types.js'

export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { className, children, ...props },
  ref,
) {
  return (
    <BaseSelect.Item
      ref={ref}
      className={classNames('frontier-select__item frontier-option', className)}
      {...props}
    >
      <BaseSelect.ItemText className="frontier-select__item-text frontier-option__text">
        {children}
      </BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="frontier-select__item-indicator frontier-option__indicator">
        <Check aria-hidden="true" data-icon-still="" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  )
})

export const SelectGroup = forwardRef<HTMLDivElement, SelectGroupProps>(function SelectGroup(
  { className, ...props },
  ref,
) {
  return (
    <BaseSelect.Group
      ref={ref}
      className={classNames('frontier-select__group frontier-option-group', className)}
      {...props}
    />
  )
})

export const SelectGroupLabel = forwardRef<HTMLDivElement, SelectGroupLabelProps>(
  function SelectGroupLabel({ className, ...props }, ref) {
    return (
      <BaseSelect.GroupLabel
        ref={ref}
        className={classNames(
          'frontier-select__group-label frontier-option-group__label',
          className,
        )}
        {...props}
      />
    )
  },
)

export const SelectSeparator = forwardRef<HTMLDivElement, SelectSeparatorProps>(
  function SelectSeparator({ className, ...props }, ref) {
    return (
      <BaseSelect.Separator
        ref={ref}
        className={classNames('frontier-select__separator frontier-option-separator', className)}
        {...props}
      />
    )
  },
)
