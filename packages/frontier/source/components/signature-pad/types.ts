import type { HTMLAttributes, ReactNode } from 'react'

/** A point of a stroke: its position on the 600 by 200 pad, and the pressure from 0 to 1. */
export type SignaturePoint = readonly [x: number, y: number, pressure: number]

/** What is drawn from the moment the pointer goes down until it lifts. */
export type SignatureStroke = readonly SignaturePoint[]

/** A signature, stroke by stroke. It is empty when nothing is drawn. */
export type Signature = readonly SignatureStroke[]

export interface SignatureImageOptions {
  /** Color of the ink. Defaults to black. */
  color?: string | undefined
  /** Thickness of the strokes, in pad units. Defaults to `8`. */
  strokeWidth?: number | undefined
}

export interface SignaturePadLabels {
  clear: string
  empty: string
  signed: string
  undo: string
}

export type SignaturePadProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> & {
  /** Strokes, in controlled mode. */
  value?: Signature | undefined
  /**
   * Strokes to start with.
   * @default `[]`
   */
  defaultValue?: Signature | undefined
  /** Called after each stroke, undo, and clear. */
  onValueChange?: ((value: Signature) => void) | undefined
  /** Name of the field. */
  label?: ReactNode | undefined
  /** Help under the pad. */
  description?: ReactNode | undefined
  /** Message that also marks the field as invalid. */
  error?: ReactNode | undefined
  /**
   * Marks the field as invalid without a message.
   * @default `false`
   */
  invalid?: boolean | undefined
  /**
   * Turns the pad off.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Shows a signature without editing.
   * @default `false`
   */
  readOnly?: boolean | undefined
  /** Submits the signature with a form, as an SVG data URL, or empty when there is none. */
  name?: string | undefined
  /** Id of the form it belongs to, when it is not inside it. */
  form?: string | undefined
  /**
   * Text on the empty pad. Defaults to `Sign here`.
   * @default The word for `'Sign here'` in the language
   */
  placeholder?: string | undefined
  /**
   * Thickness of the strokes, in pad units. Defaults to `8`.
   * @default `8`
   */
  strokeWidth?: number | undefined
  /** Translations of the accessible names. */
  labels?: Partial<SignaturePadLabels> | undefined
}
