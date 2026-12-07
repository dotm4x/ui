import { useEffect } from 'react'

import { useMediaStore } from './player.js'

interface TMediaSessionOptions {
  seekSeconds: number
  artist?: string | undefined
  artwork?: string | undefined
  onNext?: (() => void) | undefined
  onPrevious?: (() => void) | undefined
  title?: string | undefined
}

/**
 * Names the media in the system's controls, such as a lock screen, and lets them
 * drive the player. Only a player that has started claims them.
 */
export function useMediaSession({
  artist,
  artwork,
  onNext,
  onPrevious,
  seekSeconds,
  title,
}: TMediaSessionOptions): void {
  const started = useMediaStore((state) => state.started)
  const currentTime = useMediaStore((state) => state.currentTime)
  const play = useMediaStore((state) => state.play)
  const pause = useMediaStore((state) => state.pause)
  const seek = useMediaStore((state) => state.seek)

  useEffect(() => {
    if (!started || !('mediaSession' in navigator) || title === undefined) {
      return
    }

    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist: artist ?? '',
      artwork: artwork === undefined ? [] : [{ src: artwork }],
    })
  }, [artist, artwork, started, title])

  useEffect(() => {
    if (!started || !('mediaSession' in navigator)) {
      return undefined
    }

    const handlers: [MediaSessionAction, MediaSessionActionHandler | null][] = [
      ['play', () => void play().catch(() => undefined)],
      ['pause', pause],
      [
        'seekbackward',
        () => void seek(Math.max(currentTime - seekSeconds, 0)).catch(() => undefined),
      ],
      ['seekforward', () => void seek(currentTime + seekSeconds).catch(() => undefined)],
      ['previoustrack', onPrevious ?? null],
      ['nexttrack', onNext ?? null],
    ]

    handlers.forEach(([action, handler]) => {
      navigator.mediaSession.setActionHandler(action, handler)
    })

    return () => {
      handlers.forEach(([action]) => {
        navigator.mediaSession.setActionHandler(action, null)
      })
    }
  }, [currentTime, onNext, onPrevious, pause, play, seek, seekSeconds, started])
}
