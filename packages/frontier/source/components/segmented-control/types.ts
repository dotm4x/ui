import type { HTMLAttributes, ReactNode } from 'react'

/** Available segmented control sizes. */
export type SegmentedControlSize = 'small' | 'medium' | 'large'

/** Props for `SegmentedControl.Item`. */
export interface SegmentedControlItemProps<TValue extends string = string> {
  /** Unique value for this option. */
  value: TValue
  /** Visible label content. */
  children?: ReactNode | undefined
  /**
   * Whether this option is disabled.
   * @default `false`
   */
  disabled?: boolean | undefined
  /** Optional icon displayed alongside the label. */
  icon?: ReactNode | undefined
  /** Optional explicit accessible name for the option. */
  'aria-label'?: string | undefined
}

/** An option as the control draws it. */
export type SegmentedControlOption<TValue extends string = string> = Omit<
  SegmentedControlItemProps<TValue>,
  'children'
> & { label: ReactNode }

/** Props for a single-selection options group. */
export type SegmentedControlProps<TValue extends string = string> = Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue' | 'children'
> & {
  /** The options, as `SegmentedControl.Item` elements, directly or in a list. */
  children?: ReactNode | undefined
  /** Selected value in controlled mode. */
  value?: TValue | undefined
  /** Initial value in uncontrolled mode. */
  defaultValue?: TValue | undefined
  /** Called with the selected value when the selection changes. */
  onValueChange?: ((value: TValue) => void) | undefined
  /**
   * Disables all options.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Visual size. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: SegmentedControlSize | undefined
  /** Name shared by native radio inputs for form submission. */
  name?: string | undefined
  /** Optional visible group label rendered above the control. */
  label?: ReactNode | undefined
}
