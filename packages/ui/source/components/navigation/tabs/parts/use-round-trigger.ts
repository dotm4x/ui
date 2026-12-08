import { type ReactNode, type RefObject, useLayoutEffect, useRef, useState } from 'react'

/** How much wider than tall a label can be and still count as square. */
const squareRatio = 1.35

/** Counts the characters as people see them, so an emoji made of several code points is one. */
function countCharacters(text: string): number {
  return [...new Intl.Segmenter().segment(text)].length
}

/**
 * Tells whether a tab holds only one square thing, such as an icon or an emoji, from the size of
 * what it shows. Longer text never counts, however narrow the list squeezes it.
 */
export function useRoundTrigger(children: ReactNode): {
  labelRef: RefObject<HTMLSpanElement | null>
  round: boolean
} {
  const labelRef = useRef<HTMLSpanElement>(null)
  const [round, setRound] = useState(false)

  useLayoutEffect(() => {
    const label = labelRef.current

    if (label === null) {
      return undefined
    }

    const measure = (): void => {
      const { offsetHeight, offsetWidth, textContent } = label
      setRound(
        offsetWidth > 0 &&
          offsetWidth <= offsetHeight * squareRatio &&
          countCharacters(textContent.trim()) <= 1,
      )
    }

    measure()
    // An icon or a font that arrives later changes the size.
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(label)

    return () => {
      observer?.disconnect()
    }
  }, [children])

  return { labelRef, round }
}
