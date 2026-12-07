import { useCanvasContext } from './context.js'
import type { TInfiniteCanvasApi } from './types.js'

/** The view of the canvas around it, and the ways to change it. */
export function useInfiniteCanvas(): TInfiniteCanvasApi {
  const { view, zoomTo, zoomIn, zoomOut, panBy, fit } = useCanvasContext()

  return { view, zoomTo, zoomIn, zoomOut, panBy, fit }
}
