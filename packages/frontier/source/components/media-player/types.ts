export type TMediaAvailability = 'available' | 'unavailable' | 'unsupported'

export interface TMediaCue {
  endTime: number
  startTime: number
  text: string
}

export interface TMediaTextTrack {
  id: string
  kind: string
  label: string
  language: string
  mode: string
}

export interface TMediaRendition {
  id: string
  selected: boolean
  bitrate?: number | undefined
  height?: number | undefined
}

export interface TMediaAudioTrack {
  enabled: boolean
  id: string
  label: string
  language: string
}

/** What a player knows about its media, and the actions that change it. */
export interface TMediaPlayerState {
  audioTrackList: readonly TMediaAudioTrack[]
  /** Loaded time ranges, in seconds. */
  buffered: readonly (readonly [number, number])[]
  /** Chapters from a `<track kind="chapters">`. */
  chaptersCues: readonly TMediaCue[]
  controlsVisible: boolean
  currentTime: number
  duration: number
  ended: boolean
  error: { message: string } | null
  fullscreen: boolean
  fullscreenAvailability: TMediaAvailability
  muted: boolean
  paused: boolean
  pictureInPicture: boolean
  pictureInPictureAvailability: TMediaAvailability
  playbackRate: number
  playbackRates: readonly number[]
  remotePlaybackAvailability: TMediaAvailability
  /** Ranges that can be sought to, in seconds. A live stream ends at its live edge. */
  seekable: readonly (readonly [number, number])[]
  started: boolean
  subtitlesShowing: boolean
  textTrackList: readonly TMediaTextTrack[]
  /** The `<track kind="metadata" label="thumbnails">` of a video. */
  thumbnailsTrack: { cues: readonly TMediaCue[]; src: string | null } | null
  videoRenditionList: readonly TMediaRendition[]
  volume: number
  volumeAvailability: TMediaAvailability
  /** Playback is stalled while more media loads. */
  waiting: boolean
  dismissError: () => void
  exitFullscreen: () => Promise<void>
  exitPictureInPicture: () => Promise<void>
  pause: () => void
  play: () => Promise<void>
  promptRemotePlayback: () => Promise<void>
  requestControlsLock: () => () => void
  requestFullscreen: () => Promise<void>
  requestPictureInPicture: () => Promise<void>
  seek: (time: number) => Promise<number>
  selectAudioTrack: (id: string) => void
  selectSubtitlesTrack: (id: string | null) => void
  /** Picks a rendition of an adaptive stream; `auto` lets the player decide. */
  selectVideoRendition: (id: string) => void
  setMuted: (muted: boolean) => boolean
  setPlaybackRate: (rate: number) => void
  setVolume: (volume: number) => number
}

/** Accessible names and messages of the players. Pass some of them to translate them. */
export interface TMediaPlayerLabels {
  audioPlayer: string
  audioTrack: string
  auto: string
  captions: string
  enterFullscreen: string
  enterPictureInPicture: string
  error: string
  exitFullscreen: string
  exitPictureInPicture: string
  live: string
  loading: string
  loop: string
  mute: string
  next: string
  off: string
  pause: string
  play: string
  playlist: string
  previous: string
  quality: string
  remotePlayback: string
  retry: string
  seek: string
  seekBackward: (seconds: number) => string
  seekForward: (seconds: number) => string
  settings: string
  speed: string
  toggleTime: string
  unmute: string
  videoPlayer: string
  volume: string
}
