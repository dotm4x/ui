import { forwardRef } from 'react'

import type { TSeparatorProps } from './types.js'

import './separator.css'

export type { TSeparatorOrientation, TSeparatorProps, TSeparatorVariant } from './types.js'

/**
 * Renders a thin line that divides content. It stretches across its container
 * on the cross axis, so a vertical separator needs a container with a height.
 */
export const Separator = forwardRef<HTMLDivElement, TSeparatorProps>(function Separator(
  { className, decorative = false, orientation = 'horizontal', variant = 'default', ...props },
  ref,
) {
  const classes = [
    'frontier-separator',
    `frontier-separator--${orientation}`,
    `frontier-separator--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={ref}
      {...props}
      className={classes}
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
    />
  )
})
