import type { HTMLAttributes, ReactNode } from 'react'

/** Variant of the callout, mapped to the semantic color tokens. */
export type TCalloutVariant = 'info' | 'success' | 'warning' | 'danger'

/** Accessible role of the callout. Defaults to `note`. */
export type TCalloutRole = 'note' | 'alert' | 'status'

export type TCalloutProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Semantic variant of the message. Defaults to `info`.
   * @default `'info'`
   */
  variant?: TCalloutVariant | undefined
  /**
   * Accessible role. Use `alert` only for urgent, time-sensitive messages.
   * @default `'note'`
   */
  role?: TCalloutRole | undefined
  /**
   * Shows a button that dismisses the message, and calls this when it is pressed. The callout does
   * not hide itself: remove it in the handler.
   */
  onDismiss?: (() => void) | undefined
  /**
   * Name of the dismiss button. Defaults to `Dismiss`.
   * @default `'Dismiss'`
   */
  dismissLabel?: string | undefined
  /**
   * The parts of the callout.
   */
  children?: ReactNode | undefined
}

export type TCalloutIconProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * Content of `Callout.Icon`.
   */
  children?: ReactNode | undefined
}

export type TCalloutContentProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `Callout.Content`.
   */
  children?: ReactNode | undefined
}

export type TCalloutTitleProps = HTMLAttributes<HTMLElement> & {
  /**
   * Element to render. Defaults to `p`.
   * @default `'p'`
   */
  as?: 'p' | 'div' | 'h2' | 'h3' | 'h4' | undefined
  /**
   * Content of `Callout.Title`.
   */
  children?: ReactNode | undefined
}

export type TCalloutActionsProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `Callout.Actions`.
   */
  children?: ReactNode | undefined
}
