import { forwardRef, type HTMLAttributes } from 'react'

import { Icon, LoaderCircle } from '../../icons/index.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './spinner.css'

/** Available loading indicator sizes. */
export type SpinnerSize = 'small' | 'medium' | 'large'

/** Props for {@link Spinner}, in addition to native `span` attributes. */
export type SpinnerProps = HTMLAttributes<HTMLSpanElement> & {
  /** Additional CSS class for the status element. */
  className?: string | undefined
  /**
   * Accessible status name. Defaults to `Loading`; `aria-label` takes precedence.
   * @default The word for `'Loading'` in the language
   */
  label?: string | undefined
  /**
   * Indicator size. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: SpinnerSize | undefined
}

/** Renders a decorative loading icon inside an accessible status element. */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { className, label: labelProp, size = 'medium', 'aria-label': ariaLabel, ...props },
  ref,
) {
  const text = useMessages(messages)
  const label = labelProp ?? text.loading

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
