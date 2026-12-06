import {
  Children,
  forwardRef,
  isValidElement,
  type ReactElement,
  type SyntheticEvent,
  useState,
} from 'react'

import { Badge } from '../../badge/badge.js'
import { Character } from '../character/character.js'
import { avatarContext, useAvatarContext } from '../context.js'
import type {
  AvatarBadgeProps,
  AvatarCharacterProps,
  AvatarFallbackProps,
  AvatarImageProps,
  AvatarProps,
} from '../types.js'

export const AvatarRoot = forwardRef<HTMLElement, AvatarProps>(function AvatarRoot(
  { children, className, size = 'medium', ...props },
  ref,
) {
  const [loadedSource, setLoadedSource] = useState<string | null>(null)
  const childItems = Children.toArray(children)
  const imageChild = childItems.find(
    (child): child is ReactElement<AvatarImageProps> =>
      isValidElement<AvatarImageProps>(child) && child.type === AvatarImage,
  )
  const activeSource =
    imageChild && (imageChild.props.src || imageChild.props.srcSet)
      ? JSON.stringify([
          imageChild.props.src ?? '',
          imageChild.props.srcSet ?? '',
          imageChild.props.sizes ?? '',
        ])
      : null
  const customFallback = childItems.some(
    (child) => isValidElement(child) && child.type === AvatarFallback,
  )
  const imageShown = activeSource !== null && loadedSource === activeSource
  const character = childItems.some(
    (child) => isValidElement(child) && child.type === AvatarCharacter,
  )
  const classes = [
    'frontier-avatar',
    `frontier-avatar--${size}`,
    // A badge sits over the edge: the frame must not clip it.
    Children.toArray(children).some(
      (child) => isValidElement(child) && child.type === AvatarBadge,
    ) && 'frontier-avatar--badged',
    // A character has no frame: nothing clips its hat.
    character && !imageShown && 'frontier-avatar--character',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <avatarContext.Provider value={{ activeSource, loadedSource, setLoadedSource }}>
      <span ref={ref} {...props} className={classes}>
        {!customFallback && !character && (
          <span
            className="frontier-avatar__fallback frontier-avatar__fallback--default"
            aria-hidden="true"
            hidden={imageShown}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21a7 7 0 0 1 14 0" />
            </svg>
          </span>
        )}
        {children}
      </span>
    </avatarContext.Provider>
  )
})

export const AvatarImage = forwardRef<HTMLImageElement, AvatarImageProps>(function AvatarImage(
  { alt, className, onError, onLoad, sizes, src, srcSet, ...props },
  ref,
) {
  const { loadedSource, setLoadedSource } = useAvatarContext()
  const sourceKey = JSON.stringify([src ?? '', srcSet ?? '', sizes ?? ''])
  const loaded = loadedSource === sourceKey

  const handleLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    setLoadedSource(sourceKey)
    onLoad?.(event)
  }

  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    setLoadedSource(null)
    onError?.(event)
  }

  if (!src && !srcSet) {
    return null
  }

  return (
    <img
      ref={ref}
      {...props}
      alt={alt}
      className={['frontier-avatar__image', className].filter(Boolean).join(' ')}
      hidden={!loaded}
      onError={handleError}
      onLoad={handleLoad}
      sizes={sizes}
      src={src}
      srcSet={srcSet}
    />
  )
})

export const AvatarFallback = forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback({ children, className, ...props }, ref) {
    const { activeSource, loadedSource } = useAvatarContext()

    return (
      <span
        ref={ref}
        {...props}
        className={['frontier-avatar__fallback', className].filter(Boolean).join(' ')}
        hidden={activeSource !== null && loadedSource === activeSource}
      >
        {children}
      </span>
    )
  },
)

/** @experimental Its looks and props may change in any release. */
export const AvatarCharacter = forwardRef<HTMLSpanElement, AvatarCharacterProps>(
  function AvatarCharacter(
    { accessories, animated, cast, className, expression, lookAt, on, seed, ...props },
    ref,
  ) {
    const { activeSource, loadedSource } = useAvatarContext()

    return (
      <span
        ref={ref}
        {...props}
        className={['frontier-avatar__fallback', 'frontier-avatar__fallback--character', className]
          .filter(Boolean)
          .join(' ')}
        hidden={activeSource !== null && loadedSource === activeSource}
      >
        <Character
          accessories={accessories}
          animated={animated}
          cast={cast}
          expression={expression}
          lookAt={lookAt}
          on={on}
          seed={seed}
        />
      </span>
    )
  },
)

export const AvatarBadge = forwardRef<HTMLSpanElement, AvatarBadgeProps>(function AvatarBadge(
  { className, placement = 'bottom', size = 'small', ...props },
  ref,
) {
  return (
    <Badge
      {...props}
      ref={ref}
      className={['frontier-avatar__badge', `frontier-avatar__badge--${placement}`, className]
        .filter(Boolean)
        .join(' ')}
      size={size}
    />
  )
})
