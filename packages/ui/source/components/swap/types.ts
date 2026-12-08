import type { ComponentPropsWithoutRef, Key, ReactNode } from 'react'

/** Props for {@link Swap}. */
export interface SwapProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** Identifies the content shown. Changing it swaps the old content for the new one. */
  value: Key
  children?: ReactNode | undefined
  /**
   * Where the change heads: the new content comes from ahead going `forward`, from behind going
   * `back`, and only fades with `none`.
   * @default 'none'
   */
  direction?: 'forward' | 'back' | 'none' | undefined
  /**
   * The axis the content travels on.
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical' | undefined
  /**
   * Whether the content goes out of focus on its way. Turn it off where it changes many times in a row.
   * @default true
   */
  blur?: boolean | undefined
}
