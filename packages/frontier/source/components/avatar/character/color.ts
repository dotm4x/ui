const channels = (hex: string): number[] =>
  [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16))

/** Lays one `#rrggbb` color over another. */
export function mix(base: string, over: string, amount: number): string {
  const top = channels(over)
  const mixed = channels(base).map((channel, index) =>
    Math.round(channel + ((top[index] ?? channel) - channel) * amount),
  )

  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
}

const luminance = (hex: string): number => {
  const [r = 0, g = 0, b = 0] = channels(hex).map((channel) => {
    const value = channel / 255

    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** The contrast ratio of two `#rrggbb` colors, as WCAG measures it. */
export function contrast(first: string, second: string): number {
  const [light = 0, dark = 0] = [luminance(first), luminance(second)].sort((a, b) => b - a)

  return (light + 0.05) / (dark + 0.05)
}

/** The eyes as they are, or black or white once a tint leaves them too close to the body. */
export function readable(body: string, eyes: string): string {
  if (contrast(body, eyes) >= 4.5) {
    return eyes
  }

  return contrast(body, '#000000') > contrast(body, '#ffffff') ? '#000000' : '#ffffff'
}
