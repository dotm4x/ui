import { type RefObject, useCallback, useRef } from 'react'

const smooth = 'theme-editor__stage--smooth'

/**
 * Returns a function to call before a change: it turns transitions on for a moment, so they never
 * fight the components' own motion or slow a color drag. Adding the class in an effect is too late,
 * as the children's layout effects already make the browser compute the new styles.
 */
export function useSmoothChange(stage: RefObject<HTMLElement | null>): () => void {
  const done = useRef<ReturnType<typeof setTimeout>>(undefined)

  return useCallback(() => {
    const element = stage.current
    element?.classList.add(smooth)
    clearTimeout(done.current)
    done.current = setTimeout(() => {
      element?.classList.remove(smooth)
    }, 300)
  }, [stage])
}
