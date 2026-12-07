import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'

import type { ToggleSize, ToggleVariant } from '../toggle/toggle.js'

/** Selection mode for a toggle group. */
export type ToggleGroupType = 'single' | 'multiple'

/** Direction in which the toggle items are laid out. */
export type ToggleGroupOrientation = 'horizontal' | 'vertical'

type ToggleGroupBaseProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'value'
> & {
  /**
   * Disables every item in the group. Defaults to `false`.
   * @default `false`
   */
  disabled?: boolean | undefined
  /**
   * Layout direction. Defaults to `horizontal`.
   * @default `'horizontal'`
   */
  orientation?: ToggleGroupOrientation | undefined
  /**
   * Visual appearance inherited by each item. Defaults to `default`.
   * @default `'default'`
   */
  variant?: ToggleVariant | undefined
  /**
   * Visual size inherited by each item. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: ToggleSize | undefined
}

/** Props for a single-selection toggle group. */
export type ToggleGroupSingleProps = ToggleGroupBaseProps & {
  /** Enables exclusive single selection. */
  type: 'single'
  /** Selected non-empty item value, or `null` for no selection. */
  value?: string | null | undefined
  /** Initial non-empty item value in uncontrolled mode. */
  defaultValue?: string | undefined
  /** Called with the selected value, or `null` when the selection is cleared. */
  onValueChange?: ((value: string | null) => void) | undefined
}

/** Props for a multiple-selection toggle group. */
export type ToggleGroupMultipleProps = ToggleGroupBaseProps & {
  /** Enables independent multiple selection. */
  type: 'multiple'
  /** Selected non-empty item values in controlled mode. */
  value?: readonly string[] | undefined
  /** Initial non-empty item values in uncontrolled mode. */
  defaultValue?: readonly string[] | undefined
  /** Called with the complete list of selected values after a change. */
  onValueChange?: ((value: string[]) => void) | undefined
}

/** Props for a single- or multiple-selection toggle group. */
export type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps

/** Props for an individual toggle button within a `ToggleGroup`. */
export type ToggleGroupItemProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-pressed' | 'value'
> & {
  /** Non-empty value represented by this item. */
  value: string
}
