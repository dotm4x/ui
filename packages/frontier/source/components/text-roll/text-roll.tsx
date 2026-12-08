import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TextRollProps } from './types.js'

import './text-roll.css'
import '../../internal/styles/visually-hidden.css'

export type { TextRollProps } from './types.js'

/** Letters that roll over one after another under the pointer. */
export const TextRoll = forwardRef<HTMLSpanElement, TextRollProps>(function TextRoll(
  { children, className, ...props },
  ref,
) {
  return (
    <span {...props} ref={ref} className={classNames('frontier-text-roll', className)}>
      <span className="frontier-visually-hidden">{children}</span>
      <span aria-hidden="true" className="frontier-text-roll__letters">
        {Array.from(children).map((letter, index) => (
          <span
            // The letters are only told apart by their place.
            key={`${String(index)}${letter}`}
            className="frontier-text-roll__letter"
            style={{ '--_at': index } as CSSProperties}
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  )
})
