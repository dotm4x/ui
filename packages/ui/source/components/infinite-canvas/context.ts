import { createContext, type RefObject, useContext } from 'react'

import type { InfiniteCanvasApi } from './types.js'

export interface InfiniteCanvasContext extends InfiniteCanvasApi {
  content: RefObject<HTMLDivElement | null>
}

export const infiniteCanvasContext = createContext<InfiniteCanvasContext | null>(null)

export function useCanvasContext(): InfiniteCanvasContext {
  const context = useContext(infiniteCanvasContext)

  if (!context) {
    throw new Error('InfiniteCanvas parts must be inside InfiniteCanvas')
  }

  return context
}
