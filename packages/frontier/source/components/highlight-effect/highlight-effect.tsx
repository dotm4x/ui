import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { AnimatedHighlight } from '../../internal/primitives/animated-highlight/animated-highlight.js'

import type { HighlightEffectProps } from './types.js'

import './highlight-effect.css'

export type { HighlightEffectProps } from './types.js'

/** The direct child that holds the target is the one marked. */
function mark(container: HTMLElement, target: EventTarget | null): void {
  for (const child of Array.from(container.children)) {
    if (!child.classList.contains('frontier-animated-highlight')) {
      child.toggleAttribute('data-highlighted', target instanceof Node && child.contains(target))
    }
  }
}

/** A surface that glides to whichever child is under the pointer. */
export const HighlightEffect = forwardRef<HTMLDivElement, HighlightEffectProps>(
  function HighlightEffect(
    { children, className, onPointerOver, onPointerLeave, onFocus, onBlur, ...props },
    ref,
  ) {
    return (
      <div
        {...props}
        ref={ref}
        className={classNames('frontier-highlight-effect', className)}
        onPointerOver={(event) => {
          onPointerOver?.(event)
          mark(event.currentTarget, event.target)
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          mark(event.currentTarget, null)
        }}
        onFocus={(event) => {
          onFocus?.(event)
          mark(event.currentTarget, event.target)
        }}
        onBlur={(event) => {
          onBlur?.(event)
          mark(event.currentTarget, event.relatedTarget)
        }}
      >
        <AnimatedHighlight followTargetShape />
        {children}
      </div>
    )
  },
)
