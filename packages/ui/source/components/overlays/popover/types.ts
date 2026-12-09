import type { HTMLAttributes, ReactNode } from 'react'

import type { ButtonProps } from '../../actions/button/button.js'

/** Side of the trigger where the popover is placed. */
export type PopoverSide = 'top' | 'right' | 'bottom' | 'left'

/** Alignment of the popover along the chosen side. */
export type PopoverAlign = 'start' | 'center' | 'end'

/** Props for the {@link Popover} root component. */
export interface PopoverProps {
  /** Controlled open state. Omit to let the popover manage its own state. */
  open?: boolean | undefined
  /**
   * Initial open state when uncontrolled. Defaults to `false`.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /** Called with the requested open state when the popover opens or closes. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /** Popover parts, such as `Popover.Trigger` and `Popover.Content`. */
  children?: ReactNode | undefined
}

/** Props for `Popover.Trigger`: those of `Button`, which also reach an element of your own. */
export type PopoverTriggerProps = ButtonProps & {
  /** A single element that toggles the popover, or the content of a `Button`. */
  children: ReactNode
}

/** Props for `Popover.Content`, which renders the non-modal popup. */
export type PopoverContentProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Side of the trigger where the popup appears. Defaults to `bottom`.
   * @default `'bottom'`
   */
  side?: PopoverSide | undefined
  /**
   * Alignment along the chosen side. Defaults to `center`.
   * @default `'center'`
   */
  align?: PopoverAlign | undefined
  /**
   * Distance in pixels between the trigger and the popup. Defaults to `8`.
   * @default `8`
   */
  sideOffset?: number | undefined
  /**
   * Distance in pixels to shift the popup along the aligned edge. Defaults to `0`.
   * @default `0`
   */
  alignOffset?: number | undefined
}

/** Props for `Popover.Header`. */
export type PopoverHeaderProps = HTMLAttributes<HTMLDivElement>

/** Props for `Popover.Title`. */
export type PopoverTitleProps = HTMLAttributes<HTMLHeadingElement>

/** Props for `Popover.Description`. */
export type PopoverDescriptionProps = HTMLAttributes<HTMLParagraphElement>

/** Props for `Popover.Close`. Always renders with `type="button"`. */
export type PopoverCloseProps = ButtonProps
