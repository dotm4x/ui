import {
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  cardIdOf,
  describeTarget,
  findPointerTarget,
  type KanbanDropTarget,
  type KanbanTarget,
  sameTarget,
} from '../helpers/drag.js'
import { findKanbanCard, isKanbanCardMoveAllowed } from '../helpers/kanban.js'
import type { Texts } from '../messages.js'
import type { KanbanColumn, KanbanMove, KanbanProps } from '../types.js'

export interface KanbanPointerSession {
  cardId: string
  cardTitle: string
  fromColumnId: string
  fromColumnTitle: string
  fromIndex: number
  activated: boolean
  cancelled: boolean
  ended: boolean
  reordered: boolean
  target: KanbanDropTarget | null
}

interface KanbanCardPointerDragOptions {
  applyMove: (move: KanbanMove) => boolean
  canMoveRef: RefObject<KanbanProps['canMove']>
  columnsRef: RefObject<readonly KanbanColumn[]>
  enabled: boolean
  finishCardDrag: (
    state: Pick<KanbanPointerSession, 'cardId' | 'fromColumnId' | 'fromIndex'>,
    cancelled: boolean,
    outcome?: { toColumnId: string; index: number },
  ) => void
  ignoreReorderRef: RefObject<string | null>
  onMoveStartRef: RefObject<KanbanProps['onMoveStart']>
  requestFocus: (cardId: string) => void
  rootRef: RefObject<HTMLDivElement | null>
  setAnnouncement: (message: string) => void
  suppressNextClick: () => void
  text: Texts
}

interface KanbanCardPointerDrag {
  cancelPointerDrag: () => void
  dragging: boolean
  dropTarget: KanbanDropTarget | null
  handlePointerDown: (event: ReactPointerEvent<HTMLUListElement>) => void
  pointerRef: RefObject<KanbanPointerSession | null>
}

