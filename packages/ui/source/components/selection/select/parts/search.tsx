import { forwardRef, type KeyboardEvent, useContext } from 'react'

import { SearchField } from '../../../fields/search-field/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMessages } from '../../../internal/i18n/messages.js'
import { selectSearchContext } from '../context.js'
import { messages } from '../messages.js'
import type { SelectSearchProps } from '../types.js'

// Keys the field keeps for itself. Escape closes the popup, and the arrows move to the options.
const kept = new Set(['Escape', 'Enter', 'Tab', 'ArrowDown', 'ArrowUp'])

/**
 * Filters the options of the select by the text typed here. Place it at the top of
 * `Select.Content`; the options it hides are no longer rendered.
 */
export const SelectSearch = forwardRef<HTMLInputElement, SelectSearchProps>(function SelectSearch(
  { className, ...props },
  ref,
) {
  const text = useMessages(messages)
  const search = useContext(selectSearchContext)

  if (search === null) {
    return null
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.key === 'ArrowDown') {
      event.currentTarget
        .closest<HTMLElement>('.m4x-select__popup')
        ?.querySelector<HTMLElement>('[role="option"]:not([aria-disabled="true"])')
        ?.focus()
    }

    // Escape with text clears the field and keeps the list open; without text it closes the list.
    const clears = event.key === 'Escape' && search !== null && search.query !== ''

    // Letters, Space, Home and End belong to the field, not to the list's typeahead.
    if (clears || !kept.has(event.key)) {
      event.stopPropagation()
    }
  }

  return (
    <div className={classNames('m4x-select__search', className)} onKeyDown={handleKeyDown}>
      <SearchField
        aria-label={text.search}
        placeholder={text.search}
        value={search.query}
        onValueChange={search.setQuery}
        {...props}
        ref={ref}
      />
    </div>
  )
})
