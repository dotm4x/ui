import type { HTMLAttributes, ReactNode } from 'react'

/** Variant of the callout, mapped to the semantic color tokens. */
export type CalloutVariant = 'info' | 'success' | 'warning' | 'danger'

/** Accessible role of the callout. Defaults to `note`. */
export type CalloutRole = 'note' | 'alert' | 'status'

export type CalloutProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Semantic variant of the message. Defaults to `info`.
   * @default `'info'`
   */
  variant?: CalloutVariant | undefined
  /**
   * Accessible role. Use `alert` only for urgent, time-sensitive messages.
   * @default `'note'`
   */
  role?: CalloutRole | undefined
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

export type CalloutIconProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * Content of `Callout.Icon`.
   */
  children?: ReactNode | undefined
}

export type CalloutContentProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `Callout.Content`.
   */
  children?: ReactNode | undefined
}

export type CalloutTitleProps = HTMLAttributes<HTMLElement> & {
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

export type CalloutActionsProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `Callout.Actions`.
   */
  children?: ReactNode | undefined
}
