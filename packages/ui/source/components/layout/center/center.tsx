import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './center.css'

/** Props for {@link Center}. */
export type CenterProps = HTMLAttributes<HTMLElement> & {
  /** Element to render instead of a `div`. */
  render?: ReactElement | undefined
}

/** Puts its children in the middle, across and along. Give it a height to centre them in. */
export const Center = forwardRef<HTMLElement, CenterProps>(function Center(
  { className, render, ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: { ...props, className: classNames('m4x-center', className) },
  })
})
