import type { ReactNode } from 'react'

export type TToastVariant = 'default' | 'success' | 'danger' | 'warning' | 'info'
export type TToastPosition =
  'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'

export interface TToastAction {
  label: string
  onClick: () => void
}

export interface TToastOptions {
  /**
   * Main text.
   */
  title?: ReactNode | undefined
  /**
   * Secondary text.
   */
  description?: ReactNode | undefined
  /**
   * Meaning of the message.
   * @default `'default'`
   */
  variant?: TToastVariant | undefined
  /**
   * How long it stays, in milliseconds. `0` keeps it until it is closed.
   * @default the provider's duration
   */
  duration?: number | undefined
  /**
   * Icon shown before the text. `null` hides it.
   * @default the icon of the variant
   */
  icon?: ReactNode | null | undefined
  /**
   * A button shown in the toast.
   */
  action?: TToastAction | undefined
  /**
   * Identifies the toast, so it can be updated or closed.
   * @default generated
   */
  id?: string | undefined
  /**
   * Additional CSS class.
   */
  className?: string | undefined
}

export type TToastInput = string | TToastOptions

export type TToastPromiseMessage<TValue> =
  string | TToastOptions | ((value: TValue) => string | TToastOptions)

export interface TToastPromiseMessages<TValue> {
  loading: string | TToastOptions
  success: TToastPromiseMessage<TValue>
  error: string | TToastOptions | ((error: unknown) => string | TToastOptions)
}

export interface TToastApi {
  (message: TToastInput): string
  /** Shows a toast with the success variant. */
  success(message: TToastInput): string
  /** Shows a toast with the error variant. */
  danger(message: TToastInput): string
  /** Shows a toast with the warning variant. */
  warning(message: TToastInput): string
  /** Shows a toast with the info variant. */
  info(message: TToastInput): string
  /** Shows a toast for something in progress. */
  loading(message: TToastInput): string
  /** Shows your own content. `render` receives the id of the toast. */
  custom(
    render: (id: string) => ReactNode,
    options?: Omit<TToastOptions, 'title' | 'description'>,
  ): string
  /** Shows `loading`, then `success` or `error`, and returns the original promise. */
  promise<TValue>(
    promise: Promise<TValue>,
    messages: TToastPromiseMessages<TValue>,
  ): Promise<TValue>
  /** Changes a toast that is showing. */
  update(id: string, options: Partial<TToastOptions>): void
  /** Closes one toast, or all of them when no id is given. */
  dismiss(id?: string): void
}

export const toastControllerBrand: unique symbol = Symbol('toastControllerBrand')

export interface TToastController {
  readonly toast: TToastApi
  readonly [toastControllerBrand]: true
}

export interface TToastProviderProps {
  /**
   * Content rendered with the provider.
   */
  children?: ReactNode | undefined
  /**
   * Where toasts appear.
   * @default `'bottom-right'`
   */
  position?: TToastPosition | undefined
  /**
   * How long a toast stays, in milliseconds.
   * @default `5000`
   */
  defaultDuration?: number | undefined
  /**
   * The most toasts shown at once.
   * @default `5`
   */
  maxToasts?: number | undefined
  /**
   * A controller made with `createToastController`, for an isolated set of toasts.
   * @default the shared one
   */
  controller?: TToastController | undefined
}

export interface TToastData {
  variant: TToastVariant
  icon?: ReactNode | null | undefined
  action?: TToastAction | undefined
  className?: string | undefined
  render?: ((id: string) => ReactNode) | undefined
}
