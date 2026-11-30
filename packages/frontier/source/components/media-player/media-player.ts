import { useMediaStore } from '../../internal/primitives/media/player.js'

import type { TMediaPlayerState } from './types.js'

/**
 * Reads the state of the surrounding `AudioPlayer` or `VideoPlayer`, to build a
 * control of your own. The component renders again only when the selected value
 * changes, so select one value at a time.
 */
export function useMediaPlayer<TValue>(selector: (state: TMediaPlayerState) => TValue): TValue {
  return useMediaStore((state) =>
    selector({
      ...state,
      fullscreen: state.isFullscreen,
      pictureInPicture: state.isPictureInPicture,
    }),
  )
}
