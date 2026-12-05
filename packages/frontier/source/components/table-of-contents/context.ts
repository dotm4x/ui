import { createContext, useContext } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'

import type { Reach } from './helpers/use-reach.js'
import type { TableOfContentsSide } from './types.js'

export interface TableOfContentsContextValue {
  activeId: string | null
  handleLinkClick: (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => void
  prefersReducedMotion: boolean
  reach: Reach | undefined
  side: TableOfContentsSide
}

export const tableOfContentsContext = createContext<TableOfContentsContextValue | null>(null)

export function useTableOfContentsContext(): TableOfContentsContextValue {
  const context = useContext(tableOfContentsContext)
  if (!context) {
    throw new Error('TableOfContents.Item must be rendered inside TableOfContents.')
  }

  return context
}
