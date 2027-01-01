'use client'

import { AnimatePresence, useIsPresent, useReducedMotion } from 'motion/react'
import {
  type ReactElement,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useId,
  useState,
} from 'react'

import { ChevronDown } from '../../../../icons/index.js'
import { durationBase, easingStandard } from '../../../../styles/motion.js'
import { Collapsible } from '../../../content/collapsible/collapsible.js'
import { DragLayoutItem } from '../../../internal/primitives/drag/index.js'
import { Tooltip } from '../../../overlays/tooltip/tooltip.js'
import { useTreeContext } from '../context.js'
import { getNodeText } from '../helpers/tree.js'
import type { TreeNode } from '../types.js'

// Longer than the last row of a branch takes: five steps of delay plus the enter duration.
const staggerDuration = 600

function RowContent({ branch, node }: { branch: boolean; node: TreeNode }): ReactNode {
  return (
    <>
      {node.icon ? (
        <span aria-hidden="true" className="m4x-tree__icon">
          {node.icon}
        </span>
      ) : null}
      <span className="m4x-tree__label">{node.label}</span>
      {branch ? <ChevronDown aria-hidden="true" className="m4x-tree__chevron" /> : null}
    </>
  )
}

function MaybeTooltip({
  compact,
  text,
  children,
}: {
  compact: boolean
  text: string
  children: ReactElement<{ 'aria-describedby'?: string | undefined }>
}): ReactElement {
  if (!compact) {
    return children
  }

  return (
    <Tooltip content={text} side="right">
      {children as ReactElement<{ 'aria-describedby'?: string }>}
    </Tooltip>
  )
}

export interface TreeItemProps {
  node: TreeNode
  level: number
}

