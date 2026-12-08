import { type RefObject, useEffect, useState } from 'react'

import { useOnScreen } from '../primitives/backdrop/use-frames.js'

/** Whether the element has been on screen. An effect further down a page waits to be seen. */
export function useSeen(ref: RefObject<Element | null>): boolean {
  const onScreen = useOnScreen(ref)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (onScreen) {
      setSeen(true)
    }
  }, [onScreen])

  return seen
}
