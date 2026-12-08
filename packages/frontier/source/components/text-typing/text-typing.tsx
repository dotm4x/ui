import { useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useRef, useState } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useSeen } from '../../internal/helpers/use-seen.js'

import type { TextTypingProps } from './types.js'

import './text-typing.css'
import '../../internal/styles/visually-hidden.css'

export type { TextTypingProps } from './types.js'

/** Text that writes itself, one letter at a time. */
export const TextTyping = forwardRef<HTMLSpanElement, TextTypingProps>(function TextTyping(
  { children, speed = 60, pause = 1600, cursor = true, className, ...props },
  ref,
) {
  const phrases = typeof children === 'string' ? [children] : children
  const node = useRef<HTMLSpanElement>(null)
  const seen = useSeen(node)
  const still = useReducedMotion()
  const [{ at, length, erasing }, setStep] = useState({ at: 0, length: 0, erasing: false })
  const phrase = Array.from(phrases[at % phrases.length] ?? '')
  const done = length >= phrase.length
  // The last of a single phrase stays written.
  const over = done && phrases.length === 1

  useEffect(() => {
    if (!seen || still || over) {
      return undefined
    }

    let wait = erasing ? speed / 2 : speed

    if (done && !erasing) {
      wait = pause
    }

    const timer = setTimeout(() => {
      if (!erasing) {
        setStep({ at, length: done ? length : length + 1, erasing: done })
      } else if (length > 0) {
        setStep({ at, length: length - 1, erasing })
      } else {
        setStep({ at: at + 1, length: 0, erasing: false })
      }
    }, wait)

    return () => {
      clearTimeout(timer)
    }
  }, [at, done, erasing, length, over, pause, seen, speed, still])

  return (
    <span
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-text-typing', className)}
    >
      <span className="frontier-visually-hidden">{phrases.join(', ')}</span>
      <span aria-hidden="true">
        {still ? phrases[0] : phrase.slice(0, length).join('')}
        {cursor && <span className="frontier-text-typing__cursor" />}
      </span>
    </span>
  )
})
