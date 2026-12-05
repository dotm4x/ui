import { createContext, useContext } from 'react'

import type { TreeNode } from './types.js'

export interface TreeContextValue {
  compact: boolean
  expanded: Set<string>
  focusId: string | null
  setFocusId: (id: string) => void
  setExpanded: (id: string, open: boolean) => void
  activeId?: string | undefined
  /** The active node while it can be seen, so the current indicator has a row to follow. */
  currentId?: string | undefined
  onNavigate?: ((node: TreeNode) => void) | undefined
  onCompactBranchClick?: (() => void) | undefined
  onAction?: ((node: TreeNode) => void) | undefined
  tabbableId?: string | undefined
}

export const treeContext = createContext<TreeContextValue | null>(null)

/** Internal: a surrounding component can own the highlight surface. */
export const treeHighlightContext = createContext(true)

export function useTreeContext(component: string): TreeContextValue {
  const context = useContext(treeContext)

  if (!context) {
    throw new Error(`Tree: ${component} must be used within <Tree>.`)
  }

  return context
}
