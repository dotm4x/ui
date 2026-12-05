import { type ReactElement, type ReactNode, useEffect, useState } from 'react'

import { Button, type TButtonVariant } from '../../../components/button/index.js'
import { DropdownMenu } from '../../../components/dropdown-menu/index.js'
import { Slider } from '../../../components/slider/index.js'
import { Spinner } from '../../../components/spinner/index.js'
import { Tooltip } from '../../../components/tooltip/index.js'
import {
  Cast,
  MorphIcon,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  RotateCw,
  Volume,
  VolumeOff,
} from '../../../icons/index.js'
import { classNames } from '../../helpers/class-names.js'

import { useMediaContext } from './context.js'
import { formatTime } from './format.js'
import { useMediaStore } from './player.js'

/** Props of the controls that take no options of their own. */
export interface TMediaControlProps {
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export interface TMediaPlayButtonProps extends TMediaControlProps {
  /** Look of the button. Defaults to `ghost`. */
  variant?: TButtonVariant | undefined
}

export interface TMediaSeekButtonProps extends TMediaControlProps {
  /** Which way the button moves. */
  direction: 'backward' | 'forward'
  /** Seconds to move. Defaults to the player's `seekSeconds`. */
  seconds?: number | undefined
}

interface TControlButtonProps extends TMediaControlProps {
  children: ReactNode
  label: string
  onClick: () => void
  pressed?: boolean | undefined
  variant?: TButtonVariant | undefined
}

export function ControlButton({
  children,
  className,
  label,
  onClick,
  pressed,
  variant = 'ghost',
}: TControlButtonProps): ReactElement {
  return (
    <Tooltip content={label}>
      <Button
        className={classNames('frontier-media__button', className)}
        variant={variant}
        size="icon-small"
        aria-label={label}
        aria-pressed={pressed}
        onClick={onClick}
      >
        {children}
      </Button>
    </Tooltip>
  )
}

export function PlayButton({ className, variant }: TMediaPlayButtonProps): ReactElement {
  const { labels } = useMediaContext()
  const paused = useMediaStore((state) => state.paused)
  const play = useMediaStore((state) => state.play)
  const pause = useMediaStore((state) => state.pause)

  return (
    <ControlButton
      className={classNames('frontier-media__play', className)}
      variant={variant}
      label={paused ? labels.play : labels.pause}
      onClick={() => {
        if (paused) {
          // The browser may refuse to play; the store reports media errors on its own.
          void play().catch(() => undefined)
        } else {
          pause()
        }
      }}
    >
      <MorphIcon icon={paused ? Play : Pause} />
    </ControlButton>
  )
}

export function SeekButton({ className, direction, seconds }: TMediaSeekButtonProps): ReactElement {
  const { labels, seekSeconds } = useMediaContext()
  const currentTime = useMediaStore((state) => state.currentTime)
  const seek = useMediaStore((state) => state.seek)
  const amount = seconds ?? seekSeconds
  const backward = direction === 'backward'

  return (
    <ControlButton
      className={classNames('frontier-media__seek', className)}
      label={backward ? labels.seekBackward(amount) : labels.seekForward(amount)}
      onClick={() => {
        void seek(Math.max(currentTime + (backward ? -amount : amount), 0)).catch(() => undefined)
      }}
    >
      {backward ? <RotateCcw /> : <RotateCw />}
    </ControlButton>
  )
}

/** A mute button with a volume slider, which is left out where the device owns the volume. */
export function VolumeControl({ className }: TMediaControlProps): ReactElement {
  const { labels } = useMediaContext()
  const volume = useMediaStore((state) => state.volume)
  const muted = useMediaStore((state) => state.muted)
  const availability = useMediaStore((state) => state.volumeAvailability)
  const setVolume = useMediaStore((state) => state.setVolume)
  const setMuted = useMediaStore((state) => state.setMuted)
  const silent = muted || volume === 0

  return (
    <div className={classNames('frontier-media__volume', className)}>
      <ControlButton
        label={silent ? labels.unmute : labels.mute}
        onClick={() => {
          setMuted(!silent)

          if (silent && volume === 0) {
            setVolume(0.5)
          }
        }}
      >
        <MorphIcon icon={silent ? VolumeOff : Volume} />
      </ControlButton>
      {availability === 'available' && (
        <Slider
          className="frontier-media__volume-slider"
          aria-label={labels.volume}
          min={0}
          max={1}
          step={0.05}
          format={{ style: 'percent' }}
          thumbAlignment="edge"
          value={muted ? 0 : volume}
          onValueChange={(value) => {
            if (typeof value === 'number') {
              setVolume(value)
              setMuted(value === 0)
            }
          }}
        />
      )}
    </div>
  )
}

/** Elapsed or remaining time, and the duration. Pressing it switches between them. */
export function Time({ className }: TMediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const currentTime = useMediaStore((state) => state.currentTime)
  const duration = useMediaStore((state) => state.duration)
  const [remaining, setRemaining] = useState(false)

  if (duration === Number.POSITIVE_INFINITY) {
    return null
  }

  const time = remaining ? `-${formatTime(duration - currentTime)}` : formatTime(currentTime)

  return (
    <button
      type="button"
      className={classNames('frontier-media__time', className)}
      title={labels.toggleTime}
      onClick={() => {
        setRemaining((value) => !value)
      }}
    >
      {time} / {formatTime(duration)}
    </button>
  )
}

/** Shown only for a live stream: it jumps to what is happening now. */
export function LiveButton({ className }: TMediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const duration = useMediaStore((state) => state.duration)
  const seekable = useMediaStore((state) => state.seekable)
  const currentTime = useMediaStore((state) => state.currentTime)
  const seek = useMediaStore((state) => state.seek)
  const edge = seekable.at(-1)?.[1]

  if (duration !== Number.POSITIVE_INFINITY) {
    return null
  }

  return (
    <Button
      className={classNames('frontier-media__live', className)}
      variant="ghost"
      size="small"
      // A few seconds behind the edge still counts as live: the edge moves in segments.
      data-behind={(edge !== undefined && edge - currentTime > 10) || undefined}
      onClick={() => {
        if (edge !== undefined) {
          void seek(edge).catch(() => undefined)
        }
      }}
    >
      {labels.live}
    </Button>
  )
}

interface TMediaMenuProps {
  children: ReactNode
  trigger: ReactElement
}

/** A menu of player options. The controls stay visible while it is open. */
export function MediaMenu({ children, trigger }: TMediaMenuProps): ReactElement {
  const requestControlsLock = useMediaStore((state) => state.requestControlsLock)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) {
      return undefined
    }

