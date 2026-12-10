import { forwardRef, useRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TextWeightHoverProps } from './types.js'

import './text-weight-hover.css'
import '../../internal/styles/visually-hidden.css'

export type { TextWeightHoverProps } from './types.js'

/** Letters that grow bolder as the pointer comes near. */
export const TextWeightHover = forwardRef<HTMLSpanElement, TextWeightHoverProps>(
  function TextWeightHover({ children, className, onPointerMove, onPointerLeave, ...props }, ref) {
    const letters = useRef<HTMLSpanElement>(null)

    // Written to the letters themselves: a render for each movement would be wasted.
    const weigh = (x: number | null, y: number): void => {
      for (const letter of Array.from(letters.current?.children ?? []) as HTMLElement[]) {
        const box = letter.getBoundingClientRect()
        const far =
          x === null ? 1e4 : Math.hypot(x - box.x - box.width / 2, y - box.y - box.height / 2)
        letter.style.fontWeight = far > 90 ? '' : String(Math.round(900 - far * 5))
      }
    }

    return (
      <span
        {...props}
        ref={ref}
        className={classNames('m4x-text-weight-hover', className)}
        onPointerMove={(event) => {
          onPointerMove?.(event)
          weigh(event.clientX, event.clientY)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          weigh(null, 0)
        }}
      >
        <span className="m4x-visually-hidden">{children}</span>
        <span ref={letters} aria-hidden="true" className="m4x-text-weight-hover__letters">
          {Array.from(children).map((letter, index) => (
            <span key={`${String(index)}${letter}`}>{letter}</span>
          ))}
        </span>
      </span>
    )
  },
)
