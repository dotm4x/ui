import type { HTMLAttributes, ReactNode } from 'react'

import type { TAvatarSize } from '../avatar/types.js'

/** Props for the {@link AvatarGroup} component. */
export type TAvatarGroupProps = HTMLAttributes<HTMLDivElement> & {
  /** Avatars or other content arranged in an overlapping group. */
  children?: ReactNode | undefined
  /**
   * Size inherited by child avatars. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: TAvatarSize | undefined
  /** Maximum number of visible avatars. Non-positive values hide all avatars. */
  max?: number | undefined
  /**
   * Overlap direction. Defaults to `horizontal`.
   * @default `'horizontal'`
   */
  orientation?: 'horizontal' | 'vertical' | undefined
  /**
   * Visual content that replaces the hidden-items `+N` indicator.
   * @default `+N`
   */
  overflow?: ReactNode | undefined
}
