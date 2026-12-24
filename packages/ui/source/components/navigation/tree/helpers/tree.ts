import type { TreeMove, TreeNode } from '../types.js'

/** Returns the labels that lead to the active node, from the root down. */
export function getAncestorIds(items: TreeNode[], activeId: string): string[] {
  function walk(nodes: TreeNode[], ancestors: string[]): string[] | null {
    for (const node of nodes) {
      if (node.id === activeId) {
        return ancestors
      }

      if (node.children && node.children.length > 0) {
        const found = walk(node.children, [...ancestors, node.id])

        if (found) {
          return found
        }
      }
    }

    return null
  }

  return walk(items, []) ?? []
}

/** Returns every node id in the tree. */
export function getAllNodeIds(items: TreeNode[]): Set<string> {
  const ids = new Set<string>()

  function walk(nodes: TreeNode[]): void {
    for (const node of nodes) {
      ids.add(node.id)
      walk(node.children ?? [])
    }
  }

  walk(items)
  return ids
}

/** Returns the first enabled node id in document order. */
export function findFirstId(items: TreeNode[]): string | undefined {
  for (const node of items) {
    if (!node.disabled) {
      return node.id
    }

    const child = findFirstId(node.children ?? [])

    if (child) {
      return child
    }
  }

  return undefined
}

/** Returns the plain text used for typeahead and tooltips. */
export function getNodeText(node: TreeNode): string {
  if (node.textValue) {
    return node.textValue
  }

  if (typeof node.label === 'string') {
    return node.label
  }

  return node.id
}

/** Returns the nodes from the root down to the matching node. */
export function findNodePath(items: TreeNode[], id: string): TreeNode[] | undefined {
  for (const node of items) {
    if (node.id === id) {
      return [node]
    }

    if (node.children && node.children.length > 0) {
      const path = findNodePath(node.children, id)

      if (path) {
        return [node, ...path]
      }
    }
  }

  return undefined
}

/** Returns the node with the matching id. */
export function findNode(items: TreeNode[], id: string): TreeNode | undefined {
  return findNodePath(items, id)?.at(-1)
}

/** Returns every id below the node. */
export function getDescendantIds(node: TreeNode): Set<string> {
  const ids = new Set<string>()

  function walk(children: TreeNode[] | undefined): void {
    for (const child of children ?? []) {
      ids.add(child.id)
      walk(child.children)
    }
  }

  walk(node.children)

  return ids
}

/** Reports whether a move targets a valid, different place in the tree. */
export function isValidTreeMove(items: TreeNode[], move: TreeMove): boolean {
  const activePath = findNodePath(items, move.activeId)
  const overPath = findNodePath(items, move.overId)

  if (!activePath || !overPath || move.activeId === move.overId) {
    return false
  }

  // A node cannot land inside or next to its own descendants.
  if (overPath.some((node) => node.id === move.activeId)) {
    return false
  }

  return true
}

/** Reports whether a valid move would leave the tree in the same order. */
export function isNoopTreeMove(items: TreeNode[], move: TreeMove): boolean {
  const activePath = findNodePath(items, move.activeId)
  const overPath = findNodePath(items, move.overId)

  if (!activePath || !overPath) {
    return false
  }

  if (move.position === 'inside') {
    const over = overPath.at(-1)
    const activeParent = activePath.at(-2)

    return activeParent?.id === move.overId && over?.children?.at(-1)?.id === move.activeId
  }

  const activeParent = activePath.at(-2)
  const overParent = overPath.at(-2)

  if (activeParent?.id !== overParent?.id) {
    return false
  }

  const siblings = activeParent?.children ?? items
  const activeIndex = siblings.findIndex((node) => node.id === move.activeId)
  const overIndex = siblings.findIndex((node) => node.id === move.overId)

  return move.position === 'before' ? activeIndex === overIndex - 1 : activeIndex === overIndex + 1
}

function removeNode(
  items: TreeNode[],
  id: string,
): { items: TreeNode[]; removed: TreeNode | undefined } {
  let removed: TreeNode | undefined
  const next: TreeNode[] = []

  for (const node of items) {
    if (node.id === id) {
      removed = node
      continue
    }

    if (node.children && node.children.length > 0 && !removed) {
      const childResult = removeNode(node.children, id)

      if (childResult.removed) {
        removed = childResult.removed
        next.push({ ...node, children: childResult.items })
        continue
      }
    }

    next.push(node)
  }

  return { items: next, removed }
}

function insertNode(
  items: TreeNode[],
  targetId: string,
  position: TreeMove['position'],
  node: TreeNode,
): TreeNode[] | null {
  const index = items.findIndex((candidate) => candidate.id === targetId)

  if (index >= 0) {
    if (position === 'inside') {
      const target = items[index]

      if (!target) {
        return null
      }

      return items.map((candidate, candidateIndex) =>
        candidateIndex === index
          ? { ...target, children: [...(target.children ?? []), node] }
          : candidate,
      )
    }

    const next = [...items]
    next.splice(position === 'before' ? index : index + 1, 0, node)
    return next
  }

  for (let candidateIndex = 0; candidateIndex < items.length; candidateIndex += 1) {
    const candidate = items[candidateIndex]

    if (candidate?.children && candidate.children.length > 0) {
      const children = insertNode(candidate.children, targetId, position, node)

      if (children) {
        return items.map((current, currentIndex) =>
          currentIndex === candidateIndex ? { ...candidate, children } : current,
        )
      }
    }
  }

  return null
}

/** Returns a new tree with the move applied. Invalid or no-op moves return the same items. */
export function moveTreeNode(items: TreeNode[], move: TreeMove): TreeNode[] {
  if (!isValidTreeMove(items, move) || isNoopTreeMove(items, move)) {
    return items
  }

  const removed = removeNode(items, move.activeId)

  if (!removed.removed) {
    return items
  }

  return insertNode(removed.items, move.overId, move.position, removed.removed) ?? items
}
