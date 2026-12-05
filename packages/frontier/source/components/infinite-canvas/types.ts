import type { HTMLAttributes } from 'react'

/** Where the content is: its offset from the top left corner, in pixels, and its scale. */
export interface TCanvasView {
  x: number
  y: number
  zoom: number
}

/** Props of `InfiniteCanvas`. */
export type TInfiniteCanvasProps = Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> & {
  /** The view, when the application holds it. */
  view?: TCanvasView | undefined
  /**
   * The first view. Defaults to the content at its size, in the corner.
   * @default `{ x: 0, y: 0, zoom: 1 }`
   */
  defaultView?: TCanvasView | undefined
  /** Called with every new view. */
  onViewChange?: ((view: TCanvasView) => void) | undefined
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
export type TInfiniteCanvasBackgroundProps = HTMLAttributes<HTMLDivElement> & {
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
export type TInfiniteCanvasControlsProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Corner of the canvas. Defaults to `bottom-right`.
   * @default `'bottom-right'`
   */
  position?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | undefined
}

/** What `useInfiniteCanvas` offers, to build controls of your own. */
export interface TInfiniteCanvasApi {
  view: TCanvasView
  /** Scales around the middle of the canvas. */
  zoomTo: (zoom: number) => void
  zoomIn: () => void
  zoomOut: () => void
  panBy: (x: number, y: number) => void
  /** Shows the whole width of the content, centered, never larger than its size. */
  fit: () => void
}
