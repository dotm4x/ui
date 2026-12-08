import type { HTMLAttributes } from 'react'

/** Track thickness preset. */
export type ProgressSize = 'small' | 'medium' | 'large'

/** What the progress means, which sets its color. */
export type ProgressVariant = 'primary' | 'success' | 'danger'

/**
 * `smooth` animates determinate changes and indeterminate movement. `none`
 * disables both.
 */
export type ProgressAnimation = 'smooth' | 'none'

/** Visual shape of the progress indicator. */
export type ProgressShape = 'linear' | 'circular'

/** Props shared by every {@link ProgressShape}, in addition to native `div` attributes. */
type ProgressBaseProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'role' | 'aria-valuemin' | 'aria-valuemax' | 'aria-valuenow' | 'aria-valuetext'
> & {
  /** Additional CSS class for the progress element. */
  className?: string | undefined
  /**
   * Current progress. Omit it for indeterminate progress. Values are clamped
   * to `0` through `max`; `NaN` is treated as indeterminate.
   */
  value?: number | undefined
  /**
   * TValue that represents completion. Defaults to `100`. Zero, negative, and
   * non-finite values fall back to `100`.
   * @default `100`
   */
  max?: number | undefined
  /**
   * What the progress means. Defaults to `primary`.
   * @default `'primary'`
   */
  variant?: ProgressVariant | undefined
  /**
   * Animation for changes and indeterminate movement. Defaults to `smooth`.
   * @default `'smooth'`
   */
  animation?: ProgressAnimation | undefined
}

/** Props for a linear {@link Progress}, the default shape. */
export type ProgressLinearProps = ProgressBaseProps & {
  /**
   * Visual shape. Defaults to `linear`.
   * @default `'linear'`
   */
  shape?: 'linear' | undefined
  /** Track thickness preset. Defaults to `medium`. */
  size?: ProgressSize | undefined
}

/** Props for a circular {@link Progress}. */
export type ProgressCircularProps = ProgressBaseProps & {
  /**
   * Visual shape.
   * @default `'linear'`
   */
  shape: 'circular'
  /**
   * Diameter preset. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: ProgressSize | undefined
}

/** Props for {@link Progress}, in addition to native `div` attributes. */
export type ProgressProps = ProgressLinearProps | ProgressCircularProps
