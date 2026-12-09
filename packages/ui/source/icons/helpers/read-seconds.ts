import { readDuration } from '../../components/internal/helpers/read-duration.js'

/** A duration token in seconds, as the element sees it, or the fallback without styles. */
export function readSeconds(element: Element, token: string, fallback: number): number {
  const milliseconds = readDuration(getComputedStyle(element).getPropertyValue(token))

  return milliseconds === undefined ? fallback : milliseconds / 1000
}
