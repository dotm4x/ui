import type { TProgressCircularProps, TProgressSize } from '../types.js'

const defaultMax = 100

export function resolveMax(max: number | undefined): number {
  return max !== undefined && Number.isFinite(max) && max > 0 ? max : defaultMax
}

export function resolveValue(value: number | undefined, max: number): number | undefined {
  if (value === undefined || Number.isNaN(value)) {
    return undefined
  }

  return Math.min(Math.max(value, 0), max)
}

export function isProgressSize(size: unknown): size is TProgressSize {
  return size === 'small' || size === 'medium' || size === 'large'
}

export function resolveDiameter(size: TProgressCircularProps['size']): string | undefined {
  if (size === undefined || isProgressSize(size)) {
    return undefined
  }

  return typeof size === 'number' ? `${String(size)}px` : size
}
