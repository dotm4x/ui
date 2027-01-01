import { type KeyboardEvent as ReactKeyboardEvent, type RefObject, useCallback } from 'react'

import { getTreeKey, positionText, type TreeDragInternal } from '../helpers/drag.js'
import { findNode, getDescendantIds, getNodeText } from '../helpers/tree.js'
import type { Texts } from '../messages.js'
import type { TreeMove, TreeProps } from '../types.js'

interface TreeKeyboardDragOptions {
  canApplyMove: (move: TreeMove) => boolean
  commitMove: (move: TreeMove, label: string) => boolean
  dragRef: RefObject<TreeDragInternal | null>
  items: TreeProps['items']
  setAnnouncement: (message: string) => void
  text: Texts
  updateDrag: (next: TreeDragInternal | null) => void
}

export function useTreeKeyboardDrag({
  canApplyMove,
  commitMove,
  dragRef,
  items,
  setAnnouncement,
  text,
  updateDrag,
}: TreeKeyboardDragOptions): (
  event: ReactKeyboardEvent<HTMLUListElement>,
  row: HTMLElement,
  rows: HTMLElement[],
) => boolean {
  const handleKeyboardDragKey = useCallback(
    (
      event: ReactKeyboardEvent<HTMLUListElement>,
      row: HTMLElement,
      rows: HTMLElement[],
    ): boolean => {
      const dragState = dragRef.current

      if (dragState?.mode !== 'keyboard') {
        return false
      }

      const activeNode = findNode(items, dragState.activeId)

      if (!activeNode) {
        updateDrag(null)
        return false
      }

      const activeLabel = getNodeText(activeNode)

      if (event.key === 'Escape') {
        event.preventDefault()
        updateDrag(null)
        setAnnouncement(text.cancelled(activeLabel))
        return true
      }

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        let move: TreeMove | undefined

        if (dragState.overId && dragState.position) {
          move = {
            activeId: dragState.activeId,
            overId: dragState.overId,
            position: dragState.position,
          }
        }

        if (!move || !commitMove(move, activeLabel)) {
          setAnnouncement(text.cancelled(activeLabel))
        }

        updateDrag(null)
        return true
      }

      const key = getTreeKey(event.key, event.currentTarget)
      const descendants = getDescendantIds(activeNode)
      const candidates = rows.filter((candidate) => {
        const id = candidate.dataset.treeId
        return id !== undefined && id !== dragState.activeId && !descendants.has(id)
      })
      const navigationKey =
        key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight'

      if (!navigationKey) {
        if (event.key === 'Tab') {
          return false
        }

        event.preventDefault()
        return true
      }

      event.preventDefault()

      if (key === 'ArrowRight' || key === 'ArrowLeft') {
        if (!dragState.overId) {
          return true
        }

        const overNode = findNode(items, dragState.overId)

        if (!overNode) {
          return true
        }

        if (key === 'ArrowRight') {
          const move: TreeMove = {
            activeId: dragState.activeId,
            overId: dragState.overId,
            position: 'inside',
          }

          if (canApplyMove(move)) {
            updateDrag({ ...dragState, position: 'inside' })
            setAnnouncement(text.over(getNodeText(overNode), positionText(text, 'inside')))
          }

          return true
        }

        if (dragState.position === 'inside') {
          const side = dragState.side ?? 'after'
          const move: TreeMove = {
            activeId: dragState.activeId,
            overId: dragState.overId,
            position: side,
          }

          if (canApplyMove(move)) {
            updateDrag({ ...dragState, position: side })
            setAnnouncement(text.over(getNodeText(overNode), positionText(text, side)))
          }
        }

        return true
      }

      const direction = key === 'ArrowDown' ? 1 : -1
      const side = direction === 1 ? 'after' : 'before'
      let startIndex = dragState.overId
        ? candidates.findIndex((candidate) => candidate.dataset.treeId === dragState.overId) +
          direction
        : -1

      if (!dragState.overId) {
        const activeRowIndex = rows.indexOf(row)

        if (direction === 1) {
          startIndex = candidates.findIndex((candidate) => rows.indexOf(candidate) > activeRowIndex)
        } else {
          for (let candidateIndex = 0; candidateIndex < candidates.length; candidateIndex += 1) {
            const candidate = candidates[candidateIndex]

            if (candidate && rows.indexOf(candidate) < activeRowIndex) {
              startIndex = candidateIndex
            }
          }
        }
      }

      for (
        let candidateIndex = startIndex;
        candidateIndex >= 0 && candidateIndex < candidates.length;
        candidateIndex += direction
      ) {
        const candidate = candidates[candidateIndex]

        if (!candidate) {
          continue
        }

        const overId = candidate.dataset.treeId

        if (!overId) {
          continue
        }

        const move: TreeMove = { activeId: dragState.activeId, overId, position: side }
        const overNode = findNode(items, overId)

        if (overNode && canApplyMove(move)) {
          updateDrag({
            activeId: dragState.activeId,
            mode: 'keyboard',
            overId,
            position: side,
            side,
          })
          setAnnouncement(text.over(getNodeText(overNode), positionText(text, side)))
          return true
        }
      }

      return true
    },
    [canApplyMove, commitMove, dragRef, items, setAnnouncement, text, updateDrag],
  )

  return handleKeyboardDragKey
}
