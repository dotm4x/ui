import { forwardRef, useRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TiltEffectProps } from './types.js'

import './tilt-effect.css'

export type { TiltEffectProps } from './types.js'

/** Content that tips in depth toward the pointer, with its layers floating over each other. */
export const TiltEffect = forwardRef<HTMLDivElement, TiltEffectProps>(function TiltEffect(
  { max = 18, children, className, style, onPointerMove, onPointerLeave, ...props },
  ref,
) {
  const content = useRef<HTMLDivElement>(null)

  return (
    <div
      {...props}
      ref={ref}
      className={classNames('m4x-tilt-effect', className)}
      style={style}
      onPointerMove={(event) => {
        onPointerMove?.(event)
        // The wrapper does not move, so what is measured does not chase what is tipped.
        const box = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - box.left) / box.width - 0.5
        const y = (event.clientY - box.top) / box.height - 0.5
        const surface = content.current
        surface?.style.setProperty('--_x', String(x * 2))
        surface?.style.setProperty('--_y', String(y * 2))
        surface?.style.setProperty('--_max', `${String(max)}deg`)
        surface?.setAttribute('data-tilting', '')
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        content.current?.removeAttribute('data-tilting')
      }}
    >
      <div ref={content} className="m4x-tilt-effect__content">
        {children}
      </div>
    </div>
  )
})
