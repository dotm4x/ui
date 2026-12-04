import { InfiniteCanvasBackground, InfiniteCanvasContent, InfiniteCanvasControls } from './parts.js'
import { InfiniteCanvasRoot } from './root.js'

import './infinite-canvas.css'

export interface TInfiniteCanvasComponent {
  /** The surface: it holds the view and listens to the pointer, the wheel, and the keys. */
  Root: typeof InfiniteCanvasRoot
  /** What is moved and scaled. */
  Content: typeof InfiniteCanvasContent
  /** Dots or a grid that follow the view. */
  Background: typeof InfiniteCanvasBackground
  /** Zoom out, percentage, zoom in, and fit; add your own buttons as children. */
  Controls: typeof InfiniteCanvasControls
}

/** A surface with no edges, to pan and zoom what is on it. */
export const InfiniteCanvas: TInfiniteCanvasComponent = {
  Root: InfiniteCanvasRoot,
  Content: InfiniteCanvasContent,
  Background: InfiniteCanvasBackground,
  Controls: InfiniteCanvasControls,
}
