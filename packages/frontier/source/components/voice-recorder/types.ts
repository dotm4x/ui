import type { HTMLAttributes } from 'react'

export interface TVoiceRecorderLabels {
  cancel: string
  discard: string
  error: string
  finish: string
  pause: string
  preview: string
  record: string
  resume: string
}

export type TVoiceRecorderProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Called with the audio when a recording is finished. `duration` is in seconds. */
  onRecordingComplete?: ((recording: Blob, details: { duration: number }) => void) | undefined
  /** Called when a finished recording is deleted. */
  onDiscard?: (() => void) | undefined
  /** Seconds after which it finishes on its own. */
  maxDuration?: number | undefined
  /**
   * Keeps it from being used.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Translations of the names and messages. */
  labels?: Partial<TVoiceRecorderLabels> | undefined
}
