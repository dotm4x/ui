import { animate, useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useRef, useState } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useSeen } from '../../internal/helpers/use-seen.js'

import type { TextCounterProps } from './types.js'

import './text-counter.css'
import '../../internal/styles/visually-hidden.css'

export type { TextCounterProps } from './types.js'

/** A number that counts up as it comes into view. */
export const TextCounter = forwardRef<HTMLSpanElement, TextCounterProps>(function TextCounter(
  { value, from = 0, duration = 1.6, locale, format, className, ...props },
  ref,
) {
  const node = useRef<HTMLSpanElement>(null)
  const seen = useSeen(node)
  const still = useReducedMotion()
  const [shown, setShown] = useState(from)
  const last = useRef(from)
  const write = (number: number): string =>
    new Intl.NumberFormat(locale, { maximumFractionDigits: 0, ...format }).format(number)

  useEffect(() => {
    if (!seen) {
      return undefined
    }

    const playback = animate(last.current, value, {
      duration: still ? 0 : duration,
      ease: 'easeOut',
      onUpdate: (number) => {
        last.current = number
        setShown(number)
      },
    })

    return () => {
      playback.stop()
    }
  }, [duration, seen, still, value])

  return (
    <span
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-text-counter', className)}
    >
      <span className="frontier-visually-hidden">{write(value)}</span>
      <span aria-hidden="true">{write(shown)}</span>
    </span>
  )
})
