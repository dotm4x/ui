import { createContext, useContext } from 'react'

import type { StepperOrientation, StepperStatus } from './types.js'

export interface StepperContextValue {
  readonly completedLabel: string
  readonly current: number
  readonly interactive: boolean
  readonly orientation: StepperOrientation
  readonly select: (value: number) => void
}

export interface StepperItemContextValue {
  readonly status: StepperStatus
  readonly value: number
}

export const stepperContext = createContext<StepperContextValue | null>(null)

export const stepperItemContext = createContext<StepperItemContextValue | null>(null)

export function useStepperContext(): StepperContextValue {
  const context = useContext(stepperContext)

  if (!context) {
    throw new Error('Stepper parts must be rendered inside Stepper.')
  }

  return context
}

export function useStepperItem(): StepperItemContextValue {
  const context = useContext(stepperItemContext)

  if (!context) {
    throw new Error(
      'Stepper.Indicator, Stepper.Title, and Stepper.Description must be rendered inside Stepper.Item.',
    )
  }

  return context
}
