import type { HTMLMotionProps } from 'motion/react'
import type { ReactElement, ReactNode } from 'react'

/** Visual appearance of the button. */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'

/** Available button sizes, including icon-only sizes. */
export type ButtonSize = 'small' | 'medium' | 'large' | 'icon' | 'icon-small' | 'icon-large'

/** Props for {@link Button}, including Motion props. */
export type ButtonProps = Omit<HTMLMotionProps<'button'>, 'disabled' | 'children'> & {
  /** Button content. Icon-only buttons need an accessible name. */
  children?: ReactNode | undefined
  /**
   * Visual appearance. Defaults to `primary`.
   * @default `'primary'`
   */
  variant?: ButtonVariant | undefined
  /**
   * Button size. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: ButtonSize | undefined
  /**
   * Disables the button and its interaction animations. Defaults to `false`.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Element to render with the button's styles and interactions instead of a `button`, such as a
   * link. The button's children become its content; the element's own children are ignored.
   */
  render?: ReactElement | undefined
}
