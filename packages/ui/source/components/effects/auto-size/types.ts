import type { ReactNode, Ref } from 'react'

import type { springLayout } from '../../../styles/motion.js'

/** Dimensions that follow the content size. */
export type AutoSizeAxis = 'vertical' | 'horizontal' | 'both'

/** Props for {@link AutoSize}. */
export interface AutoSizeProps {
  /** Which dimensions animate when the content size changes. Defaults to `vertical`. */
  axis?: AutoSizeAxis | undefined
  /** Spring or tween applied to each size change. Defaults to the layout spring. */
  transition?: AutoSizeTransition | undefined
  /**
   * Animates the size changes. With `false` they apply at once, as under reduced motion, so
   * content that enters with its own animation appears whole before the size follows.
   * @default `true`
   */
  animate?: boolean | undefined
  /** Extra class for component-specific layout. */
  className?: string | undefined
  /** Ref to the animated container element. */
  ref?: Ref<HTMLDivElement> | undefined
  children?: ReactNode | undefined
}

/** Motion options accepted for each size change. */
export type AutoSizeTransition = typeof springLayout | { type: 'tween'; duration: number }
