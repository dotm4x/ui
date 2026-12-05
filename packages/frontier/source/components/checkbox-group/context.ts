import { createContext, useContext } from 'react'

export interface CheckboxGroupContextValue {
  selectedValues: readonly string[]
  disabled: boolean
  onToggle: (value: string, checked: boolean) => void
}

export const checkboxGroupContext = createContext<CheckboxGroupContextValue | null>(null)

export function useCheckboxGroupContext(): CheckboxGroupContextValue {
  const context = useContext(checkboxGroupContext)

  if (!context) {
    throw new Error('CheckboxGroup.Item must be rendered inside a CheckboxGroup.')
  }

  return context
}
