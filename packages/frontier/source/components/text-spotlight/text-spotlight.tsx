import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TextSpotlightProps } from './types.js'

import './text-spotlight.css'

export type { TextSpotlightProps } from './types.js'

/** Faint text that shows clearly where the pointer is. */
export const TextSpotlight = forwardRef<HTMLSpanElement, TextSpotlightProps>(function TextSpotlight(
  { className, onPointerMove, ...props },
  ref,
) {
  return (
    <span
      {...props}
      ref={ref}
      className={classNames('frontier-text-spotlight', className)}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        const box = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--_x', `${String(event.clientX - box.left)}px`)
        event.currentTarget.style.setProperty('--_y', `${String(event.clientY - box.top)}px`)
      }}
    />
  )
})
