import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { Align, Gap, Justify } from '../../internal/helpers/layout.js'

import '../../internal/styles/layout.css'
import './inline.css'

/** Props for {@link Inline}. */
export type InlineProps = HTMLAttributes<HTMLElement> & {
  /**
   * How the items sit across the row.
   * @default `'center'`
   */
  align?: Align | undefined
  /**
   * Space between the items, in steps of the spacing scale.
   * @default `2`
   */
  gap?: Gap | undefined
  /** How the items spread along the row. */
  justify?: Justify | undefined
  /** Element to render instead of a `div`. */
  render?: ReactElement | undefined
  /**
   * Moves the items to the next line when they run out of room.
   * @default `true`
   */
  wrap?: boolean | undefined
}

/** Puts its children in a row that wraps, with an even space between them. */
export const Inline = forwardRef<HTMLElement, InlineProps>(function Inline(
  { align = 'center', className, gap = 2, justify, render, wrap = true, ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      className: classNames(
        'm4x-inline',
        wrap && 'm4x-inline--wrap',
        `m4x-gap-${String(gap)}`,
        `m4x-items-${align}`,
        justify && `m4x-justify-${justify}`,
        className,
      ),
    },
  })
})
