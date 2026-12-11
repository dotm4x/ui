import type { HTMLAttributes, ReactNode, RefObject } from 'react'

import type { ButtonProps } from '../../actions/button/index.js'

/** Available dialog widths. */
export type DialogSize = 'small' | 'medium' | 'large'

/** Props for the {@link Dialog} root component. */
export interface DialogProps {
  /** Controlled open state. Omit to let the dialog manage its own state. */
  open?: boolean | undefined
  /**
   * Initial open state when uncontrolled. Defaults to `false`.
   * @default `false`
   */
  defaultOpen?: boolean | undefined
  /** Called with the requested open state when the dialog opens or closes. */
  onOpenChange?: ((open: boolean) => void) | undefined
  /** Dialog parts, such as `Dialog.Trigger` and `Dialog.Content`. */
  children?: ReactNode | undefined
}

/** Props for `Dialog.Trigger`: those of `Button`, which also reach an element of your own. */
export type DialogTriggerProps = ButtonProps & {
  /** A single element that opens the dialog, or the content of a `Button`. */
  children: ReactNode
}

/** Props for `Dialog.Content`, which renders the modal popup. */
export type DialogContentProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Width of the dialog. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: DialogSize | undefined
  /**
   * Shows a close button in the top-right corner. Defaults to `true`.
   * @default `true`
   */
  showCloseButton?: boolean | undefined
  /**
   * Closes the dialog when the backdrop is clicked. Defaults to `true`.
   * @default `true`
   */
  closeOnBackdropClick?: boolean | undefined
  /**
   * The element that takes the focus when the dialog opens, or a function that returns it. Without
   * it, the focus goes to the first thing people can use in the dialog.
   * @default First thing people can use
   */
  initialFocus?: RefObject<HTMLElement | null> | (() => HTMLElement | null) | undefined
}

/** Props for `Dialog.Header`. */
export type DialogHeaderProps = HTMLAttributes<HTMLDivElement>

/** Props for `Dialog.Title`. */
export type DialogTitleProps = HTMLAttributes<HTMLHeadingElement>

/** Props for `Dialog.Description`. */
export type DialogDescriptionProps = HTMLAttributes<HTMLParagraphElement>

/** Props for `Dialog.Footer`. */
export type DialogFooterProps = HTMLAttributes<HTMLDivElement>

/** Props for `Dialog.Close`. Always renders with `type="button"`. */
export type DialogCloseProps = ButtonProps

/** Props for `Dialog.Pages`, which holds the pages of a dialog. */
export type DialogPagesProps = HTMLAttributes<HTMLDivElement>

/** Props for `Dialog.Page`. */
export type DialogPageProps = Omit<HTMLAttributes<HTMLDivElement>, 'id' | 'title'> & {
  /** The name `Dialog.PageTrigger` opens it by. The first page is where the dialog starts. */
  id: string
  /** Shown beside the back button, and names the page. The first page needs none. */
  title?: ReactNode | undefined
}

/** Props for `Dialog.PageTrigger`: those of `Button`, which also reach an element of your own. */
export type DialogPageTriggerProps = DialogTriggerProps & {
  /** The id of the page it opens. */
  to: string
}
