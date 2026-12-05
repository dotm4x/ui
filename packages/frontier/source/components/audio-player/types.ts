import type { AudioHTMLAttributes, ReactNode } from 'react'

import type { TMediaRootProps } from '../../internal/primitives/media/root.js'

/** One entry of a playlist. */
export interface TAudioTrack {
  /** Address of the audio file. It identifies the track. */
  src: string
  title: string
  artist?: string | undefined
  artwork?: string | undefined
  /** Duration in seconds, shown in the playlist and used to draw `peaks` before loading. */
  duration?: number | undefined
  /** Precomputed waveform, one array of values from -1 to 1 for each channel. */
  peaks?: number[][] | undefined
}

export type TAudioPlayerRootProps = TMediaRootProps & {
  /** The playlist. The current track names the player and gives `Media` its source. */
  tracks?: readonly TAudioTrack[] | undefined
  /** Current track when controlled. */
  trackIndex?: number | undefined
  /**
   * First track when uncontrolled. Defaults to `0`.
   * @default `0`
   */
  defaultTrackIndex?: number | undefined
  /** Called when a button, the playlist, or the end of a track changes it. */
  onTrackIndexChange?: ((index: number) => void) | undefined
}

export type TAudioPlayerMediaProps = AudioHTMLAttributes<HTMLAudioElement>

export interface TAudioPlayerControlsProps {
  /**
   * Content of `AudioPlayer.Controls`.
   */
  children?: ReactNode | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export interface TAudioPlayerWaveformProps {
  /** Precomputed waveform. Without it the whole file is downloaded and decoded. */
  peaks?: number[][] | undefined
  /**
   * Height in pixels. Defaults to `56`.
   * @default `56`
   */
  height?: number | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type TAudioPlayerProps = Omit<TAudioPlayerRootProps, 'children'> &
  Pick<TAudioPlayerMediaProps, 'autoPlay' | 'crossOrigin' | 'loop' | 'preload'> &
  Pick<TAudioPlayerWaveformProps, 'peaks'> & {
    /** Address of the audio file. Leave it out when `tracks` is given. */
    src?: string | undefined
    /**
     * Whether progress is a waveform or a plain bar. Defaults to `waveform`.
     * @default `'waveform'`
     */
    variant?: 'waveform' | 'bar' | undefined
  }
