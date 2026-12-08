import { type CSSProperties, forwardRef, useRef, useState } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { ClickEffectProps } from './types.js'

import './click-effect.css'

export type { ClickEffectProps } from './types.js'

/** Sparks that fly from wherever the content is pressed. */
export const ClickEffect = forwardRef<HTMLDivElement, ClickEffectProps>(function ClickEffect(
  { color, count = 8, children, className, onPointerDown, style, ...props },
  ref,
) {
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([])
  const next = useRef(0)

  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-click-effect', className)}
      style={{ '--_spark': color, ...style } as CSSProperties}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        const box = event.currentTarget.getBoundingClientRect()
        next.current += 1
        const burst = { id: next.current, x: event.clientX - box.left, y: event.clientY - box.top }
        setBursts((last) => [...last.slice(-4), burst])
        // Cleared by the clock: with less motion there is no animation to end.
        setTimeout(() => {
          setBursts((last) => last.filter((one) => one.id !== burst.id))
        }, 600)
      }}
    >
      {children}
      {bursts.map((burst) => (
        <span
          key={burst.id}
          aria-hidden="true"
          className="frontier-click-effect__burst"
          style={{ left: burst.x, top: burst.y }}
        >
          {Array.from({ length: count }, (_, index) => (
            <span key={index} style={{ rotate: `${String((360 / count) * index)}deg` }} />
          ))}
        </span>
      ))}
    </div>
  )
})
