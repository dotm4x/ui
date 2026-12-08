import { createContext, useContext } from 'react'

import type { ControlGroupOrientation } from './types.js'

export const controlGroupOrientationContext = createContext<ControlGroupOrientation | null>(null)

export function useControlGroupOrientation(): ControlGroupOrientation | null {
  return useContext(controlGroupOrientationContext)
}
