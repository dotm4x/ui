import { animate, useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useRef, useState } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useSeen } from '../../internal/helpers/use-seen.js'

import type { NumberWheelProps } from './types.js'

import './number-wheel.css'
import '../../internal/styles/visually-hidden.css'

export type { NumberWheelProps } from './types.js'

/** A wheel of numbers that turns until the value is in the middle. */
export const NumberWheel = forwardRef<HTMLSpanElement, NumberWheelProps>(function NumberWheel(
  { value, locale, format, className, ...props },
  ref,
) {
  const node = useRef<HTMLSpanElement>(null)
  const seen = useSeen(node)
  const still = useReducedMotion()
  const [at, setAt] = useState(0)
  const last = useRef(0)
  const write = (number: number): string =>
    new Intl.NumberFormat(locale, { maximumFractionDigits: 0, ...format }).format(number)

  useEffect(() => {
    if (!seen) {
      return undefined
    }

    const playback = animate(last.current, value, {
      duration: still ? 0 : 1.4,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (number) => {
        last.current = number
        setAt(number)
      },
    })

    return () => {
      playback.stop()
    }
  }, [seen, still, value])

  return (
    <span
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-number-wheel', className)}
    >
      <span className="frontier-visually-hidden">{write(value)}</span>
      {/* Holds the width of the widest number it ends on. */}
      <span aria-hidden="true" className="frontier-number-wheel__ghost">
        {write(value)}
      </span>
      {[-2, -1, 0, 1, 2].map((offset) => {
        const number = Math.round(at) + offset

        return (
          <span
            key={number}
            aria-hidden="true"
            className="frontier-number-wheel__row"
            style={{ translate: `0 ${String((number - at) * 100)}%` }}
          >
            {write(number)}
          </span>
        )
      })}
    </span>
  )
})
