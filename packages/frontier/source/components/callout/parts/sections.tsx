import { type ElementType, forwardRef } from 'react'

import { X } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { Button } from '../../button/button.js'
import { messages } from '../messages.js'
import type {
  CalloutActionsProps,
  CalloutContentProps,
  CalloutIconProps,
  CalloutProps,
  CalloutTitleProps,
} from '../types.js'

export const CalloutRoot = forwardRef<HTMLDivElement, CalloutProps>(function CalloutRoot(
  {
    children,
    className,
    dismissLabel: dismissLabelProp,
    onDismiss,
    role = 'note',
    variant = 'info',
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const dismissLabel = dismissLabelProp ?? text.dismiss

  return (
    <div
      ref={ref}
      role={role}
      data-dismissible={onDismiss ? '' : undefined}
      data-variant={variant}
      className={classNames('frontier-callout', className)}
      {...props}
    >
      {children}
      {onDismiss && (
        <Button
          data-icon-press={undefined}
          aria-label={dismissLabel}
          className="frontier-callout__dismiss"
          size="icon-small"
          variant="ghost"
          onClick={onDismiss}
        >
          <X aria-hidden="true" />
        </Button>
      )}
    </div>
  )
})

export const CalloutIcon = forwardRef<HTMLSpanElement, CalloutIconProps>(function CalloutIcon(
  { children, className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={classNames('frontier-callout__icon', className)}
      {...props}
    >
      {children}
    </span>
  )
})

export const CalloutContent = forwardRef<HTMLDivElement, CalloutContentProps>(
  function CalloutContent({ children, className, ...props }, ref) {
    return (
      <div ref={ref} className={classNames('frontier-callout__content', className)} {...props}>
        {children}
      </div>
    )
  },
)

export const CalloutTitle = forwardRef<HTMLElement, CalloutTitleProps>(function CalloutTitle(
  { as: Element = 'p', children, className, ...props },
  ref,
) {
  const Component = Element as ElementType

  return (
    <Component ref={ref} className={classNames('frontier-callout__title', className)} {...props}>
      {children}
    </Component>
  )
})

export const CalloutActions = forwardRef<HTMLDivElement, CalloutActionsProps>(
  function CalloutActions({ children, className, ...props }, ref) {
    return (
      <div ref={ref} className={classNames('frontier-callout__actions', className)} {...props}>
        {children}
      </div>
    )
  },
)
