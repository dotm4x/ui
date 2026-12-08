import type { ComponentPropsWithoutRef } from 'react'

/** Props for {@link TextHighlight}. */
export type TextHighlightProps = Omit<ComponentPropsWithoutRef<'span'>, 'children' | 'color'> & {
  /**
   * The text.
   */
  children: string
  /**
   * Any CSS color for the marker.
   * @default a tint of the info color
   */
  color?: string | undefined
}
