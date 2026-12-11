import type { ReactNode } from 'react'

import type { DialogContentProps, DialogProps, DialogTriggerProps } from '../dialog/index.js'

/** Props for the `AboutDialog` root, as those of `Dialog`. */
export type AboutDialogProps = DialogProps

/** Props for `AboutDialog.Trigger`, as those of `Dialog.Trigger`. */
export type AboutDialogTriggerProps = DialogTriggerProps

/** A link of your own, shown with the support links. */
export interface AboutDialogLink {
  label: string
  href: string
}

/** A group of people on the credits page. */
export interface AboutDialogCredit {
  /** What they did, such as "Design". */
  title: string
  /** A name, or a name that links somewhere. */
  people: readonly (string | { name: string; href?: string | undefined })[]
}

/** What `AboutDialog.Content` says about an application. A row shows only when it has its data. */
export type AboutDialogContentProps = Omit<DialogContentProps, 'children'> & {
  /** Name of the application, which also names the dialog. */
  name: string
  /** Its icon or logo, decorative beside the name. */
  icon?: ReactNode | undefined
  /** Who makes it. */
  developer?: ReactNode | undefined
  /** Shown in a pill that copies it. */
  version?: string | undefined
  /** What changed in this version, on a page of its own. */
  releaseNotes?: ReactNode | undefined
  /** What the application is for, on a page of its own. */
  description?: ReactNode | undefined
  website?: string | undefined
  /** Where to ask for help. */
  supportUrl?: string | undefined
  /** Where to report a problem. */
  issueUrl?: string | undefined
  /** Other links, such as a donation page. */
  links?: readonly AboutDialogLink[] | undefined
  credits?: readonly AboutDialogCredit[] | undefined
  /** Such as "© 2026 Ada Lovelace". */
  copyright?: string | undefined
  /** The name of the license, or its text. */
  license?: ReactNode | undefined
  /** Plain text for a bug report: versions, system, settings. */
  debugInfo?: string | undefined
  /**
   * Opens a link yourself, in place of the browser's own way. Use it in a desktop application,
   * where a link would otherwise open inside the window.
   */
  onOpenLink?: ((href: string) => void) | undefined
}
