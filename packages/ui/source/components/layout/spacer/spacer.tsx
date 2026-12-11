import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './spacer.css'

/** Props for {@link Spacer}. */
export type SpacerProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** Element to render instead of a `div`. */
  render?: ReactElement | undefined
}

/** Takes the room that is left in a row or a column, which pushes what follows to the end. */
export const Spacer = forwardRef<HTMLElement, SpacerProps>(function Spacer(
  { className, render, ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: { 'aria-hidden': true, ...props, className: classNames('m4x-spacer', className) },
  })
})
