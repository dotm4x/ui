'use client'

import { AnimatePresence } from 'motion/react'
import {
  type FocusEvent,
  forwardRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { AutoSize } from '../../effects/auto-size/auto-size.js'
import { Highlight } from '../../effects/highlight/highlight.js'
import { useHighlightTarget } from '../../effects/highlight/use-highlight-target.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { CurrentRail } from '../../internal/primitives/current-rail/current-rail.js'
import { DragOverlay } from '../../internal/primitives/drag/index.js'

import {
  treeContext,
  type TreeContextValue,
  treeHighlightContext,
  type TreeSelectionModifiers,
} from './context.js'
import { getTreeKey, positionText, type TreeDragInternal } from './helpers/drag.js'
import {
  findFirstId,
  findNode,
  getAllNodeIds,
  getAncestorIds,
  getNodeText,
  isNoopTreeMove,
  isValidTreeMove,
  moveTreeNode,
} from './helpers/tree.js'
import { useTreeKeyboardDrag } from './hooks/use-tree-keyboard-drag.js'
import { useTreePointerDrag } from './hooks/use-tree-pointer-drag.js'
import { messages } from './messages.js'
import { TreeItem } from './parts/item.js'
import type { TreeMove, TreeProps } from './types.js'

import '../../internal/styles/visually-hidden.css'
import './tree.css'

function scheduleFocus(callback: () => void) {
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(callback)
  } else {
    setTimeout(callback, 0)
  }
}

/**
 * A data-driven tree with disclosure branches, native links, keyboard
 * navigation, typeahead, selection, and moving nodes. It uses the same visual
 * language as `Sidebar`, but can be used anywhere.
 */
