import { Gesture } from '@videojs/react'
import type { ReactElement } from 'react'

import { Play } from '../../../../icons/index.js'
import { Button } from '../../../actions/button/index.js'
import { useMediaContext } from '../../../internal/primitives/media/context.js'
import { useMediaStore } from '../../../internal/primitives/media/player.js'

/**
 * What lies over the picture: the big play button before it starts, and the
 * clicks and taps. A click plays or pauses; on touch a tap shows the controls
 * and a double tap on either side seeks.
 */
export function Overlay(): ReactElement {
  const { labels, seekSeconds } = useMediaContext()
  const started = useMediaStore((state) => state.started)
  const error = useMediaStore((state) => state.error)
  const play = useMediaStore((state) => state.play)

  return (
    <>
      <Gesture type="tap" action="togglePaused" pointer="mouse" />
      <Gesture type="tap" action="toggleControls" pointer="touch" />
      <Gesture type="doubletap" action="toggleFullscreen" region="center" />
      <Gesture type="doubletap" action="seekStep" value={-seekSeconds} region="left" />
      <Gesture type="doubletap" action="seekStep" value={seekSeconds} region="right" />
      {!started && !error && (
        <Button
          className="m4x-video-player__start"
          data-mode="dark"
          variant="secondary"
          size="icon-large"
          aria-label={labels.play}
          onClick={() => {
            void play().catch(() => undefined)
          }}
        >
          <Play />
        </Button>
      )}
    </>
  )
}
