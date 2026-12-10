import type { HTMLAttributes, ReactNode } from 'react'

import type { ButtonProps } from '../../actions/button/index.js'
import type {
  HeaderBlur,
  HeaderElevation,
  HeaderRadius,
  HeaderSurface,
} from '../../navigation/header/types.js'

/** Edge of the viewport that the sheet slides in from. */
export type SheetSide = 'right' | 'left' | 'top' | 'bottom'

/**
 * Size of the sheet. Sets the width of `left` and `right` sheets and the
 * height of `top` and `bottom` sheets.
 */
export type SheetSize = 'small' | 'medium' | 'large'

/** Props for the {@link Sheet} root component. */
export interface SheetProps {
  /** Controlled open state. Omit to let the sheet manage its own state. */
  open?: boolean | undefined
  /**
   * Initial open state when uncontrolled. Defaults to `false`.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /** Called with the requested open state when the sheet opens or closes. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /**
   * Edge the sheet slides in from. Defaults to `right`.
   * @default `'right'`
   */
  side?: SheetSide | undefined
  /** Sheet parts, such as `Sheet.Trigger` and `Sheet.Content`. */
  children?: ReactNode | undefined
}

/** Props for `Sheet.Trigger`: those of `Button`, which also reach an element of your own. */
export type SheetTriggerProps = ButtonProps & {
  /** A single element that opens the sheet, or the content of a `Button`. */
  children: ReactNode
}

/** Props for `Sheet.Content`, which renders the sheet surface. */
export type SheetContentProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Size of the sheet. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: SheetSize | undefined
  /**
   * Shows a close button in the top-right corner. Defaults to `true`.
   * @default `true`
   */
  showCloseButton?: boolean | undefined
  /**
   * Closes the sheet when the backdrop is clicked. Defaults to `true`.
   * @default `true`
   */
  closeOnBackdropClick?: boolean | undefined
  /**
   * Floats the sheet off the edge it comes from, as a card with its own corners and shadow.
   * Its surface, blur, elevation, and radius then default to the header's floating ones.
   * @default false
   */
  floating?: boolean | undefined
  /** Paint of the sheet, as the header's. Defaults to `solid`. */
  surface?: HeaderSurface | undefined
  /** Blur behind a `glass` sheet, as the header's. Defaults to `medium` for `glass`. */
  blur?: HeaderBlur | undefined
  /** Shadow under the sheet, as the header's. `floating` casts a `medium` shadow by default. */
  elevation?: HeaderElevation | undefined
  /** Corner radius, as the header's. `floating` rounds at `large` by default. */
  radius?: HeaderRadius | undefined
}

/** Props for `Sheet.Header`. */
export type SheetHeaderProps = HTMLAttributes<HTMLDivElement>

/** Props for `Sheet.Title`. */
export type SheetTitleProps = HTMLAttributes<HTMLHeadingElement>

/** Props for `Sheet.Description`. */
export type SheetDescriptionProps = HTMLAttributes<HTMLParagraphElement>

/** Props for `Sheet.Footer`. */
export type SheetFooterProps = HTMLAttributes<HTMLDivElement>

/** Props for `Sheet.Close`. Always renders with `type="button"`. */
export type SheetCloseProps = ButtonProps
