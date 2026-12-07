import { useReducedMotion } from 'motion/react'
import {
  type ReactElement,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import type { TCssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { Skeleton } from '../skeleton/skeleton.js'
import { Toolbar } from '../toolbar/toolbar.js'

/** One for each category of Emojibase, in its order. */
const icons = ['😀', '👋', '🐶', '🍔', '✈️', '⚽', '💡', '❤️', '🏁']

/** The categories of the list. All of them are there, also the ones whose rows are not drawn. */
function getSections(viewport: HTMLElement): HTMLElement[] {
  return [
    ...viewport.querySelectorAll<HTMLElement>('[frimousse-list-sizer] > [frimousse-category]'),
  ]
}

/** The last category that starts at the top of the view or above it. */
function findCurrent(viewport: HTMLElement): number {
  const sections = getSections(viewport)
  const { clientHeight, scrollHeight, scrollTop } = viewport

  // At the end of the list a short last category never reaches the top.
  if (scrollTop > 0 && scrollTop + clientHeight >= scrollHeight - 1) {
    return Math.max(sections.length - 1, 0)
  }

  // They come in order, so counting those that started gives the last one.
  return Math.max(sections.filter((section) => section.offsetTop <= scrollTop + 1).length - 1, 0)
}

interface TCategoriesProps {
  /** Keeps the tabs still, as while a search mixes the categories. */
  disabled: boolean
  label: string
  viewportRef: RefObject<HTMLDivElement | null>
}

/**
 * A tab for each category of the list. A press scrolls to it, and the mark under the tabs follows
 * the category in view.
 */
export function Categories({ disabled, label, viewportRef }: TCategoriesProps): ReactElement {
  const reduceMotion = useReducedMotion()
  const [names, setNames] = useState<readonly string[]>([])
  const [current, setCurrent] = useState(0)
  // Where a press is scrolling to: the categories passed on the way do not move the mark.
  const target = useRef<number | null>(null)
  const searching = useRef(disabled)

  // Before the list reports its changes, so a search does not rename the tabs.
  useLayoutEffect(() => {
    searching.current = disabled
  }, [disabled])

  useEffect(() => {
    const viewport = viewportRef.current

    if (viewport === null) {
      return undefined
    }

    function read(): void {
      const next = getSections(viewport as HTMLElement).map(
        (section) => section.querySelector('[frimousse-category-header]')?.textContent ?? '',
      )

      // A search leaves only the categories with results, for a while: the tabs stay as they were.
      if (!searching.current && next.length > 0) {
        setNames((previous) => (previous.join('\n') === next.join('\n') ? previous : next))
      }
    }

    function follow(): void {
      const element = viewport as HTMLElement

      if (target.current === null) {
        setCurrent(findCurrent(element))
      } else if (Math.abs(element.scrollTop - target.current) < 2) {
        target.current = null
      }
    }

    // People who scroll by themselves take the mark back.
    function release(): void {
      target.current = null
    }

    read()
    const observer = new MutationObserver(read)
    observer.observe(viewport, { characterData: true, childList: true, subtree: true })
    viewport.addEventListener('scroll', follow, { passive: true })
    viewport.addEventListener('wheel', release, { passive: true })
    viewport.addEventListener('pointerdown', release)

    return () => {
      observer.disconnect()
      viewport.removeEventListener('scroll', follow)
      viewport.removeEventListener('wheel', release)
      viewport.removeEventListener('pointerdown', release)
    }
  }, [viewportRef])

  function jump(index: number): void {
    const viewport = viewportRef.current
    const section = viewport === null ? undefined : getSections(viewport)[index]

    if (viewport === null || section === undefined) {
      return
    }

    const top = Math.max(
      Math.min(section.offsetTop, viewport.scrollHeight - viewport.clientHeight),
      0,
    )
    target.current = Math.abs(viewport.scrollTop - top) < 2 ? null : top
    setCurrent(index)
    viewport.scrollTo({ behavior: reduceMotion ? 'auto' : 'smooth', top })
  }

  if (names.length === 0) {
    return (
      <div aria-hidden="true" className="frontier-emoji-grid__categories-placeholder">
        {icons.map((icon) => (
          <span key={icon} className="frontier-emoji-grid__placeholder">
            <Skeleton
              height="var(--frontier-spacing-5)"
              radius="full"
              width="var(--frontier-spacing-5)"
            />
          </span>
        ))}
      </div>
    )
  }

  const inlineStyle: TCssCustomProperties = {
    '--_emoji-grid-category': String(current),
    '--_emoji-grid-categories': String(names.length),
  }

  return (
    <Toolbar aria-label={label} className="frontier-emoji-grid__categories" style={inlineStyle}>
      <span aria-hidden="true" className="frontier-emoji-grid__mark" />
      {names.map((name, index) => (
        <Toolbar.Button
          key={name}
          aria-current={index === current ? 'true' : undefined}
          aria-label={name}
          className="frontier-emoji-grid__category"
          disabled={disabled}
          render={<button type="button" />}
          title={name}
          onClick={() => {
            jump(index)
          }}
        >
          {icons[index] ?? name.charAt(0)}
        </Toolbar.Button>
      ))}
    </Toolbar>
  )
}
