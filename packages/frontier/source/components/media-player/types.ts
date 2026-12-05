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
  /** The audio tracks. */
  audioTrackList: readonly TMediaAudioTrack[]
  /** Loaded time ranges, in seconds. */
  buffered: readonly (readonly [number, number])[]
  /** Chapters from a `<track kind="chapters">`. */
  chaptersCues: readonly TMediaCue[]
  /** Whether the controls show. */
  controlsVisible: boolean
  /** Where it is, in seconds. */
  currentTime: number
  /** How long it is, in seconds. */
  duration: number
  /** Whether it reached the end. */
  ended: boolean
  /** Why it cannot play, if it cannot. */
  error: { message: string } | null
  /** Whether it fills the screen. */
  fullscreen: boolean
  fullscreenAvailability: TMediaAvailability
  /** Whether the sound is off. */
  muted: boolean
  /** Whether it is paused. */
  paused: boolean
  /** Whether it floats in its own window. */
  pictureInPicture: boolean
  pictureInPictureAvailability: TMediaAvailability
  /** The speed it plays at. */
  playbackRate: number
  /** The speeds offered. */
  playbackRates: readonly number[]
  /** Whether it can play on another device. */
  remotePlaybackAvailability: TMediaAvailability
  /** Ranges that can be sought to, in seconds. A live stream ends at its live edge. */
  seekable: readonly (readonly [number, number])[]
  /** Whether it has played at all. */
  started: boolean
  /** The track shown, if any. */
  subtitlesShowing: boolean
  /** The subtitle and caption tracks. */
  textTrackList: readonly TMediaTextTrack[]
  /** The `<track kind="metadata" label="thumbnails">` of a video. */
  thumbnailsTrack: { cues: readonly TMediaCue[]; src: string | null } | null
  /** The qualities of the stream. */
  videoRenditionList: readonly TMediaRendition[]
  /** From 0 to 1. */
  volume: number
  volumeAvailability: TMediaAvailability
  /** Playback is stalled while more media loads. */
  waiting: boolean
  /** Takes the error away. */
  dismissError: () => void
  exitFullscreen: () => Promise<void>
  exitPictureInPicture: () => Promise<void>
  /** Pauses. */
  pause: () => void
  /** Starts playing. */
  play: () => Promise<void>
  /** Asks which device to play on. */
  promptRemotePlayback: () => Promise<void>
  /** Keeps the controls showing. */
  requestControlsLock: () => () => void
  /** Fills the screen. */
  requestFullscreen: () => Promise<void>
  /** Floats in its own window. */
  requestPictureInPicture: () => Promise<void>
  /** Moves to a time, in seconds. */
  seek: (time: number) => Promise<number>
  /** Picks an audio track. */
  selectAudioTrack: (id: string) => void
  /** Shows a subtitle track, or none. */
  selectSubtitlesTrack: (id: string | null) => void
  /** Picks a rendition of an adaptive stream; `auto` lets the player decide. */
  selectVideoRendition: (id: string) => void
  /** Turns the sound off or on. */
  setMuted: (muted: boolean) => boolean
  /** Sets the speed. */
  setPlaybackRate: (rate: number) => void
  /** Sets the volume, from 0 to 1. */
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
