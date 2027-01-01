'use client'

import {
  type ForwardedRef,
  forwardRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import { ChevronDown, ChevronRight, Pencil, Plus, Search, Trash } from '../../../icons/index.js'
import { Button } from '../../actions/button/index.js'
import { Empty } from '../../feedback/empty/index.js'
import { Input } from '../../fields/input/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { isRightToLeft } from '../../internal/helpers/is-right-to-left.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Sortable, type SortableController } from '../sortable/index.js'

import { describeTarget, findHandle } from './helpers/drag.js'
import { findKanbanCard, moveKanbanCard, moveKanbanColumn } from './helpers/kanban.js'
import { useKanbanCardPointerDrag } from './hooks/use-kanban-card-pointer-drag.js'
import { useKanbanColumnDrag } from './hooks/use-kanban-column-drag.js'
import { messages } from './messages.js'
import { KanbanCardContent } from './parts/card-content.js'
import type {
  KanbanCard,
  KanbanColumn,
  KanbanColumnMove,
  KanbanMove,
  KanbanProps,
} from './types.js'

import '../../internal/styles/visually-hidden.css'
import './kanban.css'

interface KanbanCardDragState {
  cardId: string
  cardTitle: string
  fromColumnId: string
  fromIndex: number
  lastColumnId: string
  lastIndex: number
}

/**
 * A board of columns with cards people move within a column or between columns. Each column is a
 * `Sortable` list, so cards can be dragged by their handle or reordered with the keyboard. Moving
 * a card to another column uses the arrow keys while it is picked up, or drag it over that column.
 * The board is controlled through `columns` or uncontrolled through `defaultColumns`.
 */
