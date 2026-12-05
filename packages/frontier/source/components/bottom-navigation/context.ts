import { createContext } from 'react'

export interface TBottomNavigationContext {
  value: string | undefined
  choose: (value: string) => void
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
}

export const bottomNavigationContext = createContext<TBottomNavigationContext | null>(null)
