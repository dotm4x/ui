import type { ReactElement } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import type { MediaControlProps } from '../../../internal/primitives/media/controls.js'
import { usePlaylist } from '../context.js'

/** Cover, title, and artist of what plays. */
export function Info({ className }: MediaControlProps): ReactElement | null {
  const { artist, artwork, title } = usePlaylist()

  if (title === undefined && artwork === undefined) {
    return null
  }

  return (
    <div className={classNames('m4x-audio-player__info', className)}>
      {artwork !== undefined && <img className="m4x-audio-player__artwork" src={artwork} alt="" />}
      <div className="m4x-audio-player__names">
        <span className="m4x-audio-player__title">{title}</span>
        {artist !== undefined && <span className="m4x-audio-player__artist">{artist}</span>}
      </div>
    </div>
  )
}
