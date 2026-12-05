import type { ReactNode } from 'react'

import type { TButtonProps, TButtonSize, TButtonVariant } from '../button/button.js'

export type TCopyButtonProps = Omit<
  TButtonProps,
  'children' | 'onClick' | 'onCopy' | 'onError' | 'size' | 'type' | 'variant'
> & {
  /** Text copied to the clipboard. */
  value: string
  /**
   * Visible and accessible label before copying. Defaults to `Copy`.
   * @default `'Copy'`
   */
  label?: string | undefined
  /**
   * Visible and accessible label after copying. Defaults to `Copied`.
   * @default `'Copied'`
   */
  copiedLabel?: string | undefined
  /**
   * How long the copied state is shown, in milliseconds. Defaults to 1600.
   * @default `1600`
   */
  timeout?: number | undefined
  /**
   * Whether to render the text label beside the icon. Defaults to `true`.
   * @default `true`
   */
  showLabel?: boolean | undefined
  /**
   * Icon shown before copying. Defaults to the copy icon.
   * @default Copy icon
   */
  icon?: ReactNode | undefined
  /**
   * Icon shown after copying. Defaults to the check icon.
   * @default Check icon
   */
  copiedIcon?: ReactNode | undefined
  /** Called after a successful copy. */
  onCopy?: ((value: string) => void) | undefined
  /** Called when copying fails. */
  onError?: ((error: unknown) => void) | undefined
  /**
   * Button size. Defaults to `small`.
   * @default `'small'`
   */
  size?: TButtonSize | undefined
  /**
   * Button variant. Defaults to `ghost`.
   * @default `'ghost'`
   */
  variant?: TButtonVariant | undefined
  /**
   * Native button type. Defaults to `button`.
   * @default `'button'`
   */
  type?: 'button' | 'submit' | 'reset' | undefined
}
