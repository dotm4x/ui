import type { ReactElement } from 'react'

import { SkipBack, SkipForward } from '../../../icons/index.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { useMediaContext } from '../../../internal/primitives/media/context.js'
import {
  ControlButton,
  type TMediaControlProps,
} from '../../../internal/primitives/media/controls.js'
import { formatTime } from '../../../internal/primitives/media/format.js'
import { Button } from '../../button/index.js'
import { usePlaylist } from '../context.js'

/** Shown only when there is more than one track. */
export function PreviousButton({ className }: TMediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const { index, select, tracks } = usePlaylist()

  return tracks.length > 1 ? (
    <ControlButton
      className={className}
      label={labels.previous}
      onClick={() => {
        select(index - 1)
      }}
    >
      <SkipBack />
    </ControlButton>
  ) : null
}

/** Shown only when there is more than one track. */
export function NextButton({ className }: TMediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const { index, select, tracks } = usePlaylist()

  return tracks.length > 1 ? (
    <ControlButton
      className={className}
      label={labels.next}
      onClick={() => {
        select(index + 1)
      }}
    >
      <SkipForward />
    </ControlButton>
  ) : null
}

export function Playlist({ className }: TMediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const { index, select, tracks } = usePlaylist()

  if (tracks.length < 2) {
    return null
  }

  return (
    <ol
      className={classNames('frontier-audio-player__playlist', className)}
      aria-label={labels.playlist}
    >
      {tracks.map((track, position) => (
        <li key={track.src}>
          <Button
            className="frontier-audio-player__track"
            variant="ghost"
            size="small"
            aria-current={position === index || undefined}
            onClick={() => {
              select(position)
            }}
          >
            <span className="frontier-audio-player__track-title">{track.title}</span>
            {track.duration !== undefined && (
              <span className="frontier-audio-player__track-time">
                {formatTime(track.duration)}
              </span>
            )}
          </Button>
        </li>
      ))}
    </ol>
  )
}
