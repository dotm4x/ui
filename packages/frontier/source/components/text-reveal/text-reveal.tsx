import { type CSSProperties, forwardRef, useLayoutEffect, useRef, useState } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'

import type { TextRevealProps } from './types.js'

import './text-reveal.css'
import '../../internal/styles/visually-hidden.css'

export type { TextRevealProps } from './types.js'

/** Text whose words come into focus one after another, as it comes into view. */
export const TextReveal = forwardRef<HTMLSpanElement, TextRevealProps>(function TextReveal(
  { children, className, ...props },
  ref,
) {
  const words = children.split(' ')
  const node = useRef<HTMLSpanElement>(null)
  const [waiting, setWaiting] = useState(false)

  // Held back until it is seen: further down a page it would play to nobody.
  useLayoutEffect(() => {
    if (!node.current || typeof IntersectionObserver !== 'function') {
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      const seen = entries.some((entry) => entry.isIntersecting)
      setWaiting(!seen)

      if (seen) {
        observer.disconnect()
      }
    })

    setWaiting(true)
    observer.observe(node.current)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <span
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-text-reveal', className)}
      data-waiting={waiting ? '' : undefined}
    >
      {/* Read as one sentence; the pieces are only what is seen. */}
      <span className="frontier-visually-hidden">{children}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const style: CSSProperties = { animationDelay: `${String(index * 60)}ms` }

          return (
            <span key={`${word}-${String(index)}`}>
              <span className="frontier-text-reveal__word" style={style}>
                {word}
              </span>
              {index < words.length - 1 && ' '}
            </span>
          )
        })}
      </span>
    </span>
  )
})
