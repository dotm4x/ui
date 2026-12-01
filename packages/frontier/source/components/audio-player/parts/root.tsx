import { type ReactElement, useRef, useState } from 'react'

import { omitUndefined } from '../../../internal/helpers/omit-undefined.js'
import { MediaRoot } from '../../../internal/primitives/media/root.js'
import { playlistContext } from '../context.js'
import type { TAudioPlayerRootProps } from '../types.js'

export function Root({
  artist,
  artwork,
  children,
  defaultTrackIndex = 0,
  onTrackIndexChange,
  title,
  trackIndex,
  tracks = [],
  ...props
}: TAudioPlayerRootProps): ReactElement {
  const [uncontrolledIndex, setUncontrolledIndex] = useState(defaultTrackIndex)
  const index = Math.min(
    Math.max(trackIndex ?? uncontrolledIndex, 0),
    Math.max(tracks.length - 1, 0),
  )
  const track = tracks[index]
  const audio = useRef<HTMLAudioElement>(null)

  const select = (next: number) => {
    if (next < 0 || next >= tracks.length || next === index) {
      return
    }

    // A change made while playing, or by the end of a track, goes on playing.
    const element = audio.current

    if (element && (!element.paused || element.ended)) {
      element.addEventListener(
        'loadedmetadata',
        () => {
          void element.play().catch(() => undefined)
        },
        { once: true },
      )
    }

    setUncontrolledIndex(next)
    onTrackIndexChange?.(next)
  }

  const current = {
    title: track?.title ?? title,
    artist: track?.artist ?? artist,
    artwork: track?.artwork ?? artwork,
  }

  return (
    <playlistContext.Provider value={{ ...current, audio, index, select, tracks }}>
      <MediaRoot
        {...props}
        {...omitUndefined(current)}
        {...omitUndefined({
          onNext:
            index < tracks.length - 1
              ? () => {
                  select(index + 1)
                }
              : undefined,
          onPrevious:
            index > 0
              ? () => {
                  select(index - 1)
                }
              : undefined,
        })}
        kind="audio"
      >
        {children}
      </MediaRoot>
    </playlistContext.Provider>
  )
}
