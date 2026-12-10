import { useRender } from '@base-ui/react/use-render'
import { forwardRef, type HTMLAttributes, type ReactElement } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import './container.css'

/** Widest a container gets. */
export type ContainerSize = 'extra-large' | 'full' | 'large' | 'medium' | 'small'

/** Props for {@link Container}. */
export type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** Element to render instead of a `div`, such as a `main`. */
  render?: ReactElement | undefined
  /**
   * Widest it gets: 40, 48, 64, or 90rem, or the whole width.
   * @default `'large'`
   */
  size?: ContainerSize | undefined
}

/** Centers its content, with a limit on its width and room at its sides. */
export const Container = forwardRef<HTMLElement, ContainerProps>(function Container(
  { className, render, size = 'large', ...props },
  ref,
) {
  return useRender({
    defaultTagName: 'div',
    ref,
    ...(render && { render }),
    props: {
      ...props,
      className: classNames('m4x-container', `m4x-container--${size}`, className),
    },
  })
})
