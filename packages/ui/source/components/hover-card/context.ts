import { createContext } from 'react'

export interface HoverCardContextValue {
  readonly closeDelay: number
  readonly openDelay: number
}

export const hoverCardContext = createContext<HoverCardContextValue>({
  closeDelay: 200,
  openDelay: 400,
})
