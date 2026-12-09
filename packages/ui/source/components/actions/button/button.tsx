import { motion, useReducedMotion } from 'motion/react'
import {
  type ElementType,
  forwardRef,
  isValidElement,
  type MouseEvent,
  type ReactElement,
} from 'react'

import { springInteractive } from '../../../styles/motion.js'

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
    render,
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

  const classes = ['m4x-button', `m4x-button--${variant}`, `m4x-button--${size}`, className]
    .filter(Boolean)
    .join(' ')

  if (isValidElement(render)) {
    const element = render as ReactElement<{ [key: string]: unknown }>
    const Component = getMotionComponent(element.type as ElementType)
    const elementProps = element.props

    const mergedClassName = [classes, elementProps.className as string | undefined]
      .filter(Boolean)
      .join(' ')

    const handleElementClick = elementProps.onClick as ((event: MouseEvent) => void) | undefined
    const handlePropsClick = (props as { onClick?: (event: MouseEvent) => void }).onClick

    return (
      <Component
        // The icon moves on a press, not as the pointer passes.
        {...props}
        {...elementProps}
        // The rendered element keeps its own ref when the button was given none.
        ref={ref ?? (elementProps.ref as typeof ref)}
        aria-disabled={disabled ? true : (elementProps['aria-disabled'] as boolean | undefined)}
        className={mergedClassName}
        whileHover={motionDisabled ? undefined : whileHover}
        whileTap={motionDisabled ? undefined : whileTap}
        transition={transition ?? springInteractive}
        onClick={(event: MouseEvent) => {
          handleElementClick?.(event)
          handlePropsClick?.(event)
        }}
      >
        <span className="m4x-button__content">{children}</span>
      </Component>
    )
  }

  return (
    <motion.button
      {...props}
      ref={ref}
      type={type}
      disabled={disabled}
      className={classes}
      {...(motionDisabled ? {} : { whileHover, whileTap })}
      transition={transition ?? springInteractive}
    >
      <span className="m4x-button__content">{children}</span>
    </motion.button>
  )
})
