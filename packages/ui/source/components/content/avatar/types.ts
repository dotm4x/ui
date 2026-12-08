import type { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react'

import type { BadgeProps } from '../badge/badge.js'

import type { CharacterProps } from './character/character.js'

/** Available avatar sizes. */
export type AvatarSize = 'small' | 'medium' | 'large' | 'extra-large'

/** Props for the {@link Avatar} root component. */
export type AvatarProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * Size inherited by the image and fallback content.
   * @default `'medium'`
   */
  size?: AvatarSize | undefined
  /** Compose `Avatar.Image` with `Avatar.Fallback` or `Avatar.Character`. */
  children?: ReactNode | undefined
}

/** Native image attributes accepted by `Avatar.Image`. */
export type AvatarImageProps = ImgHTMLAttributes<HTMLImageElement>

/** Props for `Avatar.Fallback`. */
export type AvatarFallbackProps = HTMLAttributes<HTMLSpanElement> & {
  /** Text, an icon, or other fallback content. */
  children?: ReactNode | undefined
}

/**
 * Props for `Avatar.Character`: a character drawn from `seed`, in place of a fallback. The same text
 * gives the same character, and no theme changes it.
 */
/** Props for `Avatar.Badge`, a `Badge` on a corner of the avatar. */
export type AvatarBadgeProps = BadgeProps & {
  /**
   * The corner it sits on, at the end of the line.
   * @default `'bottom'`
   */
  placement?: 'bottom' | 'top' | undefined
}

export type AvatarCharacterProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> &
  CharacterProps
