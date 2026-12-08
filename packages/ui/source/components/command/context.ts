import { createContext, useContext } from 'react'

import type { CommandItem } from './types.js'

export interface CommandContextValue {
  selectItem: (item: CommandItem) => void
}

export const commandContext = createContext<CommandContextValue | null>(null)

export function useCommandContext(componentName: string): CommandContextValue {
  const context = useContext(commandContext)

  if (!context) {
    throw new Error(`${componentName} must be used within Command.`)
  }

  return context
}
