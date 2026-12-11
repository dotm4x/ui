import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import type { Align, Gap } from '../../internal/helpers/layout.js'

import '../../internal/styles/layout.css'
import './split.css'

/** Props for {@link Split}. */
export type SplitProps = HTMLAttributes<HTMLElement> & {
  /** How the two sit across, when they are side by side. */
  align?: Align | undefined
  /**
   * Space between the two, in steps of the spacing scale.
   * @default `4`
   */
  gap?: Gap | undefined
  /**
   * Which child is the narrow one, the first or the last.
   * @default `'start'`
   */
  side?: 'end' | 'start' | undefined
  /**
   * Width of the narrow child, such as `18rem`. When the other would get less than half of the
   * width, they stack instead.
   * @default `'16rem'`
   */
  sideWidth?: string | undefined
  /** Element to render instead of a `div`. */
  render?: ReactElement | undefined
}

/** Puts a narrow child beside a wide one, such as a sidebar and its page, and stacks them when narrow. */
export const Split = forwardRef<HTMLElement, SplitProps>(function Split(
  { align, className, gap = 4, render, side = 'start', sideWidth, style, ...props },
  ref,
) {
  const widthStyle: CssCustomProperties = {}

  if (sideWidth !== undefined) {
    widthStyle['--_side'] = sideWidth
  }

  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      style: { ...widthStyle, ...style },
      className: classNames(
        'm4x-split',
        `m4x-split--${side}`,
        `m4x-gap-${String(gap)}`,
        align && `m4x-items-${align}`,
        className,
      ),
    },
  })
})
