import { motion } from 'motion/react'
import { forwardRef, useState } from 'react'

import { durationBase, easingStandard, springLayout } from '../../../../styles/motion.js'
import { Heading } from '../../../text/heading/index.js'
import { useTableOfContentsContext } from '../context.js'
import { getFragmentId } from '../helpers/fragment.js'
import type {
  TableOfContentsHeaderProps,
  TableOfContentsItemProps,
  TableOfContentsListProps,
} from '../types.js'

export const TableOfContentsHeader = forwardRef<HTMLHeadingElement, TableOfContentsHeaderProps>(
  function TableOfContentsHeader({ className, ...props }, ref) {
    return (
      <Heading
        {...props}
        ref={ref}
        className={['m4x-table-of-contents__header', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const TableOfContentsList = forwardRef<HTMLUListElement, TableOfContentsListProps>(
  function TableOfContentsList({ className, ...props }, ref) {
    return (
      <ul
        {...props}
        ref={ref}
        className={['m4x-table-of-contents__list', className].filter(Boolean).join(' ')}
      />
    )
  },
)

export const TableOfContentsItem = forwardRef<HTMLAnchorElement, TableOfContentsItemProps>(
  function TableOfContentsItem({ children, className, href, label, onClick, ...props }, ref) {
    const { activeId, handleLinkClick, prefersReducedMotion, reach, side } =
      useTableOfContentsContext()
    const [hovered, setHovered] = useState(false)
    const id = getFragmentId(href)
    const activeState = id !== null && activeId === id
    // Also under the indicator, while the page is between the current section and this one.
    const covered = id !== null && reach?.id === id
    const activeOffset = side === 'right' ? -2 : 2

    return (
      <li className="m4x-table-of-contents__item">
        <a
          {...props}
          ref={ref}
          href={href}
          aria-current={activeState ? 'location' : undefined}
          data-active={activeState ? '' : undefined}
          data-covered={covered ? '' : undefined}
          data-highlighted={hovered ? '' : undefined}
          className={['m4x-table-of-contents__link', className].filter(Boolean).join(' ')}
          onMouseEnter={() => {
            setHovered(true)
          }}
          onMouseLeave={() => {
            setHovered(false)
          }}
          // The keyboard is shown by the highlight too, so the link draws no ring of its own.
          onFocus={(event) => {
            props.onFocus?.(event)
            setHovered(event.currentTarget.matches(':focus-visible'))
          }}
          onBlur={(event) => {
            props.onBlur?.(event)
            setHovered(false)
          }}
          onClick={(event) => {
            onClick?.(event)
            handleLinkClick(event, href)
          }}
        >
          {activeState && (
            <motion.span
              aria-hidden="true"
              className="m4x-table-of-contents__indicator"
              layoutId="active-indicator"
              initial={false}
              // Past the end of this link, down over the next one.
              style={{ marginBlockEnd: reach ? -reach.length : 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : springLayout}
            />
          )}
          <motion.span
            className="m4x-table-of-contents__label"
            animate={{ x: activeState ? activeOffset : 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: durationBase, ease: easingStandard }
            }
          >
            {label}
          </motion.span>
        </a>
        {children}
      </li>
    )
  },
)
