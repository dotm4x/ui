import { Popover as BasePopover } from '@base-ui/react/popover'
import { forwardRef } from 'react'

import type { TPopoverDescriptionProps, TPopoverHeaderProps, TPopoverTitleProps } from '../types.js'

export const PopoverHeader = forwardRef<HTMLDivElement, TPopoverHeaderProps>(function PopoverHeader(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      {...props}
      className={['frontier-popover__header', className].filter(Boolean).join(' ')}
    />
  )
})

export const PopoverTitle = forwardRef<HTMLHeadingElement, TPopoverTitleProps>(
  function PopoverTitle({ className, ...props }, ref) {
    return (
      <BasePopover.Title
        ref={ref}
        {...props}
        className={['frontier-popover__title', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const PopoverDescription = forwardRef<HTMLParagraphElement, TPopoverDescriptionProps>(
  function PopoverDescription({ className, ...props }, ref) {
    return (
      <BasePopover.Description
        ref={ref}
        {...props}
        className={['frontier-popover__description', className].filter(Boolean).join(' ')}
      />
    )
  },
)