export const Tree = forwardRef<HTMLUListElement, TreeProps>(function Tree(
  {
    items,
    activeId,
    expandedIds,
    defaultExpandedIds,
    onExpandedChange,
    autoExpandActive = true,
    compact = false,
    showLines = false,
    selectedIds,
    defaultSelectedIds,
    selectionMode = 'single',
    onSelectionChange,
    onMove,
    canMove,
    onNavigate,
    onAction,
    onCompactBranchClick,
    className,
    dir,
    lang,
    style,
    onFocus,
    onKeyDown,
    onClickCapture,
    onDragStart,
    ...props
  },
  ref,
) {
  const text = useMessages(messages)
  const listRef = useRef<HTMLUListElement | null>(null)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const highlightEnabled = useContext(treeHighlightContext)
  const expandedRef = useRef<string[]>([])
  const lastAutoExpand = useRef<string | null>(null)
  const typeaheadBuffer = useRef('')
  const typeaheadTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const selectionEnabled =
    selectedIds !== undefined || defaultSelectedIds !== undefined || onSelectionChange !== undefined
  const moveEnabled = onMove !== undefined

  const [drag, setDrag] = useState<TreeDragInternal | null>(null)
  const dragRef = useRef<TreeDragInternal | null>(null)
  const updateDrag = useCallback((next: TreeDragInternal | null) => {
    dragRef.current = next
    setDrag(next)
  }, [])

  const { handlePointerOver, handlePointerLeave, handleFocusCapture, handleBlurCapture } =
    useHighlightTarget({
      enabled: highlightEnabled && drag === null,
      containerRef: rootRef,
      selector: '.m4x-tree__row',
    })

  const [uncontrolledExpanded, setUncontrolledExpanded] = useState<string[]>(
    () =>
      defaultExpandedIds ?? (autoExpandActive && activeId ? getAncestorIds(items, activeId) : []),
  )
  const expanded = expandedIds ?? uncontrolledExpanded
  const expandedSet = useMemo(() => new Set(expanded), [expanded])
  expandedRef.current = expanded

  const [uncontrolledSelected, setUncontrolledSelected] = useState<string[]>(
    () => defaultSelectedIds ?? [],
  )
  const selectedList = selectedIds ?? uncontrolledSelected
  const selectedSet = useMemo(() => new Set(selectedList), [selectedList])
  const selectedRef = useRef(selectedSet)
  selectedRef.current = selectedSet
  const rangeAnchorRef = useRef<string | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [branchTransitioning, setBranchTransitioning] = useState(false)
  const branchTransitionTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const markBranchTransition = useCallback(() => {
    setBranchTransitioning(true)
    clearTimeout(branchTransitionTimer.current)
    branchTransitionTimer.current = setTimeout(() => {
      branchTransitionTimer.current = undefined
      setBranchTransitioning(false)
    }, 300)
  }, [])

  const expandedKey = expanded.join('|')
  const previousExpandedKey = useRef(expandedKey)

  useLayoutEffect(() => {
    if (previousExpandedKey.current === expandedKey) {
      return
    }

    previousExpandedKey.current = expandedKey
    markBranchTransition()
  }, [expandedKey, markBranchTransition])

  const currentId = useMemo(() => {
    if (!activeId) {
      return undefined
    }

    // The marker follows the active row while it can be seen. Inside a closed branch, it stays on
    // the nearest row that is visible, which is that branch.
    const ancestors = getAncestorIds(items, activeId)
    if (compact) {
      return ancestors[0] ?? activeId
    }

    return ancestors.find((id) => !expandedSet.has(id)) ?? activeId
  }, [activeId, compact, expandedSet, items])

  const presentIds = useMemo(() => getAllNodeIds(items), [items])
  const previousIds = useRef<Set<string> | null>(null)
  previousIds.current ??= presentIds

  const addedIds = useMemo(
    () => new Set([...presentIds].filter((id) => !previousIds.current?.has(id))),
    [presentIds],
  )

  useEffect(() => {
    previousIds.current = presentIds
  }, [presentIds])

  const firstId = findFirstId(items)
  const [focusId, setFocusId] = useState<string | null>(activeId ?? firstId ?? null)
  const focusNode = focusId ? findNode(items, focusId) : undefined
  const activeNode = activeId ? findNode(items, activeId) : undefined
  const tabbableId =
    (focusNode && !focusNode.disabled ? focusId : null) ??
    (activeNode && !activeNode.disabled ? activeId : undefined) ??
    firstId

  const setListRef = useCallback(
    (node: HTMLUListElement | null) => {
      listRef.current = node

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref],
  )

  const setExpanded = useCallback(
    (id: string, open: boolean) => {
      const next = new Set(expandedRef.current)

      if (open) {
        next.add(id)
      } else {
        next.delete(id)
      }

      const nextIds = [...next]
      expandedRef.current = nextIds
      markBranchTransition()

      if (expandedIds === undefined) {
        setUncontrolledExpanded(nextIds)
      }

      onExpandedChange?.(nextIds)
    },
    [expandedIds, markBranchTransition, onExpandedChange],
  )

  useEffect(() => {
    if (!autoExpandActive || !activeId) {
      return
    }

    if (lastAutoExpand.current === activeId) {
      return
    }

    lastAutoExpand.current = activeId
    const ancestors = getAncestorIds(items, activeId)

    if (ancestors.length === 0) {
      return
    }

    const next = new Set(expandedRef.current)
    let changed = false

    for (const id of ancestors) {
      if (!next.has(id)) {
        next.add(id)
        changed = true
      }
    }

    if (!changed) {
      return
    }

    const nextIds = [...next]
    expandedRef.current = nextIds

    if (expandedIds === undefined) {
      setUncontrolledExpanded(nextIds)
    }

    onExpandedChange?.(nextIds)
  }, [activeId, autoExpandActive, items, expandedIds, onExpandedChange])

  useEffect(() => {
    if (activeId) {
      setFocusId(activeId)
    }
  }, [activeId])

  useEffect(
    () => () => {
      clearTimeout(typeaheadTimer.current)
      clearTimeout(branchTransitionTimer.current)
    },
    [],
  )

  const getVisibleRows = useCallback(() => {
    const root = listRef.current

    if (!root) {
      return []
    }

    return Array.from(root.querySelectorAll<HTMLElement>('[data-tree-row]')).filter(
      (row) =>
        !row.closest('[hidden]') &&
        !row.closest('[inert]') &&
        !row.matches(':disabled, [aria-disabled="true"]'),
    )
  }, [])

  const focusRow = useCallback(
    (id: string | undefined) => {
      if (!id) {
        return
      }

      scheduleFocus(() => {
        const row = getVisibleRows().find((candidate) => candidate.dataset.treeId === id)
        row?.focus()
      })
    },
    [getVisibleRows],
  )

  const applySelection = useCallback(
    (next: string[]) => {
      selectedRef.current = new Set(next)

      if (selectedIds === undefined) {
        setUncontrolledSelected(next)
      }

      onSelectionChange?.(next)
    },
    [selectedIds, onSelectionChange],
  )

  const selectNode = useCallback(
    (node: ReturnType<typeof findNode>, modifiers: TreeSelectionModifiers = {}) => {
      if (!selectionEnabled || !node || node.disabled) {
        return
      }

      const label = getNodeText(node)
      const current = selectedRef.current
      const multiple = selectionMode === 'multiple'

      if (multiple && modifiers.shiftKey) {
        const visibleIds = getVisibleRows()
          .map((row) => row.dataset.treeId)
          .filter((id): id is string => Boolean(id))
        const anchor =
          rangeAnchorRef.current && visibleIds.includes(rangeAnchorRef.current)
            ? rangeAnchorRef.current
            : (selectedList[0] ?? node.id)
        const from = visibleIds.indexOf(anchor)
        const to = visibleIds.indexOf(node.id)

        if (from >= 0 && to >= 0) {
          const start = Math.min(from, to)
          const end = Math.max(from, to)
          const next = visibleIds.slice(start, end + 1).filter((id) => {
            const candidate = findNode(items, id)
            return candidate && !candidate.disabled
          })

          applySelection(next)
          setAnnouncement(text.selected(label))
          return
        }
      }

      if (multiple && (modifiers.metaKey || modifiers.ctrlKey)) {
        rangeAnchorRef.current = node.id

        if (current.has(node.id)) {
          applySelection([...current].filter((id) => id !== node.id))
          setAnnouncement(text.deselected(label))
        } else {
          applySelection([...current, node.id])
          setAnnouncement(text.selected(label))
        }

        return
      }

      rangeAnchorRef.current = node.id

      if (current.size === 1 && current.has(node.id)) {
        return
      }

      applySelection([node.id])
      setAnnouncement(text.selected(label))
    },
    [
      applySelection,
      getVisibleRows,
      items,
      selectedList,
      selectedRef,
      selectionEnabled,
      selectionMode,
      text,
    ],
  )

  const canApplyMove = useCallback(
    (move: TreeMove) =>
      isValidTreeMove(items, move) && !isNoopTreeMove(items, move) && (canMove?.(move) ?? true),
    [items, canMove],
  )

  const commitMove = useCallback(
    (move: TreeMove, label: string): boolean => {
      const overNode = findNode(items, move.overId)

      if (!overNode || !canApplyMove(move)) {
        return false
      }

      onMove?.(move)

      if (move.position === 'inside') {
        setExpanded(move.overId, true)
      }

      setAnnouncement(text.moved(label, getNodeText(overNode), positionText(text, move.position)))
      return true
    },
    [canApplyMove, items, onMove, setExpanded, text],
  )

  const { consumeClickSuppression, dragOverlay, dragWidth, previewHtml, startPointerDrag } =
    useTreePointerDrag({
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
    })

  const handleKeyboardDragKey = useTreeKeyboardDrag({
    canApplyMove,
    commitMove,
    dragRef,
    items,
    setAnnouncement,
    text,
    updateDrag,
  })

  const handleBlur = useCallback(
    (event: FocusEvent<HTMLDivElement>) => {
      handleBlurCapture(event)
      const dragState = dragRef.current

      if (dragState?.mode === 'keyboard') {
        const next = event.relatedTarget

        if (!(next instanceof Node && rootRef.current?.contains(next))) {
          const node = findNode(items, dragState.activeId)
          updateDrag(null)
          setAnnouncement(text.cancelled(node ? getNodeText(node) : dragState.activeId))
        }
      }
    },
    [handleBlurCapture, items, text, updateDrag],
  )

  const handleFocus = useCallback(
    (event: FocusEvent<HTMLUListElement>) => {
      const row = (event.target as Element).closest<HTMLElement>('[data-tree-row]')

      if (row?.dataset.treeId) {
        setFocusId(row.dataset.treeId)
      }

      onFocus?.(event)
    },
    [onFocus],
  )

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLUListElement>) => {
      onKeyDown?.(event)

      if (event.defaultPrevented) {
        return
      }

      const row = (event.target as Element).closest<HTMLElement>('[data-tree-row]')

      if (!row) {
        return
      }

      const rows = getVisibleRows()

      if (handleKeyboardDragKey(event, row, rows)) {
        return
      }

      if (event.key === ' ') {
        const node = row.dataset.treeId ? findNode(items, row.dataset.treeId) : undefined

        if (node) {
          if (selectionEnabled && !event.altKey) {
            event.preventDefault()
            selectNode(node, event)
            return
          }

          if (moveEnabled && !node.disabled) {
            event.preventDefault()
            updateDrag({ activeId: node.id, mode: 'keyboard' })
            setAnnouncement(text.pickedUp(getNodeText(node)))
            return
          }
        }
      }

      const index = rows.indexOf(row)

      // Right opens and Left closes, and the other way round from right to left.
      const key = getTreeKey(event.key, event.currentTarget)

      switch (key) {
        case 'ArrowDown':
          event.preventDefault()
          focusRow(rows[Math.min(index + 1, rows.length - 1)]?.dataset.treeId)
          return
        case 'ArrowUp':
          event.preventDefault()
          focusRow(rows[Math.max(index - 1, 0)]?.dataset.treeId)
          return
        case 'Home':
          event.preventDefault()
          focusRow(rows[0]?.dataset.treeId)
          return
        case 'End':
          event.preventDefault()
          focusRow(rows[rows.length - 1]?.dataset.treeId)
          return
        case 'ArrowRight': {
          event.preventDefault()
          const isExpanded = row.getAttribute('aria-expanded')

          if (isExpanded === 'false') {
            row.click()
            return
          }

          if (isExpanded === 'true') {
            const item = row.closest('li')
            const group = item?.querySelector<HTMLElement>('.m4x-tree__group')
            const child = group?.querySelector<HTMLElement>(
              '[data-tree-row]:not([aria-disabled="true"])',
            )
            focusRow(child?.dataset.treeId)
          }

          return
        }

        case 'ArrowLeft': {
          event.preventDefault()
          const isExpanded = row.getAttribute('aria-expanded')

          if (isExpanded === 'true') {
            row.click()
            return
          }

          const item = row.closest('li')
          const parentItem = item?.parentElement?.closest('li')
          const parentRow = parentItem?.querySelector<HTMLElement>('[data-tree-row]')
          focusRow(parentRow?.dataset.treeId)
          return
        }

        default:
          break
      }

      if (
        event.key.length === 1 &&
        event.key !== ' ' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault()
        typeaheadBuffer.current += event.key.toLowerCase()
        clearTimeout(typeaheadTimer.current)
        typeaheadTimer.current = setTimeout(() => {
          typeaheadBuffer.current = ''
        }, 500)

        const ordered = [...rows.slice(index + 1), ...rows.slice(0, index + 1)]
        const match = ordered.find((candidate) =>
          (candidate.dataset.treeText ?? '').toLowerCase().startsWith(typeaheadBuffer.current),
        )

        if (match) {
          focusRow(match.dataset.treeId)
        }
      }
    },
    [
      focusRow,
      getVisibleRows,
      handleKeyboardDragKey,
      items,
      moveEnabled,
      onKeyDown,
      selectNode,
      selectionEnabled,
      text,
      updateDrag,
    ],
  )

  const handleClickCapture = useCallback(
    (event: ReactMouseEvent<HTMLUListElement>) => {
      if (consumeClickSuppression()) {
        event.preventDefault()
        event.stopPropagation()
        return
      }

      onClickCapture?.(event)
    },
    [consumeClickSuppression, onClickCapture],
  )

  const renderedItems = useMemo(() => {
    if (drag?.mode !== 'pointer' || !drag.overId || !drag.position) {
      return items
    }

    const move: TreeMove = {
      activeId: drag.activeId,
      overId: drag.overId,
      position: drag.position,
    }

    if (!isValidTreeMove(items, move) || isNoopTreeMove(items, move)) {
      return items
    }

    return moveTreeNode(items, move)
  }, [drag, items])

  const context = useMemo<TreeContextValue>(
    () => ({
      activeId,
      addedIds,
      currentId,
      compact,
      expanded: expandedSet,
      focusId,
      presentIds,
      setFocusId,
      setExpanded,
      onNavigate,
      onAction,
      onCompactBranchClick,
      tabbableId,
      selectionEnabled,
      selected: selectedSet,
      selectNode,
      dragEnabled: moveEnabled,
      drag: drag
        ? {
            activeId: drag.activeId,
            overId: drag.overId,
            position: drag.position,
            mode: drag.mode,
          }
        : null,
      startPointerDrag,
    }),
    [
      activeId,
      addedIds,
      compact,
      currentId,
      drag,
      expandedSet,
      focusId,
      moveEnabled,
      presentIds,
      onNavigate,
      onAction,
      onCompactBranchClick,
      selectNode,
      selectedSet,
      selectionEnabled,
      setExpanded,
      startPointerDrag,
      tabbableId,
    ],
  )

  return (
    <treeContext.Provider value={context}>
      <div
        ref={rootRef}
        className="m4x-tree-root"
        data-tree-branch-transition={branchTransitioning ? '' : undefined}
        data-tree-dragging={drag ? '' : undefined}
        onPointerOver={handlePointerOver}
        onPointerLeave={handlePointerLeave}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlur}
      >
        <CurrentRail
          className="m4x-tree__rail"
          containerRef={rootRef}
          multiple
          selector=".m4x-tree__row[data-current]:not([data-disabled]), .m4x-tree__row[data-selected]:not([data-disabled])"
        />
        {highlightEnabled ? <Highlight className="m4x-tree__highlight" followTargetShape /> : null}
        <AutoSize animate={!branchTransitioning} axis="vertical" className="m4x-tree__size">
          <ul
            {...props}
            ref={setListRef}
            className={classNames(
              'm4x-tree',
              compact && 'm4x-tree--compact',
              showLines && 'm4x-tree--lines',
              className,
            )}
            dir={dir}
            lang={lang}
            style={style}
            onClickCapture={handleClickCapture}
            onDragStart={(event) => {
              if (moveEnabled) {
                event.preventDefault()
              }

              onDragStart?.(event)
            }}
            onFocus={handleFocus}
            onKeyDown={handleKeyDown}
          >
            <AnimatePresence initial={false}>
              {renderedItems.map((node) => (
                <TreeItem key={node.id} level={1} node={node} />
              ))}
            </AnimatePresence>
          </ul>
        </AutoSize>
        <span aria-live="polite" className="m4x-visually-hidden" role="status">
          {announcement}
        </span>
      </div>
      {drag?.mode === 'pointer' && drag.activeId && previewHtml ? (
        <DragOverlay className="m4x-tree__overlay" controller={dragOverlay} open width={dragWidth}>
          <div className="m4x-tree-root">
            <ul
              className={classNames(
                'm4x-tree',
                compact && 'm4x-tree--compact',
                showLines && 'm4x-tree--lines',
                className,
              )}
              dangerouslySetInnerHTML={{ __html: previewHtml }}
              dir={dir}
              lang={lang}
              style={style}
            />
          </div>
        </DragOverlay>
      ) : null}
    </treeContext.Provider>
  )
})
