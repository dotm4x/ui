import { googleFontUrls } from './google-fonts.js'

/**
 * A theme as the editor holds it: only the variables that differ from Frontier. Colors differ in
 * light and dark; everything else is shared by both modes.
 */
export interface TTheme {
  name: string
  light: { [token: string]: string }
  dark: { [token: string]: string }
  shared: { [token: string]: string }
}

export type TMode = 'dark' | 'light'

export const emptyTheme: TTheme = { name: 'mine', light: {}, dark: {}, shared: {} }

const prefix = '--frontier-'

export function isColorToken(token: string): boolean {
  return token.startsWith(`${prefix}color-`)
}

/** A name that is safe inside a selector and a file name. */
export function toThemeName(typed: string): string {
  const name = typed
    .toLowerCase()
    .replaceAll(/[^a-z0-9-]+/g, '-')
    .replaceAll(/^-+|-+$/g, '')

  return name || 'mine'
}

function block(selector: string, values: { [token: string]: string }): string {
  const lines = Object.entries(values).map(([token, value]) => `  ${token}: ${value};`)

  return lines.length === 0 ? '' : `${selector} {\n${lines.join('\n')}\n}\n`
}

/** The stylesheet of a theme, to import after the styles of the package. */
export function toCss(theme: TTheme): string {
  const selector = `[data-theme='${toThemeName(theme.name)}']`
  const blocks = [
    block(selector, { ...theme.shared, ...theme.light }),
    block(`${selector}[data-mode='dark']`, theme.dark),
  ].filter(Boolean)

  // An import only counts at the top of its file.
  const imports = googleFontUrls(theme.shared).map((url) => `@import url('${url}');\n`)

  return blocks.length === 0
    ? '/* Nothing differs from Frontier yet. */\n'
    : [...imports, ...blocks].join('\n')
}

// What a value may not hold: it would close the declaration or load something.
const unsafe = /[;{}<>]|url\s*\(|@import/i

export function isSafeValue(value: string): boolean {
  return value.length <= 200 && !unsafe.test(value)
}

/**
 * Reads a stylesheet back into a theme. Only variables of the system are taken, from the block
 * whose selector says dark or not.
 */
export function fromCss(css: string): TTheme {
  const theme: TTheme = { name: 'mine', light: {}, dark: {}, shared: {} }
  const plain = css.replaceAll(/\/\*[\s\S]*?\*\//g, '')

  for (const [, selector = '', body = ''] of plain.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const name = /data-theme=['"]?([\w-]+)/.exec(selector)?.[1]
    const dark = /data-mode=['"]?dark/.test(selector)

    if (name) {
      theme.name = name
    }

    for (const [, token = '', raw = ''] of body.matchAll(/(--frontier-[\w-]+)\s*:\s*([^;]+)/g)) {
      const value = raw.trim()

      if (isSafeValue(value)) {
        const mode = dark ? theme.dark : theme.light
        const target = isColorToken(token) ? mode : theme.shared
        target[token] = value
      }
    }
  }

  return theme
}

/** A theme as text for an address. */
export function encodeTheme(theme: TTheme): string {
  return encodeURIComponent(toCss(theme))
}

export function decodeTheme(text: string): TTheme | undefined {
  try {
    const theme = fromCss(decodeURIComponent(text))
    const size = [theme.light, theme.dark, theme.shared].flatMap(Object.keys).length

    return size > 0 ? theme : undefined
  } catch {
    return undefined
  }
}

export type TRgb = readonly [number, number, number]

/** How much two colors stand apart, from 1 to 21, as WCAG measures it. */
export function contrast(a: TRgb, b: TRgb): number {
  const luminance = (color: TRgb) => {
    const [r, g, bl] = color.map((channel) => {
      const part = channel / 255

      return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]

    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }

  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]

  return (high + 0.05) / (low + 0.05)
}
