import { type RefObject, useEffect, useState } from 'react'

import { getFragmentId } from './fragment.js'

/** The next section the indicator also covers, and how far down it reaches to do it, in pixels. */
export interface TReach {
  id: string
  length: number
}

/** Until the next section is this far up the screen, only the current one is marked. */
const near = 0.6

/**
 * While the page is between the current section and its neighbor, with the next one already
 * coming up the screen, gives the neighbor so the indicator can cover both.
 */
export function useReach(
  root: RefObject<HTMLElement | null>,
  activeId: string | null,
): TReach | undefined {
  const [reach, setReach] = useState<TReach>()

  useEffect(() => {
    const idOf = (link: Element | undefined): string | null =>
      getFragmentId(link?.getAttribute('href') ?? '')

    const measure = (): void => {
      const links = Array.from(root.current?.querySelectorAll('a[href^="#"]') ?? [])
      const index = links.findIndex((link) => idOf(link) === activeId)
      const current = links[index]
      const next = links[index + 1]
      const id = idOf(next)
      const top = id ? document.getElementById(id)?.getBoundingClientRect().top : undefined

      if (!current || !next || !id || top === undefined || top <= 0) {
        setReach(undefined)
        return
      }

      const box = next.getBoundingClientRect()
      const length = box.bottom - current.getBoundingClientRect().bottom

      setReach(top < window.innerHeight * near && length > 0 ? { id, length } : undefined)
    }

    measure()
    // Captured, so the scroll of a container around the sections counts as well.
    window.addEventListener('scroll', measure, { capture: true, passive: true })
    window.addEventListener('resize', measure)

    return () => {
      window.removeEventListener('scroll', measure, { capture: true })
      window.removeEventListener('resize', measure)
    }
  }, [root, activeId])

  return reach
}
