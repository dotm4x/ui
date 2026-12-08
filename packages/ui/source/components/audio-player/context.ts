import { createContext, type RefObject, useContext } from 'react'

import type { AudioTrack } from './types.js'

export interface PlaylistContext {
  artist: string | undefined
  artwork: string | undefined
  /** The rendered `<audio>`, so that a change of track can go on playing. */
  audio: RefObject<HTMLAudioElement | null>
  index: number
  select: (index: number) => void
  title: string | undefined
  tracks: readonly AudioTrack[]
}

export const playlistContext = createContext<PlaylistContext | null>(null)

export function usePlaylist(): PlaylistContext {
  const context = useContext(playlistContext)

  if (!context) {
    throw new Error('AudioPlayer parts must be rendered inside AudioPlayer.Root.')
  }

  return context
}
