import { forwardRef, useRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { MagneticEffectProps } from './types.js'

import './magnetic-effect.css'

export type { MagneticEffectProps } from './types.js'

/** Content that leans toward the pointer while it is over it. */
export const MagneticEffect = forwardRef<HTMLDivElement, MagneticEffectProps>(
  function MagneticEffect(
    { strength = 0.35, children, className, onPointerMove, onPointerLeave, ...props },
    ref,
  ) {
    const content = useRef<HTMLDivElement>(null)

    return (
      <div
        {...props}
        ref={ref}
        className={classNames('frontier-magnetic-effect', className)}
        onPointerMove={(event) => {
          onPointerMove?.(event)
          // Measured on the wrapper, which stays put while the content moves.
          const box = event.currentTarget.getBoundingClientRect()
          const x = (event.clientX - box.left - box.width / 2) * strength
          const y = (event.clientY - box.top - box.height / 2) * strength
          content.current?.style.setProperty('translate', `${String(x)}px ${String(y)}px`)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          content.current?.style.removeProperty('translate')
        }}
      >
        <div ref={content} className="frontier-magnetic-effect__content">
          {children}
        </div>
      </div>
    )
  },
)
