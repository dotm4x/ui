import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { forwardRef, type HTMLAttributes, type ReactNode, useState } from 'react'

import { X } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { springLayout } from '../../styles/motion.js'
import { Button } from '../button/index.js'

import { messages } from './messages.js'

import './banner.css'

/** What the message means. `neutral` is a solid bar for announcements. */
export type BannerVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

export type BannerProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Defaults to `neutral`.
   * @default `'neutral'`
   */
  variant?: BannerVariant | undefined
  /** Icon before the message. */
  icon?: ReactNode | undefined
  /** A link or button that acts on the message. */
  actions?: ReactNode | undefined
  /**
   * Adds a button that closes the banner.
   * @default `false`
   */
  dismissible?: boolean | undefined
  /** Whether it shows, in controlled mode. */
  open?: boolean | undefined
  /**
   * Whether it shows at first. Defaults to `true`.
   * @default `true`
   */
  defaultOpen?: boolean | undefined
  /** Called when people close it. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /**
   * Stays at the top while the page scrolls.
   * @default `false`
   */
  sticky?: boolean | undefined
  /**
   * Name of the close button. Defaults to `Dismiss`, translated.
   * @default The word for `'Dismiss'` in the language
   */
  dismissLabel?: string | undefined
}

/**
 * A message across the top of a page, such as maintenance, a trial that ends, or
 * an offer. It is a region named `Announcement` unless given another name. It
 * forwards its ref to the bar.
 */
export const Banner = forwardRef<HTMLDivElement, BannerProps>(function Banner(
  {
    actions,
    children,
    className,
    defaultOpen = true,
    dismissible = false,
    dismissLabel: dismissLabelProp,
    icon,
    onOpenChange,
    open,
    sticky = false,
    variant = 'neutral',
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const dismissLabel = dismissLabelProp ?? text.dismiss

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
  const reduceMotion = useReducedMotion()
  const shown = open ?? uncontrolledOpen

  return (
    <AnimatePresence initial={false}>
      {shown && (
        <motion.div
          className="frontier-banner__collapse"
          data-sticky={sticky || undefined}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={reduceMotion ? { duration: 0 } : springLayout}
        >
          <div
            role="region"
            aria-label={text.announcement}
            {...props}
            ref={ref}
            className={classNames('frontier-banner', className)}
            data-variant={variant}
            data-dismissible={dismissible || undefined}
          >
            {icon && (
              <span className="frontier-banner__icon" aria-hidden>
                {icon}
              </span>
            )}
            <div className="frontier-banner__message">{children}</div>
            {actions && <div className="frontier-banner__actions">{actions}</div>}
            {dismissible && (
              <Button
                data-icon-press={undefined}
                className="frontier-banner__dismiss"
                variant="ghost"
                size="icon-small"
                aria-label={dismissLabel}
                onClick={() => {
                  setUncontrolledOpen(false)
                  onOpenChange?.(false)
                }}
              >
                <X />
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
})
