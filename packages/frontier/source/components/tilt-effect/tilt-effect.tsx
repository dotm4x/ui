import { forwardRef, useRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TiltEffectProps } from './types.js'

import './tilt-effect.css'

export type { TiltEffectProps } from './types.js'

/** Content that tips in depth toward the pointer. */
export const TiltEffect = forwardRef<HTMLDivElement, TiltEffectProps>(function TiltEffect(
  { max = 12, children, className, onPointerMove, onPointerLeave, ...props },
  ref,
) {
  const content = useRef<HTMLDivElement>(null)

  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-tilt-effect', className)}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        const box = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - 0.5
        const y = (event.clientY - box.top) / box.height - 0.5
        content.current?.style.setProperty(
          'transform',
          `rotateX(${String(-y * max)}deg) rotateY(${String(x * max)}deg)`,
        )
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        content.current?.style.removeProperty('transform')
      }}
    >
      <div ref={content} className="frontier-tilt-effect__content">
        {children}
      </div>
    </div>
  )
})
