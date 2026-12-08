import { InfiniteCanvasBackground, InfiniteCanvasContent, InfiniteCanvasControls } from './parts.js'
import { InfiniteCanvasRoot } from './root.js'

import './infinite-canvas.css'

type InfiniteCanvasRootComponent = typeof InfiniteCanvasRoot

export interface InfiniteCanvasComponent extends InfiniteCanvasRootComponent {
  /** What is moved and scaled. */
  Content: typeof InfiniteCanvasContent
  /** Dots or a grid that follow the view. */
  Background: typeof InfiniteCanvasBackground
  /** Zoom out, percentage, zoom in, and fit; add your own buttons as children. */
  Controls: typeof InfiniteCanvasControls
}

/** A surface with no edges, to pan and zoom what is on it. */
export const InfiniteCanvas: InfiniteCanvasComponent = Object.assign(InfiniteCanvasRoot, {
  Content: InfiniteCanvasContent,
  Background: InfiniteCanvasBackground,
  Controls: InfiniteCanvasControls,
})
