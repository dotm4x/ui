import { createContext, type RefObject, useContext } from 'react'

import type { Size, Zoom } from './helpers/zoom.js'

/** What the trigger knows about its image, to show it larger. */
export interface ImageZoomSource {
  readonly alt: string
  readonly height: number
  readonly src: string
  readonly width: number
}

export interface ImageZoomContextValue {
  readonly imageRef: RefObject<HTMLImageElement | null>
  readonly maxZoom: number
  /** Whether the enlarged image is on the screen, which is until it has flown back. */
  readonly mounted: boolean
  readonly open: boolean
  readonly pan: (deltaX: number, deltaY: number, size: Size) => void
  readonly requestOpenChange: (open: boolean) => void
  readonly setMounted: (mounted: boolean) => void
  /** Which way another trigger is from one, in the order of the page: `1` if it comes after, `-1` if before. */
  readonly getDirection: (from: string | undefined, to: string | undefined) => 1 | -1
  readonly getTrigger: () => HTMLButtonElement | null
  readonly registerTrigger: (key: string, node: HTMLButtonElement | null) => void
  readonly setSource: (key: string, source: ImageZoomSource) => void
  readonly setValue: (value: string | undefined) => void
  readonly source: ImageZoomSource | null
  /** Which trigger the image is shown for, when there are several. */
  readonly value: string | undefined
  readonly zoom: Zoom
  readonly zoomAt: (scale: number, cursor: { x: number; y: number }, size: Size) => void
  readonly zoomBy: (factor: number, size: Size) => void
}

export const imageZoomContext = createContext<ImageZoomContextValue | null>(null)

export function useImageZoomContext(componentName: string): ImageZoomContextValue {
  const context = useContext(imageZoomContext)

  if (!context) {
    throw new Error(`${componentName} must be used within ImageZoom.`)
  }

  return context
}
