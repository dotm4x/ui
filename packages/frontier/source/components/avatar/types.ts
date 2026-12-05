import type { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react'

import type { TCharacterProps } from './character/character.js'

/** Available avatar sizes. */
export type TAvatarSize = 'small' | 'medium' | 'large' | 'extra-large'

/** Props for the {@link Avatar} root component. */
export type TAvatarProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * Size inherited by the image and fallback content.
   * @default `'medium'`
   */
  size?: TAvatarSize | undefined
  /** Compose `Avatar.Image` with `Avatar.Fallback` or `Avatar.Character`. */
  children?: ReactNode | undefined
}

/** Native image attributes accepted by `Avatar.Image`. */
export type TAvatarImageProps = ImgHTMLAttributes<HTMLImageElement>

/** Props for `Avatar.Fallback`. */
export type TAvatarFallbackProps = HTMLAttributes<HTMLSpanElement> & {
  /** Text, an icon, or other fallback content. */
  children?: ReactNode | undefined
}

/**
 * Props for `Avatar.Character`: a character drawn from `seed`, in place of a fallback. The same text
 * gives the same character, and no theme changes it.
 */
export type TAvatarCharacterProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> &
  TCharacterProps
