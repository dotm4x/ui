import { createContext, type RefObject, useContext } from 'react'

import type { SheetSide } from './types.js'

/** One mounted sheet in the stack, used to close it and the sheets in front of it. */
export interface SheetStackEntry {
  popupRef: RefObject<HTMLElement | null>
  close: () => void
  closeOnBackdropClickRef: RefObject<boolean>
}

export interface SheetContextValue {
  closeOnBackdropClickRef: RefObject<boolean>
  side: SheetSide
  stackEntry: SheetStackEntry
}

export const sheetContext = createContext<SheetContextValue | null>(null)

export function useSheetContext(componentName: string): SheetContextValue {
  const context = useContext(sheetContext)

  if (!context) {
    throw new Error(`${componentName} must be used within Sheet.`)
  }

  return context
}