    return requestControlsLock()
  }, [open, requestControlsLock])

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Content side="top" align="end">
        {children}
      </DropdownMenu.Content>
    </DropdownMenu>
  )
}

export function SpeedOptions(): ReactElement {
  const playbackRate = useMediaStore((state) => state.playbackRate)
  const playbackRates = useMediaStore((state) => state.playbackRates)
  const setPlaybackRate = useMediaStore((state) => state.setPlaybackRate)

  return (
    <DropdownMenu.RadioGroup
      value={String(playbackRate)}
      onValueChange={(value) => {
        setPlaybackRate(Number(value))
      }}
    >
      {playbackRates.map((rate) => (
        <DropdownMenu.RadioItem key={rate} value={String(rate)}>
          {rate}×
        </DropdownMenu.RadioItem>
      ))}
    </DropdownMenu.RadioGroup>
  )
}

export function SpeedMenu({ className }: TMediaControlProps): ReactElement {
  const { labels } = useMediaContext()
  const playbackRate = useMediaStore((state) => state.playbackRate)

  return (
    <MediaMenu
      trigger={
        <Button
          className={classNames('frontier-media__speed', className)}
          variant="ghost"
          size="small"
          aria-label={`${labels.speed}: ${String(playbackRate)}×`}
        >
          {playbackRate}×
        </Button>
      }
    >
      <SpeedOptions />
    </MediaMenu>
  )
}

export function LoopButton({ className }: TMediaControlProps): ReactElement {
  const { labels, mediaElement } = useMediaContext()
  const [loop, setLoop] = useState<boolean | null>(null)
  const pressed = loop ?? mediaElement?.loop ?? false

  return (
    <ControlButton
      className={className}
      label={labels.loop}
      pressed={pressed}
      onClick={() => {
        if (mediaElement) {
          mediaElement.loop = !pressed
          setLoop(!pressed)
        }
      }}
    >
      <Repeat />
    </ControlButton>
  )
}

/** AirPlay or casting, shown only when the browser finds a device to play on. */
export function RemoteButton({ className }: TMediaControlProps): ReactElement | null {
  const { labels } = useMediaContext()
  const availability = useMediaStore((state) => state.remotePlaybackAvailability)
  const prompt = useMediaStore((state) => state.promptRemotePlayback)

  if (availability !== 'available') {
    return null
  }

  return (
    <ControlButton
      className={className}
      label={labels.remotePlayback}
      onClick={() => {
        // Closing the device picker rejects, which is not a failure.
        void prompt().catch(() => undefined)
      }}
    >
      <Cast />
    </ControlButton>
  )
}

/** The spinner while media loads, and the message when it cannot be played. */
export function MediaStatus(): ReactElement | null {
  const { labels, mediaElement } = useMediaContext()
  const waiting = useMediaStore((state) => state.waiting)
  const paused = useMediaStore((state) => state.paused)
  const error = useMediaStore((state) => state.error)
  const dismissError = useMediaStore((state) => state.dismissError)

  if (error) {
    return (
      <div className="frontier-media__error" role="alert">
        <span>{labels.error}</span>
        <Button
          variant="secondary"
          size="small"
          onClick={() => {
            dismissError()
            mediaElement?.load()
          }}
        >
          {labels.retry}
        </Button>
      </div>
    )
  }

  return waiting && !paused ? (
    <Spinner className="frontier-media__spinner" label={labels.loading} />
  ) : null
}
