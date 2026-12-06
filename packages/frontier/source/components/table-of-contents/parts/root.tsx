import { LayoutGroup, useReducedMotion } from 'motion/react'
import { forwardRef, useCallback, useEffect, useId, useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'

import { useMessages } from '../../../internal/i18n/messages.js'
import { AnimatedHighlight } from '../../../internal/primitives/animated-highlight/animated-highlight.js'
import { tableOfContentsContext, type TableOfContentsContextValue } from '../context.js'
import { getFragmentId } from '../helpers/fragment.js'
import { useReach } from '../helpers/use-reach.js'
import { messages } from '../messages.js'
import type { TableOfContentsRootProps } from '../types.js'

/** How far down the screen a section counts as reached. */
const readingLine = 0.25
/** How long a clicked entry stays marked while the page travels to it, in milliseconds. */
const clickHold = 1200

export const TableOfContentsRoot = forwardRef<HTMLElement, TableOfContentsRootProps>(
  function TableOfContentsRoot(
    {
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      children,
      className,
      side = 'left',
      ...props
    },
    ref,
  ) {
    const text = useMessages(messages)

    const rootRef = useRef<HTMLElement | null>(null)
    const lastClickRef = useRef<{ id: string; time: number } | null>(null)
    const [activeId, setActiveId] = useState<string | null>(null)
    const prefersReducedMotion = useReducedMotion() ?? false
    const indicatorId = useId()
    const reach = useReach(rootRef, activeId)
    const setRootRef = useCallback(
      (node: HTMLElement | null) => {
        rootRef.current = node
        if (typeof ref === 'function') {
          ref(node)
        } else if (ref) {
          ref.current = node
        }
      },
      [ref],
    )

    // Read from the positions on every scroll: an observer of a band of the screen misses the
    // sections that a fast scroll carries past it between two frames.
    useEffect(() => {
      const measure = (): void => {
        if (lastClickRef.current && Date.now() - lastClickRef.current.time < clickHold) {
          return
        }

        const targets = Array.from(
          rootRef.current?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [],
        ).flatMap((link) => {
          const id = getFragmentId(link.getAttribute('href') ?? '')
          const target = id ? document.getElementById(id) : null

          return id && target ? [{ id, top: target.getBoundingClientRect().top }] : []
        })
        const atBottom =
          window.scrollY > 0 &&
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8
        // The last section to have gone up past the reading line, or else the first.
        const passed = targets
          .filter(({ top }) => top <= window.innerHeight * readingLine)
          .sort((first, second) => second.top - first.top)[0]
        const active = atBottom ? targets.at(-1) : (passed ?? targets[0])

        if (active) {
          setActiveId(active.id)
        }
      }

      measure()
      // Captured, so the scroll of a container around the sections counts as well.
      window.addEventListener('scroll', measure, { capture: true, passive: true })
      window.addEventListener('resize', measure)

      return () => {
        window.removeEventListener('scroll', measure, { capture: true })
        window.removeEventListener('resize', measure)
      }
    }, [children])

    const handleLinkClick = useCallback(
      (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          (event.currentTarget.target !== '' &&
            event.currentTarget.target.toLowerCase() !== '_self') ||
          event.currentTarget.hasAttribute('download')
        ) {
          return
        }

        const id = getFragmentId(href)
        const target = id ? document.getElementById(id) : null
        if (!target) {
          return
        }

        event.preventDefault()
        if (id) {
          lastClickRef.current = { id, time: Date.now() }
        }

        setActiveId(id)
        if (window.location.hash !== href) {
          window.history.pushState(null, '', href)
        }

        const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth'
        const top = target.getBoundingClientRect().top + window.scrollY
        window.scrollTo({ top, behavior })
      },
      [prefersReducedMotion],
    )

    const context: TableOfContentsContextValue = {
      activeId,
      handleLinkClick,
      prefersReducedMotion,
      reach,
      side,
    }

    return (
      <tableOfContentsContext.Provider value={context}>
        <LayoutGroup id={indicatorId}>
          <nav
            {...props}
            ref={setRootRef}
            aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : text.onThisPage)}
            aria-labelledby={ariaLabelledBy}
            className={[
              'frontier-table-of-contents',
              side === 'right' ? 'frontier-table-of-contents--right' : null,
              className,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <AnimatedHighlight
              className="frontier-table-of-contents__highlight"
              followTargetShape
            />
            {children}
          </nav>
        </LayoutGroup>
      </tableOfContentsContext.Provider>
    )
  },
)
