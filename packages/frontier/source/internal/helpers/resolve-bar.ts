// What the bars of `Progress` and `Meter` share, so a token name means the same in both.

const colorTokens = new Map<string, string>([
  ['primary', 'var(--frontier-color-primary)'],
  ['success', 'var(--frontier-color-success)'],
  ['danger', 'var(--frontier-color-danger)'],
])

const trackColorTokens = new Map<string, string>([
  ['subtle', 'var(--frontier-color-border-subtle)'],
  ['default', 'var(--frontier-color-border)'],
  ['strong', 'var(--frontier-color-border-strong)'],
])

export function resolveColor(color: string | undefined): string | undefined {
  if (color === undefined) {
    return undefined
  }

  return colorTokens.get(color) ?? color
}

export function resolveTrackColor(trackColor: string | undefined): string | undefined {
  if (trackColor === undefined) {
    return undefined
  }

  return trackColorTokens.get(trackColor) ?? trackColor
}

export function resolveThickness(thickness: number | string | undefined): string | undefined {
  if (thickness === undefined) {
    return undefined
  }

  return typeof thickness === 'number' ? `${String(thickness)}px` : thickness
}
