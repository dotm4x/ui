import { type RefObject, useEffect, useRef } from 'react'

/**
 * Keeps the selected option of a column in its middle: when the popup opens, and when the time is
 * changed from outside the column, such as by a shortcut.
 */
export function useRevealSelection(): RefObject<HTMLDivElement | null> {
  const list = useRef<HTMLDivElement | null>(null)
  const shown = useRef<Element | null>(null)

  useEffect(() => {
    // The popup is measured once it is on screen.
    const frame = requestAnimationFrame(() => {
      const checked = list.current?.querySelector('input:checked')?.closest('label')

      if (list.current && checked && checked !== shown.current) {
        shown.current = checked
        list.current.scrollTop =
          checked.offsetTop - (list.current.clientHeight - checked.offsetHeight) / 2
      }
    })

    return () => {
      cancelAnimationFrame(frame)
    }
  })

  return list
}
