import type {
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogProps,
  DialogTitleProps,
  DialogTriggerProps,
} from '../dialog/dialog.js'

/** Props for the {@link AlertDialog} root component. */
export type AlertDialogProps = DialogProps

/** Props for `AlertDialog.Trigger`. */
export type AlertDialogTriggerProps = DialogTriggerProps

/**
 * Props for `AlertDialog.Content`. People cannot close the dialog by pressing the backdrop or with
 * a close button, so those props are not here: they decide with the cancel or the action.
 */
export type AlertDialogContentProps = Omit<
  DialogContentProps,
  'closeOnBackdropClick' | 'initialFocus' | 'role' | 'showCloseButton'
>

/** Props for `AlertDialog.Header`. */
export type AlertDialogHeaderProps = DialogHeaderProps

/** Props for `AlertDialog.Title`. */
export type AlertDialogTitleProps = DialogTitleProps

/** Props for `AlertDialog.Description`. */
export type AlertDialogDescriptionProps = DialogDescriptionProps

/** Props for `AlertDialog.Footer`. */
export type AlertDialogFooterProps = DialogFooterProps

/** Props for `AlertDialog.Cancel`. It is a button, so it takes the props of a button. */
export type AlertDialogCancelProps = DialogCloseProps

/**
 * Props for `AlertDialog.Action`. It is a button, so it takes the props of a button. Its `variant`
 * defaults to `primary`; use `danger` when the action destroys something.
 */
export type AlertDialogActionProps = DialogCloseProps
