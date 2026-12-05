import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import { ResizableHandle, ResizablePanel, ResizableRoot } from './parts/sections.js'
import type { ResizableRootProps } from './types.js'

import './resizable.css'

export type {
  ResizableHandleProps,
  ResizableLayout,
  ResizableOrientation,
  ResizablePanelProps,
  ResizableRootProps,
  ResizableSize,
} from './types.js'

export interface ResizableComponent extends ForwardRefExoticComponent<
  ResizableRootProps & RefAttributes<HTMLDivElement>
> {
  /** A region whose size changes when a neighboring handle moves. */
  Panel: typeof ResizablePanel
  /** The separator between two panels that people drag or move with the keyboard. */
  Handle: typeof ResizableHandle
}

/**
 * Panels that people resize by dragging the handle between them or by using the arrow keys.
 * Compose it with `Resizable`, `Resizable.Panel`, and `Resizable.Handle`.
 */
export const Resizable: ResizableComponent = Object.assign(ResizableRoot, {
  Panel: ResizablePanel,
  Handle: ResizableHandle,
})
