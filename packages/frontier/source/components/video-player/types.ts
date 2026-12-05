import type { ReactNode, VideoHTMLAttributes } from 'react'

import type { MediaRootProps } from '../../internal/primitives/media/root.js'

export type VideoPlayerRootProps = MediaRootProps

export type VideoPlayerMediaProps = VideoHTMLAttributes<HTMLVideoElement>

export interface VideoPlayerControlsProps {
  /**
   * Content of `VideoPlayer.Controls`.
   */
  children?: ReactNode | undefined
  /**
   * Additional class of the element.
   */
  className?: string | undefined
}

export type VideoPlayerProps = Omit<VideoPlayerRootProps, 'children'> &
  Pick<
    VideoPlayerMediaProps,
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
    poster?: VideoPlayerMediaProps['poster'] | undefined
  }
