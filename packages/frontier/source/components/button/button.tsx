import { motion, useReducedMotion } from 'motion/react'
import {
  Children,
  type ElementType,
  forwardRef,
  isValidElement,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react'

import { springInteractive } from '../../styles/motion.js'

import { getMotionComponent } from './helpers/motion.js'
import type { ButtonProps } from './types.js'

import './button.css'

export type { ButtonProps, ButtonSize, ButtonVariant } from './types.js'

/**
 * Renders a native button with optional hover and press animations. Respects
 * reduced-motion preferences and defaults `type` to `button`.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'medium',
    disabled = false,
    asChild = false,
    className,
    children,
    whileHover,
    whileTap,
    transition,
    type = 'button',
    ...props
  },
  ref,
) {
  const reduceMotion = useReducedMotion()
  const motionDisabled = disabled || reduceMotion

  const classes = [
    'frontier-button',
    `frontier-button--${variant}`,
    `frontier-button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (asChild && isValidElement(children)) {
    const child = Children.only(children) as ReactElement<{ [key: string]: unknown }>
    const MotionComponent = getMotionComponent(child.type as ElementType)
    const childProps = child.props

    const mergedClassName = [classes, childProps.className as string | undefined]
      .filter(Boolean)
      .join(' ')

    const handleChildClick = childProps.onClick as ((event: MouseEvent) => void) | undefined
    const handlePropsClick = (props as { onClick?: (event: MouseEvent) => void }).onClick

    const motionAndHtmlProps = { ...props }

    const Component = MotionComponent

    return (
      <Component
        // The icon moves on a press, not as the pointer passes.
        data-icon-press=""
        {...motionAndHtmlProps}
        {...childProps}
        // The child keeps its own ref when the button was given none.
        ref={ref ?? (childProps.ref as typeof ref)}
        aria-disabled={disabled ? true : (childProps['aria-disabled'] as boolean | undefined)}
        className={mergedClassName}
        whileHover={motionDisabled ? undefined : whileHover}
        whileTap={motionDisabled ? undefined : whileTap}
        transition={transition ?? springInteractive}
        onClick={(event: MouseEvent) => {
          handleChildClick?.(event)
          handlePropsClick?.(event)
        }}
      >
        <span className="frontier-button__content">{childProps.children as ReactNode}</span>
      </Component>
    )
  }

  return (
    <motion.button
      data-icon-press=""
      {...props}
      ref={ref}
      type={type}
      disabled={disabled}
      className={classes}
      {...(motionDisabled ? {} : { whileHover, whileTap })}
      transition={transition ?? springInteractive}
    >
      <span className="frontier-button__content">{children}</span>
    </motion.button>
  )
})
