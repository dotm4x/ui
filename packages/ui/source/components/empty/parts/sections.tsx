import { type ElementType, forwardRef } from 'react'

import type {
  EmptyContentProps,
  EmptyDescriptionProps,
  EmptyHeaderProps,
  EmptyMediaProps,
  EmptyRootProps,
  EmptyTitleProps,
} from '../types.js'

export const EmptyRoot = forwardRef<HTMLDivElement, EmptyRootProps>(function EmptyRoot(
  { children, className, variant = 'default', size = 'medium', ...props },
  ref,
) {
  const classes = [
    'm4x-empty',
    variant !== 'default' && `m4x-empty--${variant}`,
    size !== 'medium' && `m4x-empty--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
})

export const EmptyHeader = forwardRef<HTMLDivElement, EmptyHeaderProps>(function EmptyHeader(
  { children, className, ...props },
  ref,
) {
  const classes = ['m4x-empty__header', className].filter(Boolean).join(' ')

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
})

export const EmptyMedia = forwardRef<HTMLDivElement, EmptyMediaProps>(function EmptyMedia(
  { children, className, variant = 'default', ...props },
  ref,
) {
  const classes = ['m4x-empty__media', variant === 'icon' && 'm4x-empty__media--icon', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
})

export const EmptyTitle = forwardRef<HTMLElement, EmptyTitleProps>(function EmptyTitle(
  { as: Element = 'h3', children, className, ...props },
  ref,
) {
  const Component = Element as ElementType
  const classes = ['m4x-empty__title', className].filter(Boolean).join(' ')

  return (
    <Component ref={ref} className={classes} {...props}>
      {children}
    </Component>
  )
})

export const EmptyDescription = forwardRef<HTMLElement, EmptyDescriptionProps>(
  function EmptyDescription({ as: Element = 'p', children, className, ...props }, ref) {
    const Component = Element as ElementType
    const classes = ['m4x-empty__description', className].filter(Boolean).join(' ')

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    )
  },
)

export const EmptyContent = forwardRef<HTMLDivElement, EmptyContentProps>(function EmptyContent(
  { children, className, ...props },
  ref,
) {
  const classes = ['m4x-empty__content', className].filter(Boolean).join(' ')

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
})
