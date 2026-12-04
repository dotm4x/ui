import { useSyncExternalStore } from 'react'

// Where the header turns compact.
const query = '(width <= 48rem)'

/** Whether the window is as narrow as a phone. The server draws the wide page. */
export function useNarrow(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', onChange)

      return () => {
        media.removeEventListener('change', onChange)
      }
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}
