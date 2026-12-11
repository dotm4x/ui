import { type AnchorHTMLAttributes, forwardRef, type MouseEvent } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'

import { messages } from './messages.js'

import './skip-link.css'

/** Props for {@link SkipLink}. Accepts all native anchor attributes. */
export type SkipLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /**
   * The id of the content to jump to, after a `#`.
   * @default `'#content'`
   */
  href?: `#${string}` | undefined
}

/**
 * A link that shows only while it has the focus, to jump over the navigation to the content. Make
 * it the first thing on the page that takes the focus.
 */
export const SkipLink = forwardRef<HTMLAnchorElement, SkipLinkProps>(function SkipLink(
  { children, className, href = '#content', onClick, ...props },
  ref,
) {
  const text = useMessages(messages)

  // Not every browser moves the focus to the target of a link, so the next Tab would start over.
  function handleClick(event: MouseEvent<HTMLAnchorElement>): void {
    onClick?.(event)

    const target = document.getElementById(href.slice(1))

    if (event.defaultPrevented || !target) {
      return
    }

    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1')
    }

    target.focus({ preventScroll: true })
  }

  return (
    <a
      {...props}
      ref={ref}
      className={classNames('m4x-skip-link', className)}
      href={href}
      onClick={handleClick}
    >
      {children ?? text.skip}
    </a>
  )
})
