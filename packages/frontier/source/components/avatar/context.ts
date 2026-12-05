import { createContext, useContext } from 'react'

export interface AvatarContextValue {
  activeSource: string | null
  loadedSource: string | null
  setLoadedSource: (source: string | null) => void
}

export const avatarContext = createContext<AvatarContextValue | null>(null)

export function useAvatarContext(): AvatarContextValue {
  const context = useContext(avatarContext)

  if (!context) {
    throw new Error('Avatar.Image and Avatar.Fallback must be used within Avatar.')
  }

  return context
}
