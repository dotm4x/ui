import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link GuideFrame}. */
export type GuideFrameProps = ComponentPropsWithoutRef<'div'> & {
  /**
   * How many `GuideFrame.Cell` go in each row. On narrow screens they stack.
   * @default 1
   */
  columns?: number | undefined
  /**
   * How far the lines run past the block, in pixels.
   * @default 32
   */
  extend?: number | undefined
  /**
   * What marks where two lines cross.
   * @default 'square'
   */
  markers?: 'square' | 'cross' | 'dot' | 'none' | undefined
  /**
   * `draw` traces the lines as the frame comes into view, `beam` runs a light along them.
   * @default 'none'
   */
  animate?: 'draw' | 'beam' | 'none' | undefined
  /**
   * Whether the marks light up as the pointer comes near.
   * @default false
   */
  interactive?: boolean | undefined
}

/** Props for {@link GuideFrame.Cell}. */
export type GuideFrameCellProps = ComponentPropsWithoutRef<'div'>
