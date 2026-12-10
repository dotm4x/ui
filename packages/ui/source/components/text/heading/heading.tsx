import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import type { TextAlign, TextTone } from '../../internal/helpers/typography.js'

import '../../internal/styles/typography.css'
import './heading.css'

/** Level of a heading in the outline of the page. */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

/** Size of a heading. `display` is for the opening of a page. */
export type HeadingSize = 'display' | 'extra-large' | 'extra-small' | 'large' | 'medium' | 'small'

/** Props for {@link Heading}. */
export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Alignment of the lines. */
  align?: TextAlign | undefined
  /**
   * Which `h` element it renders.
   * @default `2`
   */
  level?: HeadingLevel | undefined
  /** Element to render instead of the `h` element of the level. */
  render?: ReactElement | undefined
  /** Visual size, apart from the level. Follows the level when it is not given. */
  size?: HeadingSize | undefined
  /** Color role of the text. */
  tone?: TextTone | undefined
}

const sizes: { [level in HeadingLevel]: HeadingSize } = {
  1: 'extra-large',
  2: 'large',
  3: 'medium',
  4: 'small',
  5: 'extra-small',
  6: 'extra-small',
}

/** A title: the level says its place in the page, the size how large it reads. */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { align, className, level = 2, render, size, tone, ...props },
  ref,
) {
  return useRender({
    defaultTagName: `h${String(level) as `${HeadingLevel}`}`,
    ref,
    ...(render && { render }),
    props: {
      ...props,
      className: classNames(
        'm4x-heading',
        `m4x-heading--${size ?? sizes[level]}`,
        tone && `m4x-tone-${tone}`,
        align && `m4x-align-${align}`,
        className,
      ),
    },
  })
})
