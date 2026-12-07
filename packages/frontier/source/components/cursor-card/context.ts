import { createContext } from 'react'

import type { CursorCardPosition } from './types.js'

export interface CursorCardSettings {
  readonly closeDelay: number
  readonly openDelay: number
  readonly track: (position: CursorCardPosition) => void
}

const emptyPosition: CursorCardPosition = { height: 0, width: 0, x: 0, y: 0 }

export const cursorCardSettingsContext = createContext<CursorCardSettings>({
  closeDelay: 0,
  openDelay: 0,
  track: () => undefined,
})

export const cursorCardPositionContext = createContext<CursorCardPosition>(emptyPosition)
