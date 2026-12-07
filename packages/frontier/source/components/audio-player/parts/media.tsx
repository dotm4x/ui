import { Audio } from '@videojs/react/audio'
import { forwardRef, useCallback } from 'react'

import { omitUndefined } from '../../../internal/helpers/omit-undefined.js'
import { useMediaContext } from '../../../internal/primitives/media/context.js'
import { usePlaylist } from '../context.js'
import type { TAudioPlayerMediaProps } from '../types.js'

export const Media = forwardRef<HTMLAudioElement, TAudioPlayerMediaProps>(function Media(
  { onEnded, src, ...props },
  ref,
) {
  const { setMediaElement } = useMediaContext()
  const { audio, index, select, tracks } = usePlaylist()
  const attach = useCallback(
    (element: HTMLAudioElement | null) => {
      setMediaElement(element)
      audio.current = element

      if (typeof ref === 'function') {
        ref(element)
      } else if (ref) {
        ref.current = element
      }
    },
    [audio, ref, setMediaElement],
  )

  return (
    <Audio
      preload="metadata"
      {...props}
      {...omitUndefined({ src: src ?? tracks[index]?.src })}
      ref={attach}
      onEnded={(event) => {
        onEnded?.(event)
        select(index + 1)
      }}
    />
  )
})