/** Renders one tree node and, recursively, its children. */
export function TreeItem({ node, level }: TreeItemProps): ReactElement {
  const {
    activeId,
    addedIds,
    compact,
    currentId,
    drag,
    dragEnabled,
    expanded,
    onAction,
    onNavigate,
    onCompactBranchClick,
    presentIds,
    selectNode,
    selected,
    selectionEnabled,
    setExpanded,
    startPointerDrag,
    tabbableId,
  } = useTreeContext('TreeItem')
  const [beenOpened, setHasBeenOpened] = useState(false)
  const [entering] = useState(() => addedIds.has(node.id))
  const presentInList = useIsPresent()
  const contentId = useId()
  const expandedState = expanded.has(node.id)

  // The stagger lasts only while the branch moves. CSS animations start over when the tree is
  // inserted again, such as when a router carries it into the next page.
  useEffect(() => {
    if (!beenOpened) {
      return undefined
    }

    const timer = setTimeout(() => {
      setHasBeenOpened(false)
    }, staggerDuration)

    return () => {
      clearTimeout(timer)
    }
  }, [beenOpened, expandedState])
  const reduceMotion = useReducedMotion() ?? false
  const animateItem = drag === null && !reduceMotion
  const itemMotion = {
    initial: animateItem && entering ? { opacity: 0, y: 4 } : false,
    animate: animateItem
      ? {
          opacity: 1,
          y: 0,
          transition: { duration: durationBase, ease: easingStandard },
        }
      : { opacity: 1, y: 0 },
    exit:
      animateItem && !presentIds.has(node.id)
        ? {
            opacity: 0,
            y: -4,
            transition: { duration: durationBase, ease: easingStandard },
          }
        : { opacity: 0, transition: { duration: 0 } },
  }

  const branch = Boolean(node.children && node.children.length > 0)
  const active = activeId === node.id
  const isSelected = selected.has(node.id)
  const dragging = drag?.activeId === node.id
  const pointerDragged = dragging && drag.mode === 'pointer'
  const dropPosition = drag?.overId === node.id ? drag.position : undefined
  const text = getNodeText(node) || node.id
  const rowProps = {
    'data-tree-level': level,
    'data-tree-id': node.id,
    'data-tree-row': '',
    'data-tree-text': text,
    'data-dragged': pointerDragged ? '' : undefined,
    'data-dragging': dragging ? '' : undefined,
    'data-drop-position': dropPosition,
    'data-selected': isSelected ? '' : undefined,
    tabIndex: !node.disabled && node.id === tabbableId ? 0 : -1,
    onPointerDown: dragEnabled
      ? (event: ReactPointerEvent<HTMLElement>) => {
          startPointerDrag(node, event)
        }
      : undefined,
  }

  const itemProps = {
    'data-dragged': pointerDragged ? '' : undefined,
    'data-drop-position': dropPosition,
    'data-entering': entering ? '' : undefined,
    'data-exiting': presentInList ? undefined : '',
  }

  function withActions(
    row: ReactElement<{ 'aria-describedby'?: string | undefined }>,
  ): ReactElement<{ 'aria-describedby'?: string | undefined }> {
    if (!node.actions) {
      return row
    }

    return (
      <div className="m4x-tree__row-group" data-selected={isSelected ? '' : undefined}>
        {row}
        <span className="m4x-tree__actions">{node.actions}</span>
      </div>
    )
  }

  if (branch) {
    const trigger = (
      <button
        {...rowProps}
        aria-controls={contentId}
        aria-disabled={node.disabled ? true : undefined}
        aria-expanded={compact ? false : expandedState}
        className="m4x-tree__row m4x-tree__row--branch"
        data-current={node.id === currentId ? '' : undefined}
        disabled={node.disabled}
        onClick={(event) => {
          selectNode(node, event)

          if (compact) {
            onCompactBranchClick?.()
            return
          }

          // Mark the branch on every toggle, so a branch that starts open can
          // also play its exit the first time it closes.
          setHasBeenOpened(true)
          setExpanded(node.id, !expandedState)
        }}
        type="button"
      >
        <RowContent branch node={node} />
      </button>
    )

    return (
      <DragLayoutItem {...itemProps} {...itemMotion} className="m4x-tree__item">
        <Collapsible
          className="m4x-tree__branch"
          data-tree-stagger={beenOpened ? 'true' : undefined}
          open={expandedState}
        >
          <MaybeTooltip compact={compact} text={text}>
            {withActions(trigger)}
          </MaybeTooltip>
          <Collapsible.Content className="m4x-tree__group-content" id={contentId}>
            <ul className="m4x-tree__group" hidden={compact || undefined}>
              <AnimatePresence initial={false}>
                {node.children?.map((child) => (
                  <TreeItem key={child.id} level={level + 1} node={child} />
                ))}
              </AnimatePresence>
            </ul>
          </Collapsible.Content>
        </Collapsible>
      </DragLayoutItem>
    )
  }

  const content = <RowContent branch={false} node={node} />

  if (node.href) {
    const row = (
      <a
        {...rowProps}
        aria-current={active ? 'page' : undefined}
        aria-disabled={node.disabled ? true : undefined}
        className="m4x-tree__row"
        data-current={node.id === currentId ? '' : undefined}
        href={node.disabled ? undefined : node.href}
        onClick={(event) => {
          if (node.disabled) {
            event.preventDefault()
            return
          }

          selectNode(node, event)
          onNavigate?.(node)
        }}
      >
        {content}
      </a>
    )

    return (
      <DragLayoutItem {...itemProps} {...itemMotion} className="m4x-tree__item">
        <MaybeTooltip compact={compact} text={text}>
          {withActions(row)}
        </MaybeTooltip>
      </DragLayoutItem>
    )
  }

  if (onAction) {
    const row = (
      <button
        {...rowProps}
        aria-disabled={node.disabled ? true : undefined}
        className="m4x-tree__row"
        disabled={node.disabled}
        onClick={(event) => {
          selectNode(node, event)
          onAction(node)
        }}
        type="button"
      >
        {content}
      </button>
    )

    return (
      <DragLayoutItem {...itemProps} {...itemMotion} className="m4x-tree__item">
        <MaybeTooltip compact={compact} text={text}>
          {withActions(row)}
        </MaybeTooltip>
      </DragLayoutItem>
    )
  }

  if (selectionEnabled) {
    const row = (
      <button
        {...rowProps}
        aria-disabled={node.disabled ? true : undefined}
        className="m4x-tree__row"
        disabled={node.disabled}
        onClick={(event) => {
          selectNode(node, event)
        }}
        type="button"
      >
        {content}
      </button>
    )

    return (
      <DragLayoutItem {...itemProps} {...itemMotion} className="m4x-tree__item">
        <MaybeTooltip compact={compact} text={text}>
          {withActions(row)}
        </MaybeTooltip>
      </DragLayoutItem>
    )
  }

  const row = (
    <div
      {...rowProps}
      aria-disabled={node.disabled ? true : undefined}
      className="m4x-tree__row"
      tabIndex={dragEnabled ? rowProps.tabIndex : -1}
    >
      {content}
    </div>
  )

  return (
    <DragLayoutItem {...itemProps} {...itemMotion} className="m4x-tree__item">
      <MaybeTooltip compact={compact} text={text}>
        {withActions(row)}
      </MaybeTooltip>
    </DragLayoutItem>
  )
}
