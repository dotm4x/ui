import { type ReactElement, useEffect, useRef, useState } from 'react'
import WaveSurfer from 'wavesurfer.js'

import { classNames } from '../../../internal/helpers/class-names.js'
import { useMediaContext } from '../../../internal/primitives/media/context.js'
import { formatTime } from '../../../internal/primitives/media/format.js'
import { useMediaStore } from '../../../internal/primitives/media/player.js'
import { TimeSlider } from '../../../internal/primitives/media/time-slider.js'
import { usePlaylist } from '../context.js'
import type { TAudioPlayerWaveformProps } from '../types.js'

/**
 * The shape of the audio, where a click, a drag, or the arrow keys seek. It
 * becomes a plain seek bar when the file cannot be read, such as one served from
 * another origin without CORS, and for live streams.
 */
export function Waveform({
  className,
  height = 56,
  peaks,
}: TAudioPlayerWaveformProps): ReactElement {
  const { labels, mediaElement, seekSeconds } = useMediaContext()
  const { index, tracks } = usePlaylist()
  const track = tracks[index]
  const source = useMediaStore((state) => state.currentSrc)
  const currentTime = useMediaStore((state) => state.currentTime)
  const duration = useMediaStore((state) => state.duration)
  const seek = useMediaStore((state) => state.seek)
  const container = useRef<HTMLDivElement>(null)
  const [failedSource, setFailedSource] = useState<string | null>(null)
  // A new array with the same values must not redraw the wave; a new source does.
  const data = useRef({ peaks, duration: track?.duration })

  data.current = { peaks: peaks ?? track?.peaks, duration: track?.duration }
  const live = duration === Number.POSITIVE_INFINITY
  const failed = failedSource !== null && failedSource === source

  useEffect(() => {
    const element = container.current

    if (!element || !mediaElement || !source || live) {
      return undefined
    }

    // The canvas cannot use the tokens itself, so it takes the colors CSS resolved.
    const colors = () => {
      const style = getComputedStyle(element)

      return { waveColor: style.color, progressColor: style.textDecorationColor }
    }

    const wave = WaveSurfer.create({
      container: element,
      media: mediaElement,
      height,
      barWidth: 2,
      barGap: 2,
      barRadius: 2,
      barMinHeight: 2,
      cursorWidth: 0,
      dragToSeek: true,
      normalize: true,
      ...colors(),
      ...(data.current.peaks && { peaks: data.current.peaks }),
      ...(data.current.duration !== undefined && { duration: data.current.duration }),
    })
    const theme = new MutationObserver(() => {
      wave.setOptions(colors())
    })

    wave.on('error', () => {
      setFailedSource(source)
    })
    theme.observe(document.documentElement, {
      attributeFilter: ['data-mode', 'data-theme', 'class'],
      subtree: true,
    })

    return () => {
      theme.disconnect()
      wave.destroy()
    }
  }, [height, live, mediaElement, source])

  if (failed || live) {
    return <TimeSlider className={className} />
  }

  const length = Number.isFinite(duration) ? duration : 0

  return (
    <div
      ref={container}
      className={classNames('frontier-audio-player__waveform', className)}
      style={{ minBlockSize: height }}
      role="slider"
      tabIndex={0}
      aria-label={labels.seek}
      aria-valuemin={0}
      aria-valuemax={Math.round(length)}
      aria-valuenow={Math.round(currentTime)}
      aria-valuetext={`${formatTime(currentTime)} / ${formatTime(length)}`}
      onKeyDown={(event) => {
        const targets: { [key: string]: number | undefined } = {
          ArrowLeft: currentTime - seekSeconds,
          ArrowDown: currentTime - seekSeconds,
          ArrowRight: currentTime + seekSeconds,
          ArrowUp: currentTime + seekSeconds,
          Home: 0,
          End: length,
        }
        const target = targets[event.key]

        if (target !== undefined) {
          // Handled here, so the player's hotkeys must not move it a second time.
          event.preventDefault()
          void seek(Math.min(Math.max(target, 0), length)).catch(() => undefined)
        }
      }}
    />
  )
}
