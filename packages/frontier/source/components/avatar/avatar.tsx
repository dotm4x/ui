import type { FC } from 'react'

import { AvatarCharacter, AvatarFallback, AvatarImage, AvatarRoot } from './parts/sections.js'
import type { TAvatarProps } from './types.js'

import './avatar.css'

export type {
  TAvatarCharacterProps,
  TAvatarFallbackProps,
  TAvatarImageProps,
  TAvatarProps,
  TAvatarSize,
} from './types.js'

export interface TAvatarComponent extends FC<TAvatarProps> {
  /**
   * Shows the avatar image after it loads and accepts native image attributes.
   * Renders no image when both `src` and `srcSet` are omitted.
   */
  Image: typeof AvatarImage
  /** Shows fallback content until the current image has loaded. */
  Fallback: typeof AvatarFallback
  /** Shows a character drawn from a text until the image has loaded, with no frame around it. */
  Character: typeof AvatarCharacter
}

/**
 * Compound avatar component. Compose `Avatar.Image` and `Avatar.Fallback` as
 * children of the root component.
 */
export const Avatar: TAvatarComponent = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
  Character: AvatarCharacter,
})
