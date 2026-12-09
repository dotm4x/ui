import type { HTMLAttributes, ReactElement, ReactNode } from 'react'

import type { SeparatorOrientation, SeparatorProps } from '../../content/separator/separator.js'

/** Layout direction of the group. */
export type ControlGroupOrientation = 'horizontal' | 'vertical'

/** Props for the ControlGroup root. */
export type ControlGroupProps = Omit<HTMLAttributes<HTMLDivElement>, 'role'> & {
  /**
   * Layout direction. Defaults to `horizontal`.
   * @default `'horizontal'`
   */
  orientation?: ControlGroupOrientation | undefined
}

/** Props for the ControlGroup separator. */
export type ControlGroupSeparatorProps = Omit<SeparatorProps, 'orientation'> & {
  /**
   * Line direction. Defaults to the axis perpendicular to the group.
   * @default perpendicular to the group
   */
  orientation?: SeparatorOrientation | undefined
}

/** Props for the ControlGroup text part. */
export type ControlGroupTextProps = HTMLAttributes<HTMLSpanElement> & {
  /** Element to render instead of the default `span`. */
  render?: ReactElement<{
    className?: string | undefined
    children?: ReactNode | undefined
  }>
}
