import type { FC } from 'react'

import {
  AvatarBadge,
  AvatarCharacter,
  AvatarFallback,
  AvatarImage,
  AvatarRoot,
} from './parts/sections.js'
import type { AvatarProps } from './types.js'

import './avatar.css'

export type {
  AvatarBadgeProps,
  AvatarCharacterProps,
  AvatarFallbackProps,
  AvatarImageProps,
  AvatarProps,
  AvatarSize,
} from './types.js'

export interface AvatarComponent extends FC<AvatarProps> {
  /**
   * Shows the avatar image after it loads and accepts native image attributes.
   * Renders no image when both `src` and `srcSet` are omitted.
   */
  Image: typeof AvatarImage
  /** Shows fallback content until the current image has loaded. */
  Fallback: typeof AvatarFallback
  /**
   * Shows a character drawn from a text until the image has loaded, with no frame around it.
   *
   * @experimental Its looks and props may change in any release.
   */
  Character: typeof AvatarCharacter
  /** A count or a point on a corner, such as unread messages or being online. */
  Badge: typeof AvatarBadge
}

/**
 * Compound avatar component. Compose `Avatar.Image` and `Avatar.Fallback` as
 * children of the root component.
 */
export const Avatar: AvatarComponent = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
  Character: AvatarCharacter,
  Badge: AvatarBadge,
})
