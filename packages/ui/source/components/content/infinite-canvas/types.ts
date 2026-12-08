import type { HTMLAttributes } from 'react'

/** Where the content is: its offset from the top left corner, in pixels, and its scale. */
export interface CanvasView {
  x: number
  y: number
  zoom: number
}

/** Props of `InfiniteCanvas`. */
export type InfiniteCanvasProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> & {
  /** The view, when the application holds it. */
  view?: CanvasView | undefined
  /**
   * The first view. Defaults to the content at its size, in the corner.
   * @default `{ x: 0, y: 0, zoom: 1 }`
   */
  defaultView?: CanvasView | undefined
  /** Called with every new view. */
  onViewChange?: ((view: CanvasView) => void) | undefined
  /**
   * Smallest scale. Defaults to `0.1`.
   * @default `0.1`
   */
  minZoom?: number | undefined
  /**
   * Largest scale. Defaults to `4`.
   * @default `4`
   */
  maxZoom?: number | undefined
  /**
   * Starts with the whole width of the content on screen.
   * @default `false`
   */
  fitOnMount?: boolean | undefined
}

/** Props of `InfiniteCanvas.Background`. */
export type InfiniteCanvasBackgroundProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Pattern behind the content. Defaults to `dots`.
   * @default `'dots'`
   */
  variant?: 'dots' | 'grid' | undefined
  /**
   * Distance between marks at 100%, in pixels. Defaults to `20`.
   * @default `20`
   */
  gap?: number | undefined
}

/** Props of `InfiniteCanvas.Controls`. */
export type InfiniteCanvasControlsProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Corner of the canvas. Defaults to `bottom-right`.
   * @default `'bottom-right'`
   */
  position?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | undefined
}

/** What `useInfiniteCanvas` offers, to build controls of your own. */
export interface InfiniteCanvasApi {
  view: CanvasView
  /** Scales around the middle of the canvas. */
  zoomTo: (zoom: number) => void
  zoomIn: () => void
  zoomOut: () => void
  panBy: (x: number, y: number) => void
  /** Shows the whole width of the content, centered, never larger than its size. */
  fit: () => void
}
