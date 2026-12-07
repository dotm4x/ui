import type { ComponentPropsWithoutRef } from 'react'

/** Direction in which panels sit side by side: `horizontal` is a row, `vertical` is a column. */
export type ResizableOrientation = 'horizontal' | 'vertical'

/**
 * Size of a panel. A number is a percentage of the group; a string carries its own unit,
 * such as `"240px"` or `"20rem"`.
 */
export type ResizableSize = number | `${number}${'%' | 'px' | 'em' | 'rem' | 'vh' | 'vw'}`

/** Size of each panel as a percentage of the group, keyed by panel `id`. */
export type ResizableLayout = Readonly<{ [key: string]: number }>

/** Props for the element that lays out panels and the handles between them. */
export type ResizableRootProps = Omit<ComponentPropsWithoutRef<'div'>, 'defaultValue'> & {
  /** Sizes the panels start with, keyed by panel `id`. Use it to restore a saved layout. */
  defaultLayout?: ResizableLayout | undefined
  /**
   * Prevents every panel from being resized.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Called with the new layout once a resize has finished, not while the pointer moves. */
  onLayoutChange?: ((layout: ResizableLayout) => void) | undefined
  /**
   * Direction in which panels sit side by side. Defaults to `horizontal`.
   * @default `'horizontal'`
   */
  orientation?: ResizableOrientation | undefined
}

/** Props for a region whose size can change. */
export type ResizablePanelProps = Omit<ComponentPropsWithoutRef<'div'>, 'id'> & {
  /**
   * Size the panel collapses to. Defaults to `0`.
   * @default `0`
   */
  collapsedSize?: ResizableSize | undefined
  /**
   * Lets the panel collapse when it is resized below `minSize`.
   * @default `false`
   */
  collapsible?: boolean | undefined
  /** Size the panel starts with. Panels without one share the remaining space. */
  defaultSize?: ResizableSize | undefined
  /**
   * Prevents the panel from being resized, directly or by resizing its neighbors.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Identifies the panel in a layout. Required to save and restore a layout. */
  id?: string | undefined
  /**
   * Largest size the panel can take. Defaults to the whole group.
   * @default `100`
   */
  maxSize?: ResizableSize | undefined
  /**
   * Smallest size the panel can take.
   * @default `0`
   */
  minSize?: ResizableSize | undefined
  /** Called with the panel's size as a percentage of the group whenever it changes. */
  onResize?: ((size: number) => void) | undefined
}

/** Props for the separator that resizes the panels on either side of it. */
export type ResizableHandleProps = Omit<ComponentPropsWithoutRef<'div'>, 'id'> & {
  /**
   * Prevents this handle from resizing its neighbors.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows a grip so the handle is easy to spot and grab.
   * @default `false`
   */
  grip?: boolean | undefined
  /** Identifies the handle in the group. */
  id?: string | undefined
}
