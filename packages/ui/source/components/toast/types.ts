import type { ReactNode } from 'react'

export type ToastVariant = 'default' | 'success' | 'danger' | 'warning' | 'info'
export type ToastPosition =
  'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastOptions {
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
  variant?: ToastVariant | undefined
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
  action?: ToastAction | undefined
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

export type ToastInput = string | ToastOptions

export type ToastPromiseMessage<TValue> =
  string | ToastOptions | ((value: TValue) => string | ToastOptions)

export interface ToastPromiseMessages<TValue> {
  loading: string | ToastOptions
  success: ToastPromiseMessage<TValue>
  error: string | ToastOptions | ((error: unknown) => string | ToastOptions)
}

export interface ToastApi {
  (message: ToastInput): string
  /** Shows a toast with the success variant. */
  success(message: ToastInput): string
  /** Shows a toast with the error variant. */
  danger(message: ToastInput): string
  /** Shows a toast with the warning variant. */
  warning(message: ToastInput): string
  /** Shows a toast with the info variant. */
  info(message: ToastInput): string
  /** Shows a toast for something in progress. */
  loading(message: ToastInput): string
  /** Shows your own content. `render` receives the id of the toast. */
  custom(
    render: (id: string) => ReactNode,
    options?: Omit<ToastOptions, 'title' | 'description'>,
  ): string
  /** Shows `loading`, then `success` or `error`, and returns the original promise. */
  promise<TValue>(promise: Promise<TValue>, messages: ToastPromiseMessages<TValue>): Promise<TValue>
  /** Changes a toast that is showing. */
  update(id: string, options: Partial<ToastOptions>): void
  /** Closes one toast, or all of them when no id is given. */
  dismiss(id?: string): void
}

export const toastControllerBrand: unique symbol = Symbol('toastControllerBrand')

export interface ToastController {
  readonly toast: ToastApi
  readonly [toastControllerBrand]: true
}

export interface ToastProviderProps {
  /**
   * Content rendered with the provider.
   */
  children?: ReactNode | undefined
  /**
   * Where toasts appear.
   * @default `'bottom-right'`
   */
  position?: ToastPosition | undefined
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
  controller?: ToastController | undefined
}

export interface ToastData {
  variant: ToastVariant
  icon?: ReactNode | null | undefined
  action?: ToastAction | undefined
  className?: string | undefined
  render?: ((id: string) => ReactNode) | undefined
}
