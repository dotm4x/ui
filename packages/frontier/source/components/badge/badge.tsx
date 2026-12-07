import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'

import './badge.css'

/** Visual appearance of the badge. */
export type BadgeVariant =
  'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'danger' | 'info'

/** Available badge sizes. */
export type BadgeSize = 'small' | 'medium'

/** Props for {@link Badge}, in addition to native `span` attributes. */
export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Text, icons, or other inline content. */
  children?: ReactNode | undefined
  /**
   * Draws a point without content, for a state. Give it an `aria-label` that says what it means.
   * @default `false`
   */
  dot?: boolean | undefined
  /**
   * Visual appearance. Defaults to `default`.
   * @default `'default'`
   */
  variant?: BadgeVariant | undefined
  /**
   * Size. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: BadgeSize | undefined
}

/** Renders a non-interactive inline label. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { children, className, dot = false, size = 'medium', variant = 'default', ...props },
  ref,
) {
  const classes = [
    'frontier-badge',
    `frontier-badge--${variant}`,
    `frontier-badge--${size}`,
    dot && 'frontier-badge--dot',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      ref={ref}
      role={dot && props['aria-label'] ? 'img' : undefined}
      {...props}
      className={classes}
    >
      {dot ? null : children}
    </span>
  )
})
