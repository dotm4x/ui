import { forwardRef, type HTMLAttributes } from 'react'

import { Icon, LoaderCircle } from '../../icons/index.js'

import './spinner.css'

/** Available loading indicator sizes. */
export type TSpinnerSize = 'small' | 'medium' | 'large'

/** Props for {@link Spinner}, in addition to native `span` attributes. */
export type TSpinnerProps = HTMLAttributes<HTMLSpanElement> & {
  /** Additional CSS class for the status element. */
  className?: string | undefined
  /**
   * Accessible status name. Defaults to `Loading`; `aria-label` takes precedence.
   * @default `'Loading'`
   */
  label?: string | undefined
  /**
   * Indicator size. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: TSpinnerSize | undefined
}

/** Renders a decorative loading icon inside an accessible status element. */
export const Spinner = forwardRef<HTMLSpanElement, TSpinnerProps>(function Spinner(
  { className, label = 'Loading', size = 'medium', 'aria-label': ariaLabel, ...props },
  ref,
) {
  const classes = ['frontier-spinner', `frontier-spinner--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <span ref={ref} {...props} className={classes} role="status" aria-label={ariaLabel ?? label}>
      {/* The shapes alone: the spinner turns them itself, whatever holds it. */}
      <Icon className="frontier-spinner__icon" iconNode={LoaderCircle.iconNode} />
    </span>
  )
})
