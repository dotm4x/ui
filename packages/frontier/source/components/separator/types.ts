import type { HTMLAttributes } from 'react'

/** Direction of the dividing line. */
export type TSeparatorOrientation = 'horizontal' | 'vertical'

/** How visible the line is. */
export type TSeparatorVariant = 'subtle' | 'default' | 'strong'

/** Props for {@link Separator}, in addition to native `div` attributes. */
export type TSeparatorProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role'> & {
  /** Additional CSS class for the separator element. */
  className?: string | undefined
  /**
   * Whether the separator is purely visual. Decorative separators are removed
   * from the accessibility tree; semantic separators expose `role="separator"`.
   * Defaults to `false`.
   * @default `false`
   */
  decorative?: boolean | undefined
  /**
   * Orientation of the line. Defaults to `horizontal`.
   * @default `'horizontal'`
   */
  orientation?: TSeparatorOrientation | undefined
  /**
   * How visible the line is. Defaults to `default`.
   * @default `'default'`
   */
  variant?: TSeparatorVariant | undefined
}
