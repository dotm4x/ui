import { type AnchorHTMLAttributes, forwardRef } from 'react'

import { ArrowRight } from '../../icons/index.js'

import './link.css'
import '../../internal/styles/mirrored.css'

/** Props for {@link Link}. Accepts all native anchor attributes. */
export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /**
   * Shows a trailing arrow after the label. Defaults to `false`.
   * @default `false`
   */
  arrow?: boolean | undefined
}

/**
 * Renders a native anchor with an animated underline and optional arrow. It
 * performs no routing; pass `href` and any other anchor attributes directly.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { arrow = false, className, children, ...props },
  ref,
) {
  const classes = ['frontier-link', className].filter(Boolean).join(' ')

  return (
    <a {...props} ref={ref} className={classes}>
      <span className="frontier-link__text">{children}</span>
      {arrow ? (
        <ArrowRight
          className="frontier-mirrored frontier-link__arrow"
          aria-hidden="true"
          focusable="false"
          size={16}
        />
      ) : null}
    </a>
  )
})
