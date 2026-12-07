import { classNames } from '../../internal/helpers/class-names.js'
import {
  LiveButton,
  LoopButton,
  MediaStatus,
  PlayButton,
  RemoteButton,
  SeekButton,
  SpeedMenu,
  Time,
  VolumeControl,
} from '../../internal/primitives/media/controls.js'
import { TimeSlider } from '../../internal/primitives/media/time-slider.js'

import { Info } from './parts/info.js'
import { Media } from './parts/media.js'
import { NextButton, Playlist, PreviousButton } from './parts/playlist.js'
import { Root } from './parts/root.js'
import { Waveform } from './parts/waveform.js'
import type { TAudioPlayerControlsProps, TAudioPlayerProps } from './types.js'

import './audio-player.css'

/** A row for the controls of a player you compose. */
function Controls({ children, className }: TAudioPlayerControlsProps) {
  return <div className={classNames('frontier-audio-player__controls', className)}>{children}</div>
}

function AudioPlayerDefault({
  autoPlay,
  className,
  crossOrigin,
  loop,
  peaks,
  preload,
  src,
  variant = 'waveform',
  ...props
}: TAudioPlayerProps) {
  return (
    <Root {...props} {...(className !== undefined && { className })}>
      <Media
        {...(src !== undefined && { src })}
        {...(autoPlay !== undefined && { autoPlay })}
        {...(crossOrigin !== undefined && { crossOrigin })}
        {...(loop !== undefined && { loop })}
        {...(preload !== undefined && { preload })}
      />
      <Info />
      {variant === 'waveform' ? <Waveform {...(peaks && { peaks })} /> : <TimeSlider />}
      <MediaStatus />
      <Controls>
        <Time />
        <LiveButton />
        <div className="frontier-audio-player__transport">
          <PreviousButton />
          <SeekButton direction="backward" />
          <PlayButton variant="primary" />
          <SeekButton direction="forward" />
          <NextButton />
        </div>
        <div className="frontier-audio-player__options">
          <VolumeControl />
          <SpeedMenu />
          <LoopButton />
          <RemoteButton />
        </div>
      </Controls>
      <Playlist />
    </Root>
  )
}

export interface TAudioPlayerComponent extends React.FC<TAudioPlayerProps> {
  /** Holds the player's state, playlist, keyboard keys, and the system's media controls. */
  Root: typeof Root
  /** The `<audio>` element. Its source is the current track unless `src` is given. */
  Media: typeof Media
  /** Cover, title, and artist. */
  Info: typeof Info
  /** The shape of the audio, which also seeks. */
  Waveform: typeof Waveform
  /** A plain seek bar. */
  TimeSlider: typeof TimeSlider
  /** A row for controls. */
  Controls: typeof Controls
  /** Elapsed or remaining time and the duration. */
  Time: typeof Time
  /** Plays or pauses. */
  PlayButton: typeof PlayButton
  /** Moves a few seconds back or forward. */
  SeekButton: typeof SeekButton
  /** Goes to the previous track. */
  PreviousButton: typeof PreviousButton
  /** Goes to the next track. */
  NextButton: typeof NextButton
  /** Mute button and volume slider. */
  Volume: typeof VolumeControl
  /** Menu of playback speeds. */
  SpeedMenu: typeof SpeedMenu
  /** Repeats the current track. */
  LoopButton: typeof LoopButton
  /** AirPlay or casting, when a device is available. */
  RemoteButton: typeof RemoteButton
  /** Jumps to the live edge of a live stream. */
  LiveButton: typeof LiveButton
  /** The tracks, to pick one. */
  Playlist: typeof Playlist
  /** Loading spinner and error message. */
  Status: typeof MediaStatus
}

/**
 * Plays audio with a waveform, speeds, a playlist, and the system's media
 * controls. Use it as is, or compose your own from its parts.
 */
export const AudioPlayer: TAudioPlayerComponent = Object.assign(AudioPlayerDefault, {
  Root,
  Media,
  Info,
  Waveform,
  TimeSlider,
  Controls,
  Time,
  PlayButton,
  SeekButton,
  PreviousButton,
  NextButton,
  Volume: VolumeControl,
  SpeedMenu,
  LoopButton,
  RemoteButton,
  LiveButton,
  Playlist,
  Status: MediaStatus,
})
