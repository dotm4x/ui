import { type ElementType, forwardRef } from 'react'

import { AutoSize } from '../../../internal/primitives/auto-size/auto-size.js'
import type {
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
} from '../types.js'

export const CardRoot = forwardRef<HTMLElement, CardProps>(function CardRoot(
  { as: Element = 'div', autoSize = false, children, className, padding = 'default', ...props },
  ref,
) {
  const Component = Element as ElementType
  const classes = ['frontier-card', padding === 'none' && 'frontier-card--padding-none', className]
    .filter(Boolean)
    .join(' ')

  return (
    <Component ref={ref} className={classes} {...props}>
      {autoSize ? (
        <AutoSize axis="vertical" className="frontier-card__size">
          {children}
        </AutoSize>
      ) : (
        children
      )}
    </Component>
  )
})

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { children, className, ...props },
  ref,
) {
  const classes = ['frontier-card__header', className].filter(Boolean).join(' ')

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
})

export const CardTitle = forwardRef<HTMLElement, CardTitleProps>(function CardTitle(
  { as: Element = 'h3', children, className, ...props },
  ref,
) {
  const Component = Element as ElementType
  const classes = ['frontier-card__title', className].filter(Boolean).join(' ')

  return (
    <Component ref={ref} className={classes} {...props}>
      {children}
    </Component>
  )
})

export const CardDescription = forwardRef<HTMLElement, CardDescriptionProps>(
  function CardDescription({ as: Element = 'p', children, className, ...props }, ref) {
    const Component = Element as ElementType
    const classes = ['frontier-card__description', className].filter(Boolean).join(' ')

    return (
      <Component ref={ref} className={classes} {...props}>
        {children}
      </Component>
    )
  },
)

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(function CardContent(
  { children, className, ...props },
  ref,
) {
  const classes = ['frontier-card__content', className].filter(Boolean).join(' ')

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
})

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { children, className, ...props },
  ref,
) {
  const classes = ['frontier-card__footer', className].filter(Boolean).join(' ')

  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
})
