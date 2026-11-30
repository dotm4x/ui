import { Video } from '@videojs/react/video'
import { forwardRef, useCallback } from 'react'

import { useMediaContext } from '../../../internal/primitives/media/context.js'
import type { TVideoPlayerMediaProps } from '../types.js'

export const Media = forwardRef<HTMLVideoElement, TVideoPlayerMediaProps>(
  function Media(props, ref) {
    const { setMediaElement } = useMediaContext()
    const attach = useCallback(
      (element: HTMLVideoElement | null) => {
        setMediaElement(element)

        if (typeof ref === 'function') {
          ref(element)
        } else if (ref) {
          ref.current = element
        }
      },
      [ref, setMediaElement],
    )

    return <Video playsInline preload="metadata" {...props} ref={attach} />
  },
)
