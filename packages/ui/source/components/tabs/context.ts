import { createContext } from 'react'

import type { TabsOrientation } from './types.js'

export interface TabsPanelContextValue {
  orientation: TabsOrientation
  previousValue: { current: string | null }
  value: string | null
}

export const tabsPanelContext = createContext<TabsPanelContextValue | null>(null)
