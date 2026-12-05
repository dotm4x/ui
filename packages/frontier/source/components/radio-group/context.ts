import { createContext, useContext } from 'react'

export interface RadioGroupContextValue {
  name: string
  selectedValue: string | undefined
  disabled: boolean
  required: boolean
  onSelect: (value: string) => void
}

export const radioGroupContext = createContext<RadioGroupContextValue | null>(null)

export function useRadioGroupContext(componentName: string): RadioGroupContextValue {
  const context = useContext(radioGroupContext)

  if (!context) {
    throw new Error(`${componentName} must be rendered inside a RadioGroup.`)
  }

  return context
}
