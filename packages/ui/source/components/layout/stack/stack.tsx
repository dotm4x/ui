import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { Align, Gap, Justify } from '../../internal/helpers/layout.js'

import '../../internal/styles/layout.css'
import './stack.css'

export type { Align, Gap, Justify }

/** Props for {@link Stack}. */
export type StackProps = HTMLAttributes<HTMLElement> & {
  /**
   * How the items sit across the column.
   * @default `'stretch'`
   */
  align?: Align | undefined
  /**
   * Space between the items, in steps of the spacing scale.
   * @default `4`
   */
  gap?: Gap | undefined
  /** How the items spread down the column. */
  justify?: Justify | undefined
  /** Element to render instead of a `div`, such as a `section` or a `form`. */
  render?: ReactElement | undefined
}

/** Puts its children in a column, with an even space between them. */
export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  { align, className, gap = 4, justify, render, ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      className: classNames(
        'm4x-stack',
        `m4x-gap-${String(gap)}`,
        align && `m4x-items-${align}`,
        justify && `m4x-justify-${justify}`,
        className,
      ),
    },
  })
})
