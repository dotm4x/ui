import { type RefObject, useCallback, useEffect, useRef } from 'react'

import { findColumnMove } from '../helpers/drag.js'
import type { Texts } from '../messages.js'
import type { KanbanColumn, KanbanColumnMove, KanbanProps } from '../types.js'

interface KanbanColumnDragState {
  columnId: string
  columnTitle: string
  fromIndex: number
  lastIndex: number
  moved: boolean
}

interface KanbanColumnDragOptions {
  applyColumnMove: (move: KanbanColumnMove) => boolean
  columnsRef: RefObject<readonly KanbanColumn[]>
  onMoveEndRef: RefObject<KanbanProps['onMoveEnd']>
  onMoveStartRef: RefObject<KanbanProps['onMoveStart']>
  setAnnouncement: (message: string) => void
  text: Texts
}

interface KanbanColumnDrag {
  handleColumnDragEnd: (columnId: string) => void
  handleColumnDragStart: (columnId: string) => void
  handleColumnGrabChange: (columnId: string | null) => void
  handleColumnKeyDownCapture: (event: { key: string }) => void
  handleColumnOrderChange: (nextIds: readonly string[]) => void
  resetColumnDrag: () => void
}

export function useKanbanColumnDrag({
  applyColumnMove,
  columnsRef,
  onMoveEndRef,
  onMoveStartRef,
  setAnnouncement,
  text,
}: KanbanColumnDragOptions): KanbanColumnDrag {
  const grabbedColumnRef = useRef<KanbanColumnDragState | null>(null)
  const columnPointerRef = useRef<KanbanColumnDragState | null>(null)
  const escapeColumnRef = useRef(false)
  const columnPointerCancelledRef = useRef(false)

  useEffect(() => {
    const cancelColumnDrag = (): void => {
      if (columnPointerRef.current) {
        columnPointerCancelledRef.current = true
      }
    }

    window.addEventListener('pointercancel', cancelColumnDrag)
    return () => {
      window.removeEventListener('pointercancel', cancelColumnDrag)
    }
  }, [])

  const resetColumnDrag = useCallback(() => {
    grabbedColumnRef.current = null
    columnPointerRef.current = null
  }, [])

  function handleColumnKeyDownCapture(event: { key: string }): void {
    if (event.key === 'Escape' && grabbedColumnRef.current) {
      escapeColumnRef.current = true
    }
  }

  function handleColumnOrderChange(nextIds: readonly string[]): void {
    const current = columnsRef.current
    const moved = findColumnMove(current, nextIds)

    if (!moved) {
      return
    }

    const active = grabbedColumnRef.current ?? columnPointerRef.current
    const columnId = active?.columnId ?? moved.columnId
    const index = nextIds.indexOf(columnId)
    const column = current.find((candidate) => candidate.id === columnId)

    if (index < 0 || !column) {
      return
    }

    if (applyColumnMove({ columnId, index })) {
      if (grabbedColumnRef.current?.columnId === columnId) {
        grabbedColumnRef.current.lastIndex = index
      }

      if (columnPointerRef.current?.columnId === columnId) {
        columnPointerRef.current.lastIndex = index
        columnPointerRef.current.moved = true
      }

      if (!escapeColumnRef.current) {
        setAnnouncement(text.columnMoved(column.title, text.place(index + 1, nextIds.length)))
      }
    }
  }

  function handleColumnGrabChange(columnId: string | null): void {
    if (columnId === null) {
      const state = grabbedColumnRef.current
      grabbedColumnRef.current = null

      if (!state) {
        return
      }

      const cancelled = escapeColumnRef.current
      escapeColumnRef.current = false
      const changedIndex = columnsRef.current.findIndex(
        (candidate) => candidate.id === state.columnId,
      )
      let index = state.lastIndex

      if (cancelled) {
        index = state.fromIndex
      } else if (changedIndex >= 0) {
        index = changedIndex
      }

      onMoveEndRef.current?.({
        kind: 'column',
        columnId: state.columnId,
        fromIndex: state.fromIndex,
        index,
        cancelled,
      })

      if (cancelled) {
        setAnnouncement(text.columnCancelled(state.columnTitle))
      }

      return
    }

    const current = columnsRef.current
    const fromIndex = current.findIndex((candidate) => candidate.id === columnId)
    const column = current[fromIndex]

    if (fromIndex < 0 || !column) {
      return
    }

    grabbedColumnRef.current = {
      columnId,
      columnTitle: column.title,
      fromIndex,
      lastIndex: fromIndex,
      moved: false,
    }
    onMoveStartRef.current?.({ kind: 'column', columnId, fromIndex })
    setAnnouncement(text.columnPickedUp(column.title))
  }

  function handleColumnDragStart(columnId: string): void {
    const current = columnsRef.current
    const fromIndex = current.findIndex((candidate) => candidate.id === columnId)
    const column = current[fromIndex]

    if (fromIndex < 0 || !column) {
      return
    }

    columnPointerRef.current = {
      columnId,
      columnTitle: column.title,
      fromIndex,
      lastIndex: fromIndex,
      moved: false,
    }
    columnPointerCancelledRef.current = false
    onMoveStartRef.current?.({ kind: 'column', columnId, fromIndex })
    setAnnouncement(text.columnPickedUp(column.title))
  }

  function handleColumnDragEnd(columnId: string): void {
    const state = columnPointerRef.current
    columnPointerRef.current = null

    if (!state || state.columnId !== columnId) {
      return
    }

    const cancelled = columnPointerCancelledRef.current
    columnPointerCancelledRef.current = false
    const changedIndex = columnsRef.current.findIndex((candidate) => candidate.id === columnId)
    let index = state.lastIndex

    if (cancelled) {
      index = state.fromIndex
    } else if (changedIndex >= 0) {
      index = changedIndex
    }

    onMoveEndRef.current?.({
      kind: 'column',
      columnId,
      fromIndex: state.fromIndex,
      index,
      cancelled,
    })

    if (cancelled) {
      setAnnouncement(text.columnCancelled(state.columnTitle))
    }
  }

  return {
    handleColumnDragEnd,
    handleColumnDragStart,
    handleColumnGrabChange,
    handleColumnKeyDownCapture,
    handleColumnOrderChange,
    resetColumnDrag,
  }
}
