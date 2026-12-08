import type { CommandGroup, CommandItem, CommandProps } from '../types.js'

export function isCommandGroup(entry: CommandItem | CommandGroup): entry is CommandGroup {
  return 'items' in entry
}

export function isGroupedCommandList(
  items: CommandProps['items'],
): items is readonly CommandGroup[] {
  const [first] = items

  return first !== undefined && isCommandGroup(first)
}

/**
 * Default filter. Every whitespace-separated term of the query must appear in the
 * label, description, or keywords, ignoring case.
 */
export function matchesCommandQuery(item: CommandItem, query: string): boolean {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)

  if (terms.length === 0) {
    return true
  }

  const searchableText = [item.label, item.description, ...(item.keywords ?? [])]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  return terms.every((term) => searchableText.includes(term))
}

/** How well the name answers the query: the lower, the better. */
function nameRank(label: string, query: string): number {
  const name = label.toLowerCase()

  if (name === query) {
    return 0
  }

  if (name.startsWith(query)) {
    return 1
  }

  if (name.split(/[\s-]+/).some((word) => word.startsWith(query))) {
    return 2
  }

  return name.includes(query) ? 3 : 4
}

/**
 * Puts what is named after the query before what only mentions it, and the group that holds the best
 * one first. Items that answer equally well keep their order.
 */
export function rankCommands(items: CommandProps['items'], query: string): CommandProps['items'] {
  const wanted = query.trim().toLowerCase()

  if (!wanted) {
    return items
  }

  const byName = (list: readonly CommandItem[]): CommandItem[] =>
    [...list].sort((a, b) => nameRank(a.label, wanted) - nameRank(b.label, wanted))

  if (!isGroupedCommandList(items)) {
    return byName(items)
  }

  return items
    .map((group) => {
      const sorted = byName(group.items)

      return { ...group, items: sorted, best: nameRank(sorted[0]?.label ?? '', wanted) }
    })
    .sort((a, b) => a.best - b.best)
    .map(({ best: _best, ...group }) => group)
}
