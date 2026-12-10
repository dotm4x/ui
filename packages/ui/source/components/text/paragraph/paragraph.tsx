import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { TextAlign, TextSize, TextTone } from '../../internal/helpers/typography.js'

import '../../internal/styles/typography.css'
import './paragraph.css'

/** Props for {@link Paragraph}. What is not given is inherited from around it. */
export type ParagraphProps = HTMLAttributes<HTMLElement> & {
  /** Alignment of the lines. */
  align?: TextAlign | undefined
  /** Element to render instead of a `p`. */
  render?: ReactElement | undefined
  /** Size, from the type scale. */
  size?: TextSize | undefined
  /** Color role of the text. */
  tone?: TextTone | undefined
}

/** A block of running text, with the line height that reads well over several lines. */
export const Paragraph = forwardRef<HTMLElement, ParagraphProps>(function Paragraph(
  { align, className, render, size, tone, ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'p',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      className: classNames(
        'm4x-paragraph',
        size && `m4x-size-${size}`,
        tone && `m4x-tone-${tone}`,
        align && `m4x-align-${align}`,
        className,
      ),
    },
  })
})
