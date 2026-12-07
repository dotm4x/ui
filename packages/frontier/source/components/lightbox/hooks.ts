import { createContext, useCallback, useLayoutEffect, useRef, useState } from 'react'

import type { LightboxItem } from './types.js'

/** Adds the picture of a trigger, found at its marker. Returns how to take it out. */
export type RegisterPicture = (marker: Element, item: LightboxItem) => () => void

export const registerContext = createContext<RegisterPicture | null>(null)

const fields = ['id', 'src', 'alt', 'caption', 'thumbnail'] as const

function same(a: readonly LightboxItem[], b: readonly LightboxItem[]): boolean {
  return a.length === b.length && a.every((item, i) => fields.every((f) => item[f] === b[i]?.[f]))
}

/** The pictures of the triggers on the page, in the order they appear in it. */
export function usePictures(): [readonly LightboxItem[], RegisterPicture] {
  const entries = useRef(new Map<Element, LightboxItem>())
  const [items, setItems] = useState<readonly LightboxItem[]>([])

  const sync = useCallback(() => {
    const ordered = [...entries.current]
      .sort(([a], [b]) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      )
      .map(([, item]) => item)
    // Two triggers may open the same picture.
    const next = ordered.filter((item, i) => ordered.findIndex((o) => o.id === item.id) === i)

    setItems((previous) => (same(previous, next) ? previous : next))
  }, [])

  const register = useCallback<RegisterPicture>(
    (marker, item) => {
      entries.current.set(marker, item)
      sync()

      return () => {
        entries.current.delete(marker)
        sync()
      }
    },
    [sync],
  )

  // Triggers that only change places do not register again.
  useLayoutEffect(sync)

  return [items, register]
}
