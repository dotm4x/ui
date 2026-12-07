import {
  collect,
  findRoleProblems,
  modeVariables,
  parseBlocks,
  reportMode,
} from '@frontier/themes/check'
import { googleFontValue } from '@frontier/themes/google-fonts'
// The themes package owns the rules of a theme; this only puts them behind tools.
import fonts from '@frontier/themes/google-fonts.json'
import {
  accents,
  catalog,
  corners,
  customAccent,
  density,
  motion,
  shadows,
  typefaces,
  withAccent,
  withAnswer,
} from '@frontier/themes/options'
import { encodeTheme, fromCss, toCss, toThemeName, type TTheme } from '@frontier/themes/theme'

export interface TThemeRequest {
  name: string
  accent?: string | undefined
  font?: string | undefined
  corners?: string | undefined
  density?: string | undefined
  shadows?: string | undefined
  motion?: string | undefined
}

export interface TThemeResult {
  css: string
  /** Opens the theme in the editor of the site. */
  preview: string
  problems: string[]
}

export const listThemes = (): { name: string; description: string; tags: readonly string[] }[] =>
  catalog.map(({ theme, description, tags }) => ({ name: theme.name, description, tags }))

/** What is wrong with a stylesheet: roles changed in one mode only, and contrasts it misses. */
export function checkTheme(css: string, tokens: string): string[] {
  const base = collect(parseBlocks(tokens))
  const theme = collect(parseBlocks(css))
  const problems = findRoleProblems(base, theme)

  for (const mode of ['light', 'dark'] as const) {
    try {
      for (const check of reportMode(modeVariables(mode, base, theme)).checks) {
        if (!check.passed) {
          problems.push(
            `${mode}: ${check.foreground} on ${check.background} is ${String(check.ratio)}, and needs ${String(check.minimum)}.`,
          )
        }
      }
    } catch (error) {
      problems.push(`${mode}: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  return problems
}

function result(theme: TTheme, tokens: string, siteUrl: string): TThemeResult {
  const css = toCss(theme)

  return {
    css,
    preview: `${siteUrl}/themes/editor#theme=${encodeTheme(theme)}`,
    problems: checkTheme(css, tokens),
  }
}

export function getTheme(name: string, tokens: string, siteUrl: string): TThemeResult | undefined {
  const found = catalog.find(({ theme }) => theme.name === name)

  return found && result(found.theme, tokens, siteUrl)
}

function accentOf(wanted: string): Pick<TTheme, 'dark' | 'light'> {
  const named = accents.find((item) => item.name.toLowerCase() === wanted.toLowerCase())

  if (named) {
    return named.colors
  }

  if (!/^#[0-9a-f]{6}$/i.test(wanted)) {
    throw new Error(
      `The accent is a hex color such as #2563eb, or one of: ${accents.map((item) => item.name).join(', ')}.`,
    )
  }

  return customAccent(wanted)
}

function typefaceOf(theme: TTheme, wanted: string): TTheme {
  if (typefaces.options.some((option) => option.value === wanted)) {
    return withAnswer(theme, typefaces, wanted)
  }

  const [family, category] =
    (fonts as unknown as [string, string][]).find(
      ([name]) => name.toLowerCase() === wanted.toLowerCase(),
    ) ?? []

  if (!family || !category) {
    throw new Error(
      `No font "${wanted}". Use a Google Fonts family, or one of: ${typefaces.options.map((option) => option.value).join(', ')}.`,
    )
  }

  return {
    ...theme,
    shared: { ...theme.shared, '--frontier-font-family': googleFontValue(family, category) },
  }
}

export function createTheme(request: TThemeRequest, tokens: string, siteUrl: string): TThemeResult {
  let theme: TTheme = { name: toThemeName(request.name), light: {}, dark: {}, shared: {} }

  if (request.accent) {
    theme = withAccent(theme, accentOf(request.accent))
  }

  if (request.font) {
    theme = typefaceOf(theme, request.font)
  }

  for (const [choice, value] of [
    [corners, request.corners],
    [density, request.density],
    [shadows, request.shadows],
    [motion, request.motion],
  ] as const) {
    if (value) {
      theme = withAnswer(theme, choice, value)
    }
  }

  // White text does not hold on a light accent: dark text does.
  const built = result(theme, tokens, siteUrl)

  if (built.problems.some((problem) => problem.startsWith('light: on-primary on primary'))) {
    const readable = {
      ...theme,
      light: { ...theme.light, '--frontier-color-on-primary': '#0b0b0b' },
    }

    return result(readable, tokens, siteUrl)
  }

  return built
}

/** Reads a stylesheet as the editor would, to open it there. */
export const previewOf = (css: string, siteUrl: string): string =>
  `${siteUrl}/themes/editor#theme=${encodeTheme(fromCss(css))}`

/** The answers `create_theme` takes for each choice. */
export const answers = {
  corners: corners.options.map((option) => option.value),
  density: density.options.map((option) => option.value),
  shadows: shadows.options.map((option) => option.value),
  motion: motion.options.map((option) => option.value),
}
