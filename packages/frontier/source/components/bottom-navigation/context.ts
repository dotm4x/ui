import { createContext } from 'react'

export interface TBottomNavigationContext {
  value: string | undefined
  choose: (value: string) => void
}

export const bottomNavigationContext = createContext<TBottomNavigationContext | null>(null)
