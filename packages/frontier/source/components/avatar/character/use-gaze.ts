import { type MotionValue, useSpring, useTransform } from 'motion/react'
import { type RefObject, useEffect } from 'react'

/** What the eyes follow: the pointer anywhere, the pointer once near, or an element. */
export type TLookAt = 'pointer' | 'hover' | RefObject<Element | null>

/** How far the eyes travel, in the units of the 100 by 100 canvas. */
const travel = 5

interface TPoint {
  x: number
  y: number
}
type TListener = (pointer: TPoint | undefined) => void

const listeners = new Set<TListener>()
let last: TPoint | undefined

// One listener for every character on the page, however many there are.
const tell = (event: Event): void => {
  if ('clientX' in event) {
    const { clientX, clientY } = event as PointerEvent
    last = { x: clientX, y: clientY }
  }

  listeners.forEach((listener) => {
    listener(last)
  })
}

function subscribe(listener: TListener): () => void {
  if (listeners.size === 0) {
    window.addEventListener('pointermove', tell, { passive: true })
    window.addEventListener('scroll', tell, { capture: true, passive: true })
  }

  listeners.add(listener)

  return () => {
    listeners.delete(listener)

    if (listeners.size === 0) {
      window.removeEventListener('pointermove', tell)
      window.removeEventListener('scroll', tell, { capture: true })
    }
  }
}

/** Moves the eyes toward what they look at, with motion values, so React does not render again. */
export function useGaze(
  character: RefObject<SVGSVGElement | null>,
  lookAt: TLookAt | undefined,
  still: boolean,
): { x: MotionValue<number>; y: MotionValue<number>; squeeze: MotionValue<number> } {
  const x = useSpring(0, { stiffness: 260, damping: 26 })
  const y = useSpring(0, { stiffness: 260, damping: 26 })
  // Eyes turned far to a side close up a little, as on a head that turns.
  const squeeze = useTransform(x, [-travel, 0, travel], [0.9, 1, 0.9])

  useEffect(() => {
    const followsPointer = lookAt === 'pointer' || lookAt === 'hover'

    // A finger is not a pointer to watch: it covers what it points at.
    if (
      lookAt === undefined ||
      still ||
      (followsPointer && !window.matchMedia('(hover: hover) and (pointer: fine)').matches)
    ) {
      x.set(0)
      y.set(0)

      return undefined
    }

    const look: TListener = (pointer) => {
      const box = character.current?.getBoundingClientRect()

      if (!box || box.bottom < 0 || box.top > window.innerHeight) {
        return
      }

      const seen = followsPointer ? undefined : lookAt.current?.getBoundingClientRect()
      let target = followsPointer ? pointer : undefined

      if (seen) {
        target = { x: seen.left + seen.width / 2, y: seen.top + seen.height / 2 }
      }

      const dx = (target?.x ?? 0) - (box.left + box.width / 2)
      const dy = (target?.y ?? 0) - (box.top + box.height / 2)
      const distance = Math.hypot(dx, dy)
      const near = lookAt !== 'hover' || distance < box.width * 1.5
      const reach =
        target && near && distance > 0
          ? (Math.min(1, distance / (box.width * 2)) * travel) / distance
          : 0

      x.set(dx * reach)
      y.set(dy * reach)
    }

    look(last)

    return subscribe(look)
  }, [character, lookAt, still, x, y])

  return { x, y, squeeze }
}
