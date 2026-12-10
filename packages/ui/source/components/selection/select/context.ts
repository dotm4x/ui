import { createContext } from 'react'

/** The text of `Select.Search`, shared with the items it filters. Without a root it is `null`. */
export interface SelectSearchState {
  query: string
  setQuery: (query: string) => void
}

export const selectSearchContext = createContext<SelectSearchState | null>(null)
