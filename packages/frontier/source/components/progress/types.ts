import type { HTMLAttributes } from 'react'

/** Track thickness preset. */
export type TProgressSize = 'small' | 'medium' | 'large'

/** What the progress means, which sets its color. */
export type TProgressVariant = 'primary' | 'success' | 'danger'

/**
 * `smooth` animates determinate changes and indeterminate movement. `none`
 * disables both.
 */
export type TProgressAnimation = 'smooth' | 'none'

/** Visual shape of the progress indicator. */
export type TProgressShape = 'linear' | 'circular'

/** Props shared by every {@link TProgressShape}, in addition to native `div` attributes. */
type TProgressBaseProps = Omit<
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
  variant?: TProgressVariant | undefined
  /**
   * Animation for changes and indeterminate movement. Defaults to `smooth`.
   * @default `'smooth'`
   */
  animation?: TProgressAnimation | undefined
}

/** Props for a linear {@link Progress}, the default shape. */
export type TProgressLinearProps = TProgressBaseProps & {
  /**
   * Visual shape. Defaults to `linear`.
   * @default `'linear'`
   */
  shape?: 'linear' | undefined
  /** Track thickness preset. Defaults to `medium`. */
  size?: TProgressSize | undefined
}

/** Props for a circular {@link Progress}. */
export type TProgressCircularProps = TProgressBaseProps & {
  /**
   * Visual shape.
   * @default `'linear'`
   */
  shape: 'circular'
  /**
   * Diameter preset. Defaults to `medium`.
   * @default `'medium'`
   */
  size?: TProgressSize | undefined
}

/** Props for {@link Progress}, in addition to native `div` attributes. */
export type TProgressProps = TProgressLinearProps | TProgressCircularProps
