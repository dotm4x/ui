import { useCanvasContext } from './context.js'
import type { InfiniteCanvasApi } from './types.js'

/** The view of the canvas around it, and the ways to change it. */
export function useInfiniteCanvas(): InfiniteCanvasApi {
  const { view, zoomTo, zoomIn, zoomOut, panBy, fit } = useCanvasContext()

  return { view, zoomTo, zoomIn, zoomOut, panBy, fit }
}
