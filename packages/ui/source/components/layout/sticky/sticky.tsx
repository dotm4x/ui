import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { Gap } from '../../internal/helpers/layout.js'

import '../../internal/styles/layout.css'
import './sticky.css'

/** Props for {@link Sticky}. */
export type StickyProps = HTMLAttributes<HTMLElement> & {
  /**
   * How far from the edge it holds, in steps of the spacing scale.
   * @default `0`
   */
  offset?: Gap | undefined
  /** Element to render instead of a `div`. */
  render?: ReactElement | undefined
  /**
   * Which edge of the scrolling area it holds on to: the start or the end.
   * @default `'start'`
   */
  side?: 'end' | 'start' | undefined
}

/**
 * Stays at the edge of the scrolling area while what is around it scrolls past. It has no
 * background: give it one, so what passes under it does not show.
 */
export const Sticky = forwardRef<HTMLElement, StickyProps>(function Sticky(
  { className, offset = 0, render, side = 'start', ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      className: classNames(
        'm4x-sticky',
        `m4x-sticky--${side}`,
        `m4x-offset-${String(offset)}`,
        className,
      ),
    },
  })
})
