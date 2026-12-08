import { createContext, useContext } from 'react'

import type { LightboxItem } from './types.js'

export interface LightboxContextValue {
  readonly count: number
  /** Which way people went to reach the shown picture. */
  readonly direction: 'forward' | 'backward'
  readonly goTo: (index: number) => void
  readonly index: number
  readonly item: LightboxItem | undefined
  readonly items: readonly LightboxItem[]
  readonly next: () => void
  readonly nextAvailable: boolean
  readonly previous: () => void
  readonly previousAvailable: boolean
}

export const lightboxContext = createContext<LightboxContextValue | null>(null)

export function useLightboxContext(componentName: string): LightboxContextValue {
  const context = useContext(lightboxContext)

  if (!context) {
    throw new Error(`${componentName} must be used within Lightbox.`)
  }

  return context
}
