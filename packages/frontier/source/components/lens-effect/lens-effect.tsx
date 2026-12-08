import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { LensEffectProps } from './types.js'

import './lens-effect.css'

export type { LensEffectProps } from './types.js'

/** A magnifying glass that follows the pointer over the content. */
export const LensEffect = forwardRef<HTMLDivElement, LensEffectProps>(function LensEffect(
  { zoom = 1.8, size = 130, children, className, style, onPointerMove, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-lens-effect', className)}
      style={{ '--_zoom': zoom, '--_size': `${String(size / 2)}px`, ...style } as CSSProperties}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        const box = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--_x', `${String(event.clientX - box.left)}px`)
        event.currentTarget.style.setProperty('--_y', `${String(event.clientY - box.top)}px`)
      }}
    >
      {children}
      <div aria-hidden="true" className="frontier-lens-effect__glass" inert>
        <div className="frontier-lens-effect__copy">{children}</div>
      </div>
    </div>
  )
})