export const Kanban = forwardRef(function Kanban(
  {
    canMove,
    className,
    collapsedColumns,
    collapsible = false,
    columnEmptyState,
    columns,
    defaultCollapsedColumns,
    defaultColumns,
    disabled = false,
    emptyState,
    filter,
    noResultsState,
    onAddCard,
    onAddColumn,
    onClickCapture,
    onCollapsedColumnsChange,
    onColumnMove,
    onEditCard,
    onEditColumn,
    onMove,
    onMoveEnd,
    onMoveStart,
    onRemoveCard,
    onRemoveColumn,
    renderCard,
    searchable = false,
    searchPlaceholder,
    showCount = true,
    virtualize = false,
    ...props
  }: KanbanProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const text = useMessages(messages)
  const baseId = useId()
  const [uncontrolledColumns, setUncontrolledColumns] = useState<readonly KanbanColumn[]>(
    () => defaultColumns ?? [],
  )
  const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState<readonly string[]>(
    () => defaultCollapsedColumns ?? [],
  )
  const [searchValue, setSearchValue] = useState('')
  const activeColumns = columns ?? uncontrolledColumns
  const columnsRef = useRef(activeColumns)
  columnsRef.current = activeColumns
  const movable =
    !disabled && (onMove !== undefined || (columns === undefined && defaultColumns !== undefined))
  const movableRef = useRef(movable)
  movableRef.current = movable
  const columnsMovable =
    !disabled &&
    (onColumnMove !== undefined || (columns === undefined && defaultColumns !== undefined))
  const columnsMovableRef = useRef(columnsMovable)
  columnsMovableRef.current = columnsMovable
  const uncontrolledRef = useRef(columns === undefined)
  uncontrolledRef.current = columns === undefined
  const onMoveRef = useRef(onMove)
  onMoveRef.current = onMove
  const onColumnMoveRef = useRef(onColumnMove)
  onColumnMoveRef.current = onColumnMove
  const canMoveRef = useRef(canMove)
  canMoveRef.current = canMove
  const onMoveStartRef = useRef(onMoveStart)
  onMoveStartRef.current = onMoveStart
  const onMoveEndRef = useRef(onMoveEnd)
  onMoveEndRef.current = onMoveEnd
  const onCollapsedChangeRef = useRef(onCollapsedColumnsChange)
  onCollapsedChangeRef.current = onCollapsedColumnsChange
  const collapsed = collapsible ? (collapsedColumns ?? uncontrolledCollapsed) : []
  const collapsedRef = useRef(new Set(collapsed))
  collapsedRef.current = new Set(collapsed)
  const query = searchValue.trim().toLowerCase()
  const filtering = query.length > 0 || filter !== undefined
  const filteringRef = useRef(filtering)
  filteringRef.current = filtering
  const visibleColumns = activeColumns.map((column) => ({
    column,
    cards: column.cards.filter((card) => {
      if (query.length > 0 && !card.title.toLowerCase().includes(query)) {
        return false
      }

      return filter ? filter(card, column) : true
    }),
  }))
  const hasVisibleCards = visibleColumns.some(({ cards }) => cards.length > 0)
  const [announcement, setAnnouncement] = useState('')
  const [focusRequest, setFocusRequest] = useState<{ cardId: string; token: number } | null>(null)
  const focusTokenRef = useRef(0)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const grabbedRef = useRef<{ columnId: string; cardId: string } | null>(null)
  const keyboardCardRef = useRef<KanbanCardDragState | null>(null)
  const escapeCardRef = useRef(false)
  const suppressKeyboardCardEndRef = useRef(false)
  const controllersRef = useRef(new Map<string, SortableController>())
  const ignoreReorderRef = useRef<string | null>(null)
  const suppressClickRef = useRef(false)
  const suppressClickTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const setRootRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref],
  )

  const requestFocus = useCallback((cardId: string) => {
    focusTokenRef.current += 1
    setFocusRequest({ cardId, token: focusTokenRef.current })
  }, [])

  useLayoutEffect(() => {
    if (!focusRequest) {
      return
    }

    const handle = findHandle(rootRef.current, focusRequest.cardId)
    handle?.focus()
    setFocusRequest(null)
  }, [focusRequest])

  useEffect(
    () => () => {
      clearTimeout(suppressClickTimerRef.current)
    },
    [],
  )

  function suppressNextClick(): void {
    suppressClickRef.current = true
    clearTimeout(suppressClickTimerRef.current)
    suppressClickTimerRef.current = setTimeout(() => {
      suppressClickRef.current = false
      ignoreReorderRef.current = null
      suppressClickTimerRef.current = undefined
    }, 0)
  }

  function handleRootClickCapture(event: ReactMouseEvent<HTMLDivElement>): void {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      event.preventDefault()
      event.stopPropagation()
      return
    }

    onClickCapture?.(event)
  }

  function finishCardDrag(
    state: Pick<KanbanCardDragState, 'cardId' | 'fromColumnId' | 'fromIndex'>,
    cancelled: boolean,
    outcome?: { toColumnId: string; index: number },
  ): void {
    const location = findKanbanCard(columnsRef.current, state.cardId)
    const toColumnId = cancelled
      ? state.fromColumnId
      : (outcome?.toColumnId ?? location?.column.id ?? state.fromColumnId)
    const index = cancelled
      ? state.fromIndex
      : (outcome?.index ?? location?.cardIndex ?? state.fromIndex)

    onMoveEndRef.current?.({
      kind: 'card',
      cardId: state.cardId,
      fromColumnId: state.fromColumnId,
      fromIndex: state.fromIndex,
      toColumnId,
      index,
      cancelled,
    })
  }

  function finishKeyboardCard(
    cancelled: boolean,
    outcome?: { toColumnId: string; index: number },
  ): void {
    const state = keyboardCardRef.current

    if (!state) {
      return
    }

    keyboardCardRef.current = null
    finishCardDrag(
      state,
      cancelled,
      cancelled
        ? undefined
        : (outcome ?? { toColumnId: state.lastColumnId, index: state.lastIndex }),
    )
  }

  function applyMove(move: KanbanMove): boolean {
    if (!movableRef.current) {
      return false
    }

    const current = columnsRef.current
    const next = moveKanbanCard(current, move, canMoveRef.current)

    if (next === current) {
      return false
    }

    if (uncontrolledRef.current) {
      columnsRef.current = next
      setUncontrolledColumns(next)
    }

    onMoveRef.current?.(move)
    return true
  }

  function applyColumnMove(move: KanbanColumnMove): boolean {
    if (!columnsMovableRef.current) {
      return false
    }

    const current = columnsRef.current
    const next = moveKanbanColumn(current, move)

    if (next === current) {
      return false
    }

    if (uncontrolledRef.current) {
      columnsRef.current = next
      setUncontrolledColumns(next)
    }

    onColumnMoveRef.current?.(move)
    return true
  }

  function toggleColumnCollapsed(columnId: string): void {
    if (!collapsible) {
      return
    }

    const next = collapsed.includes(columnId)
      ? collapsed.filter((candidate) => candidate !== columnId)
      : [...collapsed, columnId]

    if (collapsedColumns === undefined) {
      setUncontrolledCollapsed(next)
    }

    onCollapsedChangeRef.current?.(next)
  }

  const { cancelPointerDrag, dragging, dropTarget, handlePointerDown, pointerRef } =
    useKanbanCardPointerDrag({
      applyMove,
      canMoveRef,
      columnsRef,
      enabled: movable && !filtering,
      finishCardDrag,
      ignoreReorderRef,
      onMoveStartRef,
      requestFocus,
      rootRef,
      setAnnouncement,
      suppressNextClick,
      text,
    })
  const {
    handleColumnDragEnd,
    handleColumnDragStart,
    handleColumnGrabChange,
    handleColumnKeyDownCapture,
    handleColumnOrderChange,
    resetColumnDrag,
  } = useKanbanColumnDrag({
    applyColumnMove,
    columnsRef,
    onMoveEndRef,
    onMoveStartRef,
    setAnnouncement,
    text,
  })

  useEffect(() => {
    if (!disabled) {
      return
    }

    cancelPointerDrag()
    grabbedRef.current = null
    keyboardCardRef.current = null
    resetColumnDrag()
  }, [cancelPointerDrag, disabled, resetColumnDrag])

  function handleColumnReorder(columnId: string, nextIds: readonly string[]): void {
    if (filteringRef.current) {
      return
    }

    const currentColumns = columnsRef.current
    const column = currentColumns.find((candidate) => candidate.id === columnId)

    if (!column) {
      return
    }

    const currentIds = column.cards.map((card) => card.id)

    if (
      nextIds.length !== currentIds.length ||
      nextIds.every((id, index) => id === currentIds[index])
    ) {
      return
    }

    if (ignoreReorderRef.current === columnId) {
      return
    }

    const pointer = pointerRef.current

    if (pointer?.cancelled) {
      return
    }

    if (pointer?.target && pointer.target.columnId !== columnId) {
      return
    }

    let cardId =
      pointer?.cardId ??
      (grabbedRef.current?.columnId === columnId ? grabbedRef.current.cardId : undefined)

    if (!cardId || !currentIds.includes(cardId)) {
      cardId = nextIds.find((id, index) => currentIds[index] !== id)
    }

    if (!cardId) {
      return
    }

    const index = nextIds.indexOf(cardId)

    if (index < 0) {
      return
    }

    if (
      applyMove({
        cardId,
        fromColumnId: columnId,
        toColumnId: columnId,
        index,
      })
    ) {
      if (pointer) {
        pointer.reordered = true
        return
      }

      const state = keyboardCardRef.current

      if (state?.cardId === cardId) {
        state.lastColumnId = columnId
        state.lastIndex = index
      }

      if (!escapeCardRef.current) {
        const cardTitle = column.cards.find((card) => card.id === cardId)?.title ?? cardId
        setAnnouncement(text.moved(cardTitle, column.title, text.place(index + 1, nextIds.length)))
      }
    }
  }

  function handleColumnKeyDown(
    event: ReactKeyboardEvent<HTMLUListElement>,
    column: KanbanColumn,
  ): void {
    ignoreReorderRef.current = null

    if (!movable || filtering || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) {
      return
    }

    const grabbed = grabbedRef.current

    if (!grabbed || grabbed.columnId !== column.id) {
      return
    }

    const cardId = grabbed.cardId
    const currentColumns = columnsRef.current
    const fromColumnIndex = currentColumns.findIndex((candidate) => candidate.id === column.id)
    const location = findKanbanCard(currentColumns, cardId)

    if (fromColumnIndex < 0 || !location) {
      return
    }

    event.preventDefault()
    event.stopPropagation()

    const direction =
      (event.key === 'ArrowRight' ? 1 : -1) * (isRightToLeft(event.currentTarget) ? -1 : 1)
    let targetColumnIndex = fromColumnIndex + direction
    let nextColumn = currentColumns[targetColumnIndex]

    while (nextColumn && collapsedRef.current.has(nextColumn.id)) {
      targetColumnIndex += direction
      nextColumn = currentColumns[targetColumnIndex]
    }

    if (!nextColumn) {
      return
    }

    const index = Math.min(location.cardIndex, nextColumn.cards.length)
    const description = describeTarget(currentColumns, cardId, {
      columnId: nextColumn.id,
      index,
    })
    const release = (): void => {
      suppressKeyboardCardEndRef.current = true
      controllersRef.current.get(column.id)?.drop()
    }

    if (!description) {
      release()
      finishKeyboardCard(true)
      setAnnouncement(text.cancelled(location.card.title))
      return
    }

    if (
      applyMove({
        cardId,
        fromColumnId: location.column.id,
        toColumnId: nextColumn.id,
        index,
      })
    ) {
      release()
      finishKeyboardCard(false, { toColumnId: nextColumn.id, index })
      requestFocus(cardId)
      setAnnouncement(
        text.moved(
          location.card.title,
          description.columnTitle,
          text.place(description.position, description.total),
        ),
      )
    } else {
      release()
      finishKeyboardCard(true)
      setAnnouncement(text.cancelled(location.card.title))
    }
  }

  function renderCardContent(card: KanbanCard, column: KanbanColumn) {
    if (renderCard) {
      return renderCard(card, column)
    }

    return (
      <KanbanCardContent
        card={card}
        column={column}
        disabled={disabled}
        onEditCard={onEditCard}
        onRemoveCard={onRemoveCard}
      />
    )
  }

  const showToolbar = searchable || onAddColumn !== undefined
  const searchLabel = searchPlaceholder ?? text.search
  const showEmptyBoard = activeColumns.length === 0
  const showNoResults = !showEmptyBoard && filtering && !hasVisibleCards
  const showColumns = !showEmptyBoard && !showNoResults

  return (
    <>
      <div
        {...props}
        ref={setRootRef}
        role="group"
        className={classNames('m4x-kanban', className)}
        data-disabled={disabled ? '' : undefined}
        data-dragging={dragging ? '' : undefined}
        data-virtualized={virtualize ? '' : undefined}
        onClickCapture={handleRootClickCapture}
      >
        {showToolbar ? (
          <div className="m4x-kanban__toolbar">
            {searchable ? (
              <div className="m4x-kanban__search">
                <Input
                  aria-label={searchLabel}
                  leadingIcon={<Search aria-hidden="true" />}
                  onChange={(event) => {
                    setSearchValue(event.target.value)
                  }}
                  placeholder={searchLabel}
                  value={searchValue}
                />
              </div>
            ) : null}
            {onAddColumn ? (
              <Button
                className="m4x-kanban__add-column"
                disabled={disabled}
                onClick={onAddColumn}
                size="small"
                variant="secondary"
              >
                <Plus aria-hidden="true" />
                {text.addColumn}
              </Button>
            ) : null}
          </div>
        ) : null}

        {showEmptyBoard ? (
          <div className="m4x-kanban__empty">
            {emptyState ?? (
              <Empty size="small">
                <Empty.Title>{text.emptyBoard}</Empty.Title>
                <Empty.Description>{text.emptyBoardDescription}</Empty.Description>
              </Empty>
            )}
          </div>
        ) : null}
        {showNoResults ? (
          <div className="m4x-kanban__empty">
            {noResultsState ?? (
              <Empty size="small">
                <Empty.Title>{text.noResults}</Empty.Title>
                <Empty.Description>{text.noResultsDescription}</Empty.Description>
              </Empty>
            )}
          </div>
        ) : null}
        {showColumns ? (
          <Sortable<string>
            announce={false}
            aria-label={text.columns}
            className="m4x-kanban__columns"
            disabled={!columnsMovable}
            onDragEnd={handleColumnDragEnd}
            onDragStart={handleColumnDragStart}
            onGrabChange={handleColumnGrabChange}
            onKeyDownCapture={handleColumnKeyDownCapture}
            onValueChange={handleColumnOrderChange}
            orientation="horizontal"
            value={activeColumns.map((column) => column.id)}
          >
            {visibleColumns.map(({ column, cards: visibleCards }, columnIndex) => {
              const titleId = `${baseId}-${String(columnIndex)}`
              const bodyId = `${titleId}-body`
              const isCollapsed = collapsible && collapsed.includes(column.id)
              const columnTarget = dropTarget?.columnId === column.id ? dropTarget : undefined
              const limitReached = column.limit !== undefined && column.cards.length >= column.limit
              const overLimit = column.limit !== undefined && column.cards.length > column.limit
              const countLabel =
                column.limit !== undefined
                  ? `${String(column.cards.length)} / ${String(column.limit)}`
                  : text.count(filtering ? visibleCards.length : column.cards.length)
              const hasColumnActions =
                collapsible || onEditColumn !== undefined || onRemoveColumn !== undefined

              return (
                <Sortable.Item
                  key={column.id}
                  className={classNames(
                    'm4x-kanban__column-item',
                    isCollapsed && 'm4x-kanban__column-item--collapsed',
                  )}
                  label={column.title}
                  value={column.id}
                >
                  <div
                    className="m4x-kanban__column"
                    data-collapsed={isCollapsed ? '' : undefined}
                    data-drop-target={columnTarget ? '' : undefined}
                    data-kanban-column={column.id}
                    data-limit-reached={limitReached ? '' : undefined}
                    data-over-limit={overLimit ? '' : undefined}
                  >
                    <div className="m4x-kanban__header">
                      <div className="m4x-kanban__heading">
                        <h3 className="m4x-kanban__title" id={titleId}>
                          {column.title}
                        </h3>
                        {showCount ? <span className="m4x-kanban__count">{countLabel}</span> : null}
                      </div>
                      {hasColumnActions ? (
                        <div className="m4x-kanban__column-actions">
                          {collapsible ? (
                            <Button
                              aria-controls={bodyId}
                              aria-expanded={!isCollapsed}
                              aria-label={
                                isCollapsed
                                  ? text.expand(column.title)
                                  : text.collapse(column.title)
                              }
                              className="m4x-kanban__icon-button"
                              onClick={() => {
                                toggleColumnCollapsed(column.id)
                              }}
                              size="small"
                              variant="ghost"
                            >
                              {isCollapsed ? (
                                <ChevronRight aria-hidden="true" />
                              ) : (
                                <ChevronDown aria-hidden="true" />
                              )}
                            </Button>
                          ) : null}
                          {onEditColumn ? (
                            <Button
                              aria-label={text.edit(column.title)}
                              className="m4x-kanban__icon-button"
                              disabled={disabled}
                              onClick={() => {
                                onEditColumn(column)
                              }}
                              size="small"
                              variant="ghost"
                            >
                              <Pencil aria-hidden="true" />
                            </Button>
                          ) : null}
                          {onRemoveColumn ? (
                            <Button
                              aria-label={text.remove(column.title)}
                              className="m4x-kanban__icon-button"
                              disabled={disabled}
                              onClick={() => {
                                onRemoveColumn(column)
                              }}
                              size="small"
                              variant="ghost"
                            >
                              <Trash aria-hidden="true" />
                            </Button>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                    {columnTarget ? (
                      <div
                        aria-hidden="true"
                        className="m4x-kanban__drop"
                        style={{ insetBlockStart: columnTarget.offset }}
                      />
                    ) : null}
                    <div className="m4x-kanban__body" hidden={isCollapsed} id={bodyId}>
                      <Sortable<string>
                        ref={(controller) => {
                          if (controller) {
                            controllersRef.current.set(column.id, controller)
                          } else {
                            controllersRef.current.delete(column.id)
                          }
                        }}
                        announce={false}
                        aria-labelledby={titleId}
                        className="m4x-kanban__cards"
                        disabled={!movable || filtering}
                        onGrabChange={(value) => {
                          if (value === null) {
                            if (grabbedRef.current?.columnId === column.id) {
                              grabbedRef.current = null
                            }

                            const state = keyboardCardRef.current

                            if (state?.fromColumnId === column.id) {
                              if (suppressKeyboardCardEndRef.current) {
                                suppressKeyboardCardEndRef.current = false
                                return
                              }

                              const cancelled = escapeCardRef.current
                              escapeCardRef.current = false
                              finishKeyboardCard(cancelled)

                              if (cancelled) {
                                setAnnouncement(text.cancelled(state.cardTitle))
                              }
                            }

                            return
                          }

                          grabbedRef.current = { columnId: column.id, cardId: value }
                          const card = column.cards.find((candidate) => candidate.id === value)
                          const index = column.cards.findIndex(
                            (candidate) => candidate.id === value,
                          )
                          const title = card?.title ?? value
                          keyboardCardRef.current = {
                            cardId: value,
                            cardTitle: title,
                            fromColumnId: column.id,
                            fromIndex: index >= 0 ? index : 0,
                            lastColumnId: column.id,
                            lastIndex: index >= 0 ? index : 0,
                          }
                          onMoveStartRef.current?.({
                            kind: 'card',
                            cardId: value,
                            fromColumnId: column.id,
                            fromIndex: index >= 0 ? index : 0,
                          })
                          setAnnouncement(text.pickedUp(title, column.title))
                        }}
                        onKeyDown={(event) => {
                          handleColumnKeyDown(event, column)
                        }}
                        onKeyDownCapture={(event) => {
                          if (
                            event.key === 'Escape' &&
                            grabbedRef.current?.columnId === column.id
                          ) {
                            escapeCardRef.current = true
                          }
                        }}
                        onPointerDown={(event) => {
                          ignoreReorderRef.current = null
                          handlePointerDown(event)
                        }}
                        onValueChange={(nextIds) => {
                          handleColumnReorder(column.id, nextIds)
                        }}
                        value={visibleCards.map((card) => card.id)}
                      >
                        {visibleCards.map((card) => (
                          <Sortable.Item
                            key={card.id}
                            className="m4x-kanban__card"
                            label={card.title}
                            value={card.id}
                          >
                            <div className="m4x-kanban__card-content" data-kanban-card={card.id}>
                              {renderCardContent(card, column)}
                            </div>
                          </Sortable.Item>
                        ))}
                      </Sortable>
                      {visibleCards.length === 0 && columnEmptyState !== undefined
                        ? columnEmptyState
                        : null}
                      {visibleCards.length === 0 && columnEmptyState === undefined ? (
                        <p className="m4x-kanban__empty-column">{text.emptyColumn}</p>
                      ) : null}
                      {onAddCard ? (
                        <Button
                          aria-label={text.addCardTo(column.title)}
                          className="m4x-kanban__add-card"
                          disabled={disabled}
                          onClick={() => {
                            onAddCard(column.id)
                          }}
                          size="small"
                          variant="ghost"
                        >
                          <Plus aria-hidden="true" />
                          {text.addCard}
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </Sortable.Item>
              )
            })}
          </Sortable>
        ) : null}
      </div>
      <span aria-live="polite" className="m4x-kanban__status m4x-visually-hidden" role="status">
        {announcement}
      </span>
    </>
  )
})
