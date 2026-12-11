import type { DialogContentProps, DialogProps, DialogTriggerProps } from '../dialog/index.js'

/** Props for the `ShortcutsDialog` root, as those of `Dialog`. */
export type ShortcutsDialogProps = DialogProps

/** Props for `ShortcutsDialog.Trigger`, as those of `Dialog.Trigger`. */
export type ShortcutsDialogTriggerProps = DialogTriggerProps

/** One action and the keys that run it. */
export interface ShortcutsDialogShortcut {
  /** What it does. */
  label: string
  /** The keys pressed together, each as it reads on the keyboard, such as `['Ctrl', 'K']`. */
  keys: readonly string[]
}

/** Shortcuts that belong together. */
export interface ShortcutsDialogGroup {
  title: string
  shortcuts: readonly ShortcutsDialogShortcut[]
}

/** Props for `ShortcutsDialog.Content`. */
export type ShortcutsDialogContentProps = Omit<DialogContentProps, 'children'> & {
  groups: readonly ShortcutsDialogGroup[]
}
