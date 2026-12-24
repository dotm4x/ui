import { createContext, type PointerEvent, useContext } from 'react'

import type { TreeDropPosition, TreeNode } from './types.js'

export interface TreeSelectionModifiers {
  ctrlKey?: boolean | undefined
  metaKey?: boolean | undefined
  shiftKey?: boolean | undefined
}

export interface TreeDragState {
  activeId: string
  overId?: string | undefined
  position?: TreeDropPosition | undefined
  mode?: 'pointer' | 'keyboard' | undefined
}

export interface TreeContextValue {
  addedIds: ReadonlySet<string>
  compact: boolean
  expanded: Set<string>
  focusId: string | null
  presentIds: ReadonlySet<string>
  setFocusId: (id: string) => void
  setExpanded: (id: string, open: boolean) => void
  selectionEnabled: boolean
  selected: Set<string>
  selectNode: (node: TreeNode, modifiers?: TreeSelectionModifiers) => void
  dragEnabled: boolean
  drag: TreeDragState | null
  startPointerDrag: (node: TreeNode, event: PointerEvent<HTMLElement>) => void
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
