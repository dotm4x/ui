// The group already says these, so the row does not repeat them.
const said =
  /^--frontier-(?:color-|radius-|spacing-|font-size-|font-weight-|line-height-|duration-|easing-|shadow-|blur-)?/

/** A variable as a person would call it. */
export function tokenLabel(name: string): string {
  const words = name.replace(said, '').replaceAll('-', ' ')

  // Sizes such as "md" or "2xl" read as they are written.
  return /^(?:\d*x[sl]|sm|md|lg|\d+)$/.test(words)
    ? words
    : words.charAt(0).toUpperCase() + words.slice(1)
}

export interface TRange {
  min: number
  max: number
  step: number
}

function byUnit(name: string, unit: string): TRange {
  if (unit === 'ms') {
    return { min: 0, max: 1600, step: 10 }
  }

  if (unit === 'rem') {
    return { min: 0, max: name.includes('spacing') ? 6 : 4, step: 0.0625 }
  }

  if (name.includes('font-weight')) {
    return { min: 100, max: 900, step: 100 }
  }

  if (name.includes('line-height')) {
    return { min: 1, max: 2.5, step: 0.05 }
  }

  return { min: name.includes('offset') ? -8 : 0, max: 32, step: 1 }
}

/** How far the slider of a number goes; a value typed beyond it stretches it. */
export function rangeOf(name: string, unit: string, value: number): TRange {
  const range = byUnit(name, unit)

  return { ...range, max: Math.max(range.max, value) }
}
