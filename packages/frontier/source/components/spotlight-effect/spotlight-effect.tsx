import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { SpotlightEffectProps } from './types.js'

import './spotlight-effect.css'

export type { SpotlightEffectProps } from './types.js'

/** A soft light that follows the pointer over the content. */
export const SpotlightEffect = forwardRef<HTMLDivElement, SpotlightEffectProps>(
  function SpotlightEffect({ color, className, style, onPointerMove, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={classNames('frontier-spotlight-effect', className)}
        style={{ '--_light': color, ...style } as CSSProperties}
        onPointerMove={(event) => {
          onPointerMove?.(event)
          const box = event.currentTarget.getBoundingClientRect()
          event.currentTarget.style.setProperty('--_x', `${String(event.clientX - box.left)}px`)
          event.currentTarget.style.setProperty('--_y', `${String(event.clientY - box.top)}px`)
        }}
      />
    )
  },
)
