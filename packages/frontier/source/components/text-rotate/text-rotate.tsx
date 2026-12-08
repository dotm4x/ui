import { useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useState } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TextRotateProps } from './types.js'

import './text-rotate.css'

export type { TextRotateProps } from './types.js'

/** A word in a sentence that takes turns with others. */
export const TextRotate = forwardRef<HTMLSpanElement, TextRotateProps>(function TextRotate(
  { words, interval = 2200, className, ...props },
  ref,
) {
  const still = useReducedMotion()
  const [turn, setTurn] = useState(0)
  const current = turn % words.length

  useEffect(() => {
    if (still || words.length < 2) {
      return undefined
    }

    const timer = setInterval(() => {
      setTurn((last) => last + 1)
    }, interval)

    return () => {
      clearInterval(timer)
    }
  }, [interval, still, words.length])

  return (
    <span {...props} ref={ref} className={classNames('frontier-text-rotate', className)}>
      {words.map((word, index) => (
        <span
          key={word}
          aria-hidden={index !== current}
          data-past={index === (current + words.length - 1) % words.length ? '' : undefined}
        >
          {word}
        </span>
      ))}
    </span>
  )
})