export function useKanbanCardPointerDrag({
  applyMove,
  canMoveRef,
  columnsRef,
  enabled,
  finishCardDrag,
  ignoreReorderRef,
  onMoveStartRef,
  requestFocus,
  rootRef,
  setAnnouncement,
  suppressNextClick,
  text,
}: KanbanCardPointerDragOptions): KanbanCardPointerDrag {
  const [dropTarget, setDropTarget] = useState<KanbanDropTarget | null>(null)
  const [dragging, setDragging] = useState(false)
  const pointerRef = useRef<KanbanPointerSession | null>(null)
  const pointerCleanupRef = useRef<(() => void) | undefined>(undefined)
  const pointerFinishRef = useRef<
    ((cancelled: boolean, outcome?: { toColumnId: string; index: number }) => void) | undefined
  >(undefined)

  const cancelPointerDrag = useCallback(() => {
    const finishPointer = pointerFinishRef.current
    pointerFinishRef.current = undefined
    finishPointer?.(true)
    pointerCleanupRef.current?.()
    pointerCleanupRef.current = undefined
    pointerRef.current = null
    setDropTarget(null)
    setDragging(false)
  }, [])

  useEffect(
    () => () => {
      pointerCleanupRef.current?.()
    },
    [],
  )

  function canDropCard(cardId: string, target: KanbanTarget): boolean {
    const source = findKanbanCard(columnsRef.current, cardId)

    if (!source) {
      return false
    }

    return isKanbanCardMoveAllowed(
      columnsRef.current,
      {
        cardId,
        fromColumnId: source.column.id,
        toColumnId: target.columnId,
        index: target.index,
      },
      canMoveRef.current,
    )
  }

  function announceCardPosition(cardId: string, title: string): void {
    const location = findKanbanCard(columnsRef.current, cardId)

    if (!location) {
      setAnnouncement(text.cancelled(title))
      return
    }

    setAnnouncement(
      text.moved(
        title,
        location.column.title,
        text.place(location.cardIndex + 1, location.column.cards.length),
      ),
    )
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLUListElement>): void {
    ignoreReorderRef.current = null

    if (!enabled || event.button !== 0) {
      return
    }

    const target = event.target

    if (!(target instanceof Element)) {
      return
    }

    const button = target.closest('button')

    if (!button || button.closest('.m4x-kanban__card-content')) {
      return
    }

    const cardElement = button.closest<HTMLElement>('.m4x-kanban__card')

    if (!cardElement) {
      return
    }

    const cardId = cardIdOf(cardElement)
    const location = cardId ? findKanbanCard(columnsRef.current, cardId) : undefined

    if (!cardId || !location) {
      return
    }

    pointerFinishRef.current?.(true)
    pointerCleanupRef.current?.()

    const startX = event.clientX
    const startY = event.clientY
    const session: KanbanPointerSession = {
      cardId,
      cardTitle: location.card.title,
      fromColumnId: location.column.id,
      fromColumnTitle: location.column.title,
      fromIndex: location.cardIndex,
      activated: false,
      cancelled: false,
      ended: false,
      reordered: false,
      target: null,
    }
    pointerRef.current = session
    let activated = false
    let currentTarget: KanbanDropTarget | null = null

    function cleanup(): void {
      window.removeEventListener('pointermove', handleWindowPointerMove)
      window.removeEventListener('pointerup', handleWindowPointerUp)
      window.removeEventListener('pointercancel', handleWindowPointerCancel)
      window.removeEventListener('keydown', handleWindowKeyDown)

      if (pointerCleanupRef.current === cleanup) {
        pointerCleanupRef.current = undefined
      }
    }

    function finish(cancelled: boolean, outcome?: { toColumnId: string; index: number }): void {
      if (session.ended) {
        return
      }

      session.ended = true

      if (pointerFinishRef.current === finish) {
        pointerFinishRef.current = undefined
      }

      finishCardDrag(session, cancelled, outcome)
    }

    pointerFinishRef.current = finish

    function handleWindowPointerMove(pointerEvent: PointerEvent): void {
      if (!activated) {
        if (Math.hypot(pointerEvent.clientX - startX, pointerEvent.clientY - startY) < 5) {
          return
        }

        activated = true
        session.activated = true
        setDragging(true)
        onMoveStartRef.current?.({
          kind: 'card',
          cardId: session.cardId,
          fromColumnId: session.fromColumnId,
          fromIndex: session.fromIndex,
        })
        setAnnouncement(text.pickedUp(session.cardTitle, session.fromColumnTitle))
      }

      if (session.cancelled) {
        return
      }

      const candidate = findPointerTarget(rootRef.current, pointerEvent, session.cardId)
      const next = candidate && canDropCard(session.cardId, candidate) ? candidate : null
      session.target = next
      const cross = next && next.columnId !== session.fromColumnId ? next : null

      if (sameTarget(currentTarget, cross)) {
        return
      }

      const indexChanged =
        !currentTarget ||
        !cross ||
        currentTarget.columnId !== cross.columnId ||
        currentTarget.index !== cross.index

      currentTarget = cross
      setDropTarget(cross)

      if (cross && indexChanged) {
        const description = describeTarget(columnsRef.current, session.cardId, cross)

        if (description) {
          setAnnouncement(
            text.over(
              session.cardTitle,
              description.columnTitle,
              text.place(description.position, description.total),
            ),
          )
        }
      }
    }

    function handleWindowPointerUp(pointerEvent: PointerEvent): void {
      cleanup()
      pointerRef.current = null
      setDragging(false)
      setDropTarget(null)
      const target = session.target
      session.target = null

      if (!session.activated) {
        return
      }

      if (session.cancelled) {
        finish(true)
        return
      }

      if (!target) {
        pointerEvent.preventDefault()

        if (session.reordered) {
          const location = findKanbanCard(columnsRef.current, session.cardId)
          finish(
            false,
            location?.column.id === session.fromColumnId
              ? { toColumnId: location.column.id, index: location.cardIndex }
              : undefined,
          )
          announceCardPosition(session.cardId, session.cardTitle)
        } else {
          finish(true)
          setAnnouncement(text.cancelled(session.cardTitle))
        }

        return
      }

      const crossColumn = target.columnId !== session.fromColumnId

      if (!crossColumn && session.reordered) {
        const location = findKanbanCard(columnsRef.current, session.cardId)
        finish(
          false,
          location?.column.id === session.fromColumnId
            ? { toColumnId: location.column.id, index: location.cardIndex }
            : undefined,
        )
        announceCardPosition(session.cardId, session.cardTitle)
        return
      }

      pointerEvent.preventDefault()
      const description = describeTarget(columnsRef.current, session.cardId, target)
      const source = findKanbanCard(columnsRef.current, session.cardId)

      if (!description || !source) {
        finish(true)
        setAnnouncement(text.cancelled(session.cardTitle))
        return
      }

      if (crossColumn) {
        ignoreReorderRef.current = source.column.id
      }

      if (
        applyMove({
          cardId: session.cardId,
          fromColumnId: source.column.id,
          toColumnId: target.columnId,
          index: target.index,
        })
      ) {
        suppressNextClick()
        requestFocus(session.cardId)
        setAnnouncement(
          text.moved(
            session.cardTitle,
            description.columnTitle,
            text.place(description.position, description.total),
          ),
        )
        finish(false, { toColumnId: target.columnId, index: target.index })
      } else {
        ignoreReorderRef.current = null
        setAnnouncement(text.cancelled(session.cardTitle))
        finish(true)
      }
    }

    function handleWindowPointerCancel(): void {
      cleanup()
      pointerRef.current = null
      session.cancelled = true
      setDragging(false)
      setDropTarget(null)

      if (session.activated) {
        setAnnouncement(text.cancelled(session.cardTitle))
        finish(true)
      }
    }

    function handleWindowKeyDown(keyboardEvent: KeyboardEvent): void {
      if (keyboardEvent.key !== 'Escape' || session.cancelled) {
        return
      }

      if (session.activated) {
        keyboardEvent.preventDefault()
        session.cancelled = true
        setDropTarget(null)
        setAnnouncement(text.cancelled(session.cardTitle))

        if (session.reordered) {
          const location = findKanbanCard(columnsRef.current, session.cardId)

          if (location?.column.id === session.fromColumnId) {
            applyMove({
              cardId: session.cardId,
              fromColumnId: session.fromColumnId,
              toColumnId: session.fromColumnId,
              index: session.fromIndex,
            })
          }
        }

        finish(true)
      }
    }

    pointerCleanupRef.current = cleanup
    window.addEventListener('pointermove', handleWindowPointerMove, { passive: false })
    window.addEventListener('pointerup', handleWindowPointerUp)
    window.addEventListener('pointercancel', handleWindowPointerCancel)
    window.addEventListener('keydown', handleWindowKeyDown)
  }

  return { cancelPointerDrag, dragging, dropTarget, handlePointerDown, pointerRef }
}
