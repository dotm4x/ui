import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'

import './aspect-ratio.css'

/** Props for {@link AspectRatio}. */
export type AspectRatioProps = HTMLAttributes<HTMLElement> & {
  /**
   * Width over height, such as `16 / 9`.
   * @default `1`
   */
  ratio?: number | undefined
  /** Element to render instead of a `div`. */
  render?: ReactElement | undefined
}

/** Keeps its box in proportion, and fills it with its child, such as a picture or a video. */
export const AspectRatio = forwardRef<HTMLElement, AspectRatioProps>(function AspectRatio(
  { className, ratio = 1, render, style, ...props },
  ref,
) {
  const ratioStyle: CssCustomProperties = { '--_ratio': String(ratio) }

  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      style: { ...ratioStyle, ...style },
      className: classNames('m4x-aspect-ratio', className),
    },
  })
})
