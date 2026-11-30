import {
  LiveButton,
  MediaStatus,
  PlayButton,
  RemoteButton,
  SeekButton,
  SpeedMenu,
  Time,
  VolumeControl,
} from '../../internal/primitives/media/controls.js'
import { MediaRoot } from '../../internal/primitives/media/root.js'
import { TimeSlider } from '../../internal/primitives/media/time-slider.js'

import {
  CaptionsButton,
  Controls,
  FullscreenButton,
  PipButton,
  SettingsMenu,
} from './parts/controls.js'
import { Media } from './parts/media.js'
import { Overlay } from './parts/overlay.js'
import type { TVideoPlayerProps, TVideoPlayerRootProps } from './types.js'

import './video-player.css'

function Root(props: TVideoPlayerRootProps) {
  return <MediaRoot {...props} kind="video" />
}

function VideoPlayerDefault({
  autoPlay,
  children,
  crossOrigin,
  loop,
  muted,
  poster,
  preload,
  src,
  ...props
}: TVideoPlayerProps) {
  return (
    <Root {...props}>
      <Media
        src={src}
        {...(autoPlay !== undefined && { autoPlay })}
        {...(crossOrigin !== undefined && { crossOrigin })}
        {...(loop !== undefined && { loop })}
        {...(muted !== undefined && { muted })}
        {...(poster !== undefined && { poster })}
        {...(preload !== undefined && { preload })}
      >
        {children}
      </Media>
      <Overlay />
      <MediaStatus />
      <Controls>
        <TimeSlider />
        <div className="frontier-video-player__row">
          <PlayButton />
          <SeekButton direction="backward" />
          <SeekButton direction="forward" />
          <VolumeControl />
          <Time />
          <LiveButton />
          <div className="frontier-video-player__options">
            <CaptionsButton />
            <SettingsMenu />
            <RemoteButton />
            <PipButton />
            <FullscreenButton />
          </div>
        </div>
      </Controls>
    </Root>
  )
}

export interface TVideoPlayerComponent extends React.FC<TVideoPlayerProps> {
  /** Holds the player's state, keyboard keys, and the system's media controls. */
  Root: typeof Root
  /** The `<video>` element. Put `<track>` elements inside it. */
  Media: typeof Media
  /** Big play button, clicks, taps, and double taps over the picture. */
  Overlay: typeof Overlay
  /** Loading spinner and error message. */
  Status: typeof MediaStatus
  /** The bar over the picture, which hides while it plays. */
  Controls: typeof Controls
  /** Seek bar with the loaded range, chapters, and thumbnails. */
  TimeSlider: typeof TimeSlider
  /** Elapsed or remaining time and the duration. */
  Time: typeof Time
  /** Plays or pauses. */
  PlayButton: typeof PlayButton
  /** Moves a few seconds back or forward. */
  SeekButton: typeof SeekButton
  /** Mute button and volume slider. */
  Volume: typeof VolumeControl
  /** Menu of playback speeds on its own. */
  SpeedMenu: typeof SpeedMenu
  /** Speed, quality, captions, and audio track. */
  SettingsMenu: typeof SettingsMenu
  /** Turns captions on and off. */
  CaptionsButton: typeof CaptionsButton
  /** Floats the video in a small window. */
  PipButton: typeof PipButton
  /** AirPlay or casting, when a device is available. */
  RemoteButton: typeof RemoteButton
  /** Enters and leaves full screen. */
  FullscreenButton: typeof FullscreenButton
  /** Jumps to the live edge of a live stream. */
  LiveButton: typeof LiveButton
}

/**
 * Plays video with chapters, thumbnails, captions, quality, speeds, picture in
 * picture, full screen, and casting. Use it as is, or compose your own from its
 * parts.
 */
export const VideoPlayer: TVideoPlayerComponent = Object.assign(VideoPlayerDefault, {
  Root,
  Media,
  Overlay,
  Status: MediaStatus,
  Controls,
  TimeSlider,
  Time,
  PlayButton,
  SeekButton,
  Volume: VolumeControl,
  SpeedMenu,
  SettingsMenu,
  CaptionsButton,
  PipButton,
  RemoteButton,
  FullscreenButton,
  LiveButton,
})
