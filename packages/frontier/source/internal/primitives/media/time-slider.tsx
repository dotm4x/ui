import { type PointerEvent, type ReactElement, useState } from 'react'

import { Slider } from '../../../components/slider/index.js'
import { classNames } from '../../helpers/class-names.js'

import { useMediaContext } from './context.js'
import type { MediaControlProps } from './controls.js'
import { findCue, formatTime, parseThumbnail, type Thumbnail } from './format.js'
import { useMediaStore } from './player.js'

/**
 * The seek bar: what has loaded, the chapters, and, under the pointer, the time
 * with its chapter and thumbnail. A live stream has none.
 */
export function TimeSlider({ className }: MediaControlProps): ReactElement | null {
  const { labels, seekSeconds } = useMediaContext()
  const currentTime = useMediaStore((state) => state.currentTime)
  const duration = useMediaStore((state) => state.duration)
  const buffered = useMediaStore((state) => state.buffered)
  const chapters = useMediaStore((state) => state.chaptersCues)
  const thumbnails = useMediaStore((state) => state.thumbnailsTrack)
  const seek = useMediaStore((state) => state.seek)
  const [scrubbed, setScrubbed] = useState<number | null>(null)
  const [pointed, setPointed] = useState<number | null>(null)

  if (duration === Number.POSITIVE_INFINITY) {
    return null
  }

  const length = Number.isFinite(duration) ? Math.max(duration, 0) : 0
  const value = Math.min(scrubbed ?? currentTime, length)
  const loaded = buffered.find(([start, end]) => start <= value && value <= end)?.[1] ?? value
  const pointedTime = pointed === null ? 0 : pointed * length
  const chapter = findCue(chapters, pointedTime)
  const cue = findCue(thumbnails?.cues ?? [], pointedTime)
  const thumbnail = cue && parseThumbnail(cue.text, thumbnails?.src ?? null)

  const point = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const ratio = width > 0 ? Math.min(Math.max((event.clientX - left) / width, 0), 1) : 0

    setPointed(getComputedStyle(event.currentTarget).direction === 'rtl' ? 1 - ratio : ratio)
  }

  return (
    <div
      className={classNames('frontier-media__timeline', className)}
      onPointerMove={point}
      onPointerLeave={() => {
        setPointed(null)
      }}
    >
      <Slider
        className="frontier-media__seek-slider"
        aria-label={labels.seek}
        aria-valuetext={`${formatTime(value)} / ${formatTime(length)}`}
        min={0}
        max={length}
        step={1}
        largeStep={seekSeconds}
        thumbAlignment="edge"
        buffered={loaded}
        marks={chapters
          .filter((item) => item.startTime > 0 && item.startTime < length)
          .map((item) => ({ value: item.startTime }))}
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'number') {
            setScrubbed(next)
            void seek(next).catch(() => undefined)
          }
        }}
        onValueCommitted={() => {
          setScrubbed(null)
        }}
      />
      {pointed !== null && length > 0 && (
        <div
          className="frontier-media__preview"
          aria-hidden
          style={{ left: `clamp(6rem, ${String(pointed * 100)}%, 100% - 6rem)` }}
        >
          {thumbnail && <ThumbnailPreview thumbnail={thumbnail} />}
          {chapter && <span className="frontier-media__preview-chapter">{chapter.text}</span>}
          <span>{formatTime(pointedTime)}</span>
        </div>
      )}
    </div>
  )
}

const thumbnailWidth = 160

function ThumbnailPreview({ thumbnail: { tile, url } }: { thumbnail: Thumbnail }) {
  return tile ? (
    <span
      className="frontier-media__thumbnail"
      style={{
        inlineSize: tile.width,
        blockSize: tile.height,
        // Scales the tile and its place in the sprite together.
        zoom: Math.min(thumbnailWidth / tile.width, 1),
        backgroundImage: `url("${url}")`,
        backgroundPosition: `${String(-tile.x)}px ${String(-tile.y)}px`,
      }}
    />
  ) : (
    <img className="frontier-media__thumbnail" src={url} alt="" />
  )
}
