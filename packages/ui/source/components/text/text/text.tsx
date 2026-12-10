import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type {
  TextAlign,
  TextSize,
  TextTone,
  TextWeight,
} from '../../internal/helpers/typography.js'

import '../../internal/styles/typography.css'
import './text.css'

export type { TextAlign, TextSize, TextTone, TextWeight }

/** Props for {@link Text}. What is not given is inherited from around it. */
export type TextProps = HTMLAttributes<HTMLElement> & {
  /** Alignment, which applies where the element takes a line of its own. */
  align?: TextAlign | undefined
  /**
   * Draws the text in the monospace face.
   * @default `false`
   */
  mono?: boolean | undefined
  /** Element to render instead of a `span`, such as a `div`, an `em`, or a link. */
  render?: ReactElement | undefined
  /** Size, from the type scale. */
  size?: TextSize | undefined
  /** Color role of the text. */
  tone?: TextTone | undefined
  /**
   * Keeps it on one line and cuts it with an ellipsis.
   * @default `false`
   */
  truncate?: boolean | undefined
  /** Weight of the text. */
  weight?: TextWeight | undefined
}

/** A run of text in the type scale: a `span` unless `render` says otherwise. */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { align, className, mono = false, render, size, tone, truncate = false, weight, ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'span',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      className: classNames(
        'm4x-text',
        size && `m4x-size-${size}`,
        tone && `m4x-tone-${tone}`,
        weight && `m4x-weight-${weight}`,
        align && `m4x-align-${align}`,
        mono && 'm4x-mono',
        truncate && 'm4x-truncate',
        className,
      ),
    },
  })
})
