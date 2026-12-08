import { forwardRef, Fragment, useEffect, useRef, useState } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { scrollerOf } from '../../internal/helpers/scroller-of.js'

import type { TextScrollProps } from './types.js'

import './text-scroll.css'

export type { TextScrollProps } from './types.js'

/** Words that light up one by one as the page scrolls past them. */
export const TextScroll = forwardRef<HTMLSpanElement, TextScrollProps>(function TextScroll(
  { children, className, ...props },
  ref,
) {
  const node = useRef<HTMLSpanElement>(null)
  const words = children.split(' ')
  const [read, setRead] = useState(0)
  useEffect(() => {
    const text = node.current

    if (!text) {
      return undefined
    }

    const update = (): void => {
      const view = scrollerOf(text)?.getBoundingClientRect()
      const top = view?.top ?? 0
      const height = view?.height ?? window.innerHeight
      const box = text.getBoundingClientRect()
      // From when it shows at the bottom until its end passes the middle.
      const progress = (height * 0.95 - (box.top - top)) / (height * 0.4 + box.height)

      setRead(Math.round(Math.min(1, Math.max(0, progress)) * words.length))
    }

    update()
    // Captured on the document, which hears every box that scrolls, not only the page.
    document.addEventListener('scroll', update, { capture: true, passive: true })
    window.addEventListener('resize', update)

    return () => {
      document.removeEventListener('scroll', update, { capture: true })
      window.removeEventListener('resize', update)
    }
  }, [words.length])

  return (
    <span
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-text-scroll', className)}
    >
      {words.map((word, index) => (
        <Fragment key={`${String(index)}${word}`}>
          {index > 0 && ' '}
          <span className="frontier-text-scroll__word" data-read={index < read ? '' : undefined}>
            {word}
          </span>
        </Fragment>
      ))}
    </span>
  )
})
