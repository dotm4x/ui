import { useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useRef, useState } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useSeen } from '../../internal/helpers/use-seen.js'

import type { TextScrambleProps } from './types.js'

import './text-scramble.css'
import '../../internal/styles/visually-hidden.css'

export type { TextScrambleProps } from './types.js'

const noise = 'abcdefghijklmnopqrstuvwxyz0123456789#%&@$*'

/** Random characters that settle into the text, from left to right. */
export const TextScramble = forwardRef<HTMLSpanElement, TextScrambleProps>(function TextScramble(
  { children, duration = 900, className, onPointerEnter, ...props },
  ref,
) {
  const node = useRef<HTMLSpanElement>(null)
  const seen = useSeen(node)
  const still = useReducedMotion()
  const [run, setRun] = useState(0)
  const [shown, setShown] = useState(children)

  useEffect(() => {
    if (!seen || still) {
      setShown(children)

      return undefined
    }

    const letters = Array.from(children)
    const start = Date.now()
    const timer = setInterval(() => {
      const settled = ((Date.now() - start) / duration) * letters.length

      setShown(
        letters
          .map((letter, index) =>
            index < settled || letter === ' '
              ? letter
              : noise.charAt(Math.floor(Math.random() * noise.length)),
          )
          .join(''),
      )

      if (settled >= letters.length) {
        clearInterval(timer)
      }
    }, 40)

    return () => {
      clearInterval(timer)
    }
  }, [children, duration, run, seen, still])

  return (
    <span
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-text-scramble', className)}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        setRun((last) => last + 1)
      }}
    >
      <span className="frontier-visually-hidden">{children}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  )
})
