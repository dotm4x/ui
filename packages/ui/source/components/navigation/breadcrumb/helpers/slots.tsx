import { type ComponentType, isValidElement, type ReactNode } from 'react'

import { ChevronRight } from '../../../../icons/index.js'
import { DropdownMenu } from '../../../overlays/dropdown-menu/dropdown-menu.js'
import { BreadcrumbDropdown, BreadcrumbDropdownItem } from '../parts/dropdown.js'
import { BreadcrumbItem } from '../parts/item.js'
import type { BreadcrumbDropdownProps, BreadcrumbItemProps } from '../types.js'

import '../../../internal/styles/mirrored.css'

export const minVisibleItems = 3

export const defaultSeparator = <ChevronRight className="m4x-mirrored" aria-hidden="true" />

/** Renders one hidden entry as a menu row. Unknown children are skipped. */
export function renderHiddenEntry(entry: ReactNode): ReactNode {
  if (isValidElement<BreadcrumbItemProps>(entry) && entry.type === BreadcrumbItem) {
    const { href, current, children } = entry.props

    if (href === undefined || current) {
      return (
        <DropdownMenu.Item key={entry.key} disabled>
          {children}
        </DropdownMenu.Item>
      )
    }

    return (
      <BreadcrumbDropdownItem key={entry.key} href={href}>
        {children}
      </BreadcrumbDropdownItem>
    )
  }

  if (isValidElement<BreadcrumbDropdownProps>(entry) && entry.type === BreadcrumbDropdown) {
    const { label, children } = entry.props

    return (
      <DropdownMenu.Group key={entry.key}>
        <DropdownMenu.GroupLabel>{label}</DropdownMenu.GroupLabel>
        {children}
      </DropdownMenu.Group>
    )
  }

  return null
}

/**
 * Returns the entries to render. When collapsing applies, the first entry
 * and the trailing entries stay visible, and the middle entries move into an
 * ellipsis slot.
 */
export function getSlots(
  entries: ReactNode[],
  maxVisibleItems: number | undefined,
  Collapsed: ComponentType<{ entries: ReactNode[] }>,
): ReactNode[] {
  if (maxVisibleItems === undefined) {
    return entries
  }

  const limit = Math.max(minVisibleItems, Math.floor(maxVisibleItems))

  if (entries.length <= limit) {
    return entries
  }

  const trailingCount = limit - 2
  const hidden = entries.slice(1, entries.length - trailingCount)

  return [
    entries[0],
    <Collapsed key="collapsed" entries={hidden} />,
    ...entries.slice(entries.length - trailingCount),
  ]
}
