import type { ReactElement } from 'react'

import {
  Captions,
  Maximize,
  Minimize,
  MorphIcon,
  PictureInPicture,
  Settings,
} from '../../../../icons/index.js'
import { Button } from '../../../actions/button/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMediaContext } from '../../../internal/primitives/media/context.js'
import {
  ControlButton,
  type MediaControlProps,
  MediaMenu,
  SpeedOptions,
} from '../../../internal/primitives/media/controls.js'
import { useMediaStore } from '../../../internal/primitives/media/player.js'
import { DropdownMenu } from '../../../overlays/dropdown-menu/index.js'
import type { VideoPlayerControlsProps } from '../types.js'

/**
 * The bar over the bottom of the picture. It hides while a video plays untouched,
 * and what it holds is always drawn on dark.
 */
export function Controls({ children, className }: VideoPlayerControlsProps): ReactElement {
  const visible = useMediaStore((state) => state.controlsVisible)

  return (
    <div
      className={classNames('m4x-video-player__controls', className)}
      data-mode="dark"
      data-visible={visible || undefined}
    >
      {children}
    </div>
  )
}

function useSubtitleTracks() {
  const tracks = useMediaStore((state) => state.textTrackList)

  return tracks.filter((track) => track.kind === 'subtitles' || track.kind === 'captions')
}

/** Turns captions on and off. Shown only when the video has some. */
export function CaptionsButton({ className }: MediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const tracks = useSubtitleTracks()
  const showing = useMediaStore((state) => state.subtitlesShowing)
  const toggle = useMediaStore((state) => state.toggleSubtitles)

  return tracks.length > 0 ? (
    <ControlButton
      className={className}
      label={labels.captions}
      pressed={showing}
      onClick={() => {
        toggle()
      }}
    >
      <Captions />
    </ControlButton>
  ) : null
}

/** Speed, and, when the video offers them, quality, captions, and audio tracks. */
export function SettingsMenu({ className }: MediaControlProps): ReactElement {
  const { labels } = useMediaContext()
  const subtitles = useSubtitleTracks()
  const selectSubtitles = useMediaStore((state) => state.selectSubtitlesTrack)
  const renditions = useMediaStore((state) => state.videoRenditionList)
  const selectRendition = useMediaStore((state) => state.selectVideoRendition)
  const audioTracks = useMediaStore((state) => state.audioTrackList)
  const selectAudio = useMediaStore((state) => state.selectAudioTrack)

  return (
    <MediaMenu
      trigger={
        <Button
          className={classNames('m4x-media__button', className)}
          variant="ghost"
          size="icon-small"
          aria-label={labels.settings}
        >
          <Settings />
        </Button>
      }
    >
      <DropdownMenu.Submenu>
        <DropdownMenu.SubmenuTrigger>{labels.speed}</DropdownMenu.SubmenuTrigger>
        <DropdownMenu.Content>
          <SpeedOptions />
        </DropdownMenu.Content>
      </DropdownMenu.Submenu>
      {renditions.length > 1 && (
        <Choices
          label={labels.quality}
          value={renditions.find((rendition) => rendition.selected)?.id ?? 'auto'}
          options={[
            { value: 'auto', label: labels.auto },
            ...[...renditions]
              .sort((first, second) => (second.height ?? 0) - (first.height ?? 0))
              .map((rendition) => ({
                value: rendition.id,
                label: rendition.height
                  ? `${String(rendition.height)}p`
                  : `${String(Math.round((rendition.bitrate ?? 0) / 1000))} kbps`,
              })),
          ]}
          onChange={selectRendition}
        />
      )}
      {subtitles.length > 0 && (
        <Choices
          label={labels.captions}
          value={subtitles.find((track) => track.mode === 'showing')?.id ?? 'off'}
          options={[
            { value: 'off', label: labels.off },
            ...subtitles.map((track) => ({
              value: track.id,
              label: track.label || track.language,
            })),
          ]}
          onChange={(value) => {
            selectSubtitles(value === 'off' ? null : value)
          }}
        />
      )}
      {audioTracks.length > 1 && (
        <Choices
          label={labels.audioTrack}
          value={audioTracks.find((track) => track.enabled)?.id ?? ''}
          options={audioTracks.map((track) => ({
            value: track.id,
            label: track.label || track.language,
          }))}
          onChange={selectAudio}
        />
      )}
    </MediaMenu>
  )
}

interface ChoicesProps {
  label: string
  onChange: (value: string) => void
  options: readonly { label: string; value: string }[]
  value: string
}

function Choices({ label, onChange, options, value }: ChoicesProps) {
  return (
    <DropdownMenu.Submenu>
      <DropdownMenu.SubmenuTrigger>{label}</DropdownMenu.SubmenuTrigger>
      <DropdownMenu.Content>
        <DropdownMenu.RadioGroup
          value={value}
          onValueChange={(next) => {
            onChange(next)
          }}
        >
          {options.map((option) => (
            <DropdownMenu.RadioItem key={option.value} value={option.value}>
              {option.label}
            </DropdownMenu.RadioItem>
          ))}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Submenu>
  )
}

export function PipButton({ className }: MediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const availability = useMediaStore((state) => state.pictureInPictureAvailability)
  const active = useMediaStore((state) => state.isPictureInPicture)
  const enter = useMediaStore((state) => state.requestPictureInPicture)
  const exit = useMediaStore((state) => state.exitPictureInPicture)

  return availability === 'available' ? (
    <ControlButton
      className={className}
      label={active ? labels.exitPictureInPicture : labels.enterPictureInPicture}
      onClick={() => {
        // The browser refuses before the video has loaded; the button simply does nothing.
        void (active ? exit() : enter()).catch(() => undefined)
      }}
    >
      <PictureInPicture />
    </ControlButton>
  ) : null
}

export function FullscreenButton({ className }: MediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const availability = useMediaStore((state) => state.fullscreenAvailability)
  const active = useMediaStore((state) => state.isFullscreen)
  const enter = useMediaStore((state) => state.requestFullscreen)
  const exit = useMediaStore((state) => state.exitFullscreen)

  return availability === 'available' ? (
    <ControlButton
      className={className}
      label={active ? labels.exitFullscreen : labels.enterFullscreen}
      onClick={() => {
        void (active ? exit() : enter()).catch(() => undefined)
      }}
    >
      <MorphIcon icon={active ? Minimize : Maximize} />
    </ControlButton>
  ) : null
}
