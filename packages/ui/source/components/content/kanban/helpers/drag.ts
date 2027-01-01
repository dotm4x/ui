import type { KanbanColumn, KanbanColumnMove } from '../types.js'

export interface KanbanTarget {
  columnId: string
  index: number
}

export interface KanbanDropTarget extends KanbanTarget {
  offset: number
}

interface KanbanTargetDescription {
  columnTitle: string
  position: number
  total: number
}

export function describeTarget(
  columns: readonly KanbanColumn[],
  cardId: string,
  target: KanbanTarget,
): KanbanTargetDescription | undefined {
  const column = columns.find((candidate) => candidate.id === target.columnId)

  if (!column || !Number.isInteger(target.index)) {
    return undefined
  }

  const activeInColumn = column.cards.some((card) => card.id === cardId)
  const max = activeInColumn ? column.cards.length - 1 : column.cards.length

  if (target.index < 0 || target.index > max) {
    return undefined
  }

  return {
    columnTitle: column.title,
    position: target.index + 1,
    total: activeInColumn ? column.cards.length : column.cards.length + 1,
  }
}

export function cardIdOf(card: Element | null | undefined): string | undefined {
  if (!card) {
    return undefined
  }

  const marker = card.querySelector<HTMLElement>('[data-kanban-card]')
  return marker?.dataset.kanbanCard
}

export function findHandle(root: HTMLElement | null, cardId: string): HTMLButtonElement | null {
  if (!root) {
    return null
  }

  for (const card of root.querySelectorAll<HTMLElement>('.m4x-kanban__card')) {
    if (cardIdOf(card) !== cardId) {
      continue
    }

    const button = card.querySelector<HTMLButtonElement>('button')

    if (button) {
      return button
    }
  }

  return null
}

export function findPointerTarget(
  root: HTMLElement | null,
  event: PointerEvent,
  activeCardId: string,
): KanbanDropTarget | null {
  if (!root) {
    return null
  }

  const columnElements = Array.from(root.querySelectorAll<HTMLElement>('[data-kanban-column]'))
    .filter((column) => !column.hasAttribute('data-collapsed'))
    .filter((column) => !column.closest('[data-collapsed]'))
  const hasColumnLayout = columnElements.some((column) => {
    const rect = column.getBoundingClientRect()
    return rect.width > 0 || rect.height > 0
  })
  let column: HTMLElement | null = null

  if (hasColumnLayout) {
    for (const candidate of columnElements) {
      const rect = candidate.getBoundingClientRect()

      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        column = candidate
        break
      }
    }
  } else if (event.target instanceof Element) {
    column = event.target.closest<HTMLElement>('[data-kanban-column]')
  }

  if (!column) {
    return null
  }

  const columnId = column.dataset.kanbanColumn

  if (!columnId) {
    return null
  }

  const columnRect = column.getBoundingClientRect()
  const cardElements = Array.from(column.querySelectorAll<HTMLElement>('.m4x-kanban__card')).filter(
    (card) => cardIdOf(card) !== activeCardId,
  )
  let index = cardElements.length

  for (let cardIndex = 0; cardIndex < cardElements.length; cardIndex += 1) {
    const card = cardElements[cardIndex]

    if (!card) {
      continue
    }

    const rect = card.getBoundingClientRect()

    if (event.clientY < rect.top + rect.height / 2) {
      index = cardIndex
      break
    }
  }

  let offset = Math.max(0, event.clientY - columnRect.top)

  if (cardElements.length > 0) {
    const lastCard = cardElements[cardElements.length - 1]
    const nextCard = cardElements[index]

    if (nextCard) {
      offset = nextCard.getBoundingClientRect().top - columnRect.top
    } else if (lastCard) {
      offset = lastCard.getBoundingClientRect().bottom - columnRect.top
    }
  }

  return { columnId, index, offset: Math.max(0, offset) }
}

export function sameTarget(left: KanbanDropTarget | null, right: KanbanDropTarget | null): boolean {
  if (left === right) {
    return true
  }

  if (!left || !right) {
    return false
  }

  return (
    left.columnId === right.columnId && left.index === right.index && left.offset === right.offset
  )
}

export function findColumnMove(
  columns: readonly KanbanColumn[],
  nextIds: readonly string[],
): KanbanColumnMove | undefined {
  const currentIds = columns.map((column) => column.id)

  if (nextIds.length !== currentIds.length) {
    return undefined
  }

  for (let from = 0; from < currentIds.length; from += 1) {
    const columnId = currentIds[from]

    if (!columnId) {
      continue
    }

    const index = nextIds.indexOf(columnId)

    if (index < 0 || index === from) {
      continue
    }

    const next = currentIds.filter((_, candidate) => candidate !== from)
    next.splice(index, 0, columnId)

    if (next.every((id, candidate) => id === nextIds[candidate])) {
      return { columnId, index }
    }
  }

  return undefined
}
