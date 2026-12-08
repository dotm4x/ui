import { forwardRef, useEffect, useRef } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { scrollerOf } from '../../internal/helpers/scroller-of.js'

import type { ScrollProgressProps } from './types.js'

import './scroll-progress.css'

export type { ScrollProgressProps } from './types.js'

/** A bar that fills as the page, or the box it is in, is scrolled. */
export const ScrollProgress = forwardRef<HTMLDivElement, ScrollProgressProps>(
  function ScrollProgress({ className, ...props }, ref) {
    const node = useRef<HTMLDivElement>(null)

    useEffect(() => {
      const bar = node.current

      if (!bar) {
        return undefined
      }

      const update = (): void => {
        const box = scrollerOf(bar) ?? document.documentElement
        const room = box.scrollHeight - box.clientHeight
        bar.style.setProperty('--_read', String(room > 0 ? box.scrollTop / room : 0))
      }

      update()
      document.addEventListener('scroll', update, { capture: true, passive: true })
      window.addEventListener('resize', update)

      return () => {
        document.removeEventListener('scroll', update, { capture: true })
        window.removeEventListener('resize', update)
      }
    }, [])

    return (
      <div
        {...props}
        ref={mergeRefs(node, ref)}
        // The scroll bar already says this to assistive technology.
        aria-hidden="true"
        className={classNames('frontier-scroll-progress', className)}
      />
    )
  },
)
