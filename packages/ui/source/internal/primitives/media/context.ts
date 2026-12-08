import { createContext, useContext } from 'react'

import type { MediaPlayerLabels } from '../../../components/media-player/index.js'

export interface MediaContext {
  labels: MediaPlayerLabels
  mediaElement: HTMLMediaElement | null
  seekSeconds: number
  setMediaElement: (element: HTMLMediaElement | null) => void
}

export const mediaContext = createContext<MediaContext | null>(null)

export function useMediaContext(): MediaContext {
  const context = useContext(mediaContext)

  if (!context) {
    throw new Error('Media player parts must be rendered inside their player Root.')
  }

  return context
}
