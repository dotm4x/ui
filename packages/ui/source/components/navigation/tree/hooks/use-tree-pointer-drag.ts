import {
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import { useDragOverlay, usePointerDrag } from '../../../internal/primitives/drag/index.js'
import {
  createDragPreview,
  getSlotRect,
  measureRowBox,
  positionText,
  type TreeDragInternal,
  type TreeRowBox,
} from '../helpers/drag.js'
import { findNode, getNodeText, isValidTreeMove } from '../helpers/tree.js'
import type { Texts } from '../messages.js'
import type { TreeDropPosition, TreeMove, TreeProps } from '../types.js'

interface TreePointerDragOptions {
  canMove: TreeProps['canMove']
  commitMove: (move: TreeMove, label: string) => boolean
  compact: boolean
  dragRef: RefObject<TreeDragInternal | null>
  expandedRef: RefObject<string[]>
  getVisibleRows: () => HTMLElement[]
  items: TreeProps['items']
  listRef: RefObject<HTMLUListElement | null>
  moveEnabled: boolean
  rootRef: RefObject<HTMLDivElement | null>
  setAnnouncement: (message: string) => void
  setExpanded: (id: string, open: boolean) => void
  text: Texts
  updateDrag: (next: TreeDragInternal | null) => void
}

interface TreePointerDrag {
  consumeClickSuppression: () => boolean
  dragOverlay: ReturnType<typeof useDragOverlay>
  dragWidth: number
  previewHtml: string
  startPointerDrag: (
    node: ReturnType<typeof findNode>,
    event: ReactPointerEvent<HTMLElement>,
  ) => void
}

export function useTreePointerDrag({
  canMove,
  commitMove,
  compact,
  dragRef,
  expandedRef,
  getVisibleRows,
  items,
  listRef,
  moveEnabled,
  rootRef,
  setAnnouncement,
  setExpanded,
  text,
  updateDrag,
}: TreePointerDragOptions): TreePointerDrag {
  const { start: startPointerSession, consumeClickSuppression } = usePointerDrag()
  const dragOverlay = useDragOverlay()
  const settleTokenRef = useRef(0)
  const autoExpandTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [dragWidth, setDragWidth] = useState(0)
  const [previewHtml, setPreviewHtml] = useState('')

  useEffect(
    () => () => {
      clearTimeout(autoExpandTimerRef.current)
    },
    [],
  )

  // Glides the preview onto the row's new place, unless another drag has started meanwhile.
  const settleIntoSlot = useCallback(
    (id: string) => {
      const activeRow = Array.from(
        listRef.current?.querySelectorAll<HTMLElement>('[data-tree-row]') ?? [],
      ).find((candidate) => candidate.dataset.treeId === id)
      const slot = getSlotRect(rootRef.current, activeRow)
      const finish = () => {
        setPreviewHtml('')
        updateDrag(null)
      }

      if (slot && slot.width > 0 && slot.height > 0) {
        const token = ++settleTokenRef.current
        void dragOverlay
          .settleTo(slot.left, slot.top)
          .then(() => {
            if (settleTokenRef.current === token) {
              finish()
            }
          })
          .catch(() => undefined)
        return
      }

      finish()
    },
    [dragOverlay, listRef, rootRef, updateDrag],
  )

  const startPointerDrag = useCallback(
    (node: ReturnType<typeof findNode>, event: ReactPointerEvent<HTMLElement>) => {
      if (!moveEnabled || !node || node.disabled || event.button !== 0) {
        return
      }

      const target = event.target as Element | null
      const interactive = target?.closest(
        'a, button, input, select, textarea, [role="button"], [data-tree-no-drag]',
      )

      if (interactive && interactive !== event.currentTarget) {
        return
      }

      if (dragRef.current?.mode === 'keyboard') {
        updateDrag(null)
      }

      settleTokenRef.current += 1
      setPreviewHtml('')
      clearTimeout(autoExpandTimerRef.current)
      autoExpandTimerRef.current = undefined

      const activeId = node.id
      const label = getNodeText(node)
      const itemElement =
        event.currentTarget instanceof Element
          ? event.currentTarget.closest<HTMLElement>('.m4x-tree__item')
          : null
      const rowRect = event.currentTarget.getBoundingClientRect()
      const itemRect = itemElement?.getBoundingClientRect() ?? rowRect
      const grabOffsetX = event.clientX - rowRect.left
      const grabOffsetY = event.clientY - rowRect.top
      let currentTarget: { overId: string; position: TreeDropPosition } | null = null

      function clearAutoExpand(): void {
        clearTimeout(autoExpandTimerRef.current)
        autoExpandTimerRef.current = undefined
      }

      function scheduleAutoExpand(
        overId: string,
        overNode: NonNullable<ReturnType<typeof findNode>>,
        position: TreeDropPosition,
      ): void {
        clearAutoExpand()

        if (
          position !== 'inside' ||
          compact ||
          !overNode.children?.length ||
          expandedRef.current.includes(overId)
        ) {
          return
        }

        autoExpandTimerRef.current = setTimeout(() => {
          autoExpandTimerRef.current = undefined
          setExpanded(overId, true)
        }, 600)
      }

      // Hit-test against the layout from before the preview started reordering, so a target
      // does not move out from under the pointer while the list rearranges. Expand or collapse
      // changes the height, which refreshes the snapshot so rows below stay reachable.
      let rowBoxes = new Map<string, TreeRowBox>()
      let layoutSize = { height: 0, width: 0 }

      function captureRows(root: HTMLElement, rootRect: DOMRect): void {
        const next = new Map<string, TreeRowBox>()
        layoutSize = { height: rootRect.height, width: rootRect.width }

        for (const candidate of getVisibleRows()) {
          const id = candidate.dataset.treeId

          if (!id || id === activeId || candidate.closest('[data-dragged]')) {
            continue
          }

          const box = measureRowBox(root, rootRect, candidate)

          if (box) {
            next.set(id, box)
          }
        }

        rowBoxes = next
      }

      startPointerSession(event, {
        context: { activeId, label },
        threshold: 3,
        onActivate: (_context, pointerEvent) => {
          const initialRoot = rootRef.current
          if (initialRoot) {
            captureRows(initialRoot, initialRoot.getBoundingClientRect())
          }

          dragOverlay.move(pointerEvent.clientX - grabOffsetX, pointerEvent.clientY - grabOffsetY)
          setDragWidth(itemRect.width)

          if (itemElement) {
            setPreviewHtml(createDragPreview(itemElement))
          }

          updateDrag({ activeId, mode: 'pointer' })
          setAnnouncement(text.pickedUp(label))
        },
        onMove: (_context, pointerEvent) => {
          dragOverlay.move(pointerEvent.clientX - grabOffsetX, pointerEvent.clientY - grabOffsetY)
          const root = rootRef.current

          if (!root) {
            return
          }

          const pointerX = pointerEvent.clientX
          const pointerY = pointerEvent.clientY
          const hasPosition = Number.isFinite(pointerX) && Number.isFinite(pointerY)
          let row: HTMLElement | null = null
          let overBox: { top: number; height: number } | null = null

          if (hasPosition) {
            const rootRect = root.getBoundingClientRect()
            if (rootRect.height !== layoutSize.height || rootRect.width !== layoutSize.width) {
              captureRows(root, rootRect)
            }

            if (
              rootRect.width > 0 &&
              rootRect.height > 0 &&
              (pointerX < rootRect.left ||
                pointerX > rootRect.right ||
                pointerY < rootRect.top ||
                pointerY > rootRect.bottom)
            ) {
              if (currentTarget) {
                currentTarget = null
                updateDrag({ activeId, mode: 'pointer' })
                clearAutoExpand()
              }

              return
            }

            let closest = Number.POSITIVE_INFINITY

            for (const candidate of getVisibleRows()) {
              const candidateId = candidate.dataset.treeId

              if (candidateId === activeId || candidate.closest('[data-dragged]')) {
                continue
              }

              let box = candidateId ? rowBoxes.get(candidateId) : undefined

              if (!box) {
                box = measureRowBox(root, rootRect, candidate) ?? undefined

                if (box && candidateId) {
                  rowBoxes.set(candidateId, box)
                }
              }

              if (!box) {
                continue
              }

              const { top, height, left, right } = box

              if (
                pointerX < left ||
                pointerX > right ||
                pointerY < top ||
                pointerY > top + height
              ) {
                continue
              }

              const distance = Math.abs(pointerY - (top + height / 2))
              if (distance < closest) {
                closest = distance
                row = candidate
                overBox = { top, height }
              }
            }
          } else if (pointerEvent.target instanceof Element) {
            row = pointerEvent.target.closest<HTMLElement>('[data-tree-row]') ?? null
          }

          // Over an empty slot or gap: keep the current target until the pointer reaches a row.
          if (!row?.dataset.treeId) {
            return
          }

          const overId = row.dataset.treeId
          const overNode = findNode(items, overId)

          if (!overNode) {
            return
          }

          const ratio =
            overBox && overBox.height > 0
              ? (pointerEvent.clientY - overBox.top) / overBox.height
              : 0.5
          let position: TreeDropPosition

          if (ratio < 0.25) {
            position = 'before'
          } else if (ratio > 0.75) {
            position = 'after'
          } else {
            position = 'inside'
          }

          const move: TreeMove = { activeId, overId, position }

          if (!isValidTreeMove(items, move) || !(canMove?.(move) ?? true)) {
            if (currentTarget) {
              currentTarget = null
              updateDrag({ activeId, mode: 'pointer' })
              clearAutoExpand()
            }

            return
          }

          if (
            !currentTarget ||
            currentTarget.overId !== overId ||
            currentTarget.position !== position
          ) {
            currentTarget = { overId, position }
            updateDrag({ activeId, mode: 'pointer', overId, position })
            setAnnouncement(text.over(getNodeText(overNode), positionText(text, position)))

            if (
              position === 'inside' &&
              !overNode.children?.length &&
              !expandedRef.current.includes(overId)
            ) {
              setExpanded(overId, true)
            }

            scheduleAutoExpand(overId, overNode, position)
          }
        },
        onDrop: () => {
          clearAutoExpand()
          const moveTarget = currentTarget

          if (!moveTarget || !commitMove({ activeId, ...moveTarget }, label)) {
            setAnnouncement(text.cancelled(label))
          }

          settleIntoSlot(activeId)
        },
        onCancel: () => {
          clearAutoExpand()
          setAnnouncement(text.cancelled(label))
          settleIntoSlot(activeId)
        },
      })
    },
    [
      canMove,
      commitMove,
      compact,
      dragOverlay,
      getVisibleRows,
      items,
      moveEnabled,
      setExpanded,
      startPointerSession,
      text,
      updateDrag,
      dragRef,
      expandedRef,
      rootRef,
      setAnnouncement,
      settleIntoSlot,
    ],
  )

  return { consumeClickSuppression, dragOverlay, dragWidth, previewHtml, startPointerDrag }
}
