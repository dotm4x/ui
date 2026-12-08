import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useState } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TextMorphProps } from './types.js'

import './text-morph.css'
import '../../internal/styles/visually-hidden.css'

export type { TextMorphProps } from './types.js'

/** One word turns into the next, and the letters they share slide to their place. */
export const TextMorph = forwardRef<HTMLSpanElement, TextMorphProps>(function TextMorph(
  { words, interval = 2200, className, ...props },
  ref,
) {
  const still = useReducedMotion()
  const [turn, setTurn] = useState(0)
  const word = words[turn % words.length] ?? ''
  const found = new Map<string, number>()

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
    <span {...props} ref={ref} className={classNames('frontier-text-morph', className)}>
      <span className="frontier-visually-hidden">{word}</span>
      <motion.span aria-hidden="true" className="frontier-text-morph__letters" layout>
        <AnimatePresence initial={false} mode="popLayout">
          {Array.from(word).map((letter) => {
            // The second "e" of a word is the same letter as the second "e" of the next.
            const count = (found.get(letter) ?? 0) + 1
            found.set(letter, count)

            return (
              <motion.span
                key={`${letter}${String(count)}`}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(6px)' }}
                initial={{ opacity: 0, filter: 'blur(6px)' }}
                layout="position"
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {letter}
              </motion.span>
            )
          })}
        </AnimatePresence>
      </motion.span>
    </span>
  )
})
