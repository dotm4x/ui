import type { ReactNode, VideoHTMLAttributes } from 'react'

import type { TMediaRootProps } from '../../internal/primitives/media/root.js'

export type TVideoPlayerRootProps = TMediaRootProps

export type TVideoPlayerMediaProps = VideoHTMLAttributes<HTMLVideoElement>

export interface TVideoPlayerControlsProps {
  /**
   * Content of `VideoPlayer.Controls`.
   */
  children?: ReactNode | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type TVideoPlayerProps = Omit<TVideoPlayerRootProps, 'children'> &
  Pick<
    TVideoPlayerMediaProps,
    'autoPlay' | 'crossOrigin' | 'loop' | 'muted' | 'poster' | 'preload'
  > & {
    /** Address of the video file. */
    src: string
    /**
     * `<track>` elements: `captions` or `subtitles`, `chapters`, and a
     * `metadata` track labelled `thumbnails` for previews on the seek bar.
     */
    children?: ReactNode | undefined
  } & {
    /**
     * Image shown before it plays.
     */
    poster?: TVideoPlayerMediaProps['poster'] | undefined
  }
