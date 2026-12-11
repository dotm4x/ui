import type { ReactNode } from 'react'

import type { DialogContentProps, DialogProps, DialogTriggerProps } from '../dialog/index.js'

/** Props for the `WelcomeDialog` root. */
export type WelcomeDialogProps = DialogProps & {
  /**
   * Opens the dialog on its own the first time, and remembers under this key that it was seen.
   * Change the key to show it again, such as after a big release. Ignored when `open` is set.
   */
  storageKey?: string | undefined
}

/** Props for `WelcomeDialog.Trigger`, as those of `Dialog.Trigger`. */
export type WelcomeDialogTriggerProps = DialogTriggerProps

/** Props for `WelcomeDialog.Content`. Its children are `WelcomeDialog.Step`s. */
export type WelcomeDialogContentProps = DialogContentProps & {
  /** Called when people press the button of the last step. */
  onFinish?: (() => void) | undefined
  /** Adds a "Take the tour" button to the last step. Open a `Tour` here. */
  onStartTour?: (() => void) | undefined
}

/** Props for `WelcomeDialog.Step`. */
export interface WelcomeDialogStepProps {
  /** Heading of the step, which also names the dialog while it shows. */
  title: ReactNode
  /** A logo, a picture, or an illustration. Beside the words on a wide screen. */
  media?: ReactNode | undefined
  children?: ReactNode | undefined
}
