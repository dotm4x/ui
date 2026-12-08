import { createContext, useContext } from 'react'

import type { NavigationMenuLayout } from './types.js'

export interface NavigationMenuContext {
  layout: NavigationMenuLayout
  value: string | null
  setValue: (value: string | null) => void
}

export interface NavigationMenuItemContext {
  value: string
  open: boolean
  triggerId: string
  panelId: string
}

const defaultContext: NavigationMenuContext = {
  layout: 'inline',
  value: null,
  setValue: () => undefined,
}

export const navigationMenuContext = createContext<NavigationMenuContext>(defaultContext)

export const navigationMenuItemContext = createContext<NavigationMenuItemContext | null>(null)

export function useNavigationMenuContext(): NavigationMenuContext {
  return useContext(navigationMenuContext)
}

export function useNavigationMenuItemContext(): NavigationMenuItemContext | null {
  return useContext(navigationMenuItemContext)
}

/** The id its label takes, so the group is named by it. */
export const navigationMenuGroupContext = createContext<string | undefined>(undefined)
