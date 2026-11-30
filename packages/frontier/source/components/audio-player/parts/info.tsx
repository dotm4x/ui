import type { ReactElement } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import type { TMediaControlProps } from '../../../internal/primitives/media/controls.js'
import { usePlaylist } from '../context.js'

/** Cover, title, and artist of what plays. */
export function Info({ className }: TMediaControlProps): ReactElement | null {
  const { artist, artwork, title } = usePlaylist()

  if (title === undefined && artwork === undefined) {
    return null
  }

  return (
    <div className={classNames('frontier-audio-player__info', className)}>
      {artwork !== undefined && (
        <img className="frontier-audio-player__artwork" src={artwork} alt="" />
      )}
      <div className="frontier-audio-player__names">
        <span className="frontier-audio-player__title">{title}</span>
        {artist !== undefined && <span className="frontier-audio-player__artist">{artist}</span>}
      </div>
    </div>
  )
}
