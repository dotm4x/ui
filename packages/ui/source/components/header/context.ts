import { createContext, type RefObject, useContext } from 'react'

import type { HeaderMode } from './types.js'

export interface HeaderContext {
  mode: HeaderMode
  expanded: boolean
  headerRef: RefObject<HTMLElement | null>
  setExpanded: (expanded: boolean) => void
}

export const headerContext = createContext<HeaderContext | null>(null)

export function useHeaderContext(): HeaderContext | null {
  return useContext(headerContext)
}
