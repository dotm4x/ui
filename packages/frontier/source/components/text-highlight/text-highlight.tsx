import { type CSSProperties, forwardRef, useRef } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useSeen } from '../../internal/helpers/use-seen.js'

import type { TextHighlightProps } from './types.js'

import './text-highlight.css'

export type { TextHighlightProps } from './types.js'

/** A marker that paints behind the text as it comes into view. */
export const TextHighlight = forwardRef<HTMLSpanElement, TextHighlightProps>(function TextHighlight(
  { color, className, style, ...props },
  ref,
) {
  const node = useRef<HTMLSpanElement>(null)
  const seen = useSeen(node)

  return (
    <span
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-text-highlight', className)}
      data-seen={seen ? '' : undefined}
      style={{ '--_mark': color, ...style } as CSSProperties}
    />
  )
})
