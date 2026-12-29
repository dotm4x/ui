import { measureTarget } from '../../../effects/highlight/use-animated-highlight.js'
import { isRightToLeft } from '../../../internal/helpers/is-right-to-left.js'
import type { Texts } from '../messages.js'
import type { TreeDropPosition } from '../types.js'

export interface TreeDragInternal {
  activeId: string
  mode: 'pointer' | 'keyboard'
  overId?: string | undefined
  position?: TreeDropPosition | undefined
  side?: 'before' | 'after' | undefined
}

export function getSlotRect(
  container: HTMLElement | null,
  row: HTMLElement | null | undefined,
): { left: number; top: number; width: number; height: number } | null {
  if (!container || !row) {
    return null
  }

  const bounds = measureTarget(container, row)
  if (!bounds) {
    return null
  }

  const box = container.getBoundingClientRect()
  return {
    left: box.left + bounds.left,
    top: box.top + bounds.top,
    width: bounds.width,
    height: bounds.height,
  }
}

export function positionText(text: Texts, position: TreeDropPosition): string {
  if (position === 'before') {
    return text.before
  }

  if (position === 'after') {
    return text.after
  }

  return text.inside
}

export interface TreeRowBox {
  height: number
  left: number
  right: number
  top: number
}

export function measureRowBox(
  root: HTMLElement,
  rootRect: DOMRect,
  candidate: HTMLElement,
): TreeRowBox | null {
  const rowRect = candidate.getBoundingClientRect()
  const layout = measureTarget(root, candidate)
  const height = layout && layout.height > 0 ? layout.height : rowRect.height

  if (height <= 0) {
    return null
  }

  const top = layout && layout.height > 0 ? rootRect.top + layout.top : rowRect.top
  const itemRect = candidate.closest<HTMLElement>('.m4x-tree__item')?.getBoundingClientRect()
  const hasItemWidth = itemRect !== undefined && itemRect.width > 0

  return {
    height,
    left: hasItemWidth ? itemRect.left : rowRect.left,
    right: hasItemWidth ? itemRect.right : rowRect.right,
    top,
  }
}

const dragPreviewAttributes = ['data-dragged', 'data-highlighted', 'aria-current'] as const

export function createDragPreview(element: HTMLElement): string {
  const clone = element.cloneNode(true) as HTMLElement
  const strip = (node: Element) => {
    for (const attribute of dragPreviewAttributes) {
      node.removeAttribute(attribute)
    }
  }

  strip(clone)
  clone
    .querySelectorAll(dragPreviewAttributes.map((attribute) => `[${attribute}]`).join(', '))
    .forEach(strip)
  clone.setAttribute('aria-hidden', 'true')
  clone.setAttribute('inert', '')
  return clone.outerHTML
}

const mirroredArrowKeys: { [key: string]: string } = {
  ArrowLeft: 'ArrowRight',
  ArrowRight: 'ArrowLeft',
}

export function getTreeKey(key: string, element: Element): string {
  return (isRightToLeft(element) ? mirroredArrowKeys[key] : undefined) ?? key
}
