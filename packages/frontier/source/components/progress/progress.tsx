import { type CSSProperties, forwardRef } from 'react'

import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'

import { resolveMax, resolveValue } from './helpers/resolve.js'
import { CircularIndicator } from './parts/circular-indicator.js'
import type { ProgressProps } from './types.js'

import './progress.css'

export type {
  ProgressAnimation,
  ProgressCircularProps,
  ProgressLinearProps,
  ProgressProps,
  ProgressShape,
  ProgressSize,
  ProgressVariant,
} from './types.js'

/**
 * Renders a progress indicator as a linear bar (the default) or a circular
 * ring. Omit `value` for indeterminate progress, which shows ongoing activity
 * without exposing a completion value to assistive technology. Both shapes
 * share the same progress semantics and ARIA attributes.
 */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  {
    animation = 'smooth',
    className,
    max,
    shape = 'linear',
    size = 'medium',
    style,
    value,
    variant = 'primary',
    ...props
  },
  ref,
) {
  const effectiveMax = resolveMax(max)
  const effectiveValue = resolveValue(value, effectiveMax)
  const indeterminateState = effectiveValue === undefined
  const circularState = shape === 'circular'
  const percentage =
    effectiveValue === undefined ? undefined : (effectiveValue / effectiveMax) * 100

  const inlineStyle: CSSProperties & CssCustomProperties = { ...style }
  if (percentage !== undefined) {
    inlineStyle['--_progress-value'] = `${String(percentage)}%`
  }

  const classes = [
    'frontier-progress',
    circularState ? 'frontier-progress--circular' : 'frontier-progress--linear',
    `frontier-progress--${size}`,
    `frontier-progress--${variant}`,
    `frontier-progress--${animation}`,
    indeterminateState && 'frontier-progress--indeterminate',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={ref}
      {...props}
      className={classes}
      style={inlineStyle}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={effectiveMax}
      aria-valuenow={effectiveValue}
    >
      {circularState ? (
        <CircularIndicator percentage={percentage} />
      ) : (
        <div className="frontier-progress__indicator" />
      )}
    </div>
  )
})
