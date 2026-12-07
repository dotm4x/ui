import { createContext, type RefObject, useContext } from 'react'

import type { TAudioTrack } from './types.js'

export interface TPlaylistContext {
  artist: string | undefined
  artwork: string | undefined
  /** The rendered `<audio>`, so that a change of track can go on playing. */
  audio: RefObject<HTMLAudioElement | null>
  index: number
  select: (index: number) => void
  title: string | undefined
  tracks: readonly TAudioTrack[]
}

export const playlistContext = createContext<TPlaylistContext | null>(null)

export function usePlaylist(): TPlaylistContext {
  const context = useContext(playlistContext)

  if (!context) {
    throw new Error('AudioPlayer parts must be rendered inside AudioPlayer.Root.')
  }

  return context
}
