/** A color of the theme: red, green and blue from 0 to 1. */
export type Rgb = [number, number, number]

const names = ['surface', 'text', 'info', 'success', 'danger'] as const

export type ThemeColors = { [name in (typeof names)[number]]: Rgb }

/** The colors of the theme as they are on an element, read through a probe so any form resolves. */
export function themeColors(element: HTMLElement): ThemeColors {
  const probe = element.ownerDocument.createElement('span')
  element.append(probe)

  const colors = Object.fromEntries(
    names.map((name) => {
      probe.style.color = `var(--frontier-color-${name})`
      const value = getComputedStyle(probe).color
      const parts = (value.match(/-?[\d.]+/g) ?? ['0', '0', '0']).map(Number)
      // `rgb()` counts to 255, `color(srgb …)` to 1.
      const scale = value.startsWith('color(') ? 1 : 255

      return [name, [0, 1, 2].map((index) => (parts[index] ?? 0) / scale) as Rgb]
    }),
  ) as ThemeColors

  probe.remove()

  return colors
}

/** A color as CSS writes it. */
export function rgb([red, green, blue]: Rgb): string {
  return `rgb(${String(red * 255)} ${String(green * 255)} ${String(blue * 255)})`
}
