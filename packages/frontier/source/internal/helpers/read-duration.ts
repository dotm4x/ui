/**
 * Milliseconds of a CSS time, or `undefined` when it is not one. A bundler that minifies CSS
 * writes `360ms` as `.36s`, so the number alone does not say how long it is.
 */
export function readDuration(value: string): number | undefined {
  const time = value.trim()
  const amount = Number.parseFloat(time)

  if (!Number.isFinite(amount)) {
    return undefined
  }

  return time.endsWith('ms') || !time.endsWith('s') ? amount : amount * 1000
}
