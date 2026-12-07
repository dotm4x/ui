import { createContext, useContext } from 'react'

import type { TMediaPlayerLabels } from '../../../components/media-player/index.js'

export const defaultMediaLabels: TMediaPlayerLabels = {
  audioPlayer: 'Audio player',
  audioTrack: 'Audio track',
  auto: 'Auto',
  captions: 'Captions',
  enterFullscreen: 'Enter full screen',
  enterPictureInPicture: 'Picture in picture',
  error: 'This media could not be played.',
  exitFullscreen: 'Exit full screen',
  exitPictureInPicture: 'Exit picture in picture',
  live: 'Live',
  loading: 'Loading media',
  loop: 'Repeat',
  mute: 'Mute',
  next: 'Next track',
  off: 'Off',
  pause: 'Pause',
  play: 'Play',
  playlist: 'Playlist',
  previous: 'Previous track',
  quality: 'Quality',
  remotePlayback: 'Play on another device',
  retry: 'Try again',
  seek: 'Seek',
  seekBackward: (seconds) => `Back ${String(seconds)} seconds`,
  seekForward: (seconds) => `Forward ${String(seconds)} seconds`,
  settings: 'Settings',
  speed: 'Playback speed',
  toggleTime: 'Switch between elapsed and remaining time',
  unmute: 'Unmute',
  videoPlayer: 'Video player',
  volume: 'Volume',
}

export interface TMediaContext {
  labels: TMediaPlayerLabels
  mediaElement: HTMLMediaElement | null
  seekSeconds: number
  setMediaElement: (element: HTMLMediaElement | null) => void
}

export const mediaContext = createContext<TMediaContext | null>(null)

export function useMediaContext(): TMediaContext {
  const context = useContext(mediaContext)

  if (!context) {
    throw new Error('Media player parts must be rendered inside their player Root.')
  }

  return context
}
