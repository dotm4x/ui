import { Container, Hotkey } from '@videojs/react'
import { type HTMLAttributes, type ReactElement, type ReactNode, useMemo, useState } from 'react'

import type { MediaPlayerLabels } from '../../../components/media-player/index.js'
import { classNames } from '../../helpers/class-names.js'
import { omitUndefined } from '../../helpers/omit-undefined.js'
import { portalContainerContext } from '../../helpers/portal-container.js'
import { useMessages } from '../../i18n/messages.js'

import { mediaContext } from './context.js'
import { messages } from './messages.js'
import { MediaProvider, useMediaStore } from './player.js'
import { useMediaSession } from './use-media-session.js'

import './media.css'

/** Props shared by `AudioPlayer.Root` and `VideoPlayer.Root`. */
export type MediaRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** Name of what plays. It labels the player and the system's media controls. */
  title?: string | undefined
  /** Author, shown with the title in the system's media controls. */
  artist?: string | undefined
  /** Cover image for the system's media controls. */
  artwork?: string | undefined
  /**
   * Seconds that the seek buttons, arrow keys, and double taps move. Defaults to `10`.
   * @default `10`
   */
  seekSeconds?: number | undefined
  /** Speeds offered in the speed menu. */
  playbackRates?: readonly number[] | undefined
  /** Translations of the accessible names and messages. */
  labels?: Partial<MediaPlayerLabels> | undefined
  /**
   * Content of `VideoPlayer.Root`.
   */
  children?: ReactNode | undefined
}

export type MediaFrameProps = MediaRootProps & {
  kind: 'audio' | 'video'
  onNext?: (() => void) | undefined
  onPrevious?: (() => void) | undefined
}

export function MediaRoot({ playbackRates, ...props }: MediaFrameProps): ReactElement {
  return (
    <MediaProvider {...omitUndefined({ defaultPlaybackRates: playbackRates })}>
      <MediaFrame {...props} />
    </MediaProvider>
  )
}

function MediaFrame({
  artist,
  artwork,
  children,
  className,
  kind,
  labels,
  onNext,
  onPrevious,
  seekSeconds = 10,
  title,
  ...props
}: Omit<MediaFrameProps, 'playbackRates'>) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const [mediaElement, setMediaElement] = useState<HTMLMediaElement | null>(null)
  const fullscreen = useMediaStore((state) => state.isFullscreen)
  const controlsVisible = useMediaStore((state) => state.controlsVisible)
  const paused = useMediaStore((state) => state.paused)
  const allLabels = useMessages(messages, labels)
  const context = useMemo(
    () => ({ labels: allLabels, mediaElement, seekSeconds, setMediaElement }),
    [allLabels, mediaElement, seekSeconds],
  )

  useMediaSession({ artist, artwork, onNext, onPrevious, seekSeconds, title })

  return (
    <mediaContext.Provider value={context}>
      <Container
        role="region"
        aria-label={title ?? (kind === 'audio' ? allLabels.audioPlayer : allLabels.videoPlayer)}
        tabIndex={0}
        {...props}
        ref={setContainer}
        className={classNames('frontier-media', `frontier-${kind}-player`, className)}
        data-controls={controlsVisible || undefined}
        data-fullscreen={fullscreen || undefined}
        data-paused={paused || undefined}
      >
        <portalContainerContext.Provider value={fullscreen ? container : null}>
          <MediaHotkeys kind={kind} seekSeconds={seekSeconds} />
          {children}
        </portalContainerContext.Provider>
      </Container>
    </mediaContext.Provider>
  )
}

/** The usual keys of media players. They work while focus is inside the player. */
function MediaHotkeys({ kind, seekSeconds }: { kind: 'audio' | 'video'; seekSeconds: number }) {
  return (
    <>
      <Hotkey keys="Space" action="togglePaused" />
      <Hotkey keys="k" action="togglePaused" />
      <Hotkey keys="m" action="toggleMuted" />
      <Hotkey keys="ArrowLeft" action="seekStep" value={-seekSeconds} />
      <Hotkey keys="ArrowRight" action="seekStep" value={seekSeconds} />
      <Hotkey keys="j" action="seekStep" value={-seekSeconds} />
      <Hotkey keys="l" action="seekStep" value={seekSeconds} />
      <Hotkey keys="ArrowUp" action="volumeStep" value={0.05} />
      <Hotkey keys="ArrowDown" action="volumeStep" value={-0.05} />
      <Hotkey keys=">" action="speedUp" />
      <Hotkey keys="<" action="speedDown" />
      {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((key) => (
        <Hotkey key={key} keys={key} action="seekToPercent" value={Number(key) * 10} />
      ))}
      {kind === 'video' && (
        <>
          <Hotkey keys="f" action="toggleFullscreen" />
          <Hotkey keys="c" action="toggleSubtitles" />
          <Hotkey keys="i" action="togglePictureInPicture" />
        </>
      )}
    </>
  )
}
