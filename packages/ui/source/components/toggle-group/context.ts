import { createContext, useContext } from 'react'

import type { ToggleSize, ToggleVariant } from '../toggle/toggle.js'

export interface ToggleGroupStyleContextValue {
  variant: ToggleVariant
  size: ToggleSize
}

export const toggleGroupStyleContext = createContext<ToggleGroupStyleContextValue | null>(null)

export function useToggleGroupStyleContext(componentName: string): ToggleGroupStyleContextValue {
  const context = useContext(toggleGroupStyleContext)

  if (!context) {
    throw new Error(`${componentName} must be rendered inside a ToggleGroup.`)
  }

  return context
}
