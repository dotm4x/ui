import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import type { Align, Gap } from '../../internal/helpers/layout.js'

import '../../internal/styles/layout.css'
import './grid.css'

/** Props for {@link Grid}. */
export type GridProps = HTMLAttributes<HTMLElement> & {
  /** How each item sits in its cell, down the row. */
  align?: Align | undefined
  /**
   * Number of equal columns. Without it, or `minItemWidth`, the grid has one.
   * @default `1`
   */
  columns?: number | undefined
  /**
   * Space between the cells, in steps of the spacing scale.
   * @default `4`
   */
  gap?: Gap | undefined
  /** Narrowest an item gets, such as `16rem`: the grid fits as many columns as it can. */
  minItemWidth?: string | undefined
  /** Element to render instead of a `div`, such as a `ul`. */
  render?: ReactElement | undefined
}

/** Puts its children in equal columns, a fixed number or as many as fit. */
export const Grid = forwardRef<HTMLElement, GridProps>(function Grid(
  { align, className, columns, gap = 4, minItemWidth, render, style, ...props },
  ref,
) {
  const columnStyle: CssCustomProperties = {}

  if (columns !== undefined) {
    columnStyle['--_columns'] = String(columns)
  }

  if (minItemWidth !== undefined) {
    columnStyle['--_item'] = minItemWidth
  }

  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      style: { ...columnStyle, ...style },
      className: classNames(
        'm4x-grid',
        minItemWidth !== undefined && 'm4x-grid--fit',
        `m4x-gap-${String(gap)}`,
        align && `m4x-items-${align}`,
        className,
      ),
    },
  })
})
