import { createContext, type RefObject, useContext } from 'react'

import type { TInfiniteCanvasApi } from './types.js'

export interface TInfiniteCanvasContext extends TInfiniteCanvasApi {
  content: RefObject<HTMLDivElement | null>
}

export const infiniteCanvasContext = createContext<TInfiniteCanvasContext | null>(null)

export function useCanvasContext(): TInfiniteCanvasContext {
  const context = useContext(infiniteCanvasContext)

  if (!context) {
    throw new Error('InfiniteCanvas parts must be inside InfiniteCanvas.Root')
  }

  return context
}
