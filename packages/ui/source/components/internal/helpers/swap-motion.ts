import { durationEnter, easingSpring } from '../../../styles/motion.js'

/** How far content travels as one piece takes the place of another, in pixels. */
export const swapTravel = 12
/** The blur of content on its way in or out, in pixels. */
export const swapBlur = 4

export const swapTransition = { duration: durationEnter, ease: easingSpring }

export const swapShown = { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }

/** Where content waits before arriving, or ends up after leaving. */
export function swapAway(
  offset: number,
  blur: number,
  axis: 'x' | 'y' = 'x',
): { opacity: number; filter: string; x?: number; y?: number } {
  return { opacity: 0, filter: `blur(${String(blur)}px)`, [axis]: offset }
}
