import { Select as BaseSelect } from '@base-ui/react/select'
import { forwardRef, useContext } from 'react'

import { Check } from '../../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { selectSearchContext } from '../context.js'
import type {
  SelectGroupLabelProps,
  SelectGroupProps,
  SelectItemProps,
  SelectMediaProps,
  SelectSeparatorProps,
} from '../types.js'

export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { className, children, description, label, value, ...props },
  ref,
) {
  const search = useContext(selectSearchContext)
  const text = label ?? (typeof children === 'string' ? children : String(value))

  // Hidden, not removed: the item keeps its place in the list of values.
  if (search !== null && !text.toLowerCase().includes(search.query.trim().toLowerCase())) {
    return null
  }

  return (
    <BaseSelect.Item
      ref={ref}
      className={classNames('m4x-select__item m4x-option', className)}
      value={value}
      {...props}
    >
      <BaseSelect.ItemText className="m4x-select__item-text m4x-option__text">
        {children}
        {description && <span className="m4x-select__item-description">{description}</span>}
      </BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="m4x-select__item-indicator m4x-option__indicator">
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
      className={classNames('m4x-select__group m4x-option-group', className)}
      {...props}
    />
  )
})

export const SelectGroupLabel = forwardRef<HTMLDivElement, SelectGroupLabelProps>(
  function SelectGroupLabel({ className, ...props }, ref) {
    return (
      <BaseSelect.GroupLabel
        ref={ref}
        className={classNames('m4x-select__group-label m4x-option-group__label', className)}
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
        className={classNames('m4x-select__separator m4x-option-separator', className)}
        {...props}
      />
    )
  },
)

export const SelectMedia = forwardRef<HTMLSpanElement, SelectMediaProps>(function SelectMedia(
  { className, ...props },
  ref,
) {
  return <span {...props} ref={ref} className={classNames('m4x-select__media', className)} />
})
